import axios from 'axios';

const API_BASE = ' https://iot-dashboard-backend-7swq.onrender.com/api';

export const getDevices = async () =>
  (await axios.get(`${API_BASE}/devices`)).data;

export const getTelemetry = async () =>
  (await axios.get(`${API_BASE}/telemetry/latest`)).data;
