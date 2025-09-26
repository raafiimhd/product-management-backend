const express = require('express');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const { port } = require('./config/env');

const authRoutes = require('./src/routes/auth.routes');

const categoryRoutes = require('./src/routes/category.routes');

const productRoutes = require('./src/routes/product.routes');
const wishlistRoutes = require('./src/routes/wishlist.routes');

const app = express();
app.use(express.json());

connectDB();


app.use('/api/auth', authRoutes);

app.use('/api/categories', categoryRoutes);

app.use('/api/products', productRoutes);
app.use('/api/wishlist', wishlistRoutes);


app.get('/', (req, res) => {
  res.send('Product Management API');
});

module.exports = app;