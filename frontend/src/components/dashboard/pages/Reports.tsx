import React, { useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, XAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList
} from 'recharts';

// ============================================
// CHART DATA
// ============================================

const applicationsData = [
  { name: "Jul", applications: 520, approved: 245 },
  { name: "Aug", applications: 610, approved: 285 },
  { name: "Sep", applications: 680, approved: 320 },
  { name: "Oct", applications: 720, approved: 345 },
  { name: "Nov", applications: 790, approved: 390 },
  { name: "Dec", applications: 850, approved: 420 },
];

const revenueData = [
  { name: "Jul", revenue: 380000 },
  { name: "Aug", revenue: 420000 },
  { name: "Sep", revenue: 455000 },
  { name: "Oct", revenue: 490000 },
  { name: "Nov", revenue: 540000 },
  { name: "Dec", revenue: 590000 },
];

// ============================================
// CUSTOM TOOLTIPS
// ============================================

const BarTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-4 bg-white border border-[#EFEFEF] rounded-xl shadow-lg">
        <div className="flex gap-4">
          <div>
            <div className="flex items-center mb-1 text-[0.75rem] text-[#6F767E]">
              <div className="w-2 h-2 mr-2 rounded-sm bg-[#0C68E9]" />
              Applications
            </div>
            <div className="text-[0.9375rem] font-semibold text-[#1A1D1F]">
              {payload[0].value.toLocaleString()}
            </div>
          </div>
          <div>
            <div className="flex items-center mb-1 text-[0.75rem] text-[#6F767E]">
              <div className="w-2 h-2 mr-2 rounded-sm bg-[#32AE60]" />
              Approved
            </div>
            <div className="text-[0.9375rem] font-semibold text-[#1A1D1F]">
              {payload[1].value.toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

const LineTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-4 bg-white border border-[#EFEFEF] rounded-xl shadow-lg">
        <div className="text-[0.75rem] text-[#6F767E] mb-1">Monthly Revenue</div>
        <div className="text-[1.25rem] font-semibold text-[#1A1D1F]">
          ${(payload[0].value / 1000).toFixed(0)}K
        </div>
      </div>
    );
  }
  return null;
};

// ============================================
// STAT CARD COMPONENT
// ============================================

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  change?: { value: number; label?: string };
  icon?: React.ReactNode;
  iconBg?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, change, icon, iconBg = '#F4F4F4' }) => (
  <div className="p-5 bg-white rounded-2xl border border-[#EFEFEF]">
    <div className="flex items-start justify-between mb-3">
      <div className="text-[0.875rem] text-[#6F767E]">{title}</div>
      {icon && (
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center`} style={{ backgroundColor: iconBg }}>
          {icon}
        </div>
      )}
    </div>
    <div className="text-[2rem] font-semibold text-[#1A1D1F] leading-tight">{value}</div>
    {subtitle && <div className="text-[0.8125rem] text-[#6F767E] mt-1">{subtitle}</div>}
    {change && (
      <div className={`flex items-center gap-1 mt-2 text-[0.8125rem] font-semibold ${change.value >= 0 ? 'text-[#32AE60]' : 'text-[#F04D1A]'}`}>
        <svg className={`w-3 h-3 ${change.value < 0 ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 4l8 8h-6v8h-4v-8H4l8-8z" />
        </svg>
        {change.value >= 0 ? '+' : ''}{change.value}% {change.label || 'MoM'}
      </div>
    )}
  </div>
);

// ============================================
// METRIC CARD COMPONENT (for funnel metrics)
// ============================================

interface MetricCardProps {
  title: string;
  value: string;
  change: { value: number; direction: 'up' | 'down' };
  icon?: React.ReactNode;
  iconBg?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, change, icon, iconBg }) => {
  const isPositive = change.direction === 'up';
  const bgColor = isPositive ? 'bg-[#DFF9E8]' : 'bg-[#FDE6D7]';
  const textColor = isPositive ? 'text-[#32AE60]' : 'text-[#F04D1A]';
  
  return (
    <div className="p-5 bg-white rounded-2xl border border-[#EFEFEF]">
      <div className="flex items-start justify-between mb-4">
        <div className="text-[0.875rem] text-[#6F767E]">{title}</div>
        {icon && (
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${iconBg}`}>
            {icon}
          </div>
        )}
      </div>
      <div className="flex items-end justify-between">
        <div className="text-[1.75rem] font-semibold text-[#1A1D1F]">{value}</div>
        <div className={`px-2 py-1 rounded-lg text-[0.75rem] font-semibold ${bgColor} ${textColor}`}>
          {isPositive ? '↑' : '↓'} {Math.abs(change.value)}%
        </div>
      </div>
    </div>
  );
};

// ============================================
// SECTION HEADER COMPONENT
// ============================================

interface SectionHeaderProps {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  subtitle: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ icon, iconBg, title, subtitle }) => (
  <div className="flex items-center gap-4 mb-6">
    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${iconBg}`}>
      {icon}
    </div>
    <div>
      <h2 className="text-[1.125rem] font-semibold text-[#1A1D1F]">{title}</h2>
      <p className="text-[0.8125rem] text-[#6F767E]">{subtitle}</p>
    </div>
  </div>
);

// ============================================
// MAIN REPORTS COMPONENT
// ============================================

const Reports = () => {
  const [selectedTab, setSelectedTab] = useState('all');
  
  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'performance', label: 'Performance' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'exports', label: 'Exports' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="px-8 py-8 bg-white rounded-2xl">
        <h1 className="text-[2rem] font-semibold text-[#1A1D1F] mb-2">Partner Performance Reports</h1>
        <p className="text-[0.9375rem] text-[#6F767E]">Comprehensive analytics and insights for strategic decision-making</p>
        
        {/* Tabs */}
        <div className="flex items-center gap-2 mt-8 md:hidden">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-[0.875rem] font-semibold transition-all ${
                selectedTab === tab.id
                  ? 'bg-[#1A1D1F] text-white'
                  : 'bg-[#F4F4F4] text-[#6F767E] hover:bg-[#EFEFEF]'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <button className="ml-auto px-5 py-2.5 bg-[#0C68E9] text-white rounded-xl text-[0.875rem] font-semibold hover:bg-blue-600 transition-colors">
            Export All
          </button>
        </div>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-4 gap-4 lg:grid-cols-2 md:grid-cols-1">
        <StatCard
          title="Total Applications"
          value="4,392"
          change={{ value: 12.4 }}
          icon={<img src="/icons/building-01.svg" alt="" className="w-4 h-4" style={{ filter: 'brightness(0) invert(1)' }} />}
          iconBg="#0C68E9"
        />
        <StatCard
          title="Approved"
          value="2,156"
          subtitle="49.1% approval rate"
          icon={
            <svg className="w-4 h-4 text-[#32AE60]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          }
          iconBg="#DFF9E8"
        />
        <StatCard
          title="Active Credit Lines"
          value="1,523"
          subtitle="70.6% activation rate"
          icon={<span className="text-[#32AE60] font-bold">$</span>}
          iconBg="#DFF9E8"
        />
        <StatCard
          title="Monthly Revenue"
          value="$672K"
          change={{ value: 12.4 }}
          icon={
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
          iconBg="#0C68E9"
        />
      </div>

      {/* Application Funnel Metrics */}
      <div className="p-6 bg-white rounded-2xl">
        <SectionHeader
          icon={
            <svg className="w-5 h-5 text-[#0C68E9]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          }
          iconBg="bg-[#D8F0FF]"
          title="Application Funnel Metrics"
          subtitle="End-to-end conversion tracking"
        />
        <div className="grid grid-cols-4 gap-4 lg:grid-cols-2 md:grid-cols-1">
          <MetricCard
            title="Application Conversion Rate"
            value="49.1%"
            change={{ value: 3.2, direction: 'up' }}
            icon={<img src="/icons/disc-02.svg" alt="" className="w-4 h-4" style={{ filter: 'brightness(0)' }} />}
            iconBg="bg-[#F4F4F4]"
          />
          <MetricCard
            title="Approval Rate"
            value="49.1%"
            change={{ value: 1.8, direction: 'up' }}
            icon={
              <svg className="w-4 h-4 text-[#32AE60]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            }
            iconBg="bg-[#DFF9E8]"
          />
          <MetricCard
            title="Ineligible Ratio"
            value="20.3%"
            change={{ value: 2.1, direction: 'down' }}
            icon={
              <svg className="w-4 h-4 text-[#F04D1A]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            }
            iconBg="bg-[#FDE6D7]"
          />
          <MetricCard
            title="Credit Activation Rate"
            value="70.6%"
            change={{ value: 4.5, direction: 'up' }}
            icon={
              <svg className="w-4 h-4 text-[#B981DA]" fill="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
              </svg>
            }
            iconBg="bg-[#F5EDFA]"
          />
        </div>
      </div>

      {/* Product Performance */}
      <div className="p-6 bg-white rounded-2xl">
        <SectionHeader
          icon={
            <svg className="w-5 h-5 text-[#6F767E]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
          }
          iconBg="bg-[#F4F4F4]"
          title="Product Performance"
          subtitle="Operational efficiency metrics"
        />
        <div className="grid grid-cols-4 gap-4 lg:grid-cols-2 md:grid-cols-1">
          <MetricCard
            title="Avg Time to Approval"
            value="2.3 days"
            change={{ value: 0.3, direction: 'down' }}
            icon={
              <svg className="w-4 h-4 text-[#6F767E]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
            }
            iconBg="bg-[#F4F4F4]"
          />
          <MetricCard
            title="Avg Credit Limit"
            value="$48K"
            change={{ value: 5.2, direction: 'up' }}
            icon={<span className="text-[#32AE60] font-bold text-[0.875rem]">$</span>}
            iconBg="bg-[#DFF9E8]"
          />
          <MetricCard
            title="Application Dropoff"
            value="15.2%"
            change={{ value: 1.2, direction: 'down' }}
            icon={
              <svg className="w-4 h-4 text-[#FBA94B]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            }
            iconBg="bg-[#FEE6C7]"
          />
          <MetricCard
            title="Re-application Rate"
            value="8.7%"
            change={{ value: 0.8, direction: 'up' }}
            icon={<img src="/icons/building-01.svg" alt="" className="w-4 h-4" style={{ filter: 'brightness(0) opacity(0.5)' }} />}
            iconBg="bg-[#F4F4F4]"
          />
        </div>
      </div>

      {/* Charts Row */}
      <div className="flex gap-4 lg:flex-col">
        {/* Applications & Approvals Trend */}
        <div className="flex-1 p-6 bg-white rounded-2xl">
          <h3 className="text-[1.125rem] font-semibold text-[#1A1D1F] mb-6">Applications & Approvals Trend</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={applicationsData} barGap={4} barSize={32}>
                <CartesianGrid horizontal={true} vertical={false} stroke="#EFEFEF" />
                <XAxis
                  dataKey="name"
                  tickLine={false}
                  stroke="#EFEFEF"
                  tick={{ fontSize: 12, fontWeight: "500", fill: "#6F767E" }}
                  dy={8}
                />
                <Tooltip content={<BarTooltip />} cursor={{ fill: "#F6F6F6" }} />
                <Bar dataKey="applications" fill="#0C68E9" radius={4} />
                <Bar dataKey="approved" fill="#32AE60" radius={4} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2 text-[0.8125rem] text-[#6F767E]">
              <div className="w-3 h-3 rounded bg-[#0C68E9]" />
              Applications
            </div>
            <div className="flex items-center gap-2 text-[0.8125rem] text-[#6F767E]">
              <div className="w-3 h-3 rounded bg-[#32AE60]" />
              Approved
            </div>
          </div>
        </div>

        {/* Revenue Growth Trajectory */}
        <div className="flex-1 p-6 bg-white rounded-2xl">
          <h3 className="text-[1.125rem] font-semibold text-[#1A1D1F] mb-6">Revenue Growth Trajectory</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid horizontal={true} vertical={false} stroke="#EFEFEF" />
                <XAxis
                  dataKey="name"
                  tickLine={false}
                  stroke="#EFEFEF"
                  tick={{ fontSize: 12, fontWeight: "500", fill: "#6F767E" }}
                  dy={8}
                />
                <Tooltip content={<LineTooltip />} />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#32AE60"
                  strokeWidth={2}
                  dot={{ fill: "#32AE60", r: 4 }}
                  activeDot={{ r: 6, stroke: "#fff", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-2 mt-4 text-[0.8125rem] text-[#32AE60]">
            <div className="w-3 h-3 rounded-full bg-[#32AE60]" />
            Monthly Revenue
          </div>
        </div>
      </div>

      {/* Predictive Analytics & Forecasts */}
      <div className="p-6 bg-white rounded-2xl">
        <SectionHeader
          icon={
            <svg className="w-5 h-5 text-[#0C68E9]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          }
          iconBg="bg-[#D8F0FF]"
          title="Predictive Analytics & Forecasts"
          subtitle="AI-powered insights for the next 6 months"
        />
        <div className="grid grid-cols-3 gap-4 lg:grid-cols-1">
          <div className="p-5 bg-[#F4F4F4] rounded-xl border border-[#EFEFEF]">
            <div className="text-[0.875rem] text-[#6F767E] mb-2">Projected Approval Volume (6M)</div>
            <div className="text-[2.5rem] font-semibold text-[#0C68E9]">15,840</div>
          </div>
          <div className="p-5 bg-[#F4F4F4] rounded-xl border border-[#EFEFEF]">
            <div className="text-[0.875rem] text-[#6F767E] mb-2">Projected Conversion Lift</div>
            <div className="text-[2.5rem] font-semibold text-[#32AE60]">+6.2%</div>
          </div>
          <div className="p-5 bg-[#F4F4F4] rounded-xl border border-[#EFEFEF]">
            <div className="text-[0.875rem] text-[#6F767E] mb-2">Marketing Qualified Opportunities</div>
            <div className="text-[2.5rem] font-semibold text-[#B981DA]">3,421</div>
          </div>
        </div>
      </div>

      {/* Executive Summary Export */}
      <div className="p-6 bg-white rounded-2xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[#D8F0FF]">
              <svg className="w-5 h-5 text-[#0C68E9]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h2 className="text-[1.125rem] font-semibold text-[#1A1D1F]">Executive Summary Export</h2>
              <p className="text-[0.8125rem] text-[#6F767E]">Generate C-suite ready reports</p>
            </div>
          </div>
          <div className="px-4 py-2 bg-[#F4F4F4] rounded-lg text-[0.8125rem] text-[#6F767E]">
            Updated 2 mins ago
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8 lg:grid-cols-1">
          <div className="p-5 bg-[#F4F4F4] rounded-xl">
            <div className="flex items-center gap-2 mb-3">
              <svg className="w-5 h-5 text-[#0C68E9]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="text-[0.9375rem] font-semibold text-[#1A1D1F]">PDF Report</span>
            </div>
            <p className="text-[0.8125rem] text-[#6F767E] mb-4">Comprehensive metrics with charts and insights</p>
            <button className="w-full h-11 bg-white border border-[#EFEFEF] rounded-xl text-[0.875rem] font-semibold text-[#1A1D1F] hover:bg-[#F4F4F4] transition-colors flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export PDF
            </button>
          </div>
          <div className="p-5 bg-[#F4F4F4] rounded-xl">
            <div className="flex items-center gap-2 mb-3">
              <svg className="w-5 h-5 text-[#32AE60]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="text-[0.9375rem] font-semibold text-[#1A1D1F]">Excel Workbook</span>
            </div>
            <p className="text-[0.8125rem] text-[#6F767E] mb-4">Raw data with pivot tables for analysis</p>
            <button className="w-full h-11 bg-white border border-[#EFEFEF] rounded-xl text-[0.875rem] font-semibold text-[#1A1D1F] hover:bg-[#F4F4F4] transition-colors flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export Excel
            </button>
          </div>
          <div className="p-5 bg-[#F4F4F4] rounded-xl">
            <div className="flex items-center gap-2 mb-3">
              <svg className="w-5 h-5 text-[#FBA94B]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              <span className="text-[0.9375rem] font-semibold text-[#1A1D1F]">PowerPoint Deck</span>
            </div>
            <p className="text-[0.8125rem] text-[#6F767E] mb-4">Presentation-ready slides with visuals</p>
            <button className="w-full h-11 bg-white border border-[#EFEFEF] rounded-xl text-[0.875rem] font-semibold text-[#1A1D1F] hover:bg-[#F4F4F4] transition-colors flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export PPTX
            </button>
          </div>
        </div>

        {/* Scheduled Reports */}
        <div className="pt-6 border-t border-[#EFEFEF]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[0.9375rem] font-semibold text-[#1A1D1F]">Scheduled Reports</h3>
            <span className="px-3 py-1 bg-[#DFF9E8] text-[#32AE60] rounded-full text-[0.75rem] font-semibold">Active</span>
          </div>
          <div className="flex gap-8 mb-6 md:flex-col md:gap-4">
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5 text-[#6F767E]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <div>
                <div className="text-[0.875rem] font-semibold text-[#1A1D1F]">Weekly Summary</div>
                <div className="text-[0.8125rem] text-[#6F767E]">Every Monday, 9:00 AM</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5 text-[#6F767E]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <div>
                <div className="text-[0.875rem] font-semibold text-[#1A1D1F]">Monthly Report</div>
                <div className="text-[0.8125rem] text-[#6F767E]">1st of month, 8:00 AM</div>
              </div>
            </div>
          </div>
          <button className="w-full h-12 bg-[#F4F4F4] text-[#1A1D1F] rounded-xl text-[0.9375rem] font-semibold hover:bg-[#EFEFEF] transition-colors">
            Configure Schedule
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;
