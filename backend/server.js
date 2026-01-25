import dotenv from 'dotenv';
dotenv.config(); 

import express from 'express';
import cors from 'cors';
import './mqttClient.js';
import telemetryRoutes from './routes/telemetry.js';
import deviceRoutes from './routes/devices.js';
import { supabase } from './db.js'; 

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use('/api/telemetry', telemetryRoutes);
app.use('/api/devices', deviceRoutes);

app.get('/', (req, res) => {
  res.send('IoT Backend is running');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});

// Check device status every 30 seconds
setInterval(async () => {
    try {
      const OFFLINE_THRESHOLD_SECONDS = 30;
      const cutoffTime = new Date(
        Date.now() - OFFLINE_THRESHOLD_SECONDS * 1000
      ).toISOString();
  
      const { data, error } = await supabase
        .from('devices')
        .update({ status: 'offline' })
        .eq('status', 'online')        
        .lt('last_seen', cutoffTime);    
  
      if (!error && data?.length) {
        console.log(`Marked ${data.length} device(s) offline`);
      }
    } catch (err) {
      console.error('Offline checker error:', err.message);
    }
  }, 30000);