/**
 * Environment Configuration
 * Type-safe environment variable access
 */

interface EnvConfig {
  // API
  apiBaseUrl: string;
  
  // Auth (Clerk)
  clerkPublishableKey: string;
  
  // Feature flags
  enableMockAuth: boolean;
  enableDevTools: boolean;
  
  // Environment
  isDevelopment: boolean;
  isProduction: boolean;
  isTest: boolean;
}

function getEnvVar(key: string, defaultValue = ''): string {
  return import.meta.env[key] ?? defaultValue;
}

function getBoolEnvVar(key: string, defaultValue = false): boolean {
  const value = import.meta.env[key];
  if (value === undefined) return defaultValue;
  return value === 'true' || value === '1';
}

export const env: EnvConfig = {
  // API
  apiBaseUrl: getEnvVar('VITE_API_BASE_URL', 'http://localhost:3001/api'),
  
  // Auth (Clerk) - will be configured when integrating Clerk
  clerkPublishableKey: getEnvVar('VITE_CLERK_PUBLISHABLE_KEY', ''),
  
  // Feature flags
  enableMockAuth: getBoolEnvVar('VITE_ENABLE_MOCK_AUTH', true),
  enableDevTools: getBoolEnvVar('VITE_ENABLE_DEV_TOOLS', true),
  
  // Environment
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
  isTest: import.meta.env.MODE === 'test',
};

export default env;
