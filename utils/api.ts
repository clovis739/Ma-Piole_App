import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api';

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async getAuthHeader(): Promise<Record<string, string>> {
    const token = await AsyncStorage.getItem('@ma_piole_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${this.baseURL}${endpoint}`;
      const authHeader = await this.getAuthHeader();

      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...authHeader,
          ...options.headers,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || `HTTP error! status: ${response.status}`);
      }

      return {
        success: true,
        data: data.data || data,
        message: data.message,
      };
    } catch (error) {
      console.error('API Error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async patch<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  async upload<T>(endpoint: string, formData: FormData): Promise<ApiResponse<T>> {
    try {
      const url = `${this.baseURL}${endpoint}`;
      const authHeader = await this.getAuthHeader();

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          ...authHeader,
          // Don't set Content-Type for FormData, let the browser set it
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || `HTTP error! status: ${response.status}`);
      }

      return {
        success: true,
        data: data.data || data,
        message: data.message,
      };
    } catch (error) {
      console.error('Upload Error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Upload failed',
      };
    }
  }
}

// Create and export API client instance
export const apiClient = new ApiClient(API_BASE_URL);

// Specific API methods for different endpoints
export const api = {
  // Auth endpoints
  auth: {
    login: (email: string, password: string) =>
      apiClient.post('/auth/login', { email, password }),
    register: (userData: any) =>
      apiClient.post('/auth/register', userData),
    logout: () => apiClient.post('/auth/logout'),
    refreshToken: () => apiClient.post('/auth/refresh'),
    getProfile: () => apiClient.get('/auth/profile'),
    updateProfile: (userData: any) => apiClient.put('/auth/profile', userData),
    changePassword: (oldPassword: string, newPassword: string) =>
      apiClient.post('/auth/change-password', { oldPassword, newPassword }),
  },

  // Properties endpoints
  properties: {
    getAll: (params?: any) => {
      const query = new URLSearchParams(params).toString();
      return apiClient.get(`/properties${query ? `?${query}` : ''}`);
    },
    getById: (id: string) => apiClient.get(`/properties/${id}`),
    create: (propertyData: any) => apiClient.post('/properties', propertyData),
    update: (id: string, propertyData: any) => apiClient.put(`/properties/${id}`, propertyData),
    delete: (id: string) => apiClient.delete(`/properties/${id}`),
    uploadImages: (id: string, images: FormData) => apiClient.upload(`/properties/${id}/images`, images),
  },

  // Visits endpoints
  visits: {
    getAll: () => apiClient.get('/visits'),
    getById: (id: string) => apiClient.get(`/visits/${id}`),
    create: (visitData: any) => apiClient.post('/visits', visitData),
    update: (id: string, visitData: any) => apiClient.put(`/visits/${id}`, visitData),
    cancel: (id: string) => apiClient.delete(`/visits/${id}`),
  },

  // Reservations endpoints
  reservations: {
    getAll: () => apiClient.get('/reservations'),
    getById: (id: string) => apiClient.get(`/reservations/${id}`),
    create: (reservationData: any) => apiClient.post('/reservations', reservationData),
    update: (id: string, reservationData: any) => apiClient.put(`/reservations/${id}`, reservationData),
    cancel: (id: string) => apiClient.delete(`/reservations/${id}`),
  },

  // Wishlist endpoints
  wishlist: {
    getAll: () => apiClient.get('/wishlist'),
    add: (propertyId: string) => apiClient.post('/wishlist', { propertyId }),
    remove: (propertyId: string) => apiClient.delete(`/wishlist/${propertyId}`),
  },

  // Reviews endpoints
  reviews: {
    getByProperty: (propertyId: string) => apiClient.get(`/reviews/property/${propertyId}`),
    create: (reviewData: any) => apiClient.post('/reviews', reviewData),
    update: (id: string, reviewData: any) => apiClient.put(`/reviews/${id}`, reviewData),
    delete: (id: string) => apiClient.delete(`/reviews/${id}`),
  },
};

export default api;
