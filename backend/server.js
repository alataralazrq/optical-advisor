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
    inventoryConnected: false
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log('Optical Advisor server is running');
});
