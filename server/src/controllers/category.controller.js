const categoryService = require('../services/category.service');

const createCategory = async (req, res) => {
  try {
    const { name, parent } = req.body;
    const category = await categoryService.createCategory(name, parent);
    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getCategories = async (req, res) => {
  try {
    const categories = await categoryService.getCategories();
    res.status(200).json(categories);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { createCategory, getCategories };