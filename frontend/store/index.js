import { create } from 'zustand';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const useAuthStore = create((set, get) => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,

  // Load token from localStorage
  init: () => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      const user = localStorage.getItem('user');
      if (token && user) {
        set({ token, user: JSON.parse(user) });
      }
    }
  },

  // Register
  register: async (firstName, lastName, email, password, userType = 'customer') => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/api/auth/register`, {
        firstName,
        lastName,
        email,
        password,
        userType,
      });

      const { token, user } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      set({ token, user, isLoading: false });
      return { success: true };
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Registration failed';
      set({ error: errorMsg, isLoading: false });
      return { success: false, error: errorMsg };
    }
  },

  // Login
  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/api/auth/login`, {
        email,
        password,
      });

      const { token, user } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      set({ token, user, isLoading: false });
      return { success: true };
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Login failed';
      set({ error: errorMsg, isLoading: false });
      return { success: false, error: errorMsg };
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ user: null, token: null });
  },

  // Get current user
  getCurrentUser: async () => {
    const token = get().token;
    if (!token) return;

    try {
      const response = await axios.get(`${API_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ user: response.data });
    } catch (error) {
      console.error('Failed to get current user');
    }
  },
}));

export const useEventStore = create((set, get) => ({
  events: [],
  isLoading: false,
  error: null,

  // Create event
  createEvent: async (eventData) => {
    const token = useAuthStore.getState().token;
    if (!token) return { success: false, error: 'Not authenticated' };

    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/api/events`, eventData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set((state) => ({ events: [response.data, ...state.events], isLoading: false }));
      return { success: true, event: response.data };
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Failed to create event';
      set({ error: errorMsg, isLoading: false });
      return { success: false, error: errorMsg };
    }
  },

  // Fetch events
  fetchEvents: async () => {
    const token = useAuthStore.getState().token;
    if (!token) return;

    set({ isLoading: true, error: null });
    try {
      const response = await axios.get(`${API_URL}/api/events`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ events: response.data, isLoading: false });
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Failed to fetch events';
      set({ error: errorMsg, isLoading: false });
    }
  },

  // Delete event
  deleteEvent: async (eventId) => {
    const token = useAuthStore.getState().token;
    if (!token) return { success: false, error: 'Not authenticated' };

    try {
      await axios.delete(`${API_URL}/api/events/${eventId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set((state) => ({
        events: state.events.filter((e) => e._id !== eventId),
      }));
      return { success: true };
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Failed to delete event';
      return { success: false, error: errorMsg };
    }
  },
}));

export const useQRCodeStore = create((set, get) => ({
  qrCodes: [],
  isLoading: false,
  error: null,

  // Generate QR code
  generateQRCode: async (eventId, displayName, requiresPayment = false, price = 0) => {
    const token = useAuthStore.getState().token;
    if (!token) return { success: false, error: 'Not authenticated' };

    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(
        `${API_URL}/api/qrcodes`,
        { eventId, displayName, requiresPayment, price },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      set((state) => ({ qrCodes: [response.data, ...state.qrCodes], isLoading: false }));
      return { success: true, qrCode: response.data };
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Failed to generate QR code';
      set({ error: errorMsg, isLoading: false });
      return { success: false, error: errorMsg };
    }
  },

  // Fetch QR codes
  fetchQRCodes: async (eventId = null) => {
    const token = useAuthStore.getState().token;
    if (!token) return;

    set({ isLoading: true });
    try {
      const url = eventId 
        ? `${API_URL}/api/qrcodes/list?eventId=${eventId}`
        : `${API_URL}/api/qrcodes/list`;
      
      const response = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ qrCodes: response.data, isLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch QR codes', isLoading: false });
    }
  },
}));
