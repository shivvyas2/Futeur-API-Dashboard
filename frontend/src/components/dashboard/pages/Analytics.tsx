import React, { useState } from 'react';
import {
  BarChart, Bar, AreaChart, Area, LineChart, Line,
  XAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

// ============================================
// CHART DATA (like neutrade mocks)
// ============================================

const chartTotalCalls = [
  { name: "1", price: 2133 },
  { name: "2", price: 4254 },
  { name: "3", price: 2787 },
  { name: "4", price: 2205 },
  { name: "5", price: 4423 },
  { name: "6", price: 2123 },
  { name: "7", price: 3111 },
];

const chartResponseTime = [
  { name: "6 Apr", price: 210 },
  { name: "7 Apr", price: 180 },
  { name: "8 Apr", price: 270 },
  { name: "9 Apr", price: 220 },
  { name: "10 Apr", price: 190 },
  { name: "11 Apr", price: 240 },
  { name: "12 Apr", price: 195 },
];

const endpointsData = [
  { id: "1", name: "/v1/credit/score", balance: "2,368", usd: "142ms", logo: "/icons/zap.svg" },
  { id: "2", name: "/v1/credit/report", balance: "1,445", usd: "256ms", logo: "/icons/file-02.svg" },
  { id: "3", name: "/v1/experian/ext", balance: "892", usd: "189ms", logo: "/icons/disc-02.svg" },
  { id: "4", name: "/v1/credit/journey", balance: "654", usd: "312ms", logo: "/icons/home-smile.svg" },
];

// ============================================
// CUSTOM TOOLTIPS (like neutrade)
// ============================================

const BarTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-5 bg-white border border-[#EFEFEF] rounded-xl shadow-lg md:p-3">
        <div className="flex mb-0.5 text-[0.75rem] text-[#6F767E]">
          28 Feb 2024
        </div>
        <div className="text-[1.5rem] font-semibold text-[#1A1D1F] md:text-[1.125rem]">
          {payload[0].value.toLocaleString()}
        </div>
      </div>
    );
  }
  return null;
};

// ============================================
// DROPDOWN (like neutrade Select)
// ============================================

interface DropdownOption {
  id: string;
  title: string;
}

const Dropdown: React.FC<{
  options: DropdownOption[];
  value: DropdownOption;
  onChange: (option: DropdownOption) => void;
}> = ({ options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 h-10 px-4 bg-[#F4F4F4] hover:bg-[#EFEFEF] border border-[#EFEFEF] rounded-xl text-[0.875rem] font-semibold text-[#1A1D1F] transition-all"
      >
        <span>{value.title}</span>
        <svg className={`w-4 h-4 text-[#6F767E] transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full mt-2 z-50 min-w-[140px] py-2 bg-white rounded-xl shadow-lg border border-[#EFEFEF]">
            {options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => { onChange(opt); setIsOpen(false); }}
                className={`w-full px-4 py-2.5 text-left text-[0.875rem] font-medium transition-colors ${
                  opt.id === value.id ? 'bg-[#0C68E9] text-white' : 'text-[#1A1D1F] hover:bg-[#F4F4F4]'
                }`}
              >
                {opt.title}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// ============================================
// CARD COMPONENT (like neutrade Card)
// ============================================

interface CardProps {
  className?: string;
  title?: string;
  tooltip?: string;
  option?: DropdownOption;
  setOption?: (opt: DropdownOption) => void;
  options?: DropdownOption[];
  rightContent?: React.ReactNode;
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ 
  className = '', 
  title, 
  tooltip, 
  option, 
  setOption, 
  options, 
  rightContent,
  children 
}) => (
  <div className={`bg-white rounded-2xl p-6 ${className}`}>
    {(title || options || rightContent) && (
      <div className="flex justify-between items-center min-h-[2.5rem] mb-4">
        {title && (
          <div className="flex items-center text-[1.125rem] font-semibold text-[#1A1D1F]">
            {title}
            {tooltip && (
              <div className="ml-2 w-5 h-5 flex items-center justify-center rounded-full bg-[#F4F4F4] cursor-help">
                <svg className="w-3 h-3 text-[#6F767E]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            )}
          </div>
        )}
        {options && option && setOption && (
          <Dropdown options={options} value={option} onChange={setOption} />
        )}
        {rightContent}
      </div>
    )}
    {children}
  </div>
);

// ============================================
// TOTAL BALANCE (Bar Chart - like neutrade)
// ============================================

const TotalBalance: React.FC = () => {
  const [time, setTime] = useState({ id: "0", title: "Last 7 days" });
  const duration = [
    { id: "0", title: "Last 7 days" },
    { id: "1", title: "Month" },
    { id: "2", title: "Year" },
  ];

  const totalCalls = chartTotalCalls.reduce((sum, d) => sum + d.price, 0);

  return (
    <Card
      className="flex-1 min-w-0"
      title="Total API Calls"
      option={time}
      setOption={setTime}
      options={duration}
    >
      <div className="flex items-end mt-0.5 md:mt-2">
        <span className="text-[3rem] md:text-[2rem] font-semibold text-[#1A1D1F]">
          {totalCalls.toLocaleString()}
        </span>
        <span className="ml-2 text-[1.125rem] font-semibold text-[#32AE60] flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 4l8 8h-6v8h-4v-8H4l8-8z" />
          </svg>
          +85.66%
        </span>
      </div>
      <div className="h-[17.5rem] mt-12 -mb-6 md:mt-4 md:-mb-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartTotalCalls}
            margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
            barSize={64}
          >
            <CartesianGrid horizontal={false} stroke="#EFEFEF" />
            <XAxis
              dataKey="name"
              tickLine={false}
              stroke="#EFEFEF"
              tick={{ fontSize: 12, fontWeight: "500", opacity: 0.75, fill: "#6F767E" }}
              dy={4}
            />
            <Tooltip content={<BarTooltip />} cursor={{ fill: "#F6F6F6" }} wrapperStyle={{ outline: "none" }} />
            <Bar dataKey="price" fill="#B5E4CA" radius={2}>
              {chartTotalCalls.map((_, index) => (
                <Cell key={`cell-${index}`} fill={index > 2 ? "#B5E4CA" : "#0C68E9"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

// ============================================
// BEST TO BUY (Area Chart - like neutrade)
// ============================================

const BestToBuy: React.FC = () => {
  const avgResponseTime = Math.round(chartResponseTime.reduce((sum, d) => sum + d.price, 0) / chartResponseTime.length);

  return (
    <Card
      className="w-full mt-4 lg:mt-0 lg:w-[21.25rem] lg:shrink-0"
      title="Avg Response Time"
      rightContent={
        <button className="w-9 h-9 border-2 border-[#EFEFEF] rounded-xl flex items-center justify-center hover:bg-[#F4F4F4] transition-colors">
          <svg className="w-5 h-5 text-[#6F767E]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      }
    >
      <div className="pt-6">
        <div className="mb-3 text-[2rem] font-semibold text-[#1A1D1F]">
          {avgResponseTime}ms
        </div>
        <div className="flex items-center">
          <div className="w-6 h-6 rounded-full bg-[#32AE60] flex items-center justify-center mr-2">
            <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="text-[0.9375rem] font-semibold text-[#1A1D1F]">
            Healthy
            <span className="ml-2 text-[0.8125rem] font-semibold text-[#32AE60]">-15.3%</span>
          </div>
        </div>
        <div className="h-[9.5rem] my-2 -mx-6 md:-mx-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartResponseTime} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="responseGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#32AE60" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#32AE60" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="linear" dataKey="price" stroke="#32AE60" strokeWidth={2} fillOpacity={1} fill="url(#responseGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center mb-8 text-[0.8125rem] text-[#6F767E] md:mb-6">
          <div className="w-6 h-6 rounded-full bg-[#0C68E9] flex items-center justify-center mr-3">
            <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          P99 Latency: 312ms
        </div>
        <div className="flex gap-2">
          <button className="flex-1 h-12 bg-[#0C68E9] text-white rounded-full font-semibold text-[0.9375rem] hover:bg-blue-600 transition-colors">
            View Details
          </button>
          <button className="flex-1 h-12 bg-[#F4F4F4] text-[#1A1D1F] rounded-full font-semibold text-[0.9375rem] hover:bg-[#EFEFEF] transition-colors">
            Export
          </button>
        </div>
      </div>
    </Card>
  );
};

// ============================================
// ALL ASSETS (Table - like neutrade)
// ============================================

const AllAssets: React.FC = () => {
  return (
    <Card className="flex-1 min-w-0" title="All Endpoints" tooltip="API endpoint usage breakdown">
      <div className="mt-5 -mx-6 md:-mx-4">
        <table className="w-full">
          <thead>
            <tr>
              <th className="pl-6 py-3 text-left text-[0.75rem] font-semibold text-[#6F767E] md:pl-4">
                Endpoint
              </th>
              <th className="pl-4 py-3 text-left text-[0.75rem] font-semibold text-[#6F767E]">
                Calls
              </th>
              <th className="pl-4 py-3 text-left text-[0.75rem] font-semibold text-[#6F767E] md:hidden">
                Avg Time
              </th>
              <th className="pl-4 py-3 pr-6 text-left text-[0.75rem] font-semibold text-[#6F767E] md:pr-4"></th>
            </tr>
          </thead>
          <tbody>
            {endpointsData.map((endpoint) => (
              <tr key={endpoint.id}>
                <td className="border-t border-[#EFEFEF] pl-6 py-4 md:pl-4">
                  <div className="inline-flex items-center text-[0.9375rem] font-semibold text-[#1A1D1F]">
                    <div className="shrink-0 w-10 h-10 rounded-full bg-[#1A1D1F] flex items-center justify-center mr-4">
                      <img src={endpoint.logo} alt="" className="w-5 h-5" style={{ filter: 'brightness(0) invert(1)' }} />
                    </div>
                    {endpoint.name}
                  </div>
                </td>
                <td className="border-t border-[#EFEFEF] pl-4 py-4">
                  <span className="text-[0.9375rem] font-semibold text-[#1A1D1F]">{endpoint.balance}</span>
                </td>
                <td className="border-t border-[#EFEFEF] pl-4 py-4 text-[0.9375rem] text-[#6F767E] md:hidden">
                  {endpoint.usd}
                </td>
                <td className="border-t border-[#EFEFEF] pl-4 py-4 pr-6 text-right md:pr-4">
                  <div className="inline-flex gap-2">
                    <button className="h-10 px-5 bg-[#F4F4F4] text-[#1A1D1F] rounded-xl font-semibold text-[0.8125rem] hover:bg-[#EFEFEF] transition-colors md:px-3">
                      <span className="md:hidden">Details</span>
                      <svg className="hidden md:block w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                    <button className="h-10 px-5 bg-[#F4F4F4] text-[#1A1D1F] rounded-xl font-semibold text-[0.8125rem] hover:bg-[#EFEFEF] transition-colors md:px-3">
                      <span className="md:hidden">Logs</span>
                      <svg className="hidden md:block w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

// ============================================
// SUMMARY (like neutrade Summary)
// ============================================

const Summary: React.FC = () => {
  const totalCalls = chartTotalCalls.reduce((sum, d) => sum + d.price, 0);
  const avgResponseTime = Math.round(chartResponseTime.reduce((sum, d) => sum + d.price, 0) / chartResponseTime.length);

  const items = [
    {
      title: "Total API calls",
      price: totalCalls,
      tooltip: "Total number of API calls",
      icon: (
        <svg className="w-6 h-6 text-[#0C68E9]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      bgColor: "bg-[#D8F0FF]",
    },
    {
      title: "Success rate",
      price: 99.2,
      isPercent: true,
      tooltip: "Percentage of successful API calls",
      icon: (
        <svg className="w-6 h-6 text-[#32AE60]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bgColor: "bg-[#DFF9E8]",
    },
  ];

  return (
    <Card className="w-full mt-4 lg:mt-0 lg:w-[21.25rem] lg:shrink-0" title="Summary">
      <div className="pt-6">
        <div className="mb-4 text-[2rem] font-semibold text-[#1A1D1F]">
          {totalCalls.toLocaleString()}
          <span className="text-[#6F767E] text-[1.25rem]">.00</span>
        </div>
        <div className="mb-8 space-y-6">
          {items.map((item, index) => (
            <div className="flex items-center" key={index}>
              <div className={`flex justify-center items-center w-12 h-12 mr-4 rounded-full ${item.bgColor}`}>
                {item.icon}
              </div>
              <div className="grow">
                <div className="text-[1.125rem] font-semibold text-[#1A1D1F]">
                  {item.isPercent ? `${item.price}%` : item.price.toLocaleString()}
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-[0.875rem] text-[#6F767E]">
                    {item.title}
                  </div>
                  <div className="w-5 h-5 flex items-center justify-center rounded-full bg-[#F4F4F4] cursor-help">
                    <svg className="w-3 h-3 text-[#6F767E]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {/* Additional Stats */}
          <div className="flex items-center">
            <div className="flex justify-center items-center w-12 h-12 mr-4 rounded-full bg-[#FEE6C7]">
              <svg className="w-6 h-6 text-[#FBA94B]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="grow">
              <div className="text-[1.125rem] font-semibold text-[#1A1D1F]">
                {avgResponseTime}ms
              </div>
              <div className="flex justify-between items-center">
                <div className="text-[0.875rem] text-[#6F767E]">
                  Avg response time
                </div>
              </div>
            </div>
          </div>
        </div>
        <button className="w-full h-12 bg-[#F4F4F4] text-[#1A1D1F] rounded-xl font-semibold text-[0.9375rem] hover:bg-[#EFEFEF] transition-colors">
          Export Report
        </button>
      </div>
    </Card>
  );
};

// ============================================
// MAIN ANALYTICS PAGE (like neutrade MyAssetsPage)
// ============================================

const Analytics = () => {
  return (
    <div className="space-y-2">
      {/* Row 1: TotalBalance + BestToBuy */}
      <div className="flex flex-col lg:flex-row lg:gap-6">
        <TotalBalance />
        <BestToBuy />
      </div>

      {/* Row 2: AllAssets + Summary */}
      <div className="flex flex-col lg:flex-row lg:gap-6">
        <AllAssets />
        <Summary />
      </div>
    </div>
  );
};

export default Analytics;
