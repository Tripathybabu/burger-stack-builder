const Order = require('../models/Order');

const createOrder = async (req, res) => {
  try {
    const { customerName, mobile, address, paymentMethod, slices, quantity, totalPrice } = req.body;

    const order = await Order.create({
      customerName: customerName.trim(),
      mobile: mobile.trim(),
      address: address.trim(),
      paymentMethod,
      slices,
      quantity,
      totalPrice,
    });

    res.status(201).json({ message: 'Order placed successfully', order });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { createOrder, getAllOrders, getOrderById };
