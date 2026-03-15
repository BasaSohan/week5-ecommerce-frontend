// Mock product database — simulates API responses
export const products = [
  {
    id: 1,
    name: 'Wireless Noise-Cancelling Headphones',
    price: 299.99,
    originalPrice: 399.99,
    category: 'Electronics',
    rating: 4.8,
    reviews: 2847,
    stock: 15,
    description: 'Premium wireless headphones with industry-leading noise cancellation, 30-hour battery life, and exceptional sound quality. Perfect for music lovers and professionals alike.',
    features: ['30hr battery', 'ANC technology', 'Foldable design', 'Quick charge'],
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80',
    ],
    badge: 'Best Seller',
    isFeatured: true,
  },
  {
    id: 2,
    name: 'Minimalist Leather Watch',
    price: 189.99,
    originalPrice: null,
    category: 'Accessories',
    rating: 4.6,
    reviews: 1203,
    stock: 8,
    description: 'Elegant minimalist watch with genuine leather strap, sapphire crystal glass, and Swiss movement. A timeless piece for the modern professional.',
    features: ['Swiss movement', 'Sapphire crystal', 'Genuine leather', 'Water resistant 50m'],
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
      'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=600&q=80',
    ],
    badge: 'Premium',
    isFeatured: true,
  },
  {
    id: 3,
    name: 'Ergonomic Mechanical Keyboard',
    price: 149.99,
    originalPrice: 179.99,
    category: 'Electronics',
    rating: 4.7,
    reviews: 934,
    stock: 22,
    description: 'Compact TKL mechanical keyboard with Cherry MX switches, per-key RGB backlighting, and aircraft-grade aluminum chassis.',
    features: ['Cherry MX switches', 'Per-key RGB', 'Aluminum chassis', 'N-key rollover'],
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80',
      'https://images.unsplash.com/photo-1601445638532-1ce5adb7f6b2?w=600&q=80',
    ],
    badge: 'Sale',
    isFeatured: false,
  },
  {
    id: 4,
    name: 'Premium Leather Wallet',
    price: 79.99,
    originalPrice: null,
    category: 'Accessories',
    rating: 4.5,
    reviews: 567,
    stock: 40,
    description: 'Slim bifold wallet crafted from full-grain Italian leather with RFID-blocking technology and 8 card slots.',
    features: ['Full-grain leather', 'RFID blocking', '8 card slots', 'Slim profile'],
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80',
    ],
    badge: null,
    isFeatured: false,
  },
  {
    id: 5,
    name: 'Smart Fitness Tracker',
    price: 129.99,
    originalPrice: 159.99,
    category: 'Electronics',
    rating: 4.4,
    reviews: 1876,
    stock: 31,
    description: 'Advanced fitness tracker with 24/7 heart rate monitoring, sleep tracking, GPS, and 7-day battery life. IP68 waterproof.',
    features: ['Heart rate monitor', 'GPS tracking', 'Sleep analysis', '7-day battery'],
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&q=80',
    ],
    badge: 'Sale',
    isFeatured: true,
  },
  {
    id: 6,
    name: 'Portable Bluetooth Speaker',
    price: 89.99,
    originalPrice: null,
    category: 'Electronics',
    rating: 4.3,
    reviews: 2105,
    stock: 18,
    description: '360° surround sound with 20-hour playtime, IPX7 waterproof rating, and built-in power bank. The perfect adventure companion.',
    features: ['360° sound', '20hr battery', 'IPX7 waterproof', 'Power bank'],
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80',
    ],
    badge: null,
    isFeatured: false,
  },
  {
    id: 7,
    name: 'Merino Wool Crewneck Sweater',
    price: 119.99,
    originalPrice: null,
    category: 'Clothing',
    rating: 4.7,
    reviews: 423,
    stock: 14,
    description: 'Ultra-soft 100% Merino wool sweater with temperature-regulating properties. Machine washable and ethically sourced.',
    features: ['100% Merino wool', 'Machine washable', 'Temperature regulating', 'Ethically sourced'],
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80',
    ],
    badge: 'New',
    isFeatured: false,
  },
  {
    id: 8,
    name: 'Stainless Steel Water Bottle',
    price: 39.99,
    originalPrice: 49.99,
    category: 'Sports',
    rating: 4.6,
    reviews: 3241,
    stock: 55,
    description: 'Double-wall vacuum insulated bottle that keeps drinks cold 24hrs or hot 12hrs. BPA-free and dishwasher safe.',
    features: ['Vacuum insulated', '24hr cold / 12hr hot', 'BPA-free', 'Dishwasher safe'],
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80',
    ],
    badge: 'Sale',
    isFeatured: false,
  },
  {
    id: 9,
    name: 'Running Shoes Pro',
    price: 159.99,
    originalPrice: null,
    category: 'Sports',
    rating: 4.5,
    reviews: 789,
    stock: 27,
    description: 'Lightweight carbon-fiber plate running shoes with responsive foam midsole. Engineered for speed and endurance.',
    features: ['Carbon fiber plate', 'Responsive foam', 'Breathable mesh', 'Reflective details'],
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600&q=80',
    ],
    badge: 'New',
    isFeatured: true,
  },
  {
    id: 10,
    name: 'Ceramic Pour-Over Coffee Set',
    price: 64.99,
    originalPrice: null,
    category: 'Home',
    rating: 4.8,
    reviews: 312,
    stock: 9,
    description: 'Artisan ceramic pour-over dripper with matching server. Designed to brew the perfect cup through precise water flow.',
    features: ['Food-safe ceramic', 'Easy to clean', 'Precise flow rate', 'Gift-ready packaging'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    ],
    badge: 'Popular',
    isFeatured: false,
  },
  {
    id: 11,
    name: 'Wireless Charging Pad',
    price: 49.99,
    originalPrice: 59.99,
    category: 'Electronics',
    rating: 4.2,
    reviews: 1456,
    stock: 33,
    description: '15W fast wireless charging pad compatible with all Qi-enabled devices. Ultra-slim with LED indicator.',
    features: ['15W fast charging', 'Qi compatible', 'LED indicator', 'Anti-slip base'],
    image: 'https://images.unsplash.com/photo-1591370874773-6702e8f12fd8?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1591370874773-6702e8f12fd8?w=600&q=80',
    ],
    badge: 'Sale',
    isFeatured: false,
  },
  {
    id: 12,
    name: 'Linen Throw Blanket',
    price: 89.99,
    originalPrice: null,
    category: 'Home',
    rating: 4.9,
    reviews: 198,
    stock: 12,
    description: 'Handwoven linen throw blanket with natural dye. Soft, breathable, and sustainable — ideal for all seasons.',
    features: ['100% linen', 'Natural dyes', 'Handwoven', 'All-season weight'],
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
    ],
    badge: 'New',
    isFeatured: false,
  },
];

// Simulated API functions
export const fetchProducts = () =>
  new Promise((resolve) => setTimeout(() => resolve(products), 300));

export const fetchProductById = (id) =>
  new Promise((resolve, reject) => {
    const product = products.find((p) => p.id === parseInt(id));
    setTimeout(() => {
      if (product) resolve(product);
      else reject(new Error('Product not found'));
    }, 200);
  });

export const searchProducts = (query) =>
  new Promise((resolve) => {
    const results = products.filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
    );
    setTimeout(() => resolve(results.slice(0, 5)), 150);
  });
