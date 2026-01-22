const express = require('express');
const router = express.Router();

// Import Controllers
const {
  uploadAssignment,
  facultyLogin,
  togglePermission,
  browse,
  getAllPermissions, // Ensure this matches controller export
  deletePermission   // Ensure this matches controller export
} = require('../controllers/assignmentController');

// Import Middlewares
const upload = require('../middlewares/uploadMiddleware');
const checkDeadline = require('../middlewares/deadlineMiddleware');
const authMiddleware = require('../middlewares/authMiddleware');

// Public Routes
router.post('/upload', checkDeadline, upload.single('file'), uploadAssignment);

// Faculty Routes
router.post('/faculty/login', facultyLogin);
router.get('/browse', browse); 

// Permission Management
router.post('/permission', authMiddleware, togglePermission);
router.post('/permissions', authMiddleware, getAllPermissions);   // This line caused the error if undefined
router.delete('/permission/:id', authMiddleware, deletePermission); // This line caused the error if undefined

module.exports = router;