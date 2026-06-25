const express = require('express');
const router = express.Router();
const { getLocations, createLocation, updateLocation } = require('../controllers/locationController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getLocations);
router.post('/', protect, authorize('admin'), createLocation);
router.put('/:id', protect, authorize('admin'), updateLocation);

module.exports = router;
