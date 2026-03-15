import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import {
  selectFilteredProducts, selectFilters, selectSortBy,
  selectCategories, setFilter, setSortBy, resetFilters,
} from '../store/productSlice';
import ProductCard from '../components/ProductCard/ProductCard';
import './ProductList.css';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A–Z' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popularity', label: 'Most Popular' },
];

const ProductList = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const products = useSelector(selectFilteredProducts);
  const filters = useSelector(selectFilters);
  const sortBy = useSelector(selectSortBy);
  const categories = useSelector(selectCategories);

  // Apply URL params on mount
  useEffect(() => {
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    if (category) dispatch(setFilter({ category }));
    if (search) dispatch(setFilter({ search }));
  }, []);

  return (
    <div className="product-list-page">
      <div className="container">
        {/* Page Header */}
        <div className="product-list-page__header">
          <div>
            <h1 className="product-list-page__title">
              {filters.category !== 'all' ? filters.category : 'All Products'}
            </h1>
            <p className="product-list-page__count">{products.length} products found</p>
          </div>
        </div>

        <div className="product-list-page__layout">
          {/* Sidebar Filters */}
          <aside className="filters-panel">
            <div className="filters-panel__header">
              <h3>Filters</h3>
              <button className="filters-panel__reset" onClick={() => dispatch(resetFilters())}>
                Reset all
              </button>
            </div>

            {/* Category */}
            <div className="filter-group">
              <h4 className="filter-group__title">Category</h4>
              <div className="filter-group__options">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    className={`filter-btn ${filters.category === cat ? 'filter-btn--active' : ''}`}
                    onClick={() => dispatch(setFilter({ category: cat }))}
                  >
                    {cat === 'all' ? 'All Categories' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="filter-group">
              <h4 className="filter-group__title">
                Price Range
                <span className="filter-group__value">
                  ${filters.minPrice} – ${filters.maxPrice === 1000 ? '1000+' : filters.maxPrice}
                </span>
              </h4>
              <div className="price-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minPrice || ''}
                  onChange={(e) => dispatch(setFilter({ minPrice: Number(e.target.value) || 0 }))}
                  min={0}
                />
                <span>to</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxPrice === 1000 ? '' : filters.maxPrice}
                  onChange={(e) => dispatch(setFilter({ maxPrice: Number(e.target.value) || 1000 }))}
                  min={0}
                />
              </div>
            </div>

            {/* Min Rating */}
            <div className="filter-group">
              <h4 className="filter-group__title">Minimum Rating</h4>
              <div className="filter-group__options">
                {[0, 3, 4, 4.5].map((rating) => (
                  <button
                    key={rating}
                    className={`filter-btn ${filters.minRating === rating ? 'filter-btn--active' : ''}`}
                    onClick={() => dispatch(setFilter({ minRating: rating }))}
                  >
                    {rating === 0 ? 'All Ratings' : `${rating}★ & up`}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Products */}
          <div className="product-list-page__main">
            {/* Toolbar */}
            <div className="product-list-page__toolbar">
              {filters.search && (
                <span className="search-tag">
                  Results for: "<strong>{filters.search}</strong>"
                  <button onClick={() => dispatch(setFilter({ search: '' }))}>×</button>
                </span>
              )}
              <div className="sort-select-wrap">
                <label>Sort by:</label>
                <select
                  value={sortBy}
                  onChange={(e) => dispatch(setSortBy(e.target.value))}
                  className="sort-select"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {products.length === 0 ? (
              <div className="product-list-page__empty">
                <div className="product-list-page__empty-icon">🔍</div>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms.</p>
                <button
                  className="product-list-page__empty-btn"
                  onClick={() => dispatch(resetFilters())}
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="products-grid">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
