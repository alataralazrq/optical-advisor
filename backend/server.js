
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

let cache = null;
let cacheTime = 0;
let pending = null;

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

    if (!records.length) {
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

    if (!added) {
      throw new Error('Pagination repeated');
    }

    if (records.length < 100) {
      return [...allProducts.values()];
    }
  }

  throw new Error('Pagination limit reached');
}

function normalizeStock(value) {
  if (Array.isArray(value)) return value;

  if (value && typeof value === 'object') {
    if ('store_id' in value) return [value];
    return Object.values(value);
  }

  return [];
}

function classify(name) {
  const n = name.toLowerCase().trim();

  if (/\b(lens|lenses|power|plano|daily|monthly|solution)\b/i.test(n)) {
    return null;
  }

  if (/عدس|محلول|هدية/.test(n)) return null;

  if (/\bkids\b/i.test(n)) return 'kids';
  if (/\bsun\b/i.test(n)) return 'sun';
  if (/\breading\b/i.test(n)) return 'reading';
  if (/\bopt\b/i.test(n)) return 'optical';
  if (/\bsport\b/i.test(n)) return 'sport';

  return null;
}

const categoryNames = {
  optical: 'إطارات طبية',
  sun: 'نظارات شمسية',
  kids: 'نظارات أطفال',
  reading: 'نظارات قراءة',
  sport: 'نظارات رياضية'
};

async function buildCatalog() {
  const records = await getProducts();
  const products = [];

  for (const p of records) {
    const name = String(p.name || '').trim();
    const category = classify(name);
    const price = Number(p.unit_price);

    if (!category) continue;
    if (!Number.isFinite(price) || price <= 0) continue;

    if (
      p.deactivate === true ||
      String(p.deactivate) === '1'
    ) continue;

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

    if (stock <= 0) continue;

    products.push({
      id: String(p.id),
      name,
      code: p.product_code,
      price,
      currency: 'SAR',
      category,
      categoryName: categoryNames[category],
      available: true
    });
  }

  return products;
}

async function getCatalog() {
  if (cache && Date.now() - cacheTime < 60000) {
    return cache;
  }

  if (!pending) {
    pending = buildCatalog()
      .then(products => {
        cache = products;
        cacheTime = Date.now();
        return products;
      })
      .finally(() => {
        pending = null;
      });
  }

  return pending;
}

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Optical Advisor',
    branch: 'Granada'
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

    const products = await getCatalog();

    const categories = Object.keys(categoryNames)
      .map(key => ({
        id: key,
        name: categoryNames[key],
        count: products.filter(
          p => p.category === key
        ).length
      }));

    const category = req.query.category;

    const selected = category
      ? products.filter(p => p.category === category)
      : products;

    res.json({
      connected: true,
      branch: 'Granada',
      branchName: 'غرناطة',
      productsAvailable: selected.length,
      categories,
      products: selected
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
