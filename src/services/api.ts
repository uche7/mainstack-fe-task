import axios from 'axios';
import { User, Wallet, Transaction } from '@/types';

const API_BASE_URL = 'https://fe-task-api.mainstack.io';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const apiService = {
  // Get user data
  async getUser(): Promise<User> {
    try {
      const response = await api.get<User>('/user');
      return response.data;
    } catch (error) {
      console.error('Error fetching user:', error);
      throw new Error('Failed to fetch user data');
    }
  },

  // Get wallet data
  async getWallet(): Promise<Wallet> {
    try {
      const response = await api.get<Wallet>('/wallet');
      return response.data;
    } catch (error) {
      console.error('Error fetching wallet:', error);
      throw new Error('Failed to fetch wallet data');
    }
  },

  // Get transactions
  async getTransactions(): Promise<Transaction[]> {
    try {
      const response = await api.get<Transaction[]>('/transactions');
      return response.data;
    } catch (error) {
      console.error('Error fetching transactions:', error);
      throw new Error('Failed to fetch transactions');
    }
  },
};

export default apiService;
