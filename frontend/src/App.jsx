import { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';



const themes = {
  dark: {
    bg: '#121212',
    card: '#1e1e1e',
    text: '#ffffff',
    muted: '#aaaaaa',
    table: '#1e1e1e',
    grid: '#2a2a2a',
    tooltipBg: '#1e1e1e',
    tooltipBorder: '#333'
  },
  light: {
    bg: '#f4f6f8',
    card: '#ffffff',
    text: '#111111',
    muted: '#555555',
    table: '#ffffff',
    grid: '#dddddd',
    tooltipBg: '#ffffff',
    tooltipBorder: '#cccccc'
  }
};

export default function App() {
  const [telemetry, setTelemetry] = useState([]);
  const [devices, setDevices] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [theme, setTheme] = useState('dark');

  const t = themes[theme];

  

  const validDevices = devices.filter(d => d.device_id);
  const onlineCount = validDevices.filter(d => d.status === 'online').length;

  useEffect(() => {
    fetchData();
    const i = setInterval(fetchData, 5000);
    return () => clearInterval(i);
  }, []);

  const fetchData = async () => {
    const t = await fetch('https://iot-dashboard-backend-7swq.onrender.com/api/telemetry/latest').then(r => r.json());
    const d = await fetch('https://iot-dashboard-backend-7swq.onrender.com/api/devices').then(r => r.json());
    setTelemetry(t);
    setDevices(d);
  };

  const filteredTelemetry = telemetry.filter(
    t =>
      t.device_id &&
      t.device_id.toLowerCase().includes(search.toLowerCase())
  );

  const filteredByDevice = selectedDevice
    ? filteredTelemetry.filter(t => t.device_id === selectedDevice)
    : filteredTelemetry;

  const filteredByDate = filteredByDevice.filter(t => {
    if (!dateRange.from || !dateRange.to) return true;
    return (
      new Date(t.timestamp) >= new Date(dateRange.from) &&
      new Date(t.timestamp) <= new Date(dateRange.to)
    );
  });

  const exportCSV = () => {
    const csv = [
      ['device_id', 'temperature', 'humidity', 'timestamp'],
      ...filteredByDate.map(r => [
        r.device_id,
        r.temperature,
        r.humidity,
        r.timestamp
      ])
    ];
    const blob = new Blob([csv.map(r => r.join(',')).join('\n')], {
      type: 'text/csv'
    });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'telemetry.csv';
    a.click();
  };



  return (
    <div style={{ ...container, background: t.bg, color: t.text }}>
      <div style={content}>

        {/* HEADER */}
        <div style={header}>
          <h1>Unified IoT Dashboard</h1>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            style={themeBtn}
          >
            {theme === 'dark' ? '☀ Light' : '🌙 Dark'}
          </button>
        </div>

        {/* STATS */}
        <div style={statsRow}>
          <StatCard title="Total Devices" value={validDevices.length} t={t} />
          <StatCard title="Online Devices" value={onlineCount} t={t} />
          <StatCard
            title="Offline Devices"
            value={validDevices.length - onlineCount}
            t={t}
          />
        </div>

        {/* SEARCH */}
        <div style={searchRow}>
          <input
            placeholder="Search by device id..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ ...searchBox, background: t.card, color: t.text }}
          />
        </div>

        {/* DEVICES */}
        <h2>Devices</h2>
        <div style={deviceGrid}>
          {validDevices.map(d => (
            <DeviceCard
              key={d.id}
              device={d}
              active={selectedDevice === d.device_id}
              onClick={() => setSelectedDevice(d.device_id)}
              t={t}
            />
          ))}
        </div>

        {/* TABLE */}
        <h2>Latest Telemetry</h2>
        <div style={filterRow}>
          <input
            type="datetime-local"
            onChange={e =>
              setDateRange({ ...dateRange, from: e.target.value })
            }
          />
          <input
            type="datetime-local"
            onChange={e =>
              setDateRange({ ...dateRange, to: e.target.value })
            }
          />
          <button onClick={() => setDateRange({ from: '', to: '' })}>
            Reset
          </button>
          <button onClick={exportCSV} style={exportBtn}>
            Export CSV
          </button>
        </div>

        <table style={{ ...table, background: t.table, color: t.text }}>
          <thead>
            <tr>
            <th style={th}>Device</th>
            <th style={th}>Temperature (°C)</th>
            <th style={th}>Humidity (%)</th>
            <th style={th}>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {filteredByDate.map((r, i) => (
              <tr key={i}>
                 <td style={td}>{r.device_id}</td>
                 <td style={td}>{r.temperature}</td>
                 <td style={td}>{r.humidity}</td>
                 <td style={td}>{r.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* CHARTS */}
        <h2>Telemetry Trends</h2>
        <div style={chartGrid}>
          <Chart
            title="Temperature (°C)"
            data={filteredByDate}
            dataKey="temperature"
            color="#ff9800"
            t={t}
          />
          <Chart
            title="Humidity (%)"
            data={filteredByDate}
            dataKey="humidity"
            color="#03a9f4"
            t={t}
          />
        </div>

      </div>
    </div>
  );
}



const StatCard = ({ title, value, t }) => (
  <div style={{ ...card, background: t.card }}>
    <p style={{ color: t.muted }}>{title}</p>
    <h2>{value}</h2>
  </div>
);

const DeviceCard = ({ device, onClick, active, t }) => (
  <div
    onClick={onClick}
    style={{
      ...card,
      background: t.card,
      border: active ? '2px solid #03a9f4' : 'none',
      cursor: 'pointer'
    }}
  >
    <h3>{device.device_name}</h3>
    <span style={{ color: device.status === 'online' ? '#4caf50' : '#f44336' }}>
      ● {device.status}
    </span>
    <p style={{ color: t.muted }}>Last seen</p>
    <small>{device.last_seen}</small>
  </div>
);

const Chart = ({ title, data, dataKey, color, t }) => (
  <div style={{ ...card, background: t.card }}>
    <h3>{title}</h3>
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data}>
        <CartesianGrid stroke={t.grid} />
        <XAxis dataKey="timestamp" hide />
        <YAxis stroke={t.muted} />
        <Tooltip
          contentStyle={{
            background: t.tooltipBg,
            border: `1px solid ${t.tooltipBorder}`,
            color: t.text
          }}
        />
        <Line
          type="monotone"
          dataKey={dataKey}
          stroke={color}
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);


const container = { minHeight: '100vh', width: '100vw' };
const content = { maxWidth: 1400, margin: '0 auto', padding: 40 };

const header = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 30
};

const statsRow = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
  gap: 20,
  marginBottom: 30
};

const searchRow = { marginBottom: 40 };

const deviceGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))',
  gap: 20,
  marginBottom: 40
};

const chartGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit,minmax(400px,1fr))',
  gap: 20
};

const card = { padding: 20, borderRadius: 12 };

const searchBox = {
  padding: 12,
  width: 320,
  borderRadius: 8,
  border: 'none'
};

const filterRow = {
  display: 'flex',
  gap: 10,
  marginBottom: 20
};

const exportBtn = {
  marginLeft: 'auto',
  padding: '8px 16px',
  background: '#03a9f4',
  border: 'none',
  borderRadius: 6,
  color: '#fff',
  cursor: 'pointer'
};

const table = {
  width: '100%',
  borderCollapse: 'collapse',
  tableLayout: 'fixed',
  marginBottom: 40
};

const th = {
  textAlign: 'left',
  padding: '12px 16px',
  borderBottom: '2px solid #ccc',
  fontWeight: 600
};

const td = {
  textAlign: 'left',
  padding: '12px 16px',
  borderBottom: '1px solid #e0e0e0'
};

const themeBtn = {
  padding: '8px 16px',
  borderRadius: 20,
  border: '1px solid #888',
  background: 'transparent',
  color: 'inherit',
  cursor: 'pointer'
};
