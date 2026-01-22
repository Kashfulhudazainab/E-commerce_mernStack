const Product = require('../models/Product');

const getProducts = async (req, res) => {
    const products = await Product.find({});
    res.json(products);
};

const createProduct = async (req, res) => {
    try {
        const { name, price, category, image, description, stock } = req.body;
        
        const product = new Product({
            name,
            price,
            category,
            image,
            description,
            stock: stock || 10 // Uses provided stock or defaults to 10
        });

        const savedProduct = await product.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(400).json({ message: "Validation failed", error: error.message });
    }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await product.deleteOne();
      res.status(200).json({ message: 'Product removed successfully' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// GET a single product by ID
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// UPDATE an existing product
const updateProduct = async (req, res) => {
  try {
    const { name, price, category, image, description, stock } = req.body;
    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = name || product.name;
      product.price = price || product.price;
      product.category = category || product.category;
      product.image = image || product.image;
      product.description = description || product.description;
      product.stock = stock !== undefined ? stock : product.stock;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(400).json({ message: 'Update failed', error: error.message });
  }
};


const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.aggregate([{ $sample: { size: 6 } }]);
    res.json(products);
  } catch (error) {
    // This sends the 500 status that your frontend is catching
    res.status(500).json({ message: error.message });
  }
};

// backend/controllers/productController.js

const getCategoryStats = async (req, res) => {
  try {
    // This groups all products by category and counts them
    const stats = await Product.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 }
        }
      }
    ]);
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: "Error fetching category stats", error: error.message });
  }
};

// backend/controllers/productController.js

const getCategoryPreviews = async (req, res) => {
  try {
    const previews = await Product.aggregate([
      // 1. Sort by newest first (optional)
      { $sort: { createdAt: -1 } },
      // 2. Group by category and pick the first product's details
      {
        $group: {
          _id: "$category",
          productImage: { $first: "$image" },
          totalCount: { $sum: 1 }
        }
      }
    ]);
    res.json(previews);
  } catch (error) {
    res.status(500).json({ message: "Error fetching previews", error: error.message });
  }
};

// backend/controllers/productController.js

const getRelatedProducts = async (req, res) => {
  try {
    const { category, id } = req.query;
    
    // Find products in the same category, excluding the current product
    const related = await Product.find({
      category: category,
      _id: { $ne: id } 
    }).limit(4); // Limit to 4 items for the slider/grid

    res.json(related);
  } catch (error) {
    res.status(500).json({ message: "Error fetching related products", error: error.message });
  }
};



// Update your exports at the bottom
module.exports = { 
  getProducts, 
  createProduct, 
  deleteProduct, 
  getProductById, 
  updateProduct,
  getFeaturedProducts,
   getCategoryStats ,
   getCategoryPreviews,
     getRelatedProducts 
};