# MERN E-Commerce Backend API

A clean, modular, and beginner-friendly RESTful API built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)** for a full-fledged MERN e-commerce application. Suitable for internship portfolios and production foundations.

---

## 📁 Directory Structure

```text
ecommerce-backend/
│
├── config/
│   ├── db.js
│   └── cloudinary.js
│
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   ├── productController.js
│   ├── categoryController.js
│   ├── cartController.js
│   ├── orderController.js
│   └── reviewController.js
│
├── middleware/
│   ├── authMiddleware.js
│   ├── adminMiddleware.js
│   ├── uploadMiddleware.js
│   └── errorMiddleware.js
│
├── models/
│   ├── User.js
│   ├── Product.js
│   ├── Category.js
│   ├── Cart.js
│   ├── Order.js
│   └── Review.js
│
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── productRoutes.js
│   ├── categoryRoutes.js
│   ├── cartRoutes.js
│   ├── orderRoutes.js
│   └── reviewRoutes.js
│
├── utils/
│   ├── generateToken.js
│   └── sendEmail.js
│
├── uploads/
│
├── .env
├── .env.example
├── app.js
├── server.js
├── package.json
└── README.md
```

---

## 🛠️ Technology Stack Summary

| Category | Technology |
| :--- | :--- |
| **Runtime** | Node.js |
| **Framework** | Express.js |
| **Database** | MongoDB |
| **ODM** | Mongoose |
| **Authentication** | JWT (`jsonwebtoken`), `bcryptjs` |
| **Middleware** | `cookie-parser`, `cors`, `dotenv` |
| **File Upload** | Multer |
| **Cloud Storage** | Cloudinary |
| **Email Service** | Nodemailer |
| **Dev Tools** | Nodemon, Postman |

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory (refer to `.env.example`):

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce_db
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=30d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

SMTP_HOST=smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_password
FROM_EMAIL=noreply@ecommerce.com
FROM_NAME=ECommerce Admin
```

### 3. Run Development Server

```bash
npm run dev
```

Server will start on `http://localhost:5000`.

---

## 📡 API Endpoints Overview

### Authentication (`/api/auth`)
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user profile

### Users (`/api/users`)
- `GET /api/users/profile` - Get logged-in user profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get user by ID (Admin)
- `DELETE /api/users/:id` - Delete user (Admin)

### Products (`/api/products`)
- `GET /api/products` - List products (Pagination & Search)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin + Image upload)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Categories (`/api/categories`)
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category (Admin)
- `PUT /api/categories/:id` - Update category (Admin)
- `DELETE /api/categories/:id` - Delete category (Admin)

### Cart (`/api/cart`)
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add item to cart
- `DELETE /api/cart/:productId` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Orders (`/api/orders`)
- `POST /api/orders` - Place new order
- `GET /api/orders/myorders` - Get current user orders
- `GET /api/orders/:id` - Get order details by ID
- `PUT /api/orders/:id/pay` - Mark order as paid
- `PUT /api/orders/:id/deliver` - Mark order as delivered (Admin)
- `GET /api/orders` - Get all orders (Admin)

### Reviews (`/api/products/:productId/reviews` or `/api/reviews`)
- `POST /api/products/:productId/reviews` - Add review
- `GET /api/products/:productId/reviews` - Get product reviews
- `DELETE /api/reviews/:id` - Delete review (Admin/Owner)
