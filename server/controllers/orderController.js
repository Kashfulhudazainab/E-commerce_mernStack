const Order = require('../models/Order');

// 1. Create Order (User)
exports.createOrder = async (req, res) => {
  try {
    const { products, totalAmount } = req.body;
    const newOrder = new Order({
      user: req.user._id,
      products,
      totalAmount
    });
    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: "Order creation failed", error: error.message });
  }
};

// 2. Get User Orders (User)
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching your orders" });
  }
};

// 3. Get All Orders (Admin)
exports.getAllOrders = async (req, res) => {
  try {
    // Populates user details like name and email
    const orders = await Order.find({}).populate('user', 'name email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching all orders" });
  }
};

// 4. Update Order Status (Admin)
exports.updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = req.body.status || order.status;
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: "Status update failed" });
  }
};

// 5. Delete Order if not shipped (User)
exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    
    if (!order) return res.status(404).json({ message: "Order not found" });

    // Verify ownership
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized to delete this order" });
    }

    // Business Logic: Prevent deletion if status is not 'Preparing' or 'Pending'
    if (order.status !== 'Preparing' && order.status !== 'Pending') {
      return res.status(400).json({ message: "Order cannot be deleted once it has been shipped." });
    }

    await order.deleteOne();
    res.json({ message: "Order successfully cancelled and deleted." });
  } catch (error) {
    res.status(500).json({ message: "Deletion failed", error: error.message });
  }
};