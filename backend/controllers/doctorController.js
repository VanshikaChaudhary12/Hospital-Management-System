const User = require('../models/User');

exports.getDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor', isActive: true }).select('name email specialization department');
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
