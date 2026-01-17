/**
 * API Keys Service
 * Handles all API key management operations
 */

import { apiClient } from './client';
import { API_ENDPOINTS } from '@/config/constants';

export interface ApiKey {
  id: string;
  name: string;
  keyPrefix: string;
  createdAt: string;
  lastUsed?: string;
  callsUsed: number;
  isActive: boolean;
  environment: 'development' | 'production';
  scopes: string[];
  expiresAt?: string;
  ipWhitelist: string[];
  geoRestrictions: string[];
}

export interface CreateApiKeyRequest {
  name: string;
  environment: 'development' | 'production';
  scopes?: string[];
  expiresInDays?: number;
  ipWhitelist?: string[];
  geoRestrictions?: string[];
}

export interface CreateApiKeyResponse {
  apiKey: ApiKey;
  fullKey: string; // Only returned on creation
}

export interface ApiKeyStats {
  totalKeys: number;
  activeKeys: number;
  totalCalls: number;
  callsThisMonth: number;
}

class ApiKeysService {
  async list(): Promise<ApiKey[]> {
    const response = await apiClient.get<ApiKey[]>(API_ENDPOINTS.API_KEYS.LIST);
    return response.data;
  }

  async get(id: string): Promise<ApiKey> {
    const response = await apiClient.get<ApiKey>(API_ENDPOINTS.API_KEYS.GET(id));
    return response.data;
  }

  async create(data: CreateApiKeyRequest): Promise<CreateApiKeyResponse> {
    const response = await apiClient.post<CreateApiKeyResponse>(
      API_ENDPOINTS.API_KEYS.CREATE,
      data
    );
    return response.data;
  }

  async update(id: string, data: Partial<ApiKey>): Promise<ApiKey> {
    const response = await apiClient.patch<ApiKey>(
      API_ENDPOINTS.API_KEYS.UPDATE(id),
      data
    );
    return response.data;
  }

  async delete(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.API_KEYS.DELETE(id));
  }

  async rotate(id: string): Promise<CreateApiKeyResponse> {
    const response = await apiClient.post<CreateApiKeyResponse>(
      API_ENDPOINTS.API_KEYS.ROTATE(id)
    );
    return response.data;
  }

  async getStats(): Promise<ApiKeyStats> {
    const response = await apiClient.get<ApiKeyStats>(`${API_ENDPOINTS.API_KEYS.LIST}/stats`);
    return response.data;
  }
}

export const apiKeysService = new ApiKeysService();
export default apiKeysService;
