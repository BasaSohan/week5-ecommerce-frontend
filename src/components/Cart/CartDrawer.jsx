import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
  selectCartItems, selectCartCount, selectCartSubtotal,
  selectCartTax, selectCartShipping, selectCartTotal,
  selectCartIsOpen, closeCart, removeFromCart, updateQuantity,
} from '../../store/cartSlice';
import { selectIsLoggedIn } from '../../store/userSlice';
import { formatPrice } from '../../utils';
import './CartDrawer.css';

const CartDrawer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const subtotal = useSelector(selectCartSubtotal);
  const tax = useSelector(selectCartTax);
  const shipping = useSelector(selectCartShipping);
  const total = useSelector(selectCartTotal);
  const isOpen = useSelector(selectCartIsOpen);
  const isLoggedIn = useSelector(selectIsLoggedIn);

  const handleCheckout = () => {
    dispatch(closeCart());
    if (isLoggedIn) {
      navigate('/checkout');
    } else {
      navigate('/login?redirect=/checkout');
    }
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div className="cart-backdrop" onClick={() => dispatch(closeCart())} />
      )}

      {/* Drawer */}
      <div className={`cart-drawer ${isOpen ? 'cart-drawer--open' : ''}`}>
        {/* Header */}
        <div className="cart-drawer__header">
          <div>
            <h2 className="cart-drawer__title">Shopping Cart</h2>
            <span className="cart-drawer__count">{count} {count === 1 ? 'item' : 'items'}</span>
          </div>
          <button
            className="cart-drawer__close"
            onClick={() => dispatch(closeCart())}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="cart-drawer__items">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <div className="cart-drawer__empty-icon">🛒</div>
              <p>Your cart is empty</p>
              <Link
                to="/products"
                className="cart-drawer__shop-btn"
                onClick={() => dispatch(closeCart())}
              >
                Browse Products
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item__image" />
                <div className="cart-item__info">
                  <p className="cart-item__name">{item.name}</p>
                  <p className="cart-item__price">{formatPrice(item.price)}</p>
                  <div className="cart-item__controls">
                    <div className="cart-item__qty">
                      <button
                        onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                        disabled={item.quantity <= 1}
                      >−</button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                      >+</button>
                    </div>
                    <span className="cart-item__total">{formatPrice(item.price * item.quantity)}</span>
                    <button
                      className="cart-item__remove"
                      onClick={() => dispatch(removeFromCart(item.id))}
                      aria-label="Remove item"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14H6L5 6" />
                        <path d="M10 11v6M14 11v6" />
                        <path d="M9 6V4h6v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__summary">
              <div className="cart-drawer__summary-row">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="cart-drawer__summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="free">FREE</span> : formatPrice(shipping)}</span>
              </div>
              <div className="cart-drawer__summary-row">
                <span>Tax (8%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
              {subtotal < 100 && (
                <p className="cart-drawer__free-shipping">
                  Add {formatPrice(100 - subtotal)} more for free shipping!
                </p>
              )}
              <div className="cart-drawer__total">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
            <button className="cart-drawer__checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
            <Link
              to="/cart"
              className="cart-drawer__view-cart"
              onClick={() => dispatch(closeCart())}
            >
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
