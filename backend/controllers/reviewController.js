const Review = require('../models/Review');
const Product = require('../models/Product');

// @desc    Create new review for a product
// @route   POST /api/products/:productId/reviews
// @access  Private
const createProductReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const productId = req.params.productId;

    const product = await Product.findById(productId);

    if (!product) {
      res.status(404);
      return next(new Error('Product not found'));
    }

    const alreadyReviewed = await Review.findOne({
      product: productId,
      user: req.user._id,
    });

    if (alreadyReviewed) {
      res.status(400);
      return next(new Error('You have already reviewed this product'));
    }

    const review = await Review.create({
      name: req.user.name,
      rating: Number(rating),
      comment,
      user: req.user._id,
      product: productId,
    });

    // Update aggregate product ratings
    const reviews = await Review.find({ product: productId });
    product.numReviews = reviews.length;
    product.ratings =
      reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;

    await product.save();

    res.status(201).json({ success: true, data: review });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all reviews for a product
// @route   GET /api/products/:productId/reviews
// @access  Public
const getProductReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ product: req.params.productId }).populate(
      'user',
      'name'
    );
    res.json({ success: true, count: reviews.length, data: reviews });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private (Owner or Admin)
const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      res.status(404);
      return next(new Error('Review not found'));
    }

    if (
      req.user.role === 'admin' ||
      review.user.toString() === req.user._id.toString()
    ) {
      const productId = review.product;
      await review.deleteOne();

      // Recalculate product rating
      const product = await Product.findById(productId);
      if (product) {
        const reviews = await Review.find({ product: productId });
        product.numReviews = reviews.length;
        product.ratings =
          reviews.length > 0
            ? reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length
            : 0;
        await product.save();
      }

      res.json({ success: true, message: 'Review removed successfully' });
    } else {
      res.status(403);
      return next(new Error('Not authorized to delete this review'));
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProductReview,
  getProductReviews,
  deleteReview,
};
