const express = require('express');
const router = express.Router({ mergeParams: true });
const {
  createProductReview,
  getProductReviews,
  deleteReview,
} = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

router
  .route('/')
  .post(protect, createProductReview)
  .get(getProductReviews);

router.route('/:id').delete(protect, deleteReview);

module.exports = router;
