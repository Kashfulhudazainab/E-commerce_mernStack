const express = require('express');
const router = express.Router();
const { 
  createOrder, 
  getMyOrders, 
  getAllOrders, 
  updateOrderStatus, 
  deleteOrder 
} = require('../controllers/orderController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// User Routes
router.post('/', protect, createOrder);
router.get('/myorders', protect, getMyOrders);
router.delete('/:id', protect, deleteOrder);

// Admin Routes
router.get('/admin/all', protect, adminOnly, getAllOrders);
router.put('/:id/status', protect, adminOnly, updateOrderStatus);

module.exports = router;