const Comment = require('../models/Comment');

// @desc    Create new comment
// @route   POST /api/comments
const addComment = async (req, res) => {
    try {
        const { product, rating, content } = req.body;
        const comment = new Comment({
            product,
            user: req.user._id,
            userName: req.user.name,
            rating,
            content
        });
        const savedComment = await comment.save();
        res.status(201).json(savedComment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all comments for Admin
// @route   GET /api/comments/admin
const getAllComments = async (req, res) => {
    try {
        const comments = await Comment.find().populate('product', 'name');
        res.json(comments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update comment status (Approve/Reject)
const updateCommentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    // findByIdAndUpdate avoids the "User path is required" error during updates
    const updatedComment = await Comment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: false } 
    );

    if (!updatedComment) {
      return res.status(404).json({ message: "Reflection not found" });
    }

    res.json(updatedComment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get comments for a specific product (Public)
// @route   GET /api/comments/product/:productId
const getProductComments = async (req, res) => {
    try {
        // Only fetch approved comments for the public product page
        const comments = await Comment.find({ 
            product: req.params.productId,
            status: 'approved' 
        }).sort({ createdAt: -1 }); // Newest reviews first
        
        res.json(comments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a comment
// @route   DELETE /api/comments/:id
const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Find the comment first to check ownership if needed
    const comment = await Comment.findById(id);

    if (!comment) {
      return res.status(404).json({ message: "Reflection not found." });
    }

    // 2. Direct deletion by ID (Safest method)
    await Comment.findByIdAndDelete(id);

    res.status(200).json({ message: "Reflection removed successfully." });
  } catch (error) {
    console.error("Delete Error:", error.message);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
module.exports = { addComment, getAllComments, updateCommentStatus,getProductComments,deleteComment };