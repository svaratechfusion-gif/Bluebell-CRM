import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { authAPI } from '../services/api';

interface User {
  userId: string;
  email: string;
  role: string;
  permissions: string[];
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{
    requires2FA: boolean;
    tempToken?: string;
    method?: string;
  }>;
  verifyOtp: (tempToken: string, otpCode: string) => Promise<void>;
  logout: () => Promise<void>;
  setup2FA: (method?: string) => Promise<{ secret: string; qrCode: string }>;
  verify2FASetup: (otpCode: string) => Promise<{ backupCodes: string[] }>;
  disable2FA: (otpCode: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      authAPI.me()
        .then(({ data }) => setUser(data.user))
        .catch(() => {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
        })
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const { data } = await authAPI.login(email, password);

    if (data.requires2FA) {
      return {
        requires2FA: true,
        tempToken: data.tempToken,
        method: data.method,
      };
    }

    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    setUser(data.user);

    return { requires2FA: false };
  }, []);

  const verifyOtp = useCallback(async (tempToken: string, otpCode: string) => {
    const { data } = await authAPI.verifyOtp(tempToken, otpCode);
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    setUser(data.user);
  }, []);

  const logout = useCallback(async () => {
    try {
      await authAPI.logout();
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      setUser(null);
    }
  }, []);

  const setup2FA = useCallback(async (method: string = 'authenticator') => {
    const { data } = await authAPI.setup2FA(method);
    return { secret: data.secret, qrCode: data.qrCode };
  }, []);

  const verify2FASetup = useCallback(async (otpCode: string) => {
    const { data } = await authAPI.verify2FASetup(otpCode);
    return { backupCodes: data.backupCodes };
  }, []);

  const disable2FA = useCallback(async (otpCode: string) => {
    await authAPI.disable2FA(otpCode);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        verifyOtp,
        logout,
        setup2FA,
        verify2FASetup,
        disable2FA,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
