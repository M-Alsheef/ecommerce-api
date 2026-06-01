const express = require('express');
const router = express.Router();
const { getAllCategories, createCategory } = require('../Controller/categoryController');
const { protect } = require('../Middleware/protect');

router.get('/', getAllCategories);

router.post('/', protect, createCategory);

module.exports = router;