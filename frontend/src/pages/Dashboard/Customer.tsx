import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar,
  LineChart, Line,
  AreaChart, Area,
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

const Icon: React.FC<{ type: string; className?: string }> = ({ type, className = "w-5 h-5" }) => {
  const iconPaths: Record<string, React.ReactNode> = {
    users: <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />,
    calendar: <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />,
    lightning: <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />,
    target: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />,
    chart: <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />,
    trendUp: <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />,
    trendDown: <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6" />,
    warning: <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />,
    info: <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
    check: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />,
    clock: <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />,
    document: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />,
    download: <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />,
    mail: <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />,
    globe: <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />,
    share: <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />,
    layers: <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />,
    chevronRight: <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />,
    creditCard: <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />,
  };
  
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
      {iconPaths[type] || iconPaths.document}
    </svg>
  );
};

// ============================================
// MOCK DATA
// ============================================

// Top Stats
const topStats = [
  { label: 'Total Users (6mo)', value: 9634, change: 15.2, icon: 'users', color: '#0C68E9' },
  { label: 'Avg 30-Day Retention', value: '78%', change: 3.1, icon: 'calendar', color: '#32AE60' },
  { label: 'Avg LTV', value: '$4,883', change: 8.4, icon: 'lightning', color: '#0C68E9' },
  { label: 'Blended CAC', value: '$42', change: -2.1, icon: 'target', color: '#6F767E' },
];

// Cohort Data
const cohortData = [
  { cohort: 'Jul 2024', users: 1245, w1: 92, w2: 85, w3: 78, w4: 74, m2: 68, m3: 62, m4: 58, m5: 55, m6: 52, ltv: 4250 },
  { cohort: 'Aug 2024', users: 1387, w1: 94, w2: 88, w3: 82, w4: 76, m2: 71, m3: 65, m4: 60, m5: 56, m6: null, ltv: 4580 },
  { cohort: 'Sep 2024', users: 1523, w1: 93, w2: 86, w3: 80, w4: 75, m2: 69, m3: 64, m4: 59, m5: null, m6: null, ltv: 4120 },
  { cohort: 'Oct 2024', users: 1689, w1: 95, w2: 89, w3: 84, w4: 79, m2: 73, m3: 67, m4: null, m5: null, m6: null, ltv: 4890 },
  { cohort: 'Nov 2024', users: 1834, w1: 96, w2: 91, w3: 86, w4: 81, m2: 75, m3: null, m4: null, m5: null, m6: null, ltv: 5120 },
  { cohort: 'Dec 2024', users: 1956, w1: 97, w2: 92, w3: 87, w4: 82, m2: null, m3: null, m4: null, m5: null, m6: null, ltv: 5340 },
];

// Channel Stats
const channelStats = [
  { name: 'Organic Search', icon: 'globe', retention: 81, ltv: 5573, color: '#32AE60' },
  { name: 'Paid Ads', icon: 'target', retention: 72, ltv: 3573, color: '#0C68E9' },
  { name: 'Referral', icon: 'share', retention: 87, ltv: 7317, color: '#B981DA' },
  { name: 'Email', icon: 'mail', retention: 76, ltv: 4488, color: '#6F767E' },
];

// Drop-off Reasons
const dropOffReasons = [
  { stage: 'Visitor → Application', issue: 'Complex form layout', severity: 'high', percentage: 28 },
  { stage: 'Visitor → Application', issue: 'Missing information clarity', severity: 'medium', percentage: 18 },
  { stage: 'Visitor → Application', issue: 'Mobile UX issues', severity: 'high', percentage: 16 },
  { stage: 'Application → Submitted', issue: 'Document upload failures', severity: 'medium', percentage: 12 },
  { stage: 'Application → Submitted', issue: 'Session timeout', severity: 'low', percentage: 6 },
];

// Optimization Recommendations
const recommendations = [
  {
    severity: 'critical',
    title: 'Application Start Drop-off',
    description: '60.9% of visitors abandon before starting application. This is 15.9% below industry benchmark.',
    suggestions: [
      'Simplify landing page with clearer CTA',
      'Add instant pre-qualification widget',
      'Improve mobile form responsiveness',
    ],
    impact: '+12,000 applications/month',
  },
  {
    severity: 'medium',
    title: 'Document Upload Issues',
    description: '12% of applications fail due to document upload problems.',
    suggestions: [
      'Support more file formats (HEIC, WebP)',
      'Add drag-and-drop with progress indicator',
    ],
    impact: null,
  },
  {
    severity: 'positive',
    title: 'Approval Rate',
    description: '77.7% submission-to-approval rate exceeds 75% benchmark. Continue monitoring.',
    suggestions: [],
    impact: null,
  },
];

// Weekly Funnel Data
const funnelData = [
  { week: 'W1', visitors: 38000, applications: 6200, approved: 4800 },
  { week: 'W2', visitors: 39500, applications: 5800, approved: 4500 },
  { week: 'W3', visitors: 41000, applications: 6500, approved: 5100 },
  { week: 'W4', visitors: 40000, applications: 6100, approved: 4700 },
];

// Activity Trend Data
const activityData = [
  { month: 'Jul', activity: 7800 },
  { month: 'Aug', activity: 8200 },
  { month: 'Sep', activity: 8500 },
  { month: 'Oct', activity: 8800 },
  { month: 'Nov', activity: 9100 },
  { month: 'Dec', activity: 9400 },
];

// Usage Distribution
const usageDistribution = [
  { name: 'Power Users', count: 1847, percentage: 18, frequency: '>10K/month', color: '#32AE60' },
  { name: 'Regular Users', count: 4523, percentage: 44, frequency: '1K-10K/month', color: '#0C68E9' },
  { name: 'Light Users', count: 2934, percentage: 29, frequency: '100-1K/month', color: '#FBA94B' },
  { name: 'Dormant', count: 943, percentage: 9, frequency: '<100/month', color: '#6F767E' },
];

// Applications & Approvals Trend
const approvalsData = [
  { month: 'Jul', applications: 520, approved: 245 },
  { month: 'Aug', applications: 610, approved: 280 },
  { month: 'Sep', applications: 643, approved: 324 },
  { month: 'Oct', applications: 380, approved: 340 },
  { month: 'Nov', applications: 420, approved: 365 },
  { month: 'Dec', applications: 450, approved: 410 },
];

// Revenue Growth Data
const revenueData = [
  { month: 'Jul', revenue: 95000 },
  { month: 'Aug', revenue: 145000 },
  { month: 'Sep', revenue: 195000 },
  { month: 'Oct', revenue: 280000 },
  { month: 'Nov', revenue: 320000 },
  { month: 'Dec', revenue: 385000 },
];

// Predictive Stats
const predictiveStats = [
  { label: 'Projected Approval Volume (6M)', value: '15,840', color: '#0C68E9' },
  { label: 'Projected Conversion Lift', value: '+6.2%', color: '#32AE60' },
  { label: 'Marketing Qualified Opportunities', value: '3,421', color: '#B981DA' },
];

// ============================================
// TAB NAVIGATION
// ============================================

type TabId = 'cohort' | 'bottleneck' | 'funnel' | 'engagement';

const tabs: { id: TabId; label: string }[] = [
  { id: 'cohort', label: 'Cohort Analysis' },
  { id: 'bottleneck', label: 'Bottleneck Analysis' },
  { id: 'funnel', label: 'Funnel Trends' },
  { id: 'engagement', label: 'Engagement' },
];

// ============================================
// COHORT RETENTION MATRIX
// ============================================

const CohortMatrix: React.FC = () => {
  const getRetentionColor = (value: number | null) => {
    if (value === null) return 'bg-transparent';
    if (value >= 90) return 'bg-[#32AE60]/20 text-[#32AE60]';
    if (value >= 80) return 'bg-[#32AE60]/10 text-[#32AE60]';
    if (value >= 70) return 'bg-[#0C68E9]/10 text-[#0C68E9]';
    if (value >= 60) return 'bg-[#FBA94B]/10 text-[#FBA94B]';
    return 'bg-[#6F767E]/10 text-[#6F767E]';
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-[#EFEFEF]">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#F4F4F4] rounded-lg flex items-center justify-center">
            <Icon type="layers" className="w-4 h-4 text-[#1A1D1F]" />
          </div>
          <div>
            <h3 className="text-[1.125rem] font-semibold text-[#1A1D1F]">Cohort Retention Matrix</h3>
            <p className="text-[0.8125rem] text-[#6F767E]">User retention by acquisition month (% of cohort remaining active)</p>
          </div>
        </div>
        <select className="px-3 py-2 bg-[#F4F4F4] border-none rounded-lg text-[0.875rem] font-medium text-[#1A1D1F]">
          <option>All Channels</option>
          <option>Organic</option>
          <option>Paid</option>
          <option>Referral</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-[0.8125rem]">
          <thead>
            <tr className="text-[#6F767E]">
              <th className="text-left py-3 font-medium">Cohort</th>
              <th className="text-center py-3 font-medium">Users</th>
              <th className="text-center py-3 font-medium">W1</th>
              <th className="text-center py-3 font-medium">W2</th>
              <th className="text-center py-3 font-medium">W3</th>
              <th className="text-center py-3 font-medium">W4</th>
              <th className="text-center py-3 font-medium">M2</th>
              <th className="text-center py-3 font-medium">M3</th>
              <th className="text-center py-3 font-medium">M4</th>
              <th className="text-center py-3 font-medium">M5</th>
              <th className="text-center py-3 font-medium">M6</th>
              <th className="text-right py-3 font-medium">LTV</th>
            </tr>
          </thead>
          <tbody>
            {cohortData.map((row) => (
              <tr key={row.cohort} className="border-t border-[#EFEFEF]">
                <td className="py-3 font-medium text-[#1A1D1F]">{row.cohort}</td>
                <td className="py-3 text-center text-[#1A1D1F]">{row.users.toLocaleString()}</td>
                {[row.w1, row.w2, row.w3, row.w4, row.m2, row.m3, row.m4, row.m5, row.m6].map((val, i) => (
                  <td key={i} className="py-3 text-center">
                    <span className={`inline-block px-2 py-1 rounded ${getRetentionColor(val)} font-medium`}>
                      {val !== null ? `${val}%` : '-'}
                    </span>
                  </td>
                ))}
                <td className="py-3 text-right font-semibold text-[#0C68E9]">${row.ltv.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ============================================
// CHANNEL CARDS
// ============================================

const ChannelCards: React.FC = () => {
  return (
    <div className="grid grid-cols-4 gap-4 lg:grid-cols-2 md:grid-cols-1">
      {channelStats.map((channel) => (
        <div key={channel.name} className="bg-white rounded-2xl p-5 border border-[#EFEFEF]">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${channel.color}15` }}>
              <Icon type={channel.icon} className="w-4 h-4" style={{ color: channel.color }} />
            </div>
            <span className="text-[0.9375rem] font-semibold text-[#1A1D1F]">{channel.name}</span>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <div className="text-[0.75rem] text-[#6F767E]">30d Retention</div>
              <div className="text-[1rem] font-semibold text-[#1A1D1F]">{channel.retention}%</div>
            </div>
            <div className="text-right">
              <div className="text-[0.75rem] text-[#6F767E]">Avg LTV</div>
              <div className="text-[1rem] font-semibold" style={{ color: channel.color }}>${channel.ltv.toLocaleString()}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// ============================================
// DROP-OFF REASONS
// ============================================

const DropOffReasons: React.FC = () => {
  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'high': return { bg: 'bg-[#1A1D1F]', bar: '#1A1D1F' };
      case 'medium': return { bg: 'bg-[#6F767E]', bar: '#6F767E' };
      case 'low': return { bg: 'bg-[#F4F4F4] text-[#1A1D1F]', bar: '#B981DA' };
      default: return { bg: 'bg-[#F4F4F4] text-[#1A1D1F]', bar: '#6F767E' };
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-[#EFEFEF]">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 bg-[#F4F4F4] rounded-lg flex items-center justify-center">
          <Icon type="warning" className="w-4 h-4 text-[#1A1D1F]" />
        </div>
        <h3 className="text-[1.125rem] font-semibold text-[#1A1D1F]">Drop-off Reasons</h3>
      </div>
      <p className="text-[0.8125rem] text-[#6F767E] mb-6">Why users abandon the funnel</p>

      <div className="space-y-5">
        {dropOffReasons.map((item, i) => {
          const style = getSeverityStyle(item.severity);
          return (
            <div key={i}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-[#F4F4F4] text-[#6F767E] rounded text-[0.6875rem] font-medium">
                    {item.stage}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[0.6875rem] font-semibold text-white ${style.bg}`}>
                    {item.severity}
                  </span>
                </div>
                <span className="text-[0.9375rem] font-semibold text-[#1A1D1F]">{item.percentage}%</span>
              </div>
              <div className="text-[0.9375rem] font-medium text-[#1A1D1F] mb-2">{item.issue}</div>
              <div className="h-2 bg-[#F4F4F4] rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${item.percentage * 2}%`, backgroundColor: style.bar }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================
// OPTIMIZATION RECOMMENDATIONS
// ============================================

const OptimizationRecommendations: React.FC = () => {
  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case 'critical': return { bg: 'bg-[#1A1D1F]/5', border: 'border-l-[#1A1D1F]', title: 'text-[#1A1D1F]', icon: 'warning' };
      case 'medium': return { bg: 'bg-[#6F767E]/5', border: 'border-l-[#6F767E]', title: 'text-[#6F767E]', icon: 'clock' };
      case 'positive': return { bg: 'bg-[#32AE60]/5', border: 'border-l-[#32AE60]', title: 'text-[#32AE60]', icon: 'check' };
      default: return { bg: 'bg-[#F4F4F4]', border: 'border-l-[#6F767E]', title: 'text-[#1A1D1F]', icon: 'info' };
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-[#EFEFEF]">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 bg-[#F4F4F4] rounded-lg flex items-center justify-center">
          <Icon type="lightning" className="w-4 h-4 text-[#0C68E9]" />
        </div>
        <h3 className="text-[1.125rem] font-semibold text-[#1A1D1F]">Optimization Recommendations</h3>
      </div>
      <p className="text-[0.8125rem] text-[#6F767E] mb-6">AI-powered suggestions to improve conversion</p>

      <div className="space-y-4">
        {recommendations.map((rec, i) => {
          const config = getSeverityConfig(rec.severity);
          return (
            <div key={i} className={`p-4 rounded-xl border-l-4 ${config.bg} ${config.border}`}>
              <div className="flex items-center gap-2 mb-2">
                <Icon type={config.icon} className={`w-4 h-4 ${config.title}`} />
                <span className={`text-[0.9375rem] font-semibold ${config.title}`}>
                  {rec.severity === 'critical' ? 'Critical: ' : rec.severity === 'medium' ? 'Medium: ' : 'Positive: '}
                  {rec.title}
                </span>
              </div>
              <p className="text-[0.8125rem] text-[#6F767E] mb-3">{rec.description}</p>
              {rec.suggestions.length > 0 && (
                <ul className="space-y-1 mb-3">
                  {rec.suggestions.map((s, j) => (
                    <li key={j} className="flex items-center gap-2 text-[0.8125rem] text-[#1A1D1F]">
                      <Icon type="chevronRight" className="w-3 h-3 text-[#6F767E]" />
                      {s}
                    </li>
                  ))}
                </ul>
              )}
              {rec.impact && (
                <div className="text-[0.8125rem]">
                  <span className="text-[#6F767E]">Potential impact: </span>
                  <span className="font-semibold text-[#32AE60]">{rec.impact}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================
// WEEKLY FUNNEL PERFORMANCE CHART
// ============================================

const WeeklyFunnelChart: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-[#EFEFEF]">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 bg-[#F4F4F4] rounded-lg flex items-center justify-center">
          <Icon type="chart" className="w-4 h-4 text-[#0C68E9]" />
        </div>
        <h3 className="text-[1.125rem] font-semibold text-[#1A1D1F]">Weekly Funnel Performance</h3>
      </div>
      <p className="text-[0.8125rem] text-[#6F767E] mb-4">Track conversion trends over time</p>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={funnelData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#EFEFEF" />
            <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#6F767E' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#6F767E' }} axisLine={false} tickLine={false} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #EFEFEF', 
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}
            />
            <Legend iconType="square" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
            <Bar dataKey="visitors" fill="#0C68E9" radius={[4, 4, 0, 0]} name="Visitors" />
            <Bar dataKey="applications" fill="#B981DA" radius={[4, 4, 0, 0]} name="Applications" />
            <Bar dataKey="approved" fill="#32AE60" radius={[4, 4, 0, 0]} name="Approved" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// ============================================
// CUSTOMER ACTIVITY TREND
// ============================================

const ActivityTrendChart: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-[#EFEFEF]">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-[#F4F4F4] rounded-lg flex items-center justify-center">
          <Icon type="trendUp" className="w-4 h-4 text-[#0C68E9]" />
        </div>
        <h3 className="text-[1.125rem] font-semibold text-[#1A1D1F]">Customer Activity Trend</h3>
      </div>

      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0C68E9" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#0C68E9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#EFEFEF" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6F767E' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#6F767E' }} axisLine={false} tickLine={false} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #EFEFEF', 
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}
            />
            <Area type="monotone" dataKey="activity" stroke="#0C68E9" strokeWidth={2} fill="url(#activityGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// ============================================
// USAGE FREQUENCY DISTRIBUTION
// ============================================

const UsageDistribution: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-[#EFEFEF]">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-[#F4F4F4] rounded-lg flex items-center justify-center">
          <Icon type="users" className="w-4 h-4 text-[#0C68E9]" />
        </div>
        <h3 className="text-[1.125rem] font-semibold text-[#1A1D1F]">Usage Frequency Distribution</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {usageDistribution.map((item) => {
          const animatedCount = useCountUp(item.count, 1500);
          return (
            <div key={item.name} className="p-4 bg-[#F9FAFB] rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-[0.875rem] font-medium text-[#1A1D1F]">{item.name}</span>
              </div>
              <div className="text-[1.5rem] font-bold text-[#1A1D1F] mb-1">{animatedCount.toLocaleString()}</div>
              <div className="text-[0.75rem] text-[#6F767E]">{item.percentage}% • {item.frequency}</div>
              <div className="h-1.5 bg-[#EFEFEF] rounded-full overflow-hidden mt-2">
                <div 
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${item.percentage * 2}%`, backgroundColor: item.color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================
// APPLICATIONS & APPROVALS TREND
// ============================================

const ApprovalsChart: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-[#EFEFEF]">
      <h3 className="text-[1.125rem] font-semibold text-[#1A1D1F] mb-4">Applications & Approvals Trend</h3>

      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={approvalsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#EFEFEF" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6F767E' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#6F767E' }} axisLine={false} tickLine={false} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #EFEFEF', 
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}
            />
            <Legend iconType="square" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
            <Bar dataKey="applications" fill="#0C68E9" radius={[4, 4, 0, 0]} name="Applications" />
            <Bar dataKey="approved" fill="#1A1D1F" radius={[4, 4, 0, 0]} name="Approved" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// ============================================
// REVENUE GROWTH CHART
// ============================================

const RevenueGrowthChart: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-[#EFEFEF]">
      <h3 className="text-[1.125rem] font-semibold text-[#1A1D1F] mb-4">Revenue Growth Trajectory</h3>

      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={revenueData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#EFEFEF" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6F767E' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#6F767E' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}K`} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #EFEFEF', 
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
            />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
            <Line type="monotone" dataKey="revenue" stroke="#32AE60" strokeWidth={2} dot={{ r: 4, fill: '#32AE60' }} name="Monthly Revenue" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// ============================================
// PREDICTIVE ANALYTICS
// ============================================

const PredictiveAnalytics: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-[#EFEFEF]">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 bg-[#0C68E9]/10 rounded-lg flex items-center justify-center">
          <Icon type="target" className="w-4 h-4 text-[#0C68E9]" />
        </div>
        <div>
          <h3 className="text-[1.125rem] font-semibold text-[#1A1D1F]">Predictive Analytics & Forecasts</h3>
          <p className="text-[0.8125rem] text-[#6F767E]">AI-powered insights for the next 6 months</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6 lg:grid-cols-1">
        {predictiveStats.map((stat) => (
          <div key={stat.label} className="p-4 border border-[#EFEFEF] rounded-xl">
            <div className="text-[0.8125rem] text-[#6F767E] mb-2">{stat.label}</div>
            <div className="text-[1.75rem] font-bold" style={{ color: stat.color }}>{stat.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// EXECUTIVE SUMMARY EXPORT
// ============================================

const ExecutiveSummaryExport: React.FC = () => {
  const exportOptions = [
    { name: 'PDF Report', desc: 'Comprehensive metrics with charts and insights', icon: 'document', action: 'Export PDF' },
    { name: 'Excel Workbook', desc: 'Raw data with pivot tables for analysis', icon: 'chart', action: 'Export Excel' },
    { name: 'PowerPoint Deck', desc: 'Presentation-ready slides with visuals', icon: 'document', action: 'Export PPTX' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 border border-[#EFEFEF]">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#F4F4F4] rounded-lg flex items-center justify-center">
            <Icon type="document" className="w-4 h-4 text-[#0C68E9]" />
          </div>
          <div>
            <h3 className="text-[1.125rem] font-semibold text-[#1A1D1F]">Executive Summary Export</h3>
            <p className="text-[0.8125rem] text-[#6F767E]">Generate C-suite ready reports</p>
          </div>
        </div>
        <span className="px-3 py-1 bg-[#F4F4F4] text-[#6F767E] rounded-full text-[0.75rem] font-medium">
          Updated 2 mins ago
        </span>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6 lg:grid-cols-1">
        {exportOptions.map((opt) => (
          <div key={opt.name} className="p-4 border border-[#EFEFEF] rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Icon type={opt.icon} className="w-4 h-4 text-[#0C68E9]" />
              <span className="text-[0.9375rem] font-semibold text-[#1A1D1F]">{opt.name}</span>
            </div>
            <p className="text-[0.8125rem] text-[#6F767E] mb-4">{opt.desc}</p>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-[#EFEFEF] rounded-lg text-[0.875rem] font-medium text-[#1A1D1F] hover:bg-[#F4F4F4] transition-colors">
              <Icon type="download" className="w-4 h-4" />
              {opt.action}
            </button>
          </div>
        ))}
      </div>

      {/* Scheduled Reports */}
      <div className="pt-4 border-t border-[#EFEFEF]">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[0.9375rem] font-semibold text-[#1A1D1F]">Scheduled Reports</span>
          <span className="px-2 py-0.5 bg-[#32AE60] text-white rounded text-[0.6875rem] font-semibold">Active</span>
        </div>
        <div className="flex flex-wrap gap-6 mb-4">
          <div className="flex items-center gap-2">
            <Icon type="calendar" className="w-4 h-4 text-[#6F767E]" />
            <div>
              <div className="text-[0.875rem] font-medium text-[#1A1D1F]">Weekly Summary</div>
              <div className="text-[0.75rem] text-[#6F767E]">Every Monday, 9:00 AM</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Icon type="mail" className="w-4 h-4 text-[#6F767E]" />
            <div>
              <div className="text-[0.875rem] font-medium text-[#1A1D1F]">Monthly Report</div>
              <div className="text-[0.75rem] text-[#6F767E]">1st of month, 8:00 AM</div>
            </div>
          </div>
        </div>
        <button className="w-full px-4 py-3 bg-[#F4F4F4] text-[#1A1D1F] rounded-xl text-[0.875rem] font-medium hover:bg-[#EFEFEF] transition-colors">
          Configure Schedule
        </button>
      </div>
    </div>
  );
};

// ============================================
// MAIN CUSTOMER PAGE COMPONENT
// ============================================

const Customer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('cohort');

  return (
    <div className="space-y-6">
      {/* Top Stats */}
      <div className="grid grid-cols-4 gap-4 lg:grid-cols-2 md:grid-cols-1">
        {topStats.map((stat) => {
          const displayValue = typeof stat.value === 'number' ? useCountUp(stat.value, 1500).toLocaleString() : stat.value;
          return (
            <div key={stat.label} className="bg-white rounded-2xl p-5 border border-[#EFEFEF]">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
                  <Icon type={stat.icon} className="w-5 h-5" style={{ color: stat.color }} />
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[0.75rem] font-semibold ${
                  stat.change > 0 ? 'bg-[#32AE60]/10 text-[#32AE60]' : 'bg-[#6F767E]/10 text-[#6F767E]'
                }`}>
                  {stat.change > 0 ? '+' : ''}{stat.change}%
                </span>
              </div>
              <div className="text-[1.75rem] font-bold text-[#1A1D1F]">{displayValue}</div>
              <div className="text-[0.8125rem] text-[#6F767E]">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 p-1 bg-[#F4F4F4] rounded-xl w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-[0.875rem] font-medium transition-colors ${
              activeTab === tab.id 
                ? 'bg-white text-[#1A1D1F] shadow-sm' 
                : 'text-[#6F767E] hover:text-[#1A1D1F]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'cohort' && (
        <div className="space-y-6">
          <CohortMatrix />
          <ChannelCards />
        </div>
      )}

      {activeTab === 'bottleneck' && (
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-1">
          <DropOffReasons />
          <OptimizationRecommendations />
        </div>
      )}

      {activeTab === 'funnel' && (
        <div className="space-y-6">
          <WeeklyFunnelChart />
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-1">
            <ApprovalsChart />
            <RevenueGrowthChart />
          </div>
        </div>
      )}

      {activeTab === 'engagement' && (
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-1">
          <ActivityTrendChart />
          <UsageDistribution />
        </div>
      )}

      {/* Predictive Analytics - Always visible */}
      <PredictiveAnalytics />

      {/* Executive Summary Export */}
      <ExecutiveSummaryExport />
    </div>
  );
};

export default Customer;

