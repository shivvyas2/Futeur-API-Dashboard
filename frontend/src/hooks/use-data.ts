/**
 * Data Hook
 * Provides data from either mock sources or real API
 * Easy to switch between mock and real data
 */

import { useState, useEffect, useCallback } from 'react';
import { env } from '@/config/env';

// Mock data imports
import {
  mockDashboardStats,
  mockDashboardCounts,
  mockFunnelMetrics,
  mockProductMetrics,
  mockRiskMetrics,
  mockRevenueMetrics,
  mockPredictiveMetrics,
  mockTrendData,
  mockApiKeys,
  mockApiKeyStats,
  mockDailyApiCalls,
  mockTopEndpoints,
  mockActivityFeed,
} from '@/mocks';

// Types
import type {
  MockDashboardStats,
  MockDashboardCounts,
  MockFunnelMetrics,
  MockProductMetrics,
  MockRiskMetrics,
  MockRevenueMetrics,
  MockPredictiveMetrics,
  MockTrendDataPoint,
  MockApiKey,
} from '@/mocks';

interface UseDataOptions {
  // Set to true to force using real API even if mock is enabled
  forceRealApi?: boolean;
}

interface UseDataResult<T> {
  data: T | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

// Helper to simulate API delay
const simulateDelay = (ms: number = 500) => 
  new Promise(resolve => setTimeout(resolve, ms));

/**
 * Hook for dashboard stats
 */
export function useDashboardStats(options?: UseDataOptions): UseDataResult<MockDashboardStats> {
  const [data, setData] = useState<MockDashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      if (env.enableMockAuth && !options?.forceRealApi) {
        await simulateDelay(300);
        setData(mockDashboardStats);
      } else {
        // TODO: Replace with real API call
        // const response = await dashboardService.getStats();
        // setData(response);
        throw new Error('Real API not implemented yet');
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setIsLoading(false);
    }
  }, [options?.forceRealApi]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, isLoading, error, refetch: fetchData };
}

/**
 * Hook for dashboard counts
 */
export function useDashboardCounts(options?: UseDataOptions): UseDataResult<MockDashboardCounts> {
  const [data, setData] = useState<MockDashboardCounts | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      if (env.enableMockAuth && !options?.forceRealApi) {
        await simulateDelay(300);
        setData(mockDashboardCounts);
      } else {
        throw new Error('Real API not implemented yet');
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setIsLoading(false);
    }
  }, [options?.forceRealApi]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, isLoading, error, refetch: fetchData };
}

/**
 * Hook for all dashboard metrics
 */
export function useDashboardMetrics(options?: UseDataOptions) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [metrics, setMetrics] = useState<{
    counts: MockDashboardCounts | null;
    funnel: MockFunnelMetrics | null;
    product: MockProductMetrics | null;
    risk: MockRiskMetrics | null;
    revenue: MockRevenueMetrics | null;
    predictive: MockPredictiveMetrics | null;
    trend: MockTrendDataPoint[] | null;
  }>({
    counts: null,
    funnel: null,
    product: null,
    risk: null,
    revenue: null,
    predictive: null,
    trend: null,
  });

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      if (env.enableMockAuth && !options?.forceRealApi) {
        await simulateDelay(400);
        setMetrics({
          counts: mockDashboardCounts,
          funnel: mockFunnelMetrics,
          product: mockProductMetrics,
          risk: mockRiskMetrics,
          revenue: mockRevenueMetrics,
          predictive: mockPredictiveMetrics,
          trend: mockTrendData,
        });
      } else {
        throw new Error('Real API not implemented yet');
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setIsLoading(false);
    }
  }, [options?.forceRealApi]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { ...metrics, isLoading, error, refetch: fetchData };
}

/**
 * Hook for API keys
 */
export function useApiKeys(options?: UseDataOptions): UseDataResult<MockApiKey[]> {
  const [data, setData] = useState<MockApiKey[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      if (env.enableMockAuth && !options?.forceRealApi) {
        await simulateDelay(300);
        setData(mockApiKeys);
      } else {
        throw new Error('Real API not implemented yet');
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setIsLoading(false);
    }
  }, [options?.forceRealApi]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, isLoading, error, refetch: fetchData };
}

/**
 * Hook for API key stats
 */
export function useApiKeyStats(options?: UseDataOptions) {
  const [data, setData] = useState(mockApiKeyStats);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (env.enableMockAuth && !options?.forceRealApi) {
        await simulateDelay(200);
        setData(mockApiKeyStats);
      }
      setIsLoading(false);
    };
    load();
  }, [options?.forceRealApi]);

  return { data, isLoading };
}

/**
 * Hook for chart data
 */
export function useChartData(options?: UseDataOptions) {
  const [isLoading, setIsLoading] = useState(true);
  const [chartData, setChartData] = useState({
    dailyCalls: mockDailyApiCalls,
    topEndpoints: mockTopEndpoints,
    activityFeed: mockActivityFeed,
  });

  useEffect(() => {
    const load = async () => {
      if (env.enableMockAuth && !options?.forceRealApi) {
        await simulateDelay(300);
        setChartData({
          dailyCalls: mockDailyApiCalls,
          topEndpoints: mockTopEndpoints,
          activityFeed: mockActivityFeed,
        });
      }
      setIsLoading(false);
    };
    load();
  }, [options?.forceRealApi]);

  return { ...chartData, isLoading };
}

