const express = require('express');
const router = express.Router();
const { getProducts, createProduct,deleteProduct,getProductById,updateProduct,getRelatedProducts,getFeaturedProducts,getCategoryPreviews,getCategoryStats } = require('../controllers/productController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.get('/', getProducts);
router.get('/featured', getFeaturedProducts)
router.post('/', protect, adminOnly, createProduct); // Protected!
router.get('/categories/stats', getCategoryStats);
router.get('/categories/previews', getCategoryPreviews);
router.get('/related', getRelatedProducts);
router.delete('/:id', protect, adminOnly, deleteProduct);
router.get('/:id', getProductById); // Public route
router.put('/:id', protect, adminOnly, updateProduct); // Protected Admin route


module.exports = router;