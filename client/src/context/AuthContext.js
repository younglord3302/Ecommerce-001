import React, { createContext, useReducer, useEffect } from 'react';
import axios from 'axios';

// Set base URL for API calls
const API_BASE_URL = 'http://localhost:5000/api';

// Initial state
const initialState = {
  user: null,
  loading: false,
  error: null,
  isAuthenticated: false,
  token: localStorage.getItem('token')
};

// Action types
const LOGIN_START = 'LOGIN_START';
const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
const LOGIN_FAIL = 'LOGIN_FAIL';
const LOGOUT = 'LOGOUT';
const REGISTER_START = 'REGISTER_START';
const REGISTER_SUCCESS = 'REGISTER_SUCCESS';
const REGISTER_FAIL = 'REGISTER_FAIL';
const LOAD_USER_START = 'LOAD_USER_START';
const LOAD_USER_SUCCESS = 'LOAD_USER_SUCCESS';
const LOAD_USER_FAIL = 'LOAD_USER_FAIL';
const CLEAR_ERROR = 'CLEAR_ERROR';

// AuthReducer
const authReducer = (state, action) => {
  switch (action.type) {
    case LOGIN_START:
    case REGISTER_START:
    case LOAD_USER_START:
      return {
        ...state,
        loading: true,
        error: null
      };
    case LOGIN_SUCCESS:
    case REGISTER_SUCCESS:
    case LOAD_USER_SUCCESS:
      localStorage.setItem('token', action.payload.token);
      return {
        ...state,
        user: action.payload,
        token: action.payload.token,
        isAuthenticated: true,
        loading: false
      };
    case LOGIN_FAIL:
    case REGISTER_FAIL:
    case LOAD_USER_FAIL:
      localStorage.removeItem('token');
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        error: action.payload
      };
    case LOGOUT:
      localStorage.removeItem('token');
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false
      };
    case CLEAR_ERROR:
      return {
        ...state,
        error: null
      };
    default:
      return state;
  }
};

// Create context
export const AuthContext = createContext();

// AuthProvider component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Load user on app start
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('token');

      if (token) {
        dispatch({ type: LOAD_USER_START });

        try {
          const config = {
            headers: {
              Authorization: `Bearer ${token}`
            }
          };

          const res = await axios.get(`${API_BASE_URL}/auth/me`, config);

          dispatch({
            type: LOAD_USER_SUCCESS,
            payload: { ...res.data.data, token }
          });
        } catch (err) {
          dispatch({
            type: LOAD_USER_FAIL,
            payload: err.response?.data?.message || 'Failed to load user'
          });
        }
      }
    };

    loadUser();
  }, []);

  // Login function
  const login = async (email, password) => {
    dispatch({ type: LOGIN_START });

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json'
        }
      };

      const res = await axios.post(
        `${API_BASE_URL}/auth/login`,
        { email, password },
        config
      );

      dispatch({
        type: LOGIN_SUCCESS,
        payload: res.data.data
      });

      return { success: true };
    } catch (err) {
      dispatch({
        type: LOGIN_FAIL,
        payload: err.response?.data?.message || 'Login failed'
      });

      return {
        success: false,
        error: err.response?.data?.message || 'Login failed'
      };
    }
  };

  // Register function
  const register = async (name, email, password) => {
    dispatch({ type: REGISTER_START });

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json'
        }
      };

      const res = await axios.post(
        `${API_BASE_URL}/auth/register`,
        { name, email, password },
        config
      );

      dispatch({
        type: REGISTER_SUCCESS,
        payload: res.data.data
      });

      return { success: true };
    } catch (err) {
      dispatch({
        type: REGISTER_FAIL,
        payload: err.response?.data?.message || 'Registration failed'
      });

      return {
        success: false,
        error: err.response?.data?.message || 'Registration failed'
      };
    }
  };

  // Logout function
  const logout = () => {
    dispatch({ type: LOGOUT });
  };

  // Clear errors
  const clearError = () => {
    dispatch({ type: CLEAR_ERROR });
  };

  return (
    <AuthContext.Provider
      value={{
        user: state.user,
        loading: state.loading,
        error: state.error,
        isAuthenticated: state.isAuthenticated,
        token: state.token,
        login,
        register,
        logout,
        clearError
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
