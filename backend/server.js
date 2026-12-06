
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

const firstProduct = records[0]?.Product || records[0] || {};
const ps = firstProduct.ProductStock;
const balance = firstProduct.product_store_balance;

return res.json({
  connected: true,
  recordCount: records.length,
  productStockType: Array.isArray(ps) ? 'array' : typeof ps,
  productStockKeys:
    ps && typeof ps === 'object' ? Object.keys(ps) : [],
  productStoreBalanceType: typeof balance,
  productStoreBalanceKeys:
    balance && typeof balance === 'object'
      ? Object.keys(balance)
      : []
});

    const products = records
      .map(record => {
        const p = record.Product || record;

        const stock = (p.ProductStock || [])
          .filter(s => String(s.store_id) === String(STORE))
          .reduce(
            (sum, s) => sum + Number(s.balance || 0),
            0
          );

        return {
          id: p.id,
          name: p.name,
          code: p.product_code,
          price: p.unit_price,
          category: p.ProductCategory?.map(c => c.name) || [],
          stock
        };
      })
      .filter(p => Number(p.stock) > 0);

    res.json({
      connected: true,
      branch: 'Granada',
      storeId: STORE,
      productsReturned: products.length,
      products
    });

  } catch (error) {
    console.error('Granada inventory error:', error.message);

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
