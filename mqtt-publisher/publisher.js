import mqtt from 'mqtt';

const client = mqtt.connect('mqtt://broker.hivemq.com');

const DEVICE_ID = 'sensor_01';
const INTERVAL_MS = 5000;
const RUN_TIME_MS = 60 * 1000; // 1 minute

client.on('connect', () => {
  console.log('Connected to MQTT broker');

  const interval = setInterval(() => {
    const payload = {
      device_id: DEVICE_ID,
      temperature: (25 + Math.random() * 5).toFixed(2),
      humidity: (50 + Math.random() * 10).toFixed(2),
      timestamp: new Date().toISOString()
    };

    client.publish(
      `iot/device/${DEVICE_ID}/telemetry`,
      JSON.stringify(payload)
    );

    console.log('Published:', payload);
  }, INTERVAL_MS);

  // ⏱ Stop after 1 minute (IMPORTANT)
  setTimeout(() => {
    clearInterval(interval);
    client.end();
    console.log('Publisher finished');
    process.exit(0);
  }, RUN_TIME_MS);
});
