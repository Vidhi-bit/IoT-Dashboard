import mqtt from 'mqtt';

const client = mqtt.connect('mqtt://broker.hivemq.com');

const DEVICE_ID = 'sensor_01';

setInterval(() => {
  const payload = {
    device_id: DEVICE_ID,
    temperature: +(25 + Math.random() * 5).toFixed(2),
    humidity: +(50 + Math.random() * 10).toFixed(2),
    timestamp: new Date().toISOString()
  };

  client.publish(
    `iot/device/${DEVICE_ID}/telemetry`,
    JSON.stringify(payload)
  );

  console.log('Published:', payload);
}, 5000);
