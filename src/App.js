import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsLoggedIn } from './store/userSlice';
import Header from './components/Header/Header';
import CartDrawer from './components/Cart/CartDrawer';
import './App.css';

// Code splitting with lazy loading
const Home = lazy(() => import('./pages/Home'));
const ProductList = lazy(() => import('./pages/ProductList'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const CartPage = lazy(() => import('./pages/CartPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const OrderSuccess = lazy(() => import('./pages/OrderSuccess'));
const WishlistPage = lazy(() => import('./pages/WishlistPage'));

// Protected Route wrapper
const ProtectedRoute = ({ children }) => {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

const PageLoader = () => (
  <div className="page-loader">
    <div className="page-loader__spinner" />
  </div>
);

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <CartDrawer />
        <main className="main-content">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<ProductList />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route
                path="/checkout"
                element={
                  <ProtectedRoute>
                    <CheckoutPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/order-success"
                element={
                  <ProtectedRoute>
                    <OrderSuccess />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        <footer className="footer">
          <div className="container">
            <div className="footer__content">
              <div className="footer__brand">
                <span className="footer__logo">LUXE<span>SHOP</span></span>
                <p>Premium products, exceptional experience.</p>
              </div>
              <div className="footer__links">
                <div>
                  <h4>Shop</h4>
                  <ul>
                    <li><a href="/products">All Products</a></li>
                    <li><a href="/products?category=Electronics">Electronics</a></li>
                    <li><a href="/products?category=Accessories">Accessories</a></li>
                  </ul>
                </div>
                <div>
                  <h4>Support</h4>
                  <ul>
                    <li><a href="#">FAQ</a></li>
                    <li><a href="#">Shipping</a></li>
                    <li><a href="#">Returns</a></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="footer__bottom">
              <p>© 2024 LuxeShop. Week 5 — Advanced Frontend Development Project.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
