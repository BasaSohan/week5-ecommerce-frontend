import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { formatPrice } from '../utils';
import './OrderSuccess.css';

const OrderSuccess = () => {
  const location = useLocation();
  const order = location.state?.order;

  return (
    <div className="order-success">
      <div className="container">
        <div className="order-success__card">
          <div className="order-success__icon">✓</div>
          <h1 className="order-success__title">Order Confirmed!</h1>
          <p className="order-success__subtitle">
            Thank you for your purchase. Your order has been placed successfully.
          </p>

          {order && (
            <>
              <div className="order-success__meta">
                <div className="order-success__meta-item">
                  <span>Order ID</span>
                  <strong>{order.id}</strong>
                </div>
                <div className="order-success__meta-item">
                  <span>Date</span>
                  <strong>{new Date(order.date).toLocaleDateString()}</strong>
                </div>
                <div className="order-success__meta-item">
                  <span>Total Paid</span>
                  <strong>{formatPrice(order.total)}</strong>
                </div>
                <div className="order-success__meta-item">
                  <span>Status</span>
                  <strong className="order-success__status">{order.status}</strong>
                </div>
              </div>

              <div className="order-success__items">
                <h3>Items Ordered</h3>
                {order.items.map((item) => (
                  <div key={item.id} className="order-success__item">
                    <img src={item.image} alt={item.name} />
                    <span>{item.name}</span>
                    <span>×{item.quantity}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="order-success__address">
                <h3>Shipping To</h3>
                <p>
                  {order.shippingAddress.firstName} {order.shippingAddress.lastName}<br />
                  {order.shippingAddress.address}<br />
                  {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
                </p>
              </div>
            </>
          )}

          <div className="order-success__actions">
            <Link to="/products" className="order-success__shop-btn">
              Continue Shopping
            </Link>
            <Link to="/" className="order-success__home-btn">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
