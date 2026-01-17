/**
 * Dashboard Service
 * Handles dashboard metrics and statistics
 */

import { apiClient } from './client';
import { API_ENDPOINTS } from '@/config/constants';

export interface DashboardStats {
  totalApiCalls: number;
  activeKeys: number;
  successRate: number;
  avgResponseTime: number;
  callsThisMonth: number;
  callsLastMonth: number;
  growthRate: number;
}

export interface DashboardMetrics {
  dailyCalls: { date: string; count: number }[];
  topEndpoints: { endpoint: string; count: number }[];
  errorRates: { date: string; rate: number }[];
  responseTimesTrend: { date: string; avgMs: number }[];
}

export interface ActivityItem {
  id: string;
  type: 'api_call' | 'key_created' | 'key_deleted' | 'error';
  description: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

class DashboardService {
  async getStats(): Promise<DashboardStats> {
    const response = await apiClient.get<DashboardStats>(API_ENDPOINTS.DASHBOARD.STATS);
    return response.data;
  }

  async getMetrics(period: 'day' | 'week' | 'month' = 'week'): Promise<DashboardMetrics> {
    const response = await apiClient.get<DashboardMetrics>(
      API_ENDPOINTS.DASHBOARD.METRICS,
      { period }
    );
    return response.data;
  }

  async getActivity(limit = 10): Promise<ActivityItem[]> {
    const response = await apiClient.get<ActivityItem[]>(
      API_ENDPOINTS.DASHBOARD.ACTIVITY,
      { limit }
    );
    return response.data;
  }
}

export const dashboardService = new DashboardService();
export default dashboardService;
