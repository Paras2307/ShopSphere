const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');

const sampleCategories = [
  { name: 'Electronics', slug: 'electronics', description: 'Headphones, smartwatches, keyboards, and gadgets' },
  { name: 'Fashion', slug: 'fashion', description: 'Apparel, backpacks, watches, and accessories' },
  { name: 'Home', slug: 'home', description: 'Coffee machines, ergonomic chairs, and home essentials' },
  { name: 'Sports', slug: 'sports', description: 'Fitness gear, running shoes, and outdoor equipment' },
  { name: 'Beauty', slug: 'beauty', description: 'Skincare, grooming, and personal care' },
  { name: 'Books', slug: 'books', description: 'Tech, design, and bestselling books' },
];

const seedInitialData = async () => {
  try {
    const productCount = await Product.countDocuments();
    if (productCount > 0) {
      return; // Database already has products
    }

    console.log('Seeding initial categories & products to MongoDB...');

    // Ensure an admin user exists to own seeded products
    let adminUser = await User.findOne({ role: 'admin' });
    if (!adminUser) {
      adminUser = await User.create({
        name: 'Admin User',
        email: 'admin@shopsphere.com',
        password: 'password123',
        role: 'admin',
      });
    }

    // Ensure categories exist
    const categoryMap = {};
    for (const catData of sampleCategories) {
      let cat = await Category.findOne({ name: catData.name });
      if (!cat) {
        cat = await Category.create(catData);
      }
      categoryMap[catData.name] = cat._id;
    }

    const sampleProducts = [
      {
        user: adminUser._id,
        name: 'Pro Wireless Noise-Canceling Headphones',
        description: 'Experience pure audio clarity with active noise cancellation, 40-hour battery life, and spatial audio technology.',
        price: 249.99,
        category: categoryMap['Electronics'],
        stock: 15,
        ratings: 4.8,
        numReviews: 124,
        images: [{ url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80' }],
      },
      {
        user: adminUser._id,
        name: 'Ultra Slim Smartwatch Series 9',
        description: 'Track workouts, heart rate, sleep quality, and receive instant notifications on a crystal-clear AMOLED display.',
        price: 199.99,
        category: categoryMap['Electronics'],
        stock: 22,
        ratings: 4.7,
        numReviews: 89,
        images: [{ url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80' }],
      },
      {
        user: adminUser._id,
        name: 'Minimalist Leather Urban Backpack',
        description: 'Water-resistant genuine leather design with dedicated 15-inch laptop compartment and hidden anti-theft pockets.',
        price: 89.99,
        category: categoryMap['Fashion'],
        stock: 12,
        ratings: 4.9,
        numReviews: 56,
        images: [{ url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80' }],
      },
      {
        user: adminUser._id,
        name: 'Mechanical RGB Gaming Keyboard',
        description: 'Tactile mechanical switches, customizable RGB backlighting, macro programming, and solid aluminum body construction.',
        price: 129.99,
        category: categoryMap['Electronics'],
        stock: 30,
        ratings: 4.6,
        numReviews: 210,
        images: [{ url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80' }],
      },
      {
        user: adminUser._id,
        name: 'Precision Barista Espresso Machine',
        description: 'Extract cafe-quality espresso shots with 15-bar pressure pump and integrated milk frothing steam wand.',
        price: 349.99,
        category: categoryMap['Home'],
        stock: 8,
        ratings: 4.9,
        numReviews: 45,
        images: [{ url: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&auto=format&fit=crop&q=80' }],
      },
      {
        user: adminUser._id,
        name: 'Ergonomic Mesh Office Chair',
        description: 'High-density mesh lumbar support, 3D adjustable armrests, and dynamic recline tilt mechanism for all-day comfort.',
        price: 219.99,
        category: categoryMap['Home'],
        stock: 10,
        ratings: 4.5,
        numReviews: 78,
        images: [{ url: 'https://images.unsplash.com/photo-1580481072645-022f9a6d8310?w=800&auto=format&fit=crop&q=80' }],
      },
      {
        user: adminUser._id,
        name: 'Lightweight Running Sneakers',
        description: 'Breathable knit upper with responsive foam cushioning built for daily road running and gym training.',
        price: 119.99,
        category: categoryMap['Sports'],
        stock: 25,
        ratings: 4.7,
        numReviews: 64,
        images: [{ url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80' }],
      },
      {
        user: adminUser._id,
        name: 'Classic Polarized Sunglasses',
        description: 'UV400 polarized lenses with lightweight acetate frame for crisp vision and timeless everyday style.',
        price: 59.99,
        category: categoryMap['Fashion'],
        stock: 40,
        ratings: 4.6,
        numReviews: 38,
        images: [{ url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=80' }],
      },
    ];

    await Product.insertMany(sampleProducts);
    console.log('Seeded 8 products & 6 categories into MongoDB.');
  } catch (err) {
    console.error('Seed error:', err.message);
  }
};

module.exports = seedInitialData;
