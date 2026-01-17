/**
 * Mock API Keys Data
 * All API key-related mock data in one place
 */

export interface MockApiKey {
  id: string;
  name: string;
  keyPrefix: string;
  createdAt: string;
  lastUsed: string | null;
  callsUsed: number;
  isActive: boolean;
  environment: 'development' | 'production';
  scopes: string[];
  expiresAt: string | null;
  ipWhitelist: string[];
  geoRestrictions: string[];
}

export const mockApiKeys: MockApiKey[] = [
  {
    id: 'key_001',
    name: 'Development Key',
    keyPrefix: 'fut_dev_xxxx',
    createdAt: '2024-01-15T10:00:00Z',
    lastUsed: '2024-03-10T15:30:00Z',
    callsUsed: 1250,
    isActive: true,
    environment: 'development',
    scopes: ['read', 'write'],
    expiresAt: null,
    ipWhitelist: [],
    geoRestrictions: [],
  },
  {
    id: 'key_002',
    name: 'Production Key',
    keyPrefix: 'fut_prod_xxxx',
    createdAt: '2024-02-01T09:00:00Z',
    lastUsed: '2024-03-10T18:45:00Z',
    callsUsed: 45230,
    isActive: true,
    environment: 'production',
    scopes: ['read', 'write', 'delete'],
    expiresAt: '2025-02-01T09:00:00Z',
    ipWhitelist: ['192.168.1.1', '10.0.0.1'],
    geoRestrictions: ['US', 'CA'],
  },
  {
    id: 'key_003',
    name: 'Testing Key',
    keyPrefix: 'fut_test_xxxx',
    createdAt: '2024-03-01T14:00:00Z',
    lastUsed: null,
    callsUsed: 0,
    isActive: false,
    environment: 'development',
    scopes: ['read'],
    expiresAt: null,
    ipWhitelist: [],
    geoRestrictions: [],
  },
];

export const mockApiKeyStats = {
  totalKeys: mockApiKeys.length,
  activeKeys: mockApiKeys.filter(k => k.isActive).length,
  totalCalls: mockApiKeys.reduce((sum, k) => sum + k.callsUsed, 0),
  callsThisMonth: 12500,
};

