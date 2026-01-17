# Frontend Source Structure

```
src/
├── assets/                    # Static assets (images, fonts, etc.)
│   └── dashboard-assets/      # Dashboard-specific images
│
├── components/                # Reusable UI components
│   ├── ui/                    # Base UI components (shadcn/ui)
│   └── dashboard/             # Dashboard-specific components
│       ├── ui/                # Dashboard UI primitives
│       ├── charts/            # Chart components
│       └── ...                # Feature-specific components
│
├── config/                    # Application configuration
│   ├── constants.ts           # App-wide constants, routes, endpoints
│   ├── env.ts                 # Environment variable access
│   └── index.ts               # Barrel export
│
├── contexts/                  # React contexts
│   ├── auth/                  # Authentication context
│   │   ├── AuthContext.tsx    # Auth provider and hooks
│   │   └── index.ts           # Barrel export
│   └── index.ts               # Barrel export
│
├── hooks/                     # Custom React hooks
│   ├── use-mobile.tsx         # Mobile detection hook
│   ├── use-toast.ts           # Toast notification hook
│   └── ...
│
├── lib/                       # Utility libraries
│   └── utils.ts               # Common utility functions (cn, etc.)
│
├── pages/                     # Page components (routes)
│   ├── Authentication/        # Auth pages (Login, Register)
│   └── Dashboard/             # Dashboard pages
│
├── services/                  # API services
│   ├── api/                   # API client and services
│   │   ├── client.ts          # Base HTTP client
│   │   ├── auth.service.ts    # Auth API calls
│   │   ├── api-keys.service.ts # API keys management
│   │   ├── dashboard.service.ts # Dashboard data
│   │   └── index.ts           # Barrel export
│   └── ...                    # Legacy services (to be migrated)
│
├── types/                     # TypeScript type definitions
│   ├── dashboard.ts           # Dashboard-related types
│   └── index.ts               # Barrel export
│
├── App.tsx                    # Main app component with routing
├── main.tsx                   # Application entry point
└── index.css                  # Global styles (Tailwind)
```

## Key Conventions

### Imports
- Use `@/` alias for absolute imports from `src/`
- Prefer barrel exports (`index.ts`) for cleaner imports

### Authentication
- Auth context in `contexts/auth/` - ready for Clerk integration
- Mock auth enabled by default for testing (no password required)
- Set `VITE_ENABLE_MOCK_AUTH=false` to disable mock auth

### API Services
- All API calls go through `services/api/client.ts`
- Each domain has its own service file
- Services are type-safe with proper interfaces

### Adding Backend Endpoints
1. Add endpoint path to `config/constants.ts` in `API_ENDPOINTS`
2. Create or update service in `services/api/`
3. Use `apiClient` methods (get, post, put, delete)

### Integrating Clerk
1. Install `@clerk/clerk-react`
2. Add `VITE_CLERK_PUBLISHABLE_KEY` to `.env`
3. Set `VITE_ENABLE_MOCK_AUTH=false`
4. Wrap app with `ClerkProvider` in `main.tsx`
5. Update `contexts/auth/AuthContext.tsx` to use Clerk hooks
