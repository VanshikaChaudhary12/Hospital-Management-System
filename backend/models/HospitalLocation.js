const mongoose = require('mongoose');

const hospitalLocationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  phone: { type: String },
  email: { type: String },
  departments: [{ type: String }],
  facilities: [{ type: String }],
  workingHours: { type: String },
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model('HospitalLocation', hospitalLocationSchema);
