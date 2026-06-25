const express = require('express');
const router = express.Router();
const { getAllUsers, getUsersByRole, updateUser, deleteUser, getDashboardStats } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));

router.get('/users', getAllUsers);
router.get('/users/:role', getUsersByRole);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);
router.get('/stats', getDashboardStats);

module.exports = router;
