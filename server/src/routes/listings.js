const express = require('express');
const router = express.Router();
const db = require('../db');
const { requireAuth } = require('../middleware/auth');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

// get listings with filters
router.get('/', async (req,res)=>{
  const {type,country,q} = req.query;
  let qdb = db('listings');
  if(type) qdb = qdb.where({type});
  if(country) qdb = qdb.where({country});
  if(q) qdb = qdb.where(function(){ this.where('title','like',`%${q}%`).orWhere('city','like',`%${q}%`).orWhere('venue','like',`%${q}%`) });
  const items = await qdb.select();
  res.json(items);
});

router.post('/', requireAuth, upload.array('photos',6), async (req,res)=>{
  const payload = req.body;
  payload.id = payload.id || 'EU-' + Date.now();
  payload.created_by = req.user.id;
  // handle uploaded files
  if(req.files && req.files.length){
    const urls = req.files.map(f=>`/uploads/${f.filename}`);
    payload.photos = JSON.stringify(urls);
  }else{
    payload.photos = payload.photos || '[]';
  }
  try{ await db('listings').insert(payload); res.json({ok:true, id: payload.id}); }
  catch(e){ res.status(500).json({error:e.message}); }
});

// serve uploaded files
router.get('/uploads/:file', (req,res)=>{
  const path = require('path');
  res.sendFile(path.join(__dirname, '..', '..', 'uploads', req.params.file));
});

module.exports = router;
