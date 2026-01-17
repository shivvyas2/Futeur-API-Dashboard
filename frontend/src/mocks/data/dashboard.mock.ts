/**
 * Mock Dashboard Data
 * All dashboard metrics and statistics mock data
 */

export interface MockDashboardStats {
  totalApiCalls: number;
  activeKeys: number;
  successRate: number;
  avgResponseTime: number;
  callsThisMonth: number;
  callsLastMonth: number;
  growthRate: number;
}

export interface MockDashboardCounts {
  totalBusinesses: number;
  businessesWithCredit: number;
  applicationsStarted: number;
  approved: number;
  ineligible: number;
}

export interface MockFunnelMetrics {
  applicationConversionRate: number;
  approvalRate: number;
  ineligibleRatio: number;
  creditActivationRate: number;
}

export interface MockProductMetrics {
  avgTimeToApproval: number;
  avgCreditLimit: number;
  applicationDropoffRate: number;
  reApplicationRate: number;
}

export interface MockRiskMetrics {
  delinquencyRate: number;
  defaultRate: number;
  portfolioUtilizationRate: number;
}

export interface MockRevenueMetrics {
  arpb: number;
  revenuePerApprovedAccount: number;
  momGrowthRate: number;
  qoqGrowthRate: number;
}

export interface MockPredictiveMetrics {
  projectedApprovalVolume6m: number;
  projectedConversionLift: number;
  marketingQualifiedOpportunities: number;
}

export interface MockTrendDataPoint {
  month: string;
  applications: number;
  approved: number;
  conversionRate: number;
  approvalRate: number;
}

// Dashboard Stats
export const mockDashboardStats: MockDashboardStats = {
  totalApiCalls: 1250000,
  activeKeys: 3,
  successRate: 99.2,
  avgResponseTime: 145,
  callsThisMonth: 125000,
  callsLastMonth: 98000,
  growthRate: 27.5,
};

// Dashboard Counts
export const mockDashboardCounts: MockDashboardCounts = {
  totalBusinesses: 25000,
  businessesWithCredit: 18500,
  applicationsStarted: 3200,
  approved: 2400,
  ineligible: 6500,
};

// Funnel Metrics
export const mockFunnelMetrics: MockFunnelMetrics = {
  applicationConversionRate: (mockDashboardCounts.applicationsStarted / mockDashboardCounts.businessesWithCredit) * 100,
  approvalRate: (mockDashboardCounts.approved / mockDashboardCounts.applicationsStarted) * 100,
  ineligibleRatio: (mockDashboardCounts.ineligible / mockDashboardCounts.totalBusinesses) * 100,
  creditActivationRate: (mockDashboardCounts.businessesWithCredit / mockDashboardCounts.totalBusinesses) * 100,
};

// Product Metrics
export const mockProductMetrics: MockProductMetrics = {
  avgTimeToApproval: 2.3,
  avgCreditLimit: 125000,
  applicationDropoffRate: 8.5,
  reApplicationRate: 12.3,
};

// Risk Metrics
export const mockRiskMetrics: MockRiskMetrics = {
  delinquencyRate: 1.8,
  defaultRate: 0.4,
  portfolioUtilizationRate: 62.5,
};

// Revenue Metrics
export const mockRevenueMetrics: MockRevenueMetrics = {
  arpb: 4250,
  revenuePerApprovedAccount: 8900,
  momGrowthRate: 12.5,
  qoqGrowthRate: 38.2,
};

// Predictive Metrics
export const mockPredictiveMetrics: MockPredictiveMetrics = {
  projectedApprovalVolume6m: 15800,
  projectedConversionLift: 8.5,
  marketingQualifiedOpportunities: 4200,
};

// Trend Data
export const mockTrendData: MockTrendDataPoint[] = [
  { month: 'Jan', applications: 450, approved: 340, conversionRate: 16.2, approvalRate: 75.6 },
  { month: 'Feb', applications: 520, approved: 385, conversionRate: 17.1, approvalRate: 74.0 },
  { month: 'Mar', applications: 580, approved: 445, conversionRate: 17.8, approvalRate: 76.7 },
  { month: 'Apr', applications: 615, approved: 468, conversionRate: 18.2, approvalRate: 76.1 },
  { month: 'May', applications: 670, approved: 512, conversionRate: 18.9, approvalRate: 76.4 },
  { month: 'Jun', applications: 725, approved: 558, conversionRate: 19.5, approvalRate: 77.0 },
];

// Daily API Calls (for charts)
export const mockDailyApiCalls = [
  { date: '2024-03-01', count: 4200 },
  { date: '2024-03-02', count: 3800 },
  { date: '2024-03-03', count: 4500 },
  { date: '2024-03-04', count: 5100 },
  { date: '2024-03-05', count: 4800 },
  { date: '2024-03-06', count: 5200 },
  { date: '2024-03-07', count: 4900 },
];

// Top Endpoints
export const mockTopEndpoints = [
  { endpoint: '/api/v1/credit/check', count: 45000 },
  { endpoint: '/api/v1/business/verify', count: 32000 },
  { endpoint: '/api/v1/application/submit', count: 28000 },
  { endpoint: '/api/v1/status/get', count: 21000 },
  { endpoint: '/api/v1/documents/upload', count: 15000 },
];

// Error Rates
export const mockErrorRates = [
  { date: '2024-03-01', rate: 0.8 },
  { date: '2024-03-02', rate: 0.6 },
  { date: '2024-03-03', rate: 1.2 },
  { date: '2024-03-04', rate: 0.9 },
  { date: '2024-03-05', rate: 0.7 },
  { date: '2024-03-06', rate: 0.5 },
  { date: '2024-03-07', rate: 0.8 },
];

// Response Times Trend
export const mockResponseTimesTrend = [
  { date: '2024-03-01', avgMs: 142 },
  { date: '2024-03-02', avgMs: 138 },
  { date: '2024-03-03', avgMs: 155 },
  { date: '2024-03-04', avgMs: 148 },
  { date: '2024-03-05', avgMs: 145 },
  { date: '2024-03-06', avgMs: 140 },
  { date: '2024-03-07', avgMs: 143 },
];

// Activity Feed
export const mockActivityFeed = [
  { id: '1', type: 'api_call', description: 'Credit check completed for Business #12345', timestamp: '2024-03-10T15:30:00Z' },
  { id: '2', type: 'key_created', description: 'New API key created: Production Key', timestamp: '2024-03-10T14:20:00Z' },
  { id: '3', type: 'api_call', description: 'Application submitted for Business #12346', timestamp: '2024-03-10T13:45:00Z' },
  { id: '4', type: 'error', description: 'Rate limit exceeded for key fut_dev_xxxx', timestamp: '2024-03-10T12:30:00Z' },
  { id: '5', type: 'api_call', description: 'Document uploaded for Application #5678', timestamp: '2024-03-10T11:15:00Z' },
];

