import mqtt from 'mqtt';
import { supabase } from './db.js';

const MQTT_BROKER = 'mqtt://broker.hivemq.com';
const TOPIC = 'iot/device/+/telemetry';

const client = mqtt.connect(MQTT_BROKER);

client.on('connect', () => {
  console.log('MQTT connected');
  client.subscribe(TOPIC, (err) => {
    if (err) {
      console.error('MQTT subscribe error:', err.message);
    } else {
      console.log(`Subscribed to topic: ${TOPIC}`);
    }
  });
});

client.on('message', async (topic, message) => {
  try {
    const payload = JSON.parse(message.toString());
    const { device_id, temperature, humidity } = payload;


    if (!device_id) {
      console.warn('Ignored MQTT message without device_id:', payload);
      return;
    }

    const now = new Date().toISOString();

    const { data: device, error: deviceError } = await supabase
      .from('devices')
      .upsert(
        {
          device_id,
          device_name: device_id,
          device_type: 'sensor',
          location: 'unknown',
          last_seen: now,
          status: 'online'
        },
        { onConflict: ['device_id'] }
      )
      .select()
      .single();

    if (deviceError) {
      console.error('Device upsert failed:', deviceError.message);
      return;
    }

    const { error: telemetryError } = await supabase
      .from('telemetry')
      .insert({
        device_id,
        temperature,
        humidity,
        timestamp: now
      });

    if (telemetryError) {
      console.error('Telemetry insert failed:', telemetryError.message);
      return;
    }

    console.log(`Telemetry processed for ${device_id}`);

  } catch (err) {
    console.error('MQTT processing error:', err.message);
  }
});
