const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');
const cloudinary = require('../config/cloudinary');
const fs = require('fs');

// Helper: resolve category ID from either ObjectId or category name
const resolveCategoryId = async (categoryInput) => {
  if (!categoryInput) return null;
  if (mongoose.Types.ObjectId.isValid(categoryInput)) {
    return categoryInput;
  }
  const name = String(categoryInput).trim();
  let cat = await Category.findOne({ name: { $regex: new RegExp(`^${name}$`, 'i') } });
  if (!cat) {
    const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    cat = await Category.create({ name, slug, description: `${name} products` });
  }
  return cat._id;
};

// @desc    Fetch all products with pagination & search
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    const pageSize = Number(req.query.pageSize) || 12;
    const page = Number(req.query.pageNumber) || 1;

    const searchTerm = req.query.keyword || req.query.search;
    const keyword = searchTerm
      ? {
          name: {
            $regex: searchTerm,
            $options: 'i',
          },
        }
      : {};

    let categoryFilter = {};
    if (req.query.category) {
      if (mongoose.Types.ObjectId.isValid(req.query.category)) {
        categoryFilter = { category: req.query.category };
      } else {
        const cat = await Category.findOne({
          $or: [
            { name: { $regex: new RegExp(`^${req.query.category}$`, 'i') } },
            { slug: req.query.category.toLowerCase() },
          ],
        });
        if (cat) {
          categoryFilter = { category: cat._id };
        } else {
          return res.json({
            success: true,
            data: [],
            page,
            pages: 0,
            totalProducts: 0,
          });
        }
      }
    }

    const count = await Product.countDocuments({ ...keyword, ...categoryFilter });
    const products = await Product.find({ ...keyword, ...categoryFilter })
      .populate('category', 'name slug')
      .sort('-createdAt')
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({
      success: true,
      data: products,
      page,
      pages: Math.ceil(count / pageSize),
      totalProducts: count,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Fetch single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate('category', 'name slug');

    if (product) {
      res.json({ success: true, data: product });
    } else {
      res.status(404);
      return next(new Error('Product not found'));
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res, next) => {
  try {
    const { name, price, description, category, stock, countInStock, image } = req.body;

    let images = [];

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        try {
          const result = await cloudinary.uploader.upload(file.path, {
            folder: 'ecommerce_products',
          });
          images.push({
            url: result.secure_url,
            public_id: result.public_id,
          });
          // Remove local file after upload
          if (fs.existsSync(file.path)) fs.unlinkSync(file.path);
        } catch (uploadErr) {
          console.error('Cloudinary upload failed:', uploadErr.message);
          // Fallback to local server static URL if Cloudinary fails
          images.push({
            url: `/${file.path.replace(/\\/g, '/')}`,
            public_id: file.filename,
          });
        }
      }
    } else if (image) {
      images.push({ url: image });
    }

    const categoryId = await resolveCategoryId(category || 'General');

    const product = new Product({
      name: name || 'Sample Name',
      price: Number(price) || 0,
      user: req.user._id,
      description: description || 'Sample Description',
      category: categoryId,
      stock: Number(stock !== undefined ? stock : countInStock) || 0,
      images,
    });

    const createdProduct = await product.save();
    await createdProduct.populate('category', 'name slug');
    res.status(201).json({ success: true, data: createdProduct });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res, next) => {
  try {
    const { name, price, description, category, stock, countInStock } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = name || product.name;
      product.price = price !== undefined ? Number(price) : product.price;
      product.description = description || product.description;
      if (category) {
        product.category = await resolveCategoryId(category);
      }
      if (stock !== undefined || countInStock !== undefined) {
        product.stock = Number(stock !== undefined ? stock : countInStock);
      }

      if (req.files && req.files.length > 0) {
        let newImages = [];
        for (const file of req.files) {
          try {
            const result = await cloudinary.uploader.upload(file.path, {
              folder: 'ecommerce_products',
            });
            newImages.push({
              url: result.secure_url,
              public_id: result.public_id,
            });
            if (fs.existsSync(file.path)) fs.unlinkSync(file.path);
          } catch (uploadErr) {
            newImages.push({
              url: `/${file.path.replace(/\\/g, '/')}`,
              public_id: file.filename,
            });
          }
        }
        product.images = newImages;
      }

      const updatedProduct = await product.save();
      res.json({ success: true, data: updatedProduct });
    } else {
      res.status(404);
      return next(new Error('Product not found'));
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      // Delete images from Cloudinary
      for (const image of product.images) {
        if (image.public_id) {
          try {
            await cloudinary.uploader.destroy(image.public_id);
          } catch (err) {
            console.error(`Cloudinary delete failed for ${image.public_id}: ${err.message}`);
          }
        }
      }

      await product.deleteOne();
      res.json({ success: true, message: 'Product removed successfully' });
    } else {
      res.status(404);
      return next(new Error('Product not found'));
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
