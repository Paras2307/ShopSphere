# ShopSphere MERN E-Commerce Frontend

A clean, modern, beginner-friendly, and industry-standard React + Vite frontend for a MERN E-Commerce application.

## 🚀 Technologies Used

- **Framework**: React.js (v18)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS (with Glassmorphic design & dark mode)
- **Routing**: React Router DOM (v6)
- **State Management**: React Context API (`AuthContext`, `CartContext`, `ThemeContext`)
- **API Client**: Axios (with token interceptors)
- **Icons**: React Icons (Lucide / Feather / FontAwesome)
- **Notifications**: React Toastify
- **Form Handling**: React Hook Form

## 📁 Directory Structure

```
ecommerce-frontend/
│
├── public/
│   ├── favicon.ico
│   ├── logo.png
│   └── index.html
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── banners/
│   │
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Footer/
│   │   ├── ProductCard/
│   │   ├── CategoryCard/
│   │   ├── SearchBar/
│   │   ├── Loader/
│   │   ├── Button/
│   │   ├── Modal/
│   │   └── ProtectedRoute/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── Login/
│   │   ├── Register/
│   │   ├── Products/
│   │   ├── ProductDetails/
│   │   ├── Categories/
│   │   ├── Cart/
│   │   ├── Checkout/
│   │   ├── Orders/
│   │   ├── Profile/
│   │   ├── Wishlist/
│   │   ├── Admin/
│   │   └── NotFound/
│   │
│   ├── layouts/
│   │   ├── MainLayout.jsx
│   │   └── AdminLayout.jsx
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   └── ThemeContext.jsx
│   │
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── productService.js
│   │   ├── cartService.js
│   │   └── orderService.js
│   │
│   ├── hooks/
│   │   ├── useAuth.js
│   │   └── useCart.js
│   │
│   ├── utils/
│   │   ├── constants.js
│   │   └── helpers.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 🛠️ Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```
