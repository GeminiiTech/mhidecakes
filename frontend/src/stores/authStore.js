import { create } from 'zustand';
import { login as loginApi, register as registerApi, getMe } from '../api';

const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const { data } = await loginApi({ email, password });
      localStorage.setItem('token', data.access_token);
      set({ user: data.user, token: data.access_token, loading: false });
      return true;
    } catch (err) {
      set({ error: err.response?.data?.detail || 'Login failed', loading: false });
      return false;
    }
  },

  register: async (email, full_name, password) => {
    set({ loading: true, error: null });
    try {
      await registerApi({ email, full_name, password });
      // Auto-login after register
      const { data } = await loginApi({ email, password });
      localStorage.setItem('token', data.access_token);
      set({ user: data.user, token: data.access_token, loading: false });
      return true;
    } catch (err) {
      set({ error: err.response?.data?.detail || 'Registration failed', loading: false });
      return false;
    }
  },

  fetchUser: async () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
      const { data } = await getMe();
      set({ user: data, token });
    } catch {
      localStorage.removeItem('token');
      set({ user: null, token: null });
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },

  clearError: () => set({ error: null }),
}));

export default useAuthStore;
