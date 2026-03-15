import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
  selectCartItems, selectCartSubtotal, selectCartTax,
  selectCartShipping, selectCartTotal, removeFromCart,
  updateQuantity, clearCart,
} from '../store/cartSlice';
import { selectIsLoggedIn } from '../store/userSlice';
import { formatPrice } from '../utils';
import './CartPage.css';

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const tax = useSelector(selectCartTax);
  const shipping = useSelector(selectCartShipping);
  const total = useSelector(selectCartTotal);
  const isLoggedIn = useSelector(selectIsLoggedIn);

  const handleCheckout = () => {
    if (isLoggedIn) navigate('/checkout');
    else navigate('/login?redirect=/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <h1 className="cart-page__title">Shopping Cart</h1>
          <div className="cart-page__empty">
            <div className="cart-page__empty-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything yet.</p>
            <Link to="/products" className="cart-page__empty-btn">Browse Products</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-page__header">
          <h1 className="cart-page__title">Shopping Cart</h1>
          <span className="cart-page__count">{items.length} {items.length === 1 ? 'item' : 'items'}</span>
        </div>

        <div className="cart-page__layout">
          {/* Items */}
          <div className="cart-page__items">
            <div className="cart-page__items-header">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Total</span>
              <span />
            </div>
            {items.map((item) => (
              <div key={item.id} className="cart-page__item">
                <div className="cart-page__item-product">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <Link to={`/products/${item.id}`} className="cart-page__item-name">
                      {item.name}
                    </Link>
                    <p className="cart-page__item-category">{item.category}</p>
                  </div>
                </div>
                <span className="cart-page__item-price">{formatPrice(item.price)}</span>
                <div className="cart-page__item-qty">
                  <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))} disabled={item.quantity <= 1}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
                </div>
                <span className="cart-page__item-total">{formatPrice(item.price * item.quantity)}</span>
                <button
                  className="cart-page__item-remove"
                  onClick={() => dispatch(removeFromCart(item.id))}
                  aria-label="Remove"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14H6L5 6" />
                    <path d="M10 11v6M14 11v6" />
                    <path d="M9 6V4h6v2" />
                  </svg>
                </button>
              </div>
            ))}

            <div className="cart-page__actions">
              <Link to="/products" className="cart-page__continue-btn">
                ← Continue Shopping
              </Link>
              <button className="cart-page__clear-btn" onClick={() => dispatch(clearCart())}>
                Clear Cart
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="cart-page__summary">
            <h3>Order Summary</h3>
            <div className="cart-page__summary-rows">
              <div className="cart-page__summary-row">
                <span>Subtotal ({items.reduce((a, i) => a + i.quantity, 0)} items)</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="cart-page__summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>FREE</span> : formatPrice(shipping)}</span>
              </div>
              <div className="cart-page__summary-row">
                <span>Tax (8%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
              {subtotal < 100 && (
                <p className="cart-page__free-ship-msg">
                  Add {formatPrice(100 - subtotal)} more for free shipping!
                </p>
              )}
            </div>
            <div className="cart-page__total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <button className="cart-page__checkout-btn" onClick={handleCheckout}>
              {isLoggedIn ? 'Proceed to Checkout' : 'Sign In to Checkout'}
            </button>
            {!isLoggedIn && (
              <p className="cart-page__login-hint">
                <Link to="/login?redirect=/checkout">Sign in</Link> for a faster checkout experience.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
