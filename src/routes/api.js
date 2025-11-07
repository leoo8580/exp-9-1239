const express = require('express');
const router = express.Router();
const Record = require('../models/Record');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'replace_this_with_a_strong_secret';

// records routes (public)
router.get('/records', async (req, res) => {
  try{
    const records = await Record.find().sort({ createdAt: -1 });
    res.json(records);
  }catch(err){ res.status(500).json({ error: err.message }); }
});

router.post('/records', async (req, res) => {
  try{
    const { name, college, role, year } = req.body;
    const record = new Record({ name, college, role, year });
    await record.save();
    res.status(201).json(record);
  }catch(err){ res.status(400).json({ error: err.message }); }
});

router.delete('/records/:id', async (req, res) => {
  try{
    const { id } = req.params;
    const deleted = await Record.findByIdAndDelete(id);
    if(!deleted) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  }catch(err){ res.status(400).json({ error: err.message }); }
});

// protected dashboard example
router.get('/dashboard', async (req, res) => {
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({ error: 'Missing authorization header' });
  const token = auth.split(' ')[1];
  try{
    const payload = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(payload.id).select('-password');
    if(!user) return res.status(401).json({ error: 'Invalid token' });
    res.json({ message: 'Welcome to your dashboard', user });
  }catch(err){
    res.status(401).json({ error: 'Invalid token' });
  }
});

module.exports = router;
