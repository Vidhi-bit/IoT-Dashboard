import axios from 'axios';

const API_BASE = 'http://localhost:4000/api';

export const getDevices = async () =>
  (await axios.get(`${API_BASE}/devices`)).data;

export const getTelemetry = async () =>
  (await axios.get(`${API_BASE}/telemetry/latest`)).data;
