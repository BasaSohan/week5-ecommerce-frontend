// Formatting utilities
export const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);

export const formatDiscount = (original, current) => {
  if (!original || original <= current) return null;
  return Math.round(((original - current) / original) * 100);
};

// Star rating helper
export const getStarArray = (rating) => {
  return Array.from({ length: 5 }, (_, i) => {
    if (i < Math.floor(rating)) return 'full';
    if (i < rating) return 'half';
    return 'empty';
  });
};

// Debounce
export const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

// Truncate text
export const truncate = (text, maxLength) =>
  text.length > maxLength ? text.slice(0, maxLength) + '...' : text;

// Generate order ID
export const generateOrderId = () =>
  'ORD-' + Date.now().toString(36).toUpperCase();

// Validate email
export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// Validate card number (basic Luhn)
export const validateCardNumber = (number) => {
  const cleaned = number.replace(/\s/g, '');
  return /^\d{16}$/.test(cleaned);
};

// Format card number with spaces
export const formatCardNumber = (value) => {
  return value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim();
};
