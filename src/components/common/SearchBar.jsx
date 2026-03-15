import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchProducts } from '../../services/api';
import { debounce } from '../../utils';
import './SearchBar.css';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  // Debounced search
  const doSearch = debounce(async (q) => {
    if (!q.trim()) { setResults([]); return; }
    setIsLoading(true);
    try {
      const data = await searchProducts(q);
      setResults(data);
      setIsOpen(true);
    } finally {
      setIsLoading(false);
    }
  }, 300);

  useEffect(() => {
    doSearch(query);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setSearchExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (product) => {
    navigate(`/products/${product.id}`);
    setQuery('');
    setIsOpen(false);
    setSearchExpanded(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query)}`);
      setIsOpen(false);
      setSearchExpanded(false);
    }
  };

  return (
    <div className={`search-bar ${searchExpanded ? 'search-bar--expanded' : ''}`} ref={containerRef}>
      {/* Mobile toggle */}
      <button
        className="search-bar__icon-toggle"
        onClick={() => {
          setSearchExpanded(true);
          setTimeout(() => inputRef.current?.focus(), 100);
        }}
        aria-label="Open search"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
      </button>

      <form className="search-bar__form" onSubmit={handleSubmit}>
        <svg className="search-bar__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query && setIsOpen(true)}
          placeholder="Search products..."
          className="search-bar__input"
          aria-label="Search"
        />
        {query && (
          <button
            type="button"
            className="search-bar__clear"
            onClick={() => { setQuery(''); setResults([]); setIsOpen(false); }}
          >
            ×
          </button>
        )}
      </form>

      {/* Autocomplete dropdown */}
      {isOpen && (
        <div className="search-bar__dropdown">
          {isLoading ? (
            <div className="search-bar__loading">Searching...</div>
          ) : results.length > 0 ? (
            <>
              <div className="search-bar__label">Results</div>
              {results.map((product) => (
                <button
                  key={product.id}
                  className="search-bar__result"
                  onClick={() => handleSelect(product)}
                >
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <div>
                    <span className="search-bar__result-name">{product.name}</span>
                    <span className="search-bar__result-meta">{product.category} · ${product.price}</span>
                  </div>
                </button>
              ))}
              <button
                className="search-bar__view-all"
                onClick={() => {
                  navigate(`/products?search=${encodeURIComponent(query)}`);
                  setIsOpen(false);
                }}
              >
                View all results →
              </button>
            </>
          ) : (
            <div className="search-bar__empty">No products found for "{query}"</div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
