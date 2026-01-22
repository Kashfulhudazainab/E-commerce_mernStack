const express = require('express');
const router = express.Router();
const { 
  addComment, 
  getAllComments, 
  updateCommentStatus, 
  getProductComments,
  deleteComment 
} = require('../controllers/commentController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Public routes
router.get('/product/:productId', getProductComments);

// Protected routes (User must be logged in)
router.post('/', protect, addComment);
router.delete('/:id', protect, deleteComment);

// Admin only routes
router.get('/admin', protect, adminOnly, getAllComments);
router.put('/:id/status', protect, adminOnly, updateCommentStatus);

module.exports = router;