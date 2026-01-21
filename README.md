📌 Overview
Unified IoT Dashboard is a full-stack, real-time IoT monitoring system that demonstrates end-to-end data flow from IoT devices to a modern web dashboard.

The system ingests telemetry via MQTT, processes it in a Node.js backend, stores it in Supabase (PostgreSQL), and visualizes it using React with charts, filters, exports, and theme support.

✨ Key Features

🔌 IoT & Backend
MQTT-based telemetry ingestion
Automatic device registration
Online / Offline device status tracking
Heartbeat-based last seen logic
REST APIs for devices & telemetry
Scalable, modular backend structure

📊 Frontend Dashboard
Live telemetry updates (polling)
Device cards with status indicators
Search & filter by device ID
Date range selector (historical data)
Interactive charts (Temperature & Humidity)
Click device → view only its data
CSV export of telemetry
Dark / Light theme toggle
Smooth UI animations
Responsive full-screen layout

🧱 Tech Stack

Frontend

React (Vite)
Recharts
Framer Motion

Backend
Node.js
Express.js
MQTT.js

Database
Supabase (PostgreSQL)

Messaging
MQTT (HiveMQ Public Broker)

📂 Project Structure
IoT-Dashboard/
│
├── backend/
│   ├── server.js
│   ├── mqttClient.js
│   ├── db.js
│   └── routes/
│       ├── devices.js
│       └── telemetry.js
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   └── package.json
│
├── mqtt-publisher/
│   ├── publisher.js
│   └── package.json
│
└── README.md

🏗️ Architecture Flow
MQTT Publisher
      ↓
MQTT Broker (HiveMQ)
      ↓
Node.js Backend
      ↓
Supabase (PostgreSQL)
      ↓
REST APIs
      ↓
React Dashboard

⚙️ Setup Instructions
1️⃣ Clone the Repository
git clone <repository-url>
cd IoT-Dashboard

2️⃣ Backend Setup
cd backend
npm install
node server.js

Backend runs on:
http://localhost:4000

3️⃣ Database (Supabase)

Create the following tables:

devices
id (uuid, primary key)
device_id (text)
device_name (text)
device_type (text)
location (text)
last_seen (timestamp)
status (text)
created_at (timestamp)

telemetry
id (uuid)
device_ref (uuid)
device_id (text)
temperature (float)
humidity (float)
timestamp (timestamp)

4️⃣ MQTT Publisher (Simulator)
cd mqtt-publisher
npm install
node publisher.js


Publishes simulated telemetry every few seconds.

5️⃣ Frontend Setup
cd frontend
npm install
npm run dev


Frontend runs on:
http://localhost:5173

🔗 API Endpoints
Devices
GET /api/devices

Latest Telemetry
GET /api/telemetry/latest

📤 CSV Export
Apply filters (device / date)
Click Export CSV
Downloads telemetry instantly

🎯 Why This Project Stands Out
Demonstrates end-to-end IoT data flow
Uses real protocols (MQTT)
Implements device lifecycle management
Includes production-style dashboard features
Clean, scalable architecture
Evaluation-ready & industry-relevant

🚀 Future Enhancements
WebSocket real-time streaming
Authentication & roles
Alerts & thresholds
Map-based device visualization
Cloud deployment (AWS / GCP)

👤 Author
Vidhi Chauhan
Computer Science Engineering
Full-Stack | IoT | Cloud | UX