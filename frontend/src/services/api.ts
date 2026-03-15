import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach access token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auto-refresh token on 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        try {
          const { data } = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refreshToken,
          });
          localStorage.setItem('accessToken', data.accessToken);
          originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
          return api(originalRequest);
        } catch {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          window.location.href = '/login';
        }
      }
    }

    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data: { name: string; email: string; password: string; phone?: string }) =>
    api.post('/auth/register', data),

  login: (email: string, password: string, deviceId?: string) =>
    api.post('/auth/login', { email, password, deviceId }),

  verifyOtp: (tempToken: string, otpCode: string) =>
    api.post('/auth/verify-otp', { tempToken, otpCode }),

  setup2FA: (method: string = 'authenticator') =>
    api.post('/auth/2fa/setup', { method }),

  verify2FASetup: (otpCode: string) =>
    api.post('/auth/2fa/verify-setup', { otpCode }),

  disable2FA: (otpCode: string) =>
    api.post('/auth/2fa/disable', { otpCode }),

  refreshToken: (refreshToken: string) =>
    api.post('/auth/refresh', { refreshToken }),

  logout: () => api.post('/auth/logout'),

  me: () => api.get('/auth/me'),
};

export const securityAPI = {
  getActivityLogs: (limit?: number, offset?: number) =>
    api.get('/security/logs', { params: { limit, offset } }),

  getAlerts: (unresolved?: boolean) =>
    api.get('/security/alerts', { params: { unresolved } }),

  resolveAlert: (alertId: string) =>
    api.post(`/security/alerts/${alertId}/resolve`),

  getSessions: () => api.get('/security/sessions'),

  terminateSession: (sessionId: string) =>
    api.delete(`/security/sessions/${sessionId}`),
};

export default api;
