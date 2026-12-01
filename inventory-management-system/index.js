const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json()); 

mongoose.connect('mongodb://127.0.0.1:27017/inventoryDB')
  .then(() => console.log('MongoDB Connected successfully'))
  .catch((err) => console.log('DB Error:', err));

const inventorySchema = new mongoose.Schema({
  productId: String,
  productName: String,
  supplierName: String,
  unitPrice: Number,
  stockQuantity: Number
});

const Inventory = mongoose.model('Inventory', inventorySchema);

app.post('/api/inventory', async (req, res) => {
  try {
    const newProduct = new Inventory(req.body);
    const savedProduct = await newProduct.save();
    res.status(201).json({
      message: 'Product added successfully',
      data: savedProduct
    });
  } catch (error) {
    res.status(500).json({ message: 'Error saving product', error });
  }
});

app.get('/api/inventory', async (req, res) => {
  try {
    const products = await Inventory.find();
    res.status(200).json({
      message: 'All products fetched',
      data: products
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products', error });
  }
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});