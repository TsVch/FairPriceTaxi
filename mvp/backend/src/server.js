const crypto = require('crypto');
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

const tariffs = {
  economy: { S: 80, rd: 12, rt: 11 },
  comfort: { S: 120, rd: 17, rt: 15 },
  business: { S: 200, rd: 26, rt: 23 },
};

let adminSettings = { speedMultiplier: 1, ktodOverride: null };
const orders = [];

const addressPool = [
  'Moscow Oblast, Khimki, Lenina 1',
  'Moscow Oblast, Balashikha, Sovetskaya 12',
  'Moscow Oblast, Mytishchi, Mira 5',
  'Moscow Oblast, Podolsk, Kirova 8',
  'Moscow Oblast, Odintsovo, Molodezhnaya 3',
];

function getKtod(now = new Date()) {
  if (adminSettings.ktodOverride) return adminSettings.ktodOverride;
  const day = now.getDay();
  const hour = now.getHours();
  const isWeekend = day === 0 || day === 6;
  const isNight = hour < 7 || hour >= 22;
  if (!isWeekend && !isNight) return 1.0;
  if (!isWeekend && isNight) return 1.5;
  if (isWeekend && !isNight) return 1.5;
  return 2.0;
}

function estimateFare({ distanceKm, durationMin, tariff }) {
  const t = tariffs[tariff];
  const ktod = getKtod();
  const total = t.S + distanceKm * t.rd + durationMin * t.rt * ktod;
  return { fare: Number(total.toFixed(2)), ktod, ...t };
}

function nextStatus(status) {
  return {
    created: 'accepted',
    accepted: 'arrived',
    arrived: 'in_trip',
    in_trip: 'completed',
  }[status] || status;
}

app.get('/api/addresses', (req, res) => {
  const q = (req.query.q || '').toLowerCase();
  const items = addressPool.filter((a) => a.toLowerCase().includes(q)).slice(0, 5);
  res.json(items);
});

app.get('/api/orders', (req, res) => res.json(orders));

app.post('/api/estimate', (req, res) => {
  const { distanceKm, durationMin, tariff } = req.body;
  res.json(estimateFare({ distanceKm, durationMin, tariff }));
});

app.post('/api/orders', (req, res) => {
  const id = crypto.randomUUID();
  const order = {
    id,
    ...req.body,
    status: 'created',
    createdAt: new Date().toISOString(),
    distanceReal: 0,
    durationReal: 0,
    fareReal: 0,
  };
  orders.unshift(order);
  io.emit('order_created', order);
  res.status(201).json(order);
});

app.post('/api/orders/:id/status', (req, res) => {
  const order = orders.find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Not found' });
  order.status = req.body.status || nextStatus(order.status);
  io.emit('order_status_changed', order);
  res.json(order);
});

app.post('/api/orders/:id/tick', (req, res) => {
  const order = orders.find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Not found' });
  const speed = Math.min(Math.max(adminSettings.speedMultiplier, 1), 5);
  order.distanceReal += 0.4 * speed;
  order.durationReal += 1;
  order.fareReal = estimateFare({ distanceKm: order.distanceReal, durationMin: order.durationReal, tariff: order.tariff }).fare;
  io.emit('trip_update', order);
  res.json(order);
});

app.get('/api/admin/settings', (req, res) => res.json({ tariffs, ...adminSettings }));

app.put('/api/admin/settings', (req, res) => {
  const { speedMultiplier, ktodOverride, tariffs: newTariffs } = req.body;
  if (speedMultiplier) adminSettings.speedMultiplier = Number(speedMultiplier);
  adminSettings.ktodOverride = ktodOverride === null ? null : Number(ktodOverride);
  if (newTariffs) Object.assign(tariffs, newTariffs);
  io.emit('admin_settings_changed', { tariffs, ...adminSettings });
  res.json({ tariffs, ...adminSettings });
});

io.on('connection', (socket) => {
  socket.emit('snapshot', { orders, tariffs, adminSettings });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Backend on http://localhost:${PORT}`));
