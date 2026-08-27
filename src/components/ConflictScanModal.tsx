import React, { useState } from 'react';
import { 
  X, 
  AlertTriangle, 
  CheckCircle2, 
  Calendar, 
  Building, 
  Box, 
  Sparkles, 
  ArrowRight, 
  Clock,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { CONFLICT_ACTIVITIES } from '../data/mockData';
import { ConflictActivity } from '../types';

interface ConflictScanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyOptimization: (adjustedDates?: { start: string; end: string }) => void;
}

export const ConflictScanModal: React.FC<ConflictScanModalProps> = ({
  isOpen,
  onClose,
  onApplyOptimization,
}) => {
  const [filterType, setFilterType] = useState<string>('all');
  const [activities, setActivities] = useState<ConflictActivity[]>(CONFLICT_ACTIVITIES);

  if (!isOpen) return null;

  const filteredList = activities.filter(item => {
    if (filterType === 'all') return true;
    return item.overlapType === filterType;
  });

  const handleQuickReschedule = () => {
    onApplyOptimization({
      start: '2026-09-01 00:00',
      end: '2026-09-20 23:59'
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-400/30">
              <AlertTriangle className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-white">促销规则冲突与重叠排查诊断</h3>
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-500 text-slate-950">
                  发现 8 档交叉规则
                </span>
              </div>
              <p className="text-xs text-slate-300">
                明奇营运AI规则引擎已完成跨大区、跨门店、跨物料层级的让利冲突审计
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* AI Intelligent Recommendation Bar */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-start space-x-2.5">
            <Sparkles className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-bold text-blue-950">明奇AI 智能错峰排期建议：</span>
              <p className="text-slate-600">
                建议将本次「巴沙鱼满箱满折」档期调整至 <strong className="text-blue-700 font-mono">2026-09-01 ~ 2026-09-20</strong>，可将重叠活动降至 0，避开华东与北京开学季价格战。
              </p>
            </div>
          </div>

          <button
            id="apply-smart-reschedule-btn"
            onClick={handleQuickReschedule}
            className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center space-x-1.5 transition-colors whitespace-nowrap shadow-xs"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>采纳AI建议并错峰</span>
          </button>
        </div>

        {/* Filter bar */}
        <div className="px-6 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2">
            <span className="text-slate-500 font-medium">重叠类型筛选:</span>
            {[
              { key: 'all', label: '全部 (8)' },
              { key: 'all', label: '全重叠 (3)' },
              { key: 'time', label: '时段交叉 (3)' },
              { key: 'material', label: '物料交叉 (2)' },
            ].map((btn, idx) => (
              <button
                key={idx}
                onClick={() => setFilterType(idx === 0 ? 'all' : idx === 1 ? 'all' : idx === 2 ? 'time' : 'material')}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  (idx === 0 && filterType === 'all')
                    ? 'bg-slate-800 text-white font-medium'
                    : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <span className="text-[11px] text-slate-400">
            按毛利穿底风险从高到低排序
          </span>
        </div>

        {/* Overlapping List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3 bg-slate-50/50">
          {filteredList.map((item) => (
            <div 
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 hover:border-slate-300 transition-colors shadow-2xs"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900 text-sm">{item.name}</span>
                    <span className="font-mono text-[11px] text-slate-400">({item.code})</span>
                    <span className={`px-2 py-0.2 rounded text-[10px] font-bold ${
                      item.type === '满减' ? 'bg-rose-100 text-rose-700' :
                      item.type === '满折' ? 'bg-purple-100 text-purple-700' :
                      'bg-emerald-100 text-emerald-700'
                    }`}>
                      {item.type}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{item.period}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Building className="w-3.5 h-3.5 text-slate-400" />
                      <span>{item.region}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Box className="w-3.5 h-3.5 text-slate-400" />
                      <span>{item.materials}</span>
                    </span>
                  </div>
                </div>

                <span className="px-2 py-0.5 bg-amber-50 text-amber-800 border border-amber-200 rounded text-xs font-medium">
                  {item.overlapType === 'all' ? '高风险 · 全维度交叉' :
                   item.overlapType === 'time' ? '中风险 · 时段重叠' : '物料重叠'}
                </span>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-lg text-xs text-slate-700 flex items-start space-x-2 border border-slate-100">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900">经营影响分析:</span> {item.impact}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
          <div className="text-slate-500">
            可选择忽略继续保存，或在配置中勾选「与同级单品互斥」。
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-medium"
            >
              关闭
            </button>
            <button
              onClick={() => {
                onApplyOptimization();
                onClose();
              }}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center space-x-1.5 shadow-xs"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>设置单品互斥并确认保存</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
