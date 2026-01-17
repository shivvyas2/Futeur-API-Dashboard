/**
 * Authentication Context
 * 
 * This context provides authentication state and methods.
 * Currently uses mock auth for testing - ready for Clerk integration.
 * 
 * To integrate Clerk:
 * 1. Install @clerk/clerk-react
 * 2. Wrap app with ClerkProvider in main.tsx
 * 3. Replace useAuth/useUser hooks with Clerk's versions
 * 4. Update this file to use Clerk's session management
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { env } from '@/config/env';

// Types
export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  imageUrl?: string;
  createdAt?: string;
}

interface AuthState {
  user: User | null;
  isLoaded: boolean;
  isSignedIn: boolean;
}

interface AuthContextValue extends AuthState {
  signIn: (email: string, password?: string) => Promise<void>;
  signUp: (email: string, password?: string) => Promise<void>;
  signOut: () => Promise<void>;
  getToken: () => Promise<string | null>;
}

// Context
const AuthContext = createContext<AuthContextValue | null>(null);

// Mock user for testing
const createMockUser = (email: string): User => ({
  id: `user_${Date.now()}`,
  email,
  firstName: email.split('@')[0],
  lastName: 'User',
  fullName: `${email.split('@')[0]} User`,
  imageUrl: undefined,
  createdAt: new Date().toISOString(),
});

// Provider
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoaded: false,
    isSignedIn: false,
  });

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = () => {
      if (env.enableMockAuth) {
        const savedUser = localStorage.getItem('mock_user');
        if (savedUser) {
          try {
            const user = JSON.parse(savedUser);
            setState({ user, isLoaded: true, isSignedIn: true });
          } catch {
            setState({ user: null, isLoaded: true, isSignedIn: false });
          }
        } else {
          setState({ user: null, isLoaded: true, isSignedIn: false });
        }
      } else {
        // When Clerk is integrated, this will be handled by ClerkProvider
        setState({ user: null, isLoaded: true, isSignedIn: false });
      }
    };

    checkSession();
  }, []);

  const signIn = useCallback(async (email: string, _password?: string) => {
    if (env.enableMockAuth) {
      // Mock sign in - no password required for testing
      const user = createMockUser(email);
      localStorage.setItem('mock_user', JSON.stringify(user));
      localStorage.setItem('auth_token', `mock_token_${Date.now()}`);
      setState({ user, isLoaded: true, isSignedIn: true });
    } else {
      // TODO: Implement real auth with Clerk
      throw new Error('Real authentication not yet implemented');
    }
  }, []);

  const signUp = useCallback(async (email: string, _password?: string) => {
    if (env.enableMockAuth) {
      // Mock sign up - same as sign in for testing
      const user = createMockUser(email);
      localStorage.setItem('mock_user', JSON.stringify(user));
      localStorage.setItem('auth_token', `mock_token_${Date.now()}`);
      setState({ user, isLoaded: true, isSignedIn: true });
    } else {
      // TODO: Implement real auth with Clerk
      throw new Error('Real authentication not yet implemented');
    }
  }, []);

  const signOut = useCallback(async () => {
    localStorage.removeItem('mock_user');
    localStorage.removeItem('auth_token');
    setState({ user: null, isLoaded: true, isSignedIn: false });
  }, []);

  const getToken = useCallback(async () => {
    if (env.enableMockAuth) {
      return localStorage.getItem('auth_token');
    }
    // TODO: Return Clerk token when integrated
    return null;
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, signIn, signUp, signOut, getToken }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hooks
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function useUser() {
  const { user, isLoaded, isSignedIn } = useAuth();
  return { user, isLoaded, isSignedIn };
}

export default AuthContext;
