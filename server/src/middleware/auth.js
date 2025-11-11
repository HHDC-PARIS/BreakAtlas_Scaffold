const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

function requireAuth(req,res,next){
  const h = req.headers.authorization;
  if(!h) return res.status(401).json({error:'missing token'});
  const parts = h.split(' ');
  if(parts.length !==2 || parts[0] !== 'Bearer') return res.status(401).json({error:'invalid auth header'});
  try{
    const payload = jwt.verify(parts[1], SECRET);
    req.user = payload; next();
  }catch(e){ res.status(401).json({error:'invalid token'}); }
}
module.exports = { requireAuth, SECRET };
