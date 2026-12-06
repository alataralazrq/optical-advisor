
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({
  origin: 'https://optical-advisor.onrender.com'
}));

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Optical Advisor',
    branch: 'Granada',
    apiKeyConfigured: Boolean(process.env.DAFTRA_API_KEY)
  });
});

app.get('/test-daftra', async (req, res) => {
  try {
    const key = process.env.DAFTRA_API_KEY;
    const base = process.env.DAFTRA_BASE_URL;

    if (!key || !base) {
      return res.status(500).json({
        connected: false,
        message: 'Missing configuration'
      });
    }

    const response = await fetch(
      base.replace(/\/+$/, '') +
      '/api2/products/?limit=1&page=1',
      {
        headers: {
          apikey: key,
          Accept: 'application/json'
        },
        redirect: 'error',
        signal: AbortSignal.timeout(20000)
      }
    );

    if (!response.ok) {
      return res.status(502).json({
        connected: false,
        daftraStatus: response.status
      });
    }

    const data = await response.json();
    const connected = Array.isArray(data.data);

    res.json({
      connected,
      daftraStatus: response.status,

productsReceived: connected ? data.data.length : 0,
productFields: connected && data.data.length
  ? Object.keys(data.data[0])
  : [],
nestedProductFields: connected && data.data[0]?.Product
  ? Object.keys(data.data[0].Product)
  : []
    });

  } catch (error) {
    res.status(502).json({
      connected: false,
      message: 'Connection test failed'
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log('Optical Advisor API is running');
});
