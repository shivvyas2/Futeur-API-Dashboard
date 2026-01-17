import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Icon component
const Icon = ({ name, className = "" }: { name: string; className?: string }) => {
  const iconMap: Record<string, string> = {
    'settings': '/icons/sliders-04.svg',
    'server': '/icons/sliders-04.svg',
    'shield': '/icons/lock-03.svg',
    'paint': '/icons/sliders-04.svg',
    'check': '/icons/check.svg',
    'chevron-down': '/icons/chevron-down.svg',
    'user-plus': '/icons/plus-square.svg',
    'edit': '/icons/sliders-04.svg',
    'trash': '/icons/plus-square.svg',
    'lock': '/icons/lock-03.svg',
    'clock': '/icons/recording-01.svg',
  };

  // Inline SVG for clock icon
  if (name === 'clock') {
    return (
      <svg className={`w-5 h-5 ${className}`} fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" style={{ filter: 'brightness(0) opacity(0.7)' }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    );
  }

  const rawSrc = name.startsWith('/') ? name : (iconMap[name] || '/icons/file-02.svg');
  const baseUrl = import.meta.env.BASE_URL || '/';
  const normalizedBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const src = rawSrc.startsWith('/') ? `${normalizedBaseUrl}${rawSrc.slice(1)}` : rawSrc;
  const shouldApplyFilter = !rawSrc.startsWith('/icons-black/');

  return (
    <img
      src={src}
      alt={name}
      className={`w-5 h-5 ${className}`}
      style={shouldApplyFilter ? { filter: 'brightness(0) opacity(0.7)' } : undefined}
    />
  );
};

// Dropdown Component
const Dropdown: React.FC<{
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  className?: string;
}> = ({ value, onChange, options, className = "" }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-4 py-2.5 text-[0.875rem] font-medium text-[#1A1D1F] bg-white border border-[#EFEFEF] rounded-xl hover:border-[#0C68E9] transition-colors"
      >
        <span>{options.find(opt => opt.value === value)?.label || value}</span>
        <Icon name="chevron-down" className="w-4 h-4 ml-2" />
      </button>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute z-20 w-full mt-1 bg-white border border-[#EFEFEF] rounded-xl shadow-lg overflow-hidden">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-2.5 text-left text-[0.875rem] hover:bg-[#F4F4F4] transition-colors ${
                  value === option.value ? 'bg-[#F4F4F4] text-[#0C68E9]' : 'text-[#1A1D1F]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// Input Field Component
const InputField: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  className?: string;
}> = ({ label, value, onChange, placeholder, type = 'text', className = '' }) => {
  return (
    <div className={className}>
      <label className="block text-[0.875rem] font-medium text-[#1A1D1F] mb-2">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 text-[0.875rem] text-[#1A1D1F] bg-white border border-[#EFEFEF] rounded-xl hover:border-[#0C68E9] focus:outline-none focus:border-[#0C68E9] transition-colors"
      />
    </div>
  );
};

const settingsTabs = [
  { id: 'environment', title: 'Environment' },
  { id: 'role-access', title: 'Role & Access' },
  { id: 'branding', title: 'Branding' },
];

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('environment');
  
  // Environment state
  const [environment, setEnvironment] = useState('sandbox');
  const [apiVersion, setApiVersion] = useState('v2');
  const [dataRegion, setDataRegion] = useState('us-east');
  const [logRetention, setLogRetention] = useState('30');

  // Branding state
  const [brandColor, setBrandColor] = useState('#6366f1');
  const [companyName, setCompanyName] = useState('LumiqAI');
  const [supportEmail, setSupportEmail] = useState('support@lumiqai.com');

  // Role & Access state
  const [teamMembers] = useState([
    {
      id: '1',
      name: 'Sarah Chen',
      email: 'sarah@company.com',
      role: 'Admin',
      status: 'Active',
      lastActive: '2 mins ago',
    },
    {
      id: '2',
      name: 'Michael Torres',
      email: 'michael@company.com',
      role: 'Developer',
      status: 'Active',
      lastActive: '1 hour ago',
    },
    {
      id: '3',
      name: 'Emma Wilson',
      email: 'emma@company.com',
      role: 'Analyst',
      status: 'Active',
      lastActive: '3 hours ago',
    },
    {
      id: '4',
      name: 'James Park',
      email: 'james@company.com',
      role: 'Developer',
      status: 'Pending',
      lastActive: '-',
    },
    {
      id: '5',
      name: 'Lisa Anderson',
      email: 'lisa@company.com',
      role: 'Viewer',
      status: 'Active',
      lastActive: '1 day ago',
    },
  ]);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getRoleColor = (role: string) => {
    if (role === 'Admin' || role === 'Developer') return 'bg-[#0C68E9] text-white';
    if (role === 'Analyst') return 'bg-[#B981DA] text-white';
    return 'bg-[#6F767E] text-white';
  };

  const getStatusColor = (status: string) => {
    if (status === 'Active') return 'bg-[#0C68E9] text-white';
    return 'bg-[#6F767E] text-white';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 lg:p-8 border border-[#EFEFEF]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-[#1A1D1F] mb-2">Settings</h1>
            <p className="text-[0.9375rem] text-[#6F767E]">
              Manage your API environment, notifications, and team access
            </p>
          </div>
          <button className="px-6 py-3 bg-[#0C68E9] text-white rounded-xl font-medium text-[0.9375rem] hover:bg-[#0A5BD6] transition-colors flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            Save All Changes
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl p-2 border border-[#EFEFEF]">
        <div className="flex gap-2">
          {settingsTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-6 py-3 rounded-xl font-medium text-[0.9375rem] transition-all ${
                activeTab === tab.id
                  ? 'bg-[#0C68E9] text-white shadow-sm'
                  : 'text-[#6F767E] hover:bg-[#F4F4F4]'
              }`}
            >
              {tab.title}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* Environment Tab */}
        {activeTab === 'environment' && (
          <div className="space-y-6">
            {/* API Environment Section */}
            <div className="bg-white rounded-2xl p-6 lg:p-8 border border-[#EFEFEF]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#F4F4F4] flex items-center justify-center">
                  <Icon name="server" className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[1.125rem] font-semibold text-[#1A1D1F]">API Environment</h2>
                  <p className="text-[0.875rem] text-[#6F767E]">
                    Select your target environment for API operations
                  </p>
                </div>
              </div>

              {/* Active Environment */}
              <div className="mb-6 p-4 bg-[#F4F4F4] rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
                    <Icon name="server" className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[0.875rem] font-medium text-[#1A1D1F]">Active Environment</div>
                    <div className="text-[0.8125rem] text-[#6F767E]">Test API calls with mock data, no billing</div>
                  </div>
                </div>
                <Dropdown
                  value={environment}
                  onChange={setEnvironment}
                  options={[
                    { value: 'sandbox', label: 'Sandbox' },
                    { value: 'production', label: 'Production' },
                  ]}
                  className="w-40"
                />
              </div>

              {/* Environment Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {/* Sandbox Card */}
                <div
                  className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                    environment === 'sandbox'
                      ? 'border-[#FBA94B] bg-[#FBA94B]/5'
                      : 'border-[#EFEFEF] hover:border-[#0C68E9]'
                  }`}
                  onClick={() => setEnvironment('sandbox')}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      {environment === 'sandbox' && (
                        <Icon name="check" className="w-5 h-5" style={{ filter: 'brightness(0) saturate(100%) invert(67%) sepia(95%) saturate(1234%) hue-rotate(1deg) brightness(102%) contrast(96%)' }} />
                      )}
                      <span className="text-[1rem] font-semibold text-[#1A1D1F]">Sandbox</span>
                    </div>
                    <span className="px-2 py-1 bg-[#FBA94B]/20 text-[#FBA94B] rounded text-[0.75rem] font-medium">Test</span>
                  </div>
                  <ul className="space-y-2 text-[0.875rem] text-[#6F767E]">
                    <li>• Test data only</li>
                    <li>• No billing charges</li>
                    <li>• API: sandbox.api.lumiqai.com</li>
                    <li>• Rate limits: 100 req/min</li>
                  </ul>
                </div>

                {/* Production Card */}
                <div
                  className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                    environment === 'production'
                      ? 'border-[#0C68E9] bg-[#0C68E9]/5'
                      : 'border-[#EFEFEF] hover:border-[#0C68E9]'
                  }`}
                  onClick={() => setEnvironment('production')}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      {environment === 'production' && (
                        <Icon name="check" className="w-5 h-5" style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(95%) saturate(1234%) hue-rotate(200deg) brightness(102%) contrast(96%)' }} />
                      )}
                      <span className="text-[1rem] font-semibold text-[#1A1D1F]">Production</span>
                    </div>
                    <span className="px-2 py-1 bg-[#0C68E9]/20 text-[#0C68E9] rounded text-[0.75rem] font-medium">Live</span>
                  </div>
                  <ul className="space-y-2 text-[0.875rem] text-[#6F767E]">
                    <li>• Live credit data</li>
                    <li>• Usage-based billing</li>
                    <li>• API: api.lumiqai.com</li>
                    <li>• Rate limits: 10K req/min</li>
                  </ul>
                </div>
              </div>

              {/* API Settings */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[0.875rem] font-medium text-[#1A1D1F] mb-2">
                    API Version
                  </label>
                  <Dropdown
                    value={apiVersion}
                    onChange={setApiVersion}
                    options={[
                      { value: 'v1', label: 'v1 (Legacy)' },
                      { value: 'v2', label: 'v2 (Current)' },
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-[0.875rem] font-medium text-[#1A1D1F] mb-2">
                    Data Region
                  </label>
                  <Dropdown
                    value={dataRegion}
                    onChange={setDataRegion}
                    options={[
                      { value: 'us-east', label: 'US East (N. Virginia)' },
                      { value: 'us-west', label: 'US West (Oregon)' },
                      { value: 'eu-west', label: 'EU West (Ireland)' },
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-[0.875rem] font-medium text-[#1A1D1F] mb-2">
                    Log Retention
                  </label>
                  <Dropdown
                    value={logRetention}
                    onChange={setLogRetention}
                    options={[
                      { value: '7', label: '7 days' },
                      { value: '30', label: '30 days' },
                      { value: '90', label: '90 days' },
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Role & Access Tab */}
        {activeTab === 'role-access' && (
          <div className="space-y-6">
            {/* Role & Access Control Header */}
            <div className="bg-white rounded-2xl p-6 lg:p-8 border border-[#EFEFEF]">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F4F4F4] flex items-center justify-center">
                    <Icon name="shield" className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-[1.125rem] font-semibold text-[#1A1D1F]">Role & Access Control</h2>
                    <p className="text-[0.875rem] text-[#6F767E]">
                      Manage team members and their permission levels
                    </p>
                  </div>
                </div>
                <button className="px-6 py-3 bg-[#0C68E9] text-white rounded-xl font-medium text-[0.9375rem] hover:bg-[#0A5BD6] transition-colors flex items-center gap-2">
                  <Icon name="user-plus" className="w-5 h-5" style={{ filter: 'brightness(0) invert(1)' }} />
                  Invite Member
                </button>
              </div>

              {/* Team Members Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#EFEFEF]">
                      <th className="text-left py-3 px-4 text-[0.875rem] font-medium text-[#6F767E]">Member</th>
                      <th className="text-left py-3 px-4 text-[0.875rem] font-medium text-[#6F767E]">Role</th>
                      <th className="text-left py-3 px-4 text-[0.875rem] font-medium text-[#6F767E]">Status</th>
                      <th className="text-left py-3 px-4 text-[0.875rem] font-medium text-[#6F767E]">Last Active</th>
                      <th className="text-left py-3 px-4 text-[0.875rem] font-medium text-[#6F767E]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teamMembers.map((member) => (
                      <tr key={member.id} className="border-b border-[#EFEFEF] hover:bg-[#F4F4F4] transition-colors">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-[#0C68E9] text-white flex items-center justify-center font-semibold text-[0.875rem]">
                              {getInitials(member.name)}
                            </div>
                            <div>
                              <div className="text-[0.9375rem] font-medium text-[#1A1D1F]">{member.name}</div>
                              <div className="text-[0.8125rem] text-[#6F767E]">{member.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <button className={`px-3 py-1.5 rounded-lg text-[0.8125rem] font-medium ${getRoleColor(member.role)} flex items-center gap-2`}>
                            {member.role}
                            <Icon name="chevron-down" className="w-3 h-3" style={{ filter: 'brightness(0) invert(1)' }} />
                          </button>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-3 py-1.5 rounded-lg text-[0.8125rem] font-medium ${getStatusColor(member.status)}`}>
                            {member.status}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2 text-[0.875rem] text-[#6F767E]">
                            <Icon name="clock" className="w-4 h-4" />
                            {member.lastActive}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <button className="p-2 hover:bg-[#F4F4F4] rounded-lg transition-colors">
                              <Icon name="edit" className="w-4 h-4" />
                            </button>
                            <button className="p-2 hover:bg-[#F4F4F4] rounded-lg transition-colors">
                              <svg className="w-4 h-4 text-[#F04D1A]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Role Permission Matrix */}
            <div className="bg-white rounded-2xl p-6 lg:p-8 border border-[#EFEFEF]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#F4F4F4] flex items-center justify-center">
                  <Icon name="shield" className="w-5 h-5" />
                </div>
                <h2 className="text-[1.125rem] font-semibold text-[#1A1D1F]">Role Permission Matrix</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Admin */}
                <div className="border border-[#EFEFEF] rounded-xl overflow-hidden">
                  <div className="bg-[#0C68E9] text-white p-4">
                    <h3 className="font-semibold text-[0.9375rem]">Admin</h3>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="flex items-center gap-2 text-[0.875rem] text-[#1A1D1F]">
                      <Icon name="check" className="w-4 h-4" style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(95%) saturate(1234%) hue-rotate(200deg) brightness(102%) contrast(96%)' }} />
                      Full API access
                    </div>
                    <div className="flex items-center gap-2 text-[0.875rem] text-[#1A1D1F]">
                      <Icon name="check" className="w-4 h-4" style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(95%) saturate(1234%) hue-rotate(200deg) brightness(102%) contrast(96%)' }} />
                      Team management
                    </div>
                    <div className="flex items-center gap-2 text-[0.875rem] text-[#1A1D1F]">
                      <Icon name="check" className="w-4 h-4" style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(95%) saturate(1234%) hue-rotate(200deg) brightness(102%) contrast(96%)' }} />
                      Billing & invoices
                    </div>
                    <div className="flex items-center gap-2 text-[0.875rem] text-[#1A1D1F]">
                      <Icon name="check" className="w-4 h-4" style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(95%) saturate(1234%) hue-rotate(200deg) brightness(102%) contrast(96%)' }} />
                      All settings
                    </div>
                  </div>
                </div>

                {/* Developer */}
                <div className="border border-[#EFEFEF] rounded-xl overflow-hidden">
                  <div className="bg-[#0C68E9] text-white p-4">
                    <h3 className="font-semibold text-[0.9375rem]">Developer</h3>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="flex items-center gap-2 text-[0.875rem] text-[#1A1D1F]">
                      <Icon name="check" className="w-4 h-4" style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(95%) saturate(1234%) hue-rotate(200deg) brightness(102%) contrast(96%)' }} />
                      Full API access
                    </div>
                    <div className="flex items-center gap-2 text-[0.875rem] text-[#1A1D1F]">
                      <Icon name="check" className="w-4 h-4" style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(95%) saturate(1234%) hue-rotate(200deg) brightness(102%) contrast(96%)' }} />
                      View logs
                    </div>
                    <div className="flex items-center gap-2 text-[0.875rem] text-[#1A1D1F]">
                      <Icon name="check" className="w-4 h-4" style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(95%) saturate(1234%) hue-rotate(200deg) brightness(102%) contrast(96%)' }} />
                      Test endpoints
                    </div>
                    <div className="flex items-center gap-2 text-[0.875rem] text-[#6F767E]">
                      <Icon name="lock" className="w-4 h-4" />
                      No billing
                    </div>
                  </div>
                </div>

                {/* Analyst */}
                <div className="border border-[#EFEFEF] rounded-xl overflow-hidden">
                  <div className="bg-[#B981DA] text-white p-4">
                    <h3 className="font-semibold text-[0.9375rem]">Analyst</h3>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="flex items-center gap-2 text-[0.875rem] text-[#1A1D1F]">
                      <Icon name="check" className="w-4 h-4" style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(95%) saturate(1234%) hue-rotate(200deg) brightness(102%) contrast(96%)' }} />
                      Read-only API
                    </div>
                    <div className="flex items-center gap-2 text-[0.875rem] text-[#1A1D1F]">
                      <Icon name="check" className="w-4 h-4" style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(95%) saturate(1234%) hue-rotate(200deg) brightness(102%) contrast(96%)' }} />
                      View reports
                    </div>
                    <div className="flex items-center gap-2 text-[0.875rem] text-[#1A1D1F]">
                      <Icon name="check" className="w-4 h-4" style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(95%) saturate(1234%) hue-rotate(200deg) brightness(102%) contrast(96%)' }} />
                      Export data
                    </div>
                    <div className="flex items-center gap-2 text-[0.875rem] text-[#6F767E]">
                      <Icon name="lock" className="w-4 h-4" />
                      No settings
                    </div>
                  </div>
                </div>

                {/* Viewer */}
                <div className="border border-[#EFEFEF] rounded-xl overflow-hidden">
                  <div className="bg-[#6F767E] text-white p-4">
                    <h3 className="font-semibold text-[0.9375rem]">Viewer</h3>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="flex items-center gap-2 text-[0.875rem] text-[#1A1D1F]">
                      <Icon name="check" className="w-4 h-4" style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(95%) saturate(1234%) hue-rotate(200deg) brightness(102%) contrast(96%)' }} />
                      Dashboard only
                    </div>
                    <div className="flex items-center gap-2 text-[0.875rem] text-[#1A1D1F]">
                      <Icon name="check" className="w-4 h-4" style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(95%) saturate(1234%) hue-rotate(200deg) brightness(102%) contrast(96%)' }} />
                      View metrics
                    </div>
                    <div className="flex items-center gap-2 text-[0.875rem] text-[#6F767E]">
                      <Icon name="lock" className="w-4 h-4" />
                      No API access
                    </div>
                    <div className="flex items-center gap-2 text-[0.875rem] text-[#6F767E]">
                      <Icon name="lock" className="w-4 h-4" />
                      No exports
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Branding Tab */}
        {activeTab === 'branding' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Brand Customization */}
            <div className="bg-white rounded-2xl p-6 lg:p-8 border border-[#EFEFEF]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#F4F4F4] flex items-center justify-center">
                  <Icon name="paint" className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[1.125rem] font-semibold text-[#1A1D1F]">Brand Customization</h2>
                  <p className="text-[0.875rem] text-[#6F767E]">
                    Customize the appearance for white-label deployments
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Company Logo */}
                <div>
                  <label className="block text-[0.875rem] font-medium text-[#1A1D1F] mb-2">
                    Company Logo
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-24 border-2 border-dashed border-[#EFEFEF] rounded-xl flex items-center justify-center hover:border-[#0C68E9] transition-colors cursor-pointer">
                      <svg className="w-8 h-8 text-[#6F767E]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                    </div>
                    <button className="px-6 py-3 bg-[#F4F4F4] text-[#1A1D1F] rounded-xl font-medium text-[0.9375rem] hover:bg-[#EFEFEF] transition-colors">
                      Upload Logo
                    </button>
                  </div>
                </div>

                {/* Brand Color */}
                <div>
                  <label className="block text-[0.875rem] font-medium text-[#1A1D1F] mb-2">
                    Brand Color
                  </label>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-lg border-2 border-[#EFEFEF] cursor-pointer"
                      style={{ backgroundColor: brandColor }}
                    />
                    <input
                      type="text"
                      value={brandColor}
                      onChange={(e) => setBrandColor(e.target.value)}
                      className="flex-1 px-4 py-2.5 text-[0.875rem] text-[#1A1D1F] bg-white border border-[#EFEFEF] rounded-xl hover:border-[#0C68E9] focus:outline-none focus:border-[#0C68E9] transition-colors"
                      placeholder="#6366f1"
                    />
                  </div>
                </div>

                {/* Company Name */}
                <InputField
                  label="Company Name"
                  value={companyName}
                  onChange={setCompanyName}
                  placeholder="LumiqAI"
                />

                {/* Support Email */}
                <InputField
                  label="Support Email"
                  value={supportEmail}
                  onChange={setSupportEmail}
                  placeholder="support@lumiqai.com"
                  type="email"
                />
              </div>
            </div>

            {/* Live Preview */}
            <div className="bg-white rounded-2xl p-6 lg:p-8 border border-[#EFEFEF]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#F4F4F4] flex items-center justify-center">
                  <Icon name="paint" className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[1.125rem] font-semibold text-[#1A1D1F]">Live Preview</h2>
                  <p className="text-[0.875rem] text-[#6F767E]">
                    See how your branding will appear
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Preview Header */}
                <div className="flex items-center gap-3 pb-4 border-b border-[#EFEFEF]">
                  <div
                    className="w-12 h-12 rounded-full"
                    style={{ backgroundColor: brandColor }}
                  />
                  <div className="text-[1rem] font-semibold text-[#1A1D1F]">{companyName}</div>
                </div>

                {/* Preview Content */}
                <div className="space-y-4">
                  <div className="h-4 bg-[#EFEFEF] rounded w-3/4" />
                  <div className="h-4 bg-[#EFEFEF] rounded w-1/2" />
                </div>

                {/* Preview Buttons */}
                <div className="flex gap-4">
                  <button
                    className="px-6 py-3 rounded-xl font-medium text-[0.9375rem] text-white"
                    style={{ backgroundColor: brandColor }}
                  >
                    Primary Button
                  </button>
                  <button
                    className="px-6 py-3 rounded-xl font-medium text-[0.9375rem] border-2"
                    style={{ borderColor: brandColor, color: brandColor }}
                  >
                    Secondary
                  </button>
                </div>

                {/* Preview Cards */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="h-20 bg-[#EFEFEF] rounded-xl" />
                  <div className="h-20 bg-[#EFEFEF] rounded-xl" />
                  <div className="h-20 bg-[#EFEFEF] rounded-xl" />
                </div>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Settings;

