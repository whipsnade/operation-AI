import React, { useState, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  ChevronDown, 
  Sparkles, 
  Bell, 
  Check, 
  Layers, 
  User, 
  Cpu,
  Activity,
  ShieldCheck
} from 'lucide-react';
import { ActiveTabKey } from '../types';

interface HeaderProps {
  activeModule: string;
  setActiveModule: (mod: string) => void;
  onNavigateTab: (tab: ActiveTabKey) => void;
  isCopilotOpen: boolean;
  setIsCopilotOpen: (open: boolean) => void;
  warningCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeModule,
  setActiveModule,
  onNavigateTab,
  isCopilotOpen,
  setIsCopilotOpen,
  warningCount
}) => {
  const [currentLocation, setCurrentLocation] = useState('北京配送中心');
  const [showLocationMenu, setShowLocationMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('zh-CN', { hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const locations = [
    { name: '北京配送中心', type: '华北区域总仓', active: true },
    { name: '朝阳大悦城店', type: '北京直营旗舰店' },
    { name: '西单大悦城店', type: '北京直营店' },
    { name: '上海普陀分销仓', type: '华东冷链仓' },
    { name: '广州番禺枢纽仓', type: '华南配送中心' }
  ];

  const modules = [
    { id: 'ops', label: '营运中心' },
    { id: 'marketing', label: '会员营销' },
    { id: 'supply', label: '供应链' },
    { id: 'insights', label: '数据洞察' },
    { id: 'store', label: '门店协同' },
  ];

  return (
    <header className="bg-slate-900 text-slate-100 border-b border-slate-800 sticky top-0 z-40 select-none shadow-md">
      <div className="flex items-center justify-between h-12 px-3 md:px-4">
        {/* Brand and Logo */}
        <div className="flex items-center space-x-4 lg:space-x-6">
          <div 
            id="brand-logo-btn"
            onClick={() => onNavigateTab('dashboard')}
            className="flex items-center space-x-2.5 cursor-pointer group py-1"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center shadow-xs shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center space-x-1.5 leading-none">
                <span className="font-bold text-sm tracking-tight text-white font-sans">明奇营运</span>
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-400 border border-blue-400/30">
                  Vigio
                </span>
              </div>
              <span className="text-[9px] font-mono text-slate-400 tracking-wider mt-0.5 uppercase">
                数字化运营指挥中心
              </span>
            </div>
          </div>

          {/* Module Nav */}
          <nav className="hidden lg:flex items-center space-x-1 ml-2">
            {modules.map(mod => {
              const isActive = activeModule === mod.id;
              return (
                <button
                  key={mod.id}
                  id={`nav-module-${mod.id}`}
                  onClick={() => {
                    setActiveModule(mod.id);
                    if (mod.id === 'supply') onNavigateTab('purchase-orders');
                    if (mod.id === 'marketing') onNavigateTab('add-promotion');
                    if (mod.id === 'ops') onNavigateTab('dashboard');
                    if (mod.id === 'store') onNavigateTab('store-orders');
                  }}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center space-x-1 ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-xs' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {mod.id === 'supply' && <Layers className="w-3 h-3 text-blue-300" />}
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Center Global Search */}
        <div className="hidden md:flex items-center flex-1 max-w-xs mx-4">
          <div className="relative w-full">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              id="global-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索订单、商品编码、促销活动、门店..."
              className="w-full pl-8 pr-11 py-1 bg-slate-800/90 border border-slate-700 rounded-lg text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition-all font-sans"
            />
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-mono text-slate-400 bg-slate-700/80 px-1 py-0.5 rounded border border-slate-600">
              ⌘K
            </span>
          </div>
        </div>

        {/* Right Tools & Profile */}
        <div className="flex items-center space-x-2.5">
          {/* Live Telemetry / Clock Display */}
          <div className="hidden xl:flex items-center space-x-2 px-2.5 py-1 rounded bg-slate-800/60 border border-slate-700/50 text-[10px] font-mono text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>LIVE</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-200">{currentTime || '14:28:00'}</span>
          </div>

          {/* Location Switcher */}
          <div className="relative">
            <button
              id="location-switcher-btn"
              onClick={() => setShowLocationMenu(!showLocationMenu)}
              className="flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-slate-800/90 hover:bg-slate-700 text-slate-200 text-xs border border-slate-700/80 transition-colors"
            >
              <MapPin className="w-3 h-3 text-blue-400" />
              <span className="max-w-[100px] truncate text-[11px] font-medium">{currentLocation}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showLocationMenu && (
              <div className="absolute right-0 mt-1.5 w-56 bg-slate-900 border border-slate-700 rounded-lg shadow-xl py-1 z-50 text-xs">
                <div className="px-3 py-1.5 text-[10px] text-slate-400 border-b border-slate-800 font-semibold uppercase tracking-wider">
                  当前组织节点与仓库
                </div>
                {locations.map((loc) => (
                  <button
                    key={loc.name}
                    id={`location-opt-${loc.name}`}
                    onClick={() => {
                      setCurrentLocation(loc.name);
                      setShowLocationMenu(false);
                    }}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-slate-800 transition-colors ${
                      currentLocation === loc.name ? 'text-blue-400 font-medium bg-blue-500/10' : 'text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="text-xs">{loc.name}</div>
                      <div className="text-[10px] text-slate-400">{loc.type}</div>
                    </div>
                    {currentLocation === loc.name && <Check className="w-3.5 h-3.5 text-blue-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* AI Copilot Toggle Button */}
          <button
            id="toggle-copilot-header-btn"
            onClick={() => setIsCopilotOpen(!isCopilotOpen)}
            className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all shadow-xs ${
              isCopilotOpen
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-500/25 ring-1 ring-blue-400/40'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700'
            }`}
          >
            <Sparkles className="w-3 h-3 text-blue-300 animate-pulse" />
            <span>明奇AI</span>
            {warningCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-amber-500 text-slate-950 font-mono">
                {warningCount}预警
              </span>
            )}
          </button>

          {/* Notifications */}
          <button 
            id="notifications-btn"
            className="p-1 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-200 relative"
          >
            <Bell className="w-3.5 h-3.5" />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-rose-500 ring-2 ring-slate-900" />
          </button>

          {/* User Profile */}
          <div className="relative">
            <button
              id="user-profile-btn"
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-1.5 pl-1.5 pr-1 py-1 rounded-md hover:bg-slate-800 transition-colors"
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-[10px] font-bold ring-1 ring-slate-600">
                Z
              </div>
              <span className="text-xs text-slate-200 font-medium hidden sm:inline-block">zhangh</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-1.5 w-48 bg-slate-900 border border-slate-700 rounded-lg shadow-xl py-1 z-50 text-xs">
                <div className="px-3 py-2 border-b border-slate-800">
                  <p className="font-semibold text-slate-200">zhangh (张华)</p>
                  <p className="text-[10px] text-slate-400">华北大区营运主管</p>
                </div>
                <button className="w-full text-left px-3 py-1.5 hover:bg-slate-800 text-slate-300 flex items-center space-x-2">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>个人工作台</span>
                </button>
                <button className="w-full text-left px-3 py-1.5 hover:bg-slate-800 text-slate-300 flex items-center space-x-2">
                  <Cpu className="w-3.5 h-3.5 text-slate-400" />
                  <span>AI 智能体配置</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

