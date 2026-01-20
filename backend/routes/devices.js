import express from 'express';
import { supabase } from '../db.js';

const router = express.Router();

// Get all devices
router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('devices')
    .select('*');

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

export default router;
