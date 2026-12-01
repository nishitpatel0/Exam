const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      required: [true, 'Product ID is required'],
      unique: true,
      trim: true
    },
    productName: {
      type: String,
      required: [true, 'Product Name is required'],
      trim: true
    },
    supplierName: {
      type: String,
      required: [true, 'Supplier Name is required'],
      trim: true
    },
    unitPrice: {
      type: Number,
      required: [true, 'Unit Price is required'],
      min: [0, 'Unit Price cannot be negative']
    },
    stockQuantity: {
      type: Number,
      required: [true, 'Stock Quantity is required'],
      min: [0, 'Stock Quantity cannot be negative']
    }
  },
  {
    timestamps: true
  }
);

const Inventory = mongoose.model('Inventory', inventorySchema);

module.exports = Inventory;