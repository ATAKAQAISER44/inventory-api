
const express = require('express');
const client = require('prom-client');
const { calculateRemainingStock } = require('./stock');

const app = express();
const PORT = 3000;

client.collectDefaultMetrics();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Inventory API is running' });
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body || {};
  try {
    const remaining = calculateRemainingStock(quantity, sold);
    res.json({ quantity, sold, remaining });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Inventory API running on port ${PORT}`);
});