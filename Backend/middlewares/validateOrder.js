const validateOrder = (req, res, next) => {
  const { customerName, mobile, address, paymentMethod, quantity } = req.body;

  if (!customerName || !mobile || !address || !paymentMethod) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  if (!/^\d{10}$/.test(mobile)) {
    return res.status(400).json({ message: 'Mobile must be a 10-digit number' });
  }

  if (!Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({ message: 'Quantity must be a positive integer' });
  }

  next();
};

module.exports = validateOrder;
