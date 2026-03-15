import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  selectCartItems, selectCartSubtotal, selectCartTax,
  selectCartShipping, selectCartTotal, clearCart,
} from '../../store/cartSlice';
import { selectCurrentUser, addOrder } from '../../store/userSlice';
import { formatPrice, validateEmail, validateCardNumber, formatCardNumber, generateOrderId } from '../../utils';
import './Checkout.css';

const STEPS = ['Shipping', 'Payment', 'Review'];

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const tax = useSelector(selectCartTax);
  const shipping = useSelector(selectCartShipping);
  const total = useSelector(selectCartTotal);
  const user = useSelector(selectCurrentUser);

  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);

  const [shippingData, setShippingData] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ')[1] || '',
    email: user?.email || '',
    phone: '',
    address: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zip: user?.address?.zip || '',
    country: user?.address?.country || 'United States',
  });

  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });

  const validateShipping = () => {
    const e = {};
    if (!shippingData.firstName.trim()) e.firstName = 'Required';
    if (!shippingData.lastName.trim()) e.lastName = 'Required';
    if (!validateEmail(shippingData.email)) e.email = 'Valid email required';
    if (!shippingData.address.trim()) e.address = 'Required';
    if (!shippingData.city.trim()) e.city = 'Required';
    if (!shippingData.zip.trim()) e.zip = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validatePayment = () => {
    const e = {};
    if (!validateCardNumber(paymentData.cardNumber)) e.cardNumber = 'Enter a valid 16-digit card number';
    if (!paymentData.cardName.trim()) e.cardName = 'Required';
    if (!/^\d{2}\/\d{2}$/.test(paymentData.expiry)) e.expiry = 'Format: MM/YY';
    if (!/^\d{3,4}$/.test(paymentData.cvv)) e.cvv = '3–4 digits';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (step === 0 && !validateShipping()) return;
    if (step === 1 && !validatePayment()) return;
    setErrors({});
    setStep((s) => s + 1);
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    await new Promise((r) => setTimeout(r, 1500));
    const order = {
      id: generateOrderId(),
      items,
      subtotal,
      tax,
      shipping,
      total,
      shippingAddress: shippingData,
      date: new Date().toISOString(),
      status: 'Confirmed',
    };
    dispatch(addOrder(order));
    dispatch(clearCart());
    navigate('/order-success', { state: { order } });
  };

  const updateShipping = (field, value) => {
    setShippingData((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const updatePayment = (field, value) => {
    if (field === 'cardNumber') value = formatCardNumber(value);
    if (field === 'expiry') {
      value = value.replace(/\D/g, '').slice(0, 4);
      if (value.length >= 2) value = value.slice(0, 2) + '/' + value.slice(2);
    }
    if (field === 'cvv') value = value.replace(/\D/g, '').slice(0, 4);
    setPaymentData((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  return (
    <div className="checkout">
      {/* Steps */}
      <div className="checkout__steps">
        {STEPS.map((label, i) => (
          <div key={label} className={`checkout__step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
            <div className="checkout__step-num">{i < step ? '✓' : i + 1}</div>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <div className="checkout__body">
        {/* Forms */}
        <div className="checkout__form-section">
          {/* Step 0: Shipping */}
          {step === 0 && (
            <div className="checkout__form animate-fade-in">
              <h2>Shipping Information</h2>
              <div className="checkout__grid-2">
                <div className="form-group">
                  <label>First Name</label>
                  <input value={shippingData.firstName} onChange={(e) => updateShipping('firstName', e.target.value)} className={errors.firstName ? 'error' : ''} />
                  {errors.firstName && <span className="form-error">{errors.firstName}</span>}
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input value={shippingData.lastName} onChange={(e) => updateShipping('lastName', e.target.value)} className={errors.lastName ? 'error' : ''} />
                  {errors.lastName && <span className="form-error">{errors.lastName}</span>}
                </div>
              </div>
              <div className="checkout__grid-2">
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" value={shippingData.email} onChange={(e) => updateShipping('email', e.target.value)} className={errors.email ? 'error' : ''} />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input type="tel" value={shippingData.phone} onChange={(e) => updateShipping('phone', e.target.value)} />
                </div>
              </div>
              <div className="form-group">
                <label>Street Address</label>
                <input value={shippingData.address} onChange={(e) => updateShipping('address', e.target.value)} className={errors.address ? 'error' : ''} />
                {errors.address && <span className="form-error">{errors.address}</span>}
              </div>
              <div className="checkout__grid-3">
                <div className="form-group">
                  <label>City</label>
                  <input value={shippingData.city} onChange={(e) => updateShipping('city', e.target.value)} className={errors.city ? 'error' : ''} />
                  {errors.city && <span className="form-error">{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input value={shippingData.state} onChange={(e) => updateShipping('state', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>ZIP Code</label>
                  <input value={shippingData.zip} onChange={(e) => updateShipping('zip', e.target.value)} className={errors.zip ? 'error' : ''} />
                  {errors.zip && <span className="form-error">{errors.zip}</span>}
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Payment */}
          {step === 1 && (
            <div className="checkout__form animate-fade-in">
              <h2>Payment Details</h2>
              <div className="checkout__card-preview">
                <div className="checkout__card">
                  <div className="checkout__card-chip">💳</div>
                  <div className="checkout__card-number">
                    {paymentData.cardNumber || '•••• •••• •••• ••••'}
                  </div>
                  <div className="checkout__card-footer">
                    <span>{paymentData.cardName || 'CARDHOLDER NAME'}</span>
                    <span>{paymentData.expiry || 'MM/YY'}</span>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label>Card Number</label>
                <input
                  value={paymentData.cardNumber}
                  onChange={(e) => updatePayment('cardNumber', e.target.value)}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  className={errors.cardNumber ? 'error' : ''}
                />
                {errors.cardNumber && <span className="form-error">{errors.cardNumber}</span>}
              </div>
              <div className="form-group">
                <label>Name on Card</label>
                <input
                  value={paymentData.cardName}
                  onChange={(e) => updatePayment('cardName', e.target.value.toUpperCase())}
                  placeholder="JOHN DOE"
                  className={errors.cardName ? 'error' : ''}
                />
                {errors.cardName && <span className="form-error">{errors.cardName}</span>}
              </div>
              <div className="checkout__grid-2">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input value={paymentData.expiry} onChange={(e) => updatePayment('expiry', e.target.value)} placeholder="MM/YY" maxLength={5} className={errors.expiry ? 'error' : ''} />
                  {errors.expiry && <span className="form-error">{errors.expiry}</span>}
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input value={paymentData.cvv} onChange={(e) => updatePayment('cvv', e.target.value)} placeholder="123" maxLength={4} className={errors.cvv ? 'error' : ''} type="password" />
                  {errors.cvv && <span className="form-error">{errors.cvv}</span>}
                </div>
              </div>
              <p className="checkout__secure-note">🔒 Your payment information is encrypted and secure.</p>
            </div>
          )}

          {/* Step 2: Review */}
          {step === 2 && (
            <div className="checkout__form animate-fade-in">
              <h2>Review Your Order</h2>
              <div className="checkout__review-items">
                {items.map((item) => (
                  <div key={item.id} className="checkout__review-item">
                    <img src={item.image} alt={item.name} />
                    <div>
                      <p className="checkout__review-item-name">{item.name}</p>
                      <p className="checkout__review-item-qty">Qty: {item.quantity}</p>
                    </div>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="checkout__review-address">
                <h4>Shipping To</h4>
                <p>{shippingData.firstName} {shippingData.lastName}</p>
                <p>{shippingData.address}, {shippingData.city}, {shippingData.state} {shippingData.zip}</p>
                <p>{shippingData.email}</p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="checkout__nav">
            {step > 0 && (
              <button className="checkout__back-btn" onClick={() => setStep((s) => s - 1)}>
                ← Back
              </button>
            )}
            {step < 2 ? (
              <button className="checkout__next-btn" onClick={handleNext}>
                Continue →
              </button>
            ) : (
              <button
                className="checkout__place-btn"
                onClick={handlePlaceOrder}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <span className="checkout__processing">Processing...</span>
                ) : (
                  `Place Order · ${formatPrice(total)}`
                )}
              </button>
            )}
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="checkout__sidebar">
          <h3>Order Summary</h3>
          <div className="checkout__sidebar-items">
            {items.map((item) => (
              <div key={item.id} className="checkout__sidebar-item">
                <img src={item.image} alt={item.name} />
                <span>{item.name}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="checkout__sidebar-totals">
            <div><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div><span>Shipping</span><span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
            <div><span>Tax</span><span>{formatPrice(tax)}</span></div>
            <div className="checkout__sidebar-total"><span>Total</span><span>{formatPrice(total)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
