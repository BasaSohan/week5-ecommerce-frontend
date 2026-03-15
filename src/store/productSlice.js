import { createSlice } from '@reduxjs/toolkit';
import { products } from '../services/api';

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: products,
    wishlist: JSON.parse(localStorage.getItem('luxeshop_wishlist') || '[]'),
    filters: {
      category: 'all',
      minPrice: 0,
      maxPrice: 1000,
      minRating: 0,
      search: '',
    },
    sortBy: 'featured',
  },
  reducers: {
    setFilter: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    resetFilters: (state) => {
      state.filters = {
        category: 'all',
        minPrice: 0,
        maxPrice: 1000,
        minRating: 0,
        search: '',
      };
      state.sortBy = 'featured';
    },
    toggleWishlist: (state, action) => {
      const id = action.payload;
      if (state.wishlist.includes(id)) {
        state.wishlist = state.wishlist.filter((wid) => wid !== id);
      } else {
        state.wishlist.push(id);
      }
      localStorage.setItem('luxeshop_wishlist', JSON.stringify(state.wishlist));
    },
  },
});

// Selectors
export const selectAllProducts = (state) => state.products.items;
export const selectFilters = (state) => state.products.filters;
export const selectSortBy = (state) => state.products.sortBy;
export const selectWishlist = (state) => state.products.wishlist;
export const selectCategories = (state) => [
  'all',
  ...new Set(state.products.items.map((p) => p.category)),
];

export const selectFilteredProducts = (state) => {
  const { items, filters, sortBy } = state.products;

  let filtered = items.filter((p) => {
    if (filters.category !== 'all' && p.category !== filters.category) return false;
    if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;
    if (p.rating < filters.minRating) return false;
    if (
      filters.search &&
      !p.name.toLowerCase().includes(filters.search.toLowerCase()) &&
      !p.description.toLowerCase().includes(filters.search.toLowerCase())
    )
      return false;
    return true;
  });

  switch (sortBy) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'name-asc':
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'popularity':
      filtered.sort((a, b) => b.reviews - a.reviews);
      break;
    default:
      break;
  }

  return filtered;
};

export const selectProductById = (id) => (state) =>
  state.products.items.find((p) => p.id === parseInt(id));

export const { setFilter, setSortBy, resetFilters, toggleWishlist } = productSlice.actions;

export default productSlice.reducer;
