const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  // ADD THIS LINE:
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  products: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name: String,
    quantity: { type: Number, required: true },
    price: { type: Number, required: true }
  }],
  totalAmount: { type: Number, required: true },
  status: { type: String, default: 'Preparing' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);