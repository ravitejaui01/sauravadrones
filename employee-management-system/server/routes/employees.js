const express = require('express');
const router = express.Router();

// Get all employees
router.get('/', (req, res) => {
  res.json({ message: 'Get all employees' });
});

// Create employee
router.post('/', (req, res) => {
  res.json({ message: 'Create employee' });
});

module.exports = router;
