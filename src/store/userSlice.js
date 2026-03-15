import { createSlice } from '@reduxjs/toolkit';

const DEMO_USER = {
  id: 1,
  name: 'Alex Johnson',
  email: 'demo@shop.com',
  password: 'demo123',
  avatar: 'AJ',
  address: {
    street: '123 Main Street',
    city: 'San Francisco',
    state: 'CA',
    zip: '94102',
    country: 'United States',
  },
};

const loadUserFromStorage = () => {
  try {
    const saved = localStorage.getItem('luxeshop_user');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

const userSlice = createSlice({
  name: 'user',
  initialState: {
    currentUser: loadUserFromStorage(),
    isLoading: false,
    error: null,
    orders: [],
  },
  reducers: {
    loginStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.currentUser = action.payload;
      state.isLoading = false;
      state.error = null;
      localStorage.setItem('luxeshop_user', JSON.stringify(action.payload));
    },
    loginFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.currentUser = null;
      state.error = null;
      localStorage.removeItem('luxeshop_user');
    },
    addOrder: (state, action) => {
      state.orders.unshift(action.payload);
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

// Thunk for login simulation
export const loginUser = (email, password) => (dispatch) => {
  dispatch(loginStart());
  // Simulate async API call
  setTimeout(() => {
    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      const { password: _, ...userWithoutPassword } = DEMO_USER;
      dispatch(loginSuccess(userWithoutPassword));
    } else {
      dispatch(loginFailure('Invalid email or password. Try demo@shop.com / demo123'));
    }
  }, 800);
};

export const selectCurrentUser = (state) => state.user.currentUser;
export const selectIsLoggedIn = (state) => !!state.user.currentUser;
export const selectUserLoading = (state) => state.user.isLoading;
export const selectUserError = (state) => state.user.error;
export const selectOrders = (state) => state.user.orders;

export const { loginStart, loginSuccess, loginFailure, logout, addOrder, clearError } = userSlice.actions;

export default userSlice.reducer;
