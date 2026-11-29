const Category = require('../models/Category');
const Product = require('../models/Product');

// @desc    Get all categories with real product counts
// @route   GET /api/categories
// @access  Public
const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({}).lean();
    const counts = await Product.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
    ]);

    const countMap = {};
    counts.forEach((c) => {
      if (c._id) countMap[c._id.toString()] = c.count;
    });

    const data = categories.map((cat) => ({
      ...cat,
      count: countMap[cat._id.toString()] || 0,
    }));

    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
};

// @desc    Get category by ID
// @route   GET /api/categories/:id
// @access  Public
const getCategoryById = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (category) {
      res.json({ success: true, data: category });
    } else {
      res.status(404);
      return next(new Error('Category not found'));
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create category
// @route   POST /api/categories
// @access  Private/Admin
const createCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      res.status(400);
      return next(new Error('Category name is required'));
    }

    const categoryExists = await Category.findOne({ name });
    if (categoryExists) {
      res.status(400);
      return next(new Error('Category already exists'));
    }

    const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

    const category = await Category.create({
      name,
      slug,
      description,
    });

    res.status(201).json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
};

// @desc    Update category
// @route   PUT /api/categories/:id
// @access  Private/Admin
const updateCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const category = await Category.findById(req.params.id);

    if (category) {
      category.name = name || category.name;
      if (name) {
        category.slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
      }
      category.description = description || category.description;

      const updatedCategory = await category.save();
      res.json({ success: true, data: updatedCategory });
    } else {
      res.status(404);
      return next(new Error('Category not found'));
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete category
// @route   DELETE /api/categories/:id
// @access  Private/Admin
const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (category) {
      await category.deleteOne();
      res.json({ success: true, message: 'Category removed successfully' });
    } else {
      res.status(404);
      return next(new Error('Category not found'));
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
