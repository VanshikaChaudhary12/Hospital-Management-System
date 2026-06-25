const HospitalLocation = require('../models/HospitalLocation');

exports.getLocations = async (req, res) => {
  try {
    const locations = await HospitalLocation.find({ isActive: true });
    res.json(locations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createLocation = async (req, res) => {
  try {
    const location = await HospitalLocation.create(req.body);
    res.status(201).json(location);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateLocation = async (req, res) => {
  try {
    const location = await HospitalLocation.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(location);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
