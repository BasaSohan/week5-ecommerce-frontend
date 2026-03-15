// CheckoutPage.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { selectCartItems } from '../store/cartSlice';
import Checkout from '../components/Checkout/Checkout';

const CheckoutPage = () => {
  const items = useSelector(selectCartItems);
  if (items.length === 0) return <Navigate to="/cart" replace />;
  return (
    <div style={{ paddingTop: 'var(--space-2xl)' }}>
      <div className="container" style={{ marginBottom: 'var(--space-xl)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem,3vw,2.5rem)', fontWeight: 600 }}>
          Checkout
        </h1>
      </div>
      <Checkout />
    </div>
  );
};

export default CheckoutPage;
