# Mock Data

All mock data is centralized in this folder for easy editing and future removal.

## Structure

```
mocks/
├── data/
│   ├── users.mock.ts       # User-related mock data
│   ├── api-keys.mock.ts    # API keys mock data
│   ├── dashboard.mock.ts   # Dashboard metrics and stats
│   └── index.ts            # Barrel export
├── index.ts                # Main export
└── README.md               # This file
```

## Usage

### Import mock data directly:
```typescript
import { mockDashboardStats, mockApiKeys } from '@/mocks';
```

### Use data hooks (recommended):
```typescript
import { useDashboardStats, useApiKeys } from '@/hooks';

function MyComponent() {
  const { data, isLoading, error, refetch } = useDashboardStats();
  
  if (isLoading) return <Loading />;
  if (error) return <Error message={error.message} />;
  
  return <div>{data.totalApiCalls}</div>;
}
```

## Editing Mock Data

All mock data is in `src/mocks/data/`. Edit the relevant file:

- **Users**: `users.mock.ts`
- **API Keys**: `api-keys.mock.ts`
- **Dashboard Stats**: `dashboard.mock.ts`

## Switching to Real API

### Step 1: Disable mock auth
```env
# .env
VITE_ENABLE_MOCK_AUTH=false
```

### Step 2: Update hooks in `src/hooks/use-data.ts`
Replace mock data with real API calls:

```typescript
// Before (mock)
if (env.enableMockAuth && !options?.forceRealApi) {
  await simulateDelay(300);
  setData(mockDashboardStats);
}

// After (real API)
const response = await dashboardService.getStats();
setData(response);
```

### Step 3: Remove mock imports
Once all components use real API, you can safely delete:
- This entire `mocks/` folder
- Mock-related code in `use-data.ts`

## Available Mock Data

### Dashboard
- `mockDashboardStats` - API call stats, success rate, response time
- `mockDashboardCounts` - Business counts, applications, approvals
- `mockFunnelMetrics` - Conversion rates
- `mockProductMetrics` - Product performance
- `mockRiskMetrics` - Risk indicators
- `mockRevenueMetrics` - Revenue data
- `mockPredictiveMetrics` - Predictions
- `mockTrendData` - Monthly trend data
- `mockDailyApiCalls` - Daily API usage
- `mockTopEndpoints` - Most used endpoints
- `mockActivityFeed` - Recent activity

### API Keys
- `mockApiKeys` - List of API keys
- `mockApiKeyStats` - Key statistics

### Users
- `mockUsers` - User list
- `mockCurrentUser` - Current logged-in user

