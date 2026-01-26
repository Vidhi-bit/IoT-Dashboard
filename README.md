🚀 Live Demo

Frontend (Dashboard): 👉 https://iot-dashboard-liart.vercel.app/

Backend API: 👉https://iot-dashboard-backend-7swq.onrender.com/

🔗 Live API Endpoints

The backend is deployed on Render and exposes the following public APIs for data access:

📡 Devices API
Returns the list of registered IoT devices along with their current status.

GET https://iot-dashboard-backend-7swq.onrender.com/api/devices

Response includes:

device_id

device_name

status (online/offline)

last_seen


📈 Latest Telemetry API
Returns the most recent telemetry data published by devices.

GET https://iot-dashboard-backend-7swq.onrender.com/api/telemetry/latest

Response includes:

device_id

temperature

humidity

timestamp

⚠️ No local setup required for evaluation. Live data is auto-generated in the cloud.



🧠 System Architecture
┌────────────────┐
│ MQTT Publisher │  (Railway Worker – always running)
│  (Simulated IoT│
│   Devices)     │
└───────┬────────┘
        │ MQTT (HiveMQ)
        ▼
┌────────────────┐
│ Backend API    │  (Render)
│ - MQTT Sub     │
│ - Data Storage│
│ - Device State│
└───────┬────────┘
        │ REST APIs
        ▼
┌────────────────┐
│ Frontend UI    │  (Vercel)
│ - Live Charts  │
│ - Device Status│
│ - Export CSV   │
└────────────────┘

🔄 How Data Flows

Railway Worker runs a background MQTT publisher (publisher.js)

Publishes telemetry every 5 seconds:

temperature

humidity

timestamp

Backend (Render) subscribes to MQTT topics

Data is stored and device last_seen is updated

Frontend (Vercel) fetches data via APIs and renders:

live device status (online/offline)

charts

telemetry table

🟢 Device Online / Offline Logic

A device is marked ONLINE if data is received recently

Automatically marked OFFLINE if no telemetry is received within the timeout window

This mimics real-world IoT behavior

⚙️ Tech Stack
Frontend

React (Vite)

Recharts

Axios

Deployed on Vercel

Backend

Node.js

Express

MQTT.js

PostgreSQL / Supabase (if applicable)

Deployed on Render

MQTT

Public broker: HiveMQ

Topic format:

iot/device/{device_id}/telemetry

Device Simulation

Node.js MQTT publisher

Runs as a Railway Worker

Fully automated (no manual trigger)

🤖 Automated IoT Simulation (Key Feature)

The MQTT publisher runs continuously in the cloud using Railway Workers.

✔ No evaluator setup
✔ No local scripts
✔ Always-on data
✔ Realistic IoT simulation

This ensures the dashboard always displays live data during evaluation.

📁 Project Structure
iot-dashboard/
├── backend/
│   ├── server.js              # Express server + MQTT subscriber
│   ├── api.js                 # REST API routes
│   ├── db.js                  # Database / Supabase connection
│   ├── mqtt.js                # MQTT client configuration
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── services/
│   │   │   └── api.js         # Axios API client
│   │   ├── App.jsx            # Main dashboard UI
│   │   ├── main.jsx           # App bootstrap
│   │   ├── App.css
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── README.md
│
├── mqtt-publisher/
│   ├── publisher.js           # Simulated IoT device (MQTT publisher)
│   ├── package.json
│   └── README.md
│
├── .github/
│   └── workflows/
│       └── mqtt-publisher.yml # CI / automation (optional)
│
├── .gitignore
└── README.md                  # Project overview & architecture

🧪 Evaluation Notes

Open the frontend URL

Observe live telemetry updating automatically

No local setup required

No credentials required

Designed for scalability (multiple devices supported)

🔮 Future Enhancements

Multiple simulated devices

Device grouping & filtering

Alerting on threshold breach

Role-based authentication

Historical analytics

👩‍💻 Author

Vidhi Chauhan
Final-year Computer Science student
Focused on scalable systems, IoT, and full-stack development
