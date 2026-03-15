# Week 5: Advanced E-commerce Frontend

A sophisticated e-commerce frontend built with React, Redux Toolkit, and modern CSS techniques.

## 🚀 Features

- **Product Catalog** – Grid layout with filtering by category/price/rating and sorting options
- **Shopping Cart** – Real-time updates, quantity management, localStorage persistence
- **User Authentication** – Login/Register simulation with protected routes
- **Product Search** – Autocomplete search functionality
- **Wishlist** – Save products for later
- **Product Detail** – Image gallery, reviews, ratings
- **Checkout** – Multi-step form with validation
- **Responsive Design** – Mobile-first, works on all screen sizes
- **Performance** – Lazy loading, code splitting, optimized assets

## 🛠️ Tech Stack

- **React 18** – Component-based UI
- **Redux Toolkit** – State management (cart, products, user)
- **React Router v6** – Client-side routing with protected routes
- **CSS Custom Properties** – Theming and design system
- **LocalStorage API** – Cart persistence

## 📁 Project Structure

```
week5-ecommerce-frontend/
│── src/
│   ├── components/
│   │   ├── Header/
│   │   ├── ProductCard/
│   │   ├── Cart/
│   │   ├── Checkout/
│   │   └── common/
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ProductList.jsx
│   │   ├── ProductDetail.jsx
│   │   └── CartPage.jsx
│   ├── store/
│   │   ├── cartSlice.js
│   │   ├── productSlice.js
│   │   └── userSlice.js
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   ├── App.js
│   └── index.js
│── public/
│── package.json
│── README.md
└── .gitignore
```

## ⚡ Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## 📋 Week 5 Learning Objectives Covered

- ✅ CSS Grid and Flexbox mastery
- ✅ CSS animations and transitions
- ✅ JavaScript ES6+ features (destructuring, spread, async/await, modules)
- ✅ React component-based architecture
- ✅ State management with Redux Toolkit
- ✅ npm and package.json configuration
- ✅ Performance optimization (lazy loading, code splitting)
- ✅ Responsive design patterns

## 🎨 Design System

The app uses a cohesive dark luxury aesthetic with:
- **Primary**: Deep navy `#0f172a`
- **Accent**: Gold `#f59e0b`
- **Surface**: Dark slate `#1e293b`
- **Text**: Crisp white hierarchy

## 👤 Demo Credentials

- **Email**: demo@shop.com  
- **Password**: demo123
