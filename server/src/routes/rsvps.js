const express = require('express');
const router = express.Router();
const db = require('../db');
const { requireAuth } = require('../middleware/auth');

router.post('/:listingId', requireAuth, async (req,res)=>{
  const listingId = req.params.listingId;
  try{
    await db('rsvps').insert({listing_id: listingId, user_id: req.user.id});
    res.json({ok:true});
  }catch(e){ res.status(500).json({error:e.message}); }
});

router.get('/:listingId', async (req,res)=>{
  const listingId = req.params.listingId;
  const rows = await db('rsvps').where({listing_id: listingId}).join('users','rsvps.user_id','users.id').select('users.id','users.name');
  res.json(rows);
});

module.exports = router;
