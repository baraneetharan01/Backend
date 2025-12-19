const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// wire routes (controllers use models which read from public/data)
const productsRoutes = require('./routes/products');
const categoriesRoutes = require('./routes/categories');

app.use('/api/products', productsRoutes);
app.use('/api/categories', categoriesRoutes);

app.get('/', (req, res) => res.send('MERN project backend running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend listening on port ${PORT}`));

module.exports = app;
