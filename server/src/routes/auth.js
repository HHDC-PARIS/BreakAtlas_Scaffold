const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { SECRET } = require('../middleware/auth');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;

// Google OAuth strategy (requires env vars GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET)
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID || 'GOOGLE_CLIENT_ID',
  clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'GOOGLE_CLIENT_SECRET',
  callbackURL: process.env.GOOGLE_CALLBACK || '/api/auth/google/callback'
}, async (accessToken, refreshToken, profile, cb) => {
  // minimal: find or create user by google id (we store email)
  try{
    const email = profile.emails && profile.emails[0] && profile.emails[0].value;
    let user = await db('users').where({email}).first();
    if(!user){
      const [id] = await db('users').insert({name: profile.displayName || profile.username, email, password_hash: 'oauth', avatar: profile.photos && profile.photos[0] && profile.photos[0].value});
      user = {id, name: profile.displayName, email};
    }
    return cb(null, user);
  }catch(err){ return cb(err); }
}));

router.get('/google', passport.authenticate('google', { scope: ['profile','email'] }));

router.get('/google/callback', passport.authenticate('google', { failureRedirect: '/login' }), (req,res)=>{
  // issue JWT and redirect back to client with token in fragment (client should extract)
  const token = jwt.sign({id:req.user.id, name:req.user.name, email:req.user.email}, SECRET, {expiresIn:'7d'});
  res.redirect(process.env.CLIENT_REDIRECT || `/#token=${token}`);
});

router.post('/register', async (req,res)=>{
  const {name,email,password,crew,country} = req.body;
  if(!name||!email||!password) return res.status(400).json({error:'missing fields'});
  const hash = await bcrypt.hash(password, 10);
  try{
    const [id] = await db('users').insert({name,email,password_hash:hash,crew,country});
    const token = jwt.sign({id,name,email}, SECRET, {expiresIn:'7d'});
    res.json({token});
  }catch(e){ res.status(500).json({error:e.message}); }
});

router.post('/login', async (req,res)=>{
  const {email,password} = req.body;
  if(!email||!password) return res.status(400).json({error:'missing'});
  const user = await db('users').where({email}).first();
  if(!user) return res.status(401).json({error:'invalid'});
  const ok = await bcrypt.compare(password, user.password_hash);
  if(!ok) return res.status(401).json({error:'invalid'});
  const token = jwt.sign({id:user.id,name:user.name,email:user.email}, SECRET, {expiresIn:'7d'});
  res.json({token});
});

module.exports = router;
