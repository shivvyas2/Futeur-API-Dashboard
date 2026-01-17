import React, { useState, useEffect } from 'react';
import { 
  PieChart, Pie, Cell,
  AreaChart, Area,
  LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts';

// ============================================
// COUNT UP ANIMATION HOOK
// ============================================

const useCountUp = (end: number, duration: number = 1500) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let startTime: number | null = null;
    let animationFrame: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);
  
  return count;
};

// ============================================
// ICON COMPONENT
// ============================================

type IconProps = {
  type: string;
  className?: string;
} & React.SVGProps<SVGSVGElement>;

const Icon: React.FC<IconProps> = ({ type, className = "w-5 h-5", ...props }) => {
  const iconPaths: Record<string, React.ReactNode> = {
    bell: <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />,
    warning: <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />,
    info: <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
    chart: <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />,
    trendUp: <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />,
    trendDown: <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6" />,
    clock: <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />,
    document: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />,
    creditCard: <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />,
    building: <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />,
    lightning: <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />,
    filter: <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />,
    chevronRight: <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />,
    check: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />,
    pie: <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />,
  };
  
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      viewBox="0 0 24 24"
      {...props}
    >
      {iconPaths[type] || iconPaths.document}
    </svg>
  );
};

// ============================================
// MOCK DATA
// ============================================

// Risk Monitoring Alerts
const riskAlerts = [
  {
    id: 1,
    severity: 'critical',
    category: 'Payment',
    title: 'Unusual payment pattern detected',
    company: 'TechFlow Solutions',
    bizId: 'BIZ-2847',
    description: '3 consecutive late payments after 24 months of on-time history',
    time: '12 mins ago',
    exposure: 125000,
    impact: 8.5,
  },
  {
    id: 2,
    severity: 'critical',
    category: 'Utilization',
    title: 'Credit utilization spike',
    company: 'Metro Logistics Corp',
    bizId: 'BIZ-1923',
    description: 'Utilization increased from 32% to 78% in 30 days',
    time: '45 mins ago',
    exposure: 340000,
    impact: 7.8,
  },
  {
    id: 3,
    severity: 'high',
    category: 'Sector',
    title: 'Industry sector downturn',
    company: 'Multiple (23 accounts)',
    bizId: 'SECTOR-RETAIL',
    description: 'Retail sector showing elevated risk indicators',
    time: '2 hours ago',
    exposure: 2100000,
    impact: 6.5,
  },
  {
    id: 4,
    severity: 'high',
    category: 'Revenue',
    title: 'Revenue decline detected',
    company: 'GreenTech Innovations',
    bizId: 'BIZ-3821',
    description: '15% YoY revenue drop flagged by bureau update',
    time: '3 hours ago',
    exposure: 89000,
    impact: 6.2,
  },
  {
    id: 5,
    severity: 'medium',
    category: 'Filing',
    title: 'New lien filed',
    company: 'QuickServe Restaurants',
    bizId: 'BIZ-4102',
    description: 'State tax lien for $12,400 filed this week',
    time: '5 hours ago',
    exposure: 67000,
    impact: 5.1,
  },
];

// Risk Composition Data (for pie chart - like Users Business Overview)
const compositionData = [
  { name: 'High Risk', value: 847, color: '#1A1D1F' },
  { name: 'Medium Risk', value: 2341, color: '#6F767E' },
  { name: 'Low Risk', value: 6812, color: '#B981DA' },
];

// Risk Segment Trend Data
const segmentTrendData = [
  { week: 'W1', lowRisk: 68, mediumRisk: 24, highRisk: 8 },
  { week: 'W2', lowRisk: 67, mediumRisk: 25, highRisk: 8 },
  { week: 'W3', lowRisk: 68, mediumRisk: 23, highRisk: 9 },
  { week: 'W4', lowRisk: 68, mediumRisk: 24, highRisk: 8 },
];

// Predictive Default Analysis Data
const defaultAnalysisData = [
  { month: 'Jan', stress: 3.2, predicted: 2.1, actual: 2.0, forecast: null },
  { month: 'Feb', stress: 3.1, predicted: 2.2, actual: 2.3, forecast: null },
  { month: 'Mar', stress: 3.0, predicted: 2.0, actual: 2.1, forecast: null },
  { month: 'Apr', stress: 2.9, predicted: 1.9, actual: 1.8, forecast: null },
  { month: 'May', stress: 2.8, predicted: 1.8, actual: 1.7, forecast: null },
  { month: 'Jun', stress: 2.7, predicted: 1.7, actual: 1.6, forecast: null },
  { month: 'Jul', stress: 2.6, predicted: 1.6, actual: null, forecast: 1.5 },
  { month: 'Aug', stress: 2.5, predicted: 1.5, actual: null, forecast: 1.4 },
  { month: 'Sep', stress: 2.4, predicted: 1.4, actual: null, forecast: 1.3 },
];

// Active Risk Triggers
const activeRiskTriggers = [
  { id: 1, severity: 'high', name: 'Late Payment (30+ days)', count: 124, change: 12, trend: 'up' },
  { id: 2, severity: 'medium', name: 'Credit Utilization > 70%', count: 287, change: -8, trend: 'down' },
  { id: 3, severity: 'low', name: 'New Credit Inquiries', count: 456, change: 23, trend: 'up' },
  { id: 4, severity: 'high', name: 'Revenue Decline', count: 89, change: 0, trend: 'flat' },
  { id: 5, severity: 'medium', name: 'Industry Downturn', count: 234, change: 15, trend: 'up' },
  { id: 6, severity: 'medium', name: 'Ownership Changes', count: 34, change: -5, trend: 'down' },
  { id: 7, severity: 'high', name: 'New Liens/Filings', count: 67, change: 8, trend: 'up' },
  { id: 8, severity: 'high', name: 'Banking Health Decline', count: 156, change: 19, trend: 'up' },
];

// Risk Category Stats
const riskCategories = [
  {
    level: 'High Risk',
    count: 847,
    percentage: 8.5,
    change: -0.3,
    exposure: 12400000,
    avgScore: 598,
    delinquency: 12.4,
    watchList: 312,
    color: '#1A1D1F',
  },
  {
    level: 'Medium Risk',
    count: 2341,
    percentage: 23.4,
    change: 1.2,
    exposure: 45600000,
    avgScore: 672,
    delinquency: 4.8,
    watchList: 156,
    color: '#6F767E',
  },
  {
    level: 'Low Risk',
    count: 6812,
    percentage: 68.1,
    change: -0.9,
    exposure: 89200000,
    avgScore: 742,
    delinquency: 0.9,
    watchList: 28,
    color: '#B981DA',
  },
];

// ============================================
// COMPOSITION PIE CHART (Like Users Business Overview)
// ============================================

const CompositionChart: React.FC = () => {
  const total = compositionData.reduce((acc, item) => acc + item.value, 0);
  const animatedTotal = useCountUp(total, 1500);

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EFEFEF] h-full flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 bg-[#F4F4F4] rounded-lg flex items-center justify-center">
          <Icon type="pie" className="w-4 h-4 text-[#1A1D1F]" />
        </div>
        <h3 className="text-[1rem] font-semibold text-[#1A1D1F]">Composition</h3>
      </div>

      <div className="relative w-32 h-32 mx-auto mb-3">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={compositionData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={58}
              paddingAngle={2}
              dataKey="value"
              stroke="transparent"
            >
              {compositionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[1.25rem] font-bold text-[#1A1D1F]">{animatedTotal.toLocaleString()}</span>
          <span className="text-[0.6875rem] text-[#6F767E]">Total</span>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-2 mt-auto">
        {compositionData.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-[0.75rem] text-[#6F767E]">{item.name}</span>
            </div>
            <span className="text-[0.75rem] font-semibold text-[#1A1D1F]">{item.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// RISK SEGMENT TREND CHART
// ============================================

const RiskSegmentTrend: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EFEFEF] h-full flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 bg-[#F4F4F4] rounded-lg flex items-center justify-center">
          <Icon type="trendUp" className="w-4 h-4 text-[#1A1D1F]" />
        </div>
        <h3 className="text-[1rem] font-semibold text-[#1A1D1F]">Segment Trend</h3>
      </div>

      <div className="flex-1 min-h-[120px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={segmentTrendData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#EFEFEF" />
            <XAxis dataKey="week" tick={{ fontSize: 10, fill: '#6F767E' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#6F767E' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #EFEFEF', 
                borderRadius: '8px',
                fontSize: '11px'
              }}
              formatter={(value: number) => [`${value}%`, '']}
            />
            <Area type="monotone" dataKey="lowRisk" stackId="1" stroke="#B981DA" fill="#B981DA" fillOpacity={0.8} name="Low" />
            <Area type="monotone" dataKey="mediumRisk" stackId="1" stroke="#6F767E" fill="#6F767E" fillOpacity={0.8} name="Med" />
            <Area type="monotone" dataKey="highRisk" stackId="1" stroke="#1A1D1F" fill="#1A1D1F" fillOpacity={0.8} name="High" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// ============================================
// PREDICTIVE DEFAULT ANALYSIS CHART
// ============================================

const PredictiveDefaultAnalysis: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EFEFEF] h-full flex flex-col">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#F4F4F4] rounded-lg flex items-center justify-center">
            <Icon type="trendDown" className="w-4 h-4 text-[#1A1D1F]" />
          </div>
          <h3 className="text-[1rem] font-semibold text-[#1A1D1F]">Default Analysis</h3>
        </div>
        <span className="px-2 py-0.5 bg-[#32AE60]/10 text-[#32AE60] rounded text-[0.6875rem] font-semibold">
          Below Baseline
        </span>
      </div>

      <div className="flex-1 min-h-[120px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={defaultAnalysisData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#EFEFEF" />
            <XAxis dataKey="month" tick={{ fontSize: 9, fill: '#6F767E' }} axisLine={false} tickLine={false} interval={1} />
            <YAxis tick={{ fontSize: 9, fill: '#6F767E' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} domain={[0, 4]} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #EFEFEF', 
                borderRadius: '8px',
                fontSize: '11px'
              }}
              formatter={(value: number | null) => value !== null ? [`${value}%`, ''] : ['-', '']}
            />
            <Line type="monotone" dataKey="stress" stroke="#6F767E" strokeWidth={1.5} strokeDasharray="4 4" dot={false} name="Stress" connectNulls />
            <Line type="monotone" dataKey="predicted" stroke="#0C68E9" strokeWidth={1.5} dot={false} name="Predicted" connectNulls />
            <Line type="monotone" dataKey="actual" stroke="#32AE60" strokeWidth={2} dot={{ r: 2, fill: '#32AE60' }} name="Actual" connectNulls />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Performance Note */}
      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#EFEFEF]">
        <Icon type="check" className="w-4 h-4 text-[#32AE60]" />
        <span className="text-[0.75rem] text-[#6F767E]">
          <span className="font-semibold text-[#32AE60]">0.3% below</span> predicted
        </span>
      </div>
    </div>
  );
};

// ============================================
// ACTIVE RISK TRIGGERS LIST
// ============================================

const ActiveRiskTriggers: React.FC = () => {
  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-[#1A1D1F] text-white';
      case 'medium': return 'bg-[#6F767E] text-white';
      case 'low': return 'bg-[#F4F4F4] text-[#1A1D1F]';
      default: return 'bg-[#F4F4F4] text-[#1A1D1F]';
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-[#EFEFEF]">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 bg-[#F4F4F4] rounded-lg flex items-center justify-center">
          <Icon type="lightning" className="w-4 h-4 text-[#0C68E9]" />
        </div>
        <h3 className="text-[1.125rem] font-semibold text-[#1A1D1F]">Active Risk Triggers</h3>
      </div>
      <p className="text-[0.8125rem] text-[#6F767E] mb-4">Monitored conditions affecting portfolio</p>

      <div className="space-y-3">
        {activeRiskTriggers.map((trigger) => (
          <div key={trigger.id} className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <span className={`px-2 py-0.5 rounded text-[0.6875rem] font-semibold uppercase ${getSeverityStyle(trigger.severity)}`}>
                {trigger.severity}
              </span>
              <span className="text-[0.875rem] text-[#1A1D1F]">{trigger.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[0.9375rem] font-semibold text-[#1A1D1F]">{trigger.count}</span>
              {trigger.trend !== 'flat' && (
                <span className={`text-[0.8125rem] font-medium ${trigger.trend === 'up' ? 'text-[#32AE60]' : 'text-[#6F767E]'}`}>
                  {trigger.change > 0 ? '+' : ''}{trigger.change}
                </span>
              )}
              {trigger.trend === 'flat' && <span className="text-[0.8125rem] text-[#6F767E]">—</span>}
              <Icon 
                type={trigger.trend === 'up' ? 'trendUp' : trigger.trend === 'down' ? 'trendDown' : 'info'} 
                className={`w-4 h-4 ${trigger.trend === 'up' ? 'text-[#32AE60]' : trigger.trend === 'down' ? 'text-[#6F767E]' : 'text-[#6F767E]'}`} 
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// RISK DISTRIBUTION BAR (Compact for Bento)
// ============================================

const RiskDistributionBar: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EFEFEF] h-full flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 bg-[#F4F4F4] rounded-lg flex items-center justify-center">
          <Icon type="chart" className="w-4 h-4 text-[#1A1D1F]" />
        </div>
        <h3 className="text-[1rem] font-semibold text-[#1A1D1F]">Risk Distribution</h3>
      </div>

      {/* Stacked Bar */}
      <div className="flex h-8 rounded-lg overflow-hidden mb-4">
        {riskCategories.map((cat) => (
          <div 
            key={cat.level}
            className="flex items-center justify-center text-white text-[0.75rem] font-semibold"
            style={{ width: `${cat.percentage}%`, backgroundColor: cat.color }}
          >
            {cat.percentage}%
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-col gap-2 mt-auto">
        {riskCategories.map((cat) => (
          <div key={cat.level} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
              <span className="text-[0.75rem] text-[#6F767E]">{cat.level}</span>
            </div>
            <span className="text-[0.75rem] font-semibold text-[#1A1D1F]">{cat.count.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// RISK CATEGORY CARDS
// ============================================

const RiskCategoryCards: React.FC = () => {
  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000) return `$${(amount / 1000).toFixed(0)}K`;
    return `$${amount}`;
  };

  const getLevelIcon = (level: string) => {
    if (level === 'High Risk') return 'warning';
    if (level === 'Medium Risk') return 'info';
    return 'check';
  };

  return (
    <div className="grid grid-cols-3 gap-6 lg:grid-cols-1">
      {riskCategories.map((cat) => {
        const animatedCount = useCountUp(cat.count, 1500);
        
        return (
          <div key={cat.level} className="bg-white rounded-2xl p-6 border border-[#EFEFEF]">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Icon type={getLevelIcon(cat.level)} className="w-4 h-4" style={{ color: cat.color }} />
                <span 
                  className="px-2 py-0.5 rounded-full text-[0.75rem] font-medium border"
                  style={{ color: cat.color, borderColor: cat.color }}
                >
                  {cat.level}
                </span>
              </div>
              <span className={`text-[0.8125rem] font-medium ${cat.change > 0 ? 'text-[#32AE60]' : 'text-[#6F767E]'}`}>
                {cat.change > 0 ? '↑' : '↓'} {Math.abs(cat.change)}%
              </span>
            </div>

            {/* Count */}
            <div className="mb-4">
              <div className="text-[2.5rem] font-bold text-[#1A1D1F]">{animatedCount.toLocaleString()}</div>
              <div className="text-[0.8125rem] text-[#6F767E]">accounts • {cat.percentage}% of portfolio</div>
            </div>

            {/* Exposure */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[0.8125rem] text-[#6F767E]">Exposure</span>
                <span className="text-[0.9375rem] font-semibold text-[#1A1D1F]">{formatCurrency(cat.exposure)}</span>
              </div>
              <div className="h-1.5 bg-[#F4F4F4] rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${cat.percentage}%`, backgroundColor: cat.color }}
                />
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#EFEFEF]">
              <div>
                <div className="text-[0.75rem] text-[#6F767E]">Avg Score</div>
                <div className="text-[1rem] font-semibold text-[#1A1D1F]">{cat.avgScore}</div>
              </div>
              <div>
                <div className="text-[0.75rem] text-[#6F767E]">Delinquency</div>
                <div className="text-[1rem] font-semibold text-[#1A1D1F]">{cat.delinquency}%</div>
              </div>
              <div>
                <div className="text-[0.75rem] text-[#6F767E]">On Watch List</div>
                <div className="text-[1rem] font-semibold" style={{ color: cat.level === 'High Risk' ? '#1A1D1F' : '#6F767E' }}>
                  {cat.watchList} accounts
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ============================================
// RISK MONITORING ALERTS
// ============================================

const RiskMonitoringAlerts: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'critical' | 'high' | 'medium'>('all');
  
  const filteredAlerts = filter === 'all' 
    ? riskAlerts 
    : riskAlerts.filter(a => a.severity === filter);

  const criticalCount = riskAlerts.filter(a => a.severity === 'critical').length;
  const highCount = riskAlerts.filter(a => a.severity === 'high').length;

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'critical': return { bg: 'bg-[#1A1D1F]/5', border: 'border-l-[#1A1D1F]', badge: 'bg-[#1A1D1F] text-white', iconBg: 'bg-[#1A1D1F]/10' };
      case 'high': return { bg: 'bg-[#6F767E]/5', border: 'border-l-[#6F767E]', badge: 'bg-[#6F767E] text-white', iconBg: 'bg-[#6F767E]/10' };
      case 'medium': return { bg: 'bg-[#B981DA]/5', border: 'border-l-[#B981DA]', badge: 'bg-[#B981DA] text-white', iconBg: 'bg-[#B981DA]/10' };
      default: return { bg: 'bg-[#F4F4F4]', border: 'border-l-[#6F767E]', badge: 'bg-[#F4F4F4] text-[#1A1D1F]', iconBg: 'bg-[#F4F4F4]' };
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Payment': return 'creditCard';
      case 'Utilization': return 'chart';
      case 'Sector': return 'building';
      case 'Revenue': return 'trendDown';
      case 'Filing': return 'document';
      default: return 'info';
    }
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000) return `$${(amount / 1000).toFixed(0)}K`;
    return `$${amount}`;
  };

  return (
    <div className="bg-white rounded-2xl border border-[#EFEFEF]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-6 border-b border-[#EFEFEF]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#F4F4F4] rounded-lg flex items-center justify-center">
            <Icon type="bell" className="w-4 h-4 text-[#0C68E9]" />
          </div>
          <div>
            <h3 className="text-[1.125rem] font-semibold text-[#1A1D1F]">Risk Monitoring Alerts</h3>
            <p className="text-[0.8125rem] text-[#6F767E]">Detailed risk notifications with reasons and recommended actions</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-[0.8125rem] font-medium transition-colors ${
              filter === 'all' ? 'border-[#0C68E9] text-[#0C68E9]' : 'border-[#EFEFEF] text-[#6F767E] hover:border-[#1A1D1F]'
            }`}
            onClick={() => setFilter('all')}
          >
            <Icon type="filter" className="w-4 h-4" />
            All Alerts
          </button>
          <span className="px-3 py-1 bg-[#1A1D1F] text-white rounded-full text-[0.75rem] font-semibold">
            {criticalCount} Critical
          </span>
          <span className="px-3 py-1 bg-[#6F767E] text-white rounded-full text-[0.75rem] font-semibold">
            {highCount} High
          </span>
        </div>
      </div>

      {/* Alerts List */}
      <div className="p-4 space-y-3">
        {filteredAlerts.map((alert) => {
          const style = getSeverityStyle(alert.severity);
          
          return (
            <div
              key={alert.id}
              className={`flex items-center gap-4 p-4 rounded-xl border-l-4 ${style.border} ${style.bg} hover:shadow-md transition-shadow cursor-pointer`}
            >
              {/* Icon */}
              <div className={`w-10 h-10 rounded-full ${style.iconBg} flex items-center justify-center shrink-0`}>
                <Icon type="warning" className="w-5 h-5 text-[#1A1D1F]" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`px-2 py-0.5 rounded text-[0.6875rem] font-semibold uppercase ${style.badge}`}>
                    {alert.severity}
                  </span>
                  <div className="flex items-center gap-1 px-2 py-0.5 bg-white rounded border border-[#EFEFEF]">
                    <Icon type={getCategoryIcon(alert.category)} className="w-3 h-3 text-[#1A1D1F]" />
                    <span className="text-[0.6875rem] font-medium text-[#1A1D1F]">{alert.category}</span>
                  </div>
                  <span className="text-[0.9375rem] font-semibold text-[#1A1D1F]">{alert.title}</span>
                </div>
                <div className="flex items-center gap-2 text-[0.8125rem] text-[#6F767E]">
                  <span className="font-medium text-[#1A1D1F]">{alert.company}</span>
                  <span>•</span>
                  <span className="font-mono text-[0.75rem]">{alert.bizId}</span>
                  <span>•</span>
                  <span>{alert.description}</span>
                </div>
                <div className="flex items-center gap-1 mt-1 text-[0.75rem] text-[#6F767E]">
                  <Icon type="clock" className="w-3 h-3" />
                  <span>{alert.time}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="text-right shrink-0">
                <div className="text-[0.75rem] text-[#6F767E]">Exposure</div>
                <div className="text-[1rem] font-semibold text-[#1A1D1F]">{formatCurrency(alert.exposure)}</div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[0.75rem] text-[#6F767E]">Impact</div>
                <div className="text-[1rem] font-semibold text-[#1A1D1F]">{alert.impact}/10</div>
              </div>

              {/* Arrow */}
              <Icon type="chevronRight" className="w-5 h-5 text-[#6F767E] shrink-0" />
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================
// COMPACT RISK MONITORING ALERTS (For Bento Box)
// ============================================

const CompactRiskAlerts: React.FC = () => {
  const topAlerts = riskAlerts.slice(0, 3);
  const criticalCount = riskAlerts.filter(a => a.severity === 'critical').length;
  const highCount = riskAlerts.filter(a => a.severity === 'high').length;

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EFEFEF] h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#F4F4F4] rounded-lg flex items-center justify-center">
            <Icon type="bell" className="w-4 h-4 text-[#1A1D1F]" />
          </div>
          <h3 className="text-[1rem] font-semibold text-[#1A1D1F]">Risk Alerts</h3>
        </div>
        <div className="flex gap-2">
          <span className="px-2 py-0.5 bg-[#1A1D1F] text-white rounded-full text-[0.6875rem] font-semibold">
            {criticalCount}
          </span>
          <span className="px-2 py-0.5 bg-[#6F767E] text-white rounded-full text-[0.6875rem] font-semibold">
            {highCount}
          </span>
        </div>
      </div>

      <div className="flex-1 space-y-3">
        {topAlerts.map((alert) => (
          <div key={alert.id} className="flex items-center gap-3 p-2 bg-[#F9FAFB] rounded-lg">
            <div className={`w-2 h-2 rounded-full ${
              alert.severity === 'critical' ? 'bg-[#1A1D1F]' : 
              alert.severity === 'high' ? 'bg-[#6F767E]' : 'bg-[#B981DA]'
            }`} />
            <div className="flex-1 min-w-0">
              <div className="text-[0.8125rem] font-medium text-[#1A1D1F] truncate">{alert.title}</div>
              <div className="text-[0.6875rem] text-[#6F767E] truncate">{alert.company}</div>
            </div>
            <div className="text-[0.75rem] font-semibold text-[#1A1D1F]">
              ${alert.exposure >= 1000000 ? `${(alert.exposure / 1000000).toFixed(1)}M` : `${(alert.exposure / 1000).toFixed(0)}K`}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 pt-3 border-t border-[#EFEFEF]">
        <button className="w-full text-center text-[0.8125rem] font-medium text-[#0C68E9] hover:underline">
          View all {riskAlerts.length} alerts →
        </button>
      </div>
    </div>
  );
};

// ============================================
// SINGLE RISK CATEGORY CARD
// ============================================

interface SingleRiskCardProps {
  category: typeof riskCategories[0];
}

const SingleRiskCard: React.FC<SingleRiskCardProps> = ({ category }) => {
  const animatedCount = useCountUp(category.count, 1500);

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000) return `$${(amount / 1000).toFixed(0)}K`;
    return `$${amount}`;
  };

  const getLevelIcon = (level: string) => {
    if (level === 'High Risk') return 'warning';
    if (level === 'Medium Risk') return 'info';
    return 'check';
  };

  return (
    <div className="bg-white rounded-2xl p-4 border border-[#EFEFEF] h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Icon type={getLevelIcon(category.level)} className="w-4 h-4" style={{ color: category.color }} />
          <span 
            className="px-2 py-0.5 rounded-full text-[0.6875rem] font-medium border"
            style={{ color: category.color, borderColor: category.color }}
          >
            {category.level}
          </span>
        </div>
        <span className={`text-[0.75rem] font-medium ${category.change > 0 ? 'text-[#32AE60]' : 'text-[#6F767E]'}`}>
          {category.change > 0 ? '↑' : '↓'} {Math.abs(category.change)}%
        </span>
      </div>

      {/* Count */}
      <div className="mb-3">
        <div className="text-[1.75rem] font-bold text-[#1A1D1F]">{animatedCount.toLocaleString()}</div>
        <div className="text-[0.75rem] text-[#6F767E]">accounts • {category.percentage}%</div>
      </div>

      {/* Exposure */}
      <div className="mb-3">
        <div className="flex justify-between items-center mb-1">
          <span className="text-[0.75rem] text-[#6F767E]">Exposure</span>
          <span className="text-[0.875rem] font-semibold text-[#1A1D1F]">{formatCurrency(category.exposure)}</span>
        </div>
        <div className="h-1 bg-[#F4F4F4] rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full"
            style={{ width: `${category.percentage}%`, backgroundColor: category.color }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#EFEFEF] mt-auto">
        <div>
          <div className="text-[0.6875rem] text-[#6F767E]">Avg Score</div>
          <div className="text-[0.875rem] font-semibold text-[#1A1D1F]">{category.avgScore}</div>
        </div>
        <div>
          <div className="text-[0.6875rem] text-[#6F767E]">Delinquency</div>
          <div className="text-[0.875rem] font-semibold text-[#1A1D1F]">{category.delinquency}%</div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// MAIN RISK PAGE COMPONENT
// ============================================

const Risk: React.FC = () => {
  const dateRanges = [
    { id: '7d', title: 'Last 7 Days' },
    { id: '30d', title: 'Last 30 Days' },
    { id: '90d', title: 'Last 90 Days' },
  ];
  const [dateRange, setDateRange] = useState(dateRanges[1]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <h2 className="text-[1.75rem] font-bold leading-tight text-[#1A1D1F]">
              Risk Intelligence
            </h2>
            <p className="text-[0.9375rem] text-[#6F767E]">Portfolio risk monitoring and early warning system</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center gap-2 h-10 px-4 bg-[#0C68E9] text-white rounded-full font-semibold text-[0.875rem] hover:bg-blue-600 transition-colors">
              <Icon type="document" className="w-4 h-4" />
              Export PDF
            </button>

            <select
              value={dateRange.id}
              onChange={(e) => {
                const next = dateRanges.find((d) => d.id === e.target.value);
                if (next) setDateRange(next);
              }}
              className="h-10 px-4 bg-white border border-[#EFEFEF] rounded-xl text-[0.875rem] font-semibold text-[#1A1D1F]"
            >
              {dateRanges.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.title}
                </option>
              ))}
            </select>

            <div className="h-10 px-4 bg-white border border-[#EFEFEF] rounded-xl flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-[#32AE60]/10 flex items-center justify-center">
                <Icon type="check" className="w-4 h-4 text-[#32AE60]" />
              </div>
              <div className="leading-tight">
                <div className="text-[0.6875rem] text-[#6F767E]">Portfolio Health</div>
                <div className="text-[0.875rem] font-semibold text-[#32AE60]">Good</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-6 gap-3 xl:grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
          <div className="bg-white rounded-2xl p-4 border border-[#EFEFEF]">
            <div className="text-[1.75rem] font-bold text-[#1A1D1F]">724</div>
            <div className="text-[0.75rem] text-[#6F767E]">Portfolio Risk Score</div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#EFEFEF]">
            <div className="text-[1.75rem] font-bold text-[#FBA94B]">1.2%</div>
            <div className="text-[0.75rem] text-[#6F767E]">Expected Loss</div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#EFEFEF]">
            <div className="text-[1.75rem] font-bold text-[#FBA94B]">0.8%</div>
            <div className="text-[0.75rem] text-[#6F767E]">Unexpected Loss</div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#EFEFEF]">
            <div className="text-[1.75rem] font-bold text-[#1A1D1F]">99%</div>
            <div className="text-[0.75rem] text-[#6F767E]">VaR Confidence</div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#EFEFEF]">
            <div className="text-[1.75rem] font-bold text-[#32AE60]">Low</div>
            <div className="text-[0.75rem] text-[#6F767E]">Concentration Risk</div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#EFEFEF]">
            <div className="text-[1.75rem] font-bold text-[#32AE60]">Pass</div>
            <div className="text-[0.75rem] text-[#6F767E]">Stress Test</div>
          </div>
        </div>
      </div>

      {/* Risk Summary (High / Medium / Low) */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {riskCategories.map((category) => (
          <SingleRiskCard key={category.level} category={category} />
        ))}
      </div>

      {/* Predictive Default Analysis + Active Risk Triggers */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
        <PredictiveDefaultAnalysis />
        <ActiveRiskTriggers />
      </div>

      {/* Risk Alerts */}
      <CompactRiskAlerts />

      {/* Additional Risk Insights */}
      <div className="grid grid-cols-3 gap-4 lg:grid-cols-2 md:grid-cols-1">
        <RiskDistributionBar />
        <CompositionChart />
        <RiskSegmentTrend />
      </div>
    </div>
  );
};

export default Risk;

