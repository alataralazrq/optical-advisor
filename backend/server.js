
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({
  origin: 'https://optical-advisor.onrender.com'
}));

app.use(express.json());

const BASE = process.env.DAFTRA_BASE_URL;
const KEY = process.env.DAFTRA_API_KEY;
const BRANCH = process.env.DAFTRA_BRANCH_ID || '1';
const STORE = process.env.DAFTRA_STORE_ID || '1';

async function getProducts() {
  const response = await fetch(
    `${BASE}/api2/products/?limit=100&page=1&request_branch_id=${BRANCH}`,
    {
      headers: {
        apikey: KEY,
        Accept: 'application/json'
      },
      redirect: 'error',
      signal: AbortSignal.timeout(20000)
    }
  );

  if (!response.ok) {
    throw new Error(`Daftra status: ${response.status}`);
  }

  const result = await response.json();
  return result.data || [];
}

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Optical Advisor',
    branch: 'Granada',
    apiKeyConfigured: Boolean(KEY)
  });
});

app.get('/granada-stock', async (req, res) => {
  try {
    if (!BASE || !KEY) {
      return res.status(500).json({
        connected: false,
        message: 'Missing configuration'
      });
    }

    const records = await getProducts();

    const firstProduct =
      records[0]?.Product || records[0] || {};

    const ps = firstProduct.ProductStock;
    const balance = firstProduct.product_store_balance;

    res.json({
      connected: true,
      branch: 'Granada',
      storeId: STORE,
      recordCount: records.length,

      firstProduct: {
        id: firstProduct.id,
        name: firstProduct.name,
        code: firstProduct.product_code
      },

      productStockType:
        Array.isArray(ps) ? 'array' : typeof ps,

      productStockKeys:
        Array.isArray(ps) && ps.length
          ? Object.keys(ps[0])
          : [],

      productStockSample:
        Array.isArray(ps)
          ? ps.slice(0, 2)
          : ps ?? null,

      productStoreBalance: balance

    });

  } catch (error) {
    console.error(
      'Granada inventory error:',
      error.message
    );

    res.status(502).json({
      connected: false,
      message: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log('Optical Advisor API is running');
});
