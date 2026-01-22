const express = require('express');
const router = express.Router();
const { getAllUsers, deleteUser } = require('../controllers/userController');

// All paths here are relative to what you define in server.js
router.get('/', getAllUsers);
router.delete('/:id', deleteUser);

module.exports = router;