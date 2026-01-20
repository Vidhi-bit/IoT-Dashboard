import express from 'express';
import { supabase } from '../db.js';

const router = express.Router();

// Get latest telemetry
router.get('/latest', async (req, res) => {
  const { data, error } = await supabase
    .from('telemetry')
    .select('*')
    .order('timestamp', { ascending: false })
    .limit(20);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

// Get telemetry by device
router.get('/device/:deviceId', async (req, res) => {
  const { deviceId } = req.params;

  const { data, error } = await supabase
    .from('telemetry')
    .select('*')
    .eq('device_id', deviceId)
    .order('timestamp', { ascending: false })
    .limit(20);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

// 🚨 THIS LINE IS CRITICAL
export default router;
