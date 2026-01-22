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
        const comment = await Comment.findById(req.params.id);
        if (comment) {
            comment.status = req.body.status || comment.status;
            const updatedComment = await comment.save();
            res.json(updatedComment);
        } else {
            res.status(404).json({ message: 'Comment not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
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
        const comment = await Comment.findById(req.params.id);

        if (comment) {
            // Check if user is admin OR the one who wrote the comment
            if (req.user.isAdmin || comment.user.toString() === req.user._id.toString()) {
                await comment.deleteOne();
                res.json({ message: 'Comment removed' });
            } else {
                res.status(401).json({ message: 'Not authorized to delete this' });
            }
        } else {
            res.status(404).json({ message: 'Comment not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports = { addComment, getAllComments, updateCommentStatus,getProductComments,deleteComment };