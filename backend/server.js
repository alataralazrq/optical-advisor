
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({
  origin: 'https://optical-advisor.onrender.com'
}));

app.use(express.json());

const BASE = process.env.DAFTRA_BASE_URL;
const KEY = process.env.DAFTRA_API_KEY;
const BRANCH = '1';
const STORE = '1';

async function getProducts() {
  const allProducts = new Map();

  for (let page = 1; page <= 50; page++) {
    const url =
      `${BASE.replace(/\/+$/, '')}/api2/products/` +
      `?limit=100&page=${page}&request_branch_id=${BRANCH}`;

    const response = await fetch(url, {
      headers: {
        apikey: KEY,
        Accept: 'application/json'
      },
      redirect: 'error',
      signal: AbortSignal.timeout(20000)
    });

    if (!response.ok) {
      throw new Error(`Daftra status: ${response.status}`);
    }

    const result = await response.json();

    if (!Array.isArray(result.data)) {
      throw new Error('Invalid product response');
    }

    const records = result.data;

    if (records.length === 0) {
      return [...allProducts.values()];
    }

    let added = 0;

    for (const record of records) {
      const p = record.Product || record;

      if (p.id && !allProducts.has(String(p.id))) {
        allProducts.set(String(p.id), p);
        added++;
      }
    }

    if (added === 0) {
      throw new Error('Pagination repeated');
    }

    if (records.length < 100) {
      return [...allProducts.values()];
    }
  }

  throw new Error('Pagination limit reached');
}

function normalizeStock(value) {
  if (Array.isArray(value)) {
    return value;
  }

  if (value && typeof value === 'object') {
    if ('store_id' in value) {
      return [value];
    }

    return Object.values(value);
  }

  return [];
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

    const products = records
      .map(p => {
        const stock = normalizeStock(p.ProductStock)
          .filter(s =>
            s &&
            String(s.store_id) === STORE &&
            String(s.branch_id) === BRANCH
          )
          .reduce((sum, s) => {
            const balance = Number(s.balance);
            return sum +
              (Number.isFinite(balance) ? balance : 0);
          }, 0);

        return {
          id: p.id,
          name: String(p.name || '').trim(),
          code: p.product_code,
          price: p.unit_price,
          stock
        };
      })
      .filter(p => p.stock > 0);

    res.json({
      connected: true,
      branch: 'Granada',
      storeId: STORE,
      totalScanned: records.length,
      productsAvailable: products.length,
      products
    });

  } catch (error) {
    console.error('Inventory error:', error.message);

    res.status(502).json({
      connected: false,
      message: 'Inventory retrieval failed'
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log('Optical Advisor API is running');
});
