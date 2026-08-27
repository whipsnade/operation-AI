import React from 'react';
import { 
  Home, 
  X, 
  Plus, 
  ShoppingBag, 
  FileText, 
  Tag,
  Radio
} from 'lucide-react';
import { ActiveTabKey, TabItem } from '../types';

interface TabBarProps {
  tabs: TabItem[];
  activeTab: ActiveTabKey;
  onSelectTab: (key: ActiveTabKey) => void;
  onCloseTab: (key: ActiveTabKey) => void;
  onAddTab: () => void;
}

export const TabBar: React.FC<TabBarProps> = ({
  tabs,
  activeTab,
  onSelectTab,
  onCloseTab,
  onAddTab,
}) => {
  const getTabIcon = (id: ActiveTabKey) => {
    switch (id) {
      case 'dashboard':
        return <Home className="w-3.5 h-3.5" />;
      case 'store-orders':
        return <ShoppingBag className="w-3.5 h-3.5 text-emerald-600" />;
      case 'purchase-orders':
        return <FileText className="w-3.5 h-3.5 text-blue-600" />;
      case 'add-promotion':
        return <Tag className="w-3.5 h-3.5 text-purple-600" />;
      default:
        return <FileText className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="bg-slate-200/70 border-b border-slate-300/80 px-2 pt-1 flex items-center justify-between select-none">
      <div className="flex items-center space-x-1 overflow-x-auto no-scrollbar max-w-full">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <div
              key={tab.id}
              id={`tab-nav-${tab.id}`}
              onClick={() => onSelectTab(tab.id)}
              className={`group flex items-center space-x-1.5 px-3 py-1.5 rounded-t-md text-xs cursor-pointer transition-all duration-150 relative border-t-2 ${
                isActive
                  ? 'bg-slate-50 text-blue-700 border-blue-600 shadow-xs font-semibold'
                  : 'bg-slate-200/50 text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 border-transparent font-medium'
              }`}
            >
              <span className={isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}>
                {getTabIcon(tab.id)}
              </span>
              <span className="truncate max-w-[130px]">{tab.title}</span>

              {tab.badge && (
                <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded-full font-bold ${
                  isActive ? 'bg-blue-100 text-blue-700' : 'bg-slate-300 text-slate-700'
                }`}>
                  {tab.badge}
                </span>
              )}

              {tab.closable && (
                <button
                  id={`close-tab-${tab.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onCloseTab(tab.id);
                  }}
                  className="w-3.5 h-3.5 rounded-full flex items-center justify-center hover:bg-slate-300 text-slate-400 hover:text-slate-700 transition-colors ml-0.5"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              )}
            </div>
          );
        })}

        <button
          id="add-new-tab-btn"
          onClick={onAddTab}
          title="打开新模块"
          className="p-1 rounded text-slate-500 hover:text-slate-800 hover:bg-slate-300/60 transition-colors ml-0.5"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="hidden sm:flex items-center space-x-2 text-[10px] font-mono text-slate-500 pr-2">
        <span className="flex items-center space-x-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-slate-700 font-sans font-medium">北京配送中心 在线</span>
        </span>
        <span className="text-slate-300">|</span>
        <span className="text-slate-500">PING 18ms</span>
      </div>
    </div>
  );
};

