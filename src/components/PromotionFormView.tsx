import React, { useState } from 'react';
import { 
  Percent, 
  Gift, 
  Tag, 
  ShoppingBag, 
  Check, 
  AlertTriangle, 
  HelpCircle, 
  Plus, 
  Trash2, 
  Sparkles, 
  Calendar, 
  Building2, 
  Box, 
  CheckCircle2,
  ExternalLink,
  Save,
  Send,
  Eye
} from 'lucide-react';
import { PromotionFormState, PromotionType } from '../types';

interface PromotionFormViewProps {
  formState: PromotionFormState;
  setFormState: React.Dispatch<React.SetStateAction<PromotionFormState>>;
  onSave: () => void;
  onSubmitAudit: () => void;
  onScanConflicts: () => void;
  onSelectStore: () => void;
  onSelectProduct: () => void;
}

export const PromotionFormView: React.FC<PromotionFormViewProps> = ({
  formState,
  setFormState,
  onSave,
  onSubmitAudit,
  onScanConflicts,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(2);
  const [isAiBannerVisible, setIsAiBannerVisible] = useState(true);

  const promotionTypes: { id: PromotionType; name: string; desc: string; icon: any; color: string; bg: string }[] = [
    { 
      id: 'reduce', 
      name: '满减', 
      desc: '达到门槛减免金额', 
      icon: Percent, 
      color: 'text-rose-600', 
      bg: 'bg-rose-500' 
    },
    { 
      id: 'gift', 
      name: '满赠', 
      desc: '达到门槛后赠送商品', 
      icon: Gift, 
      color: 'text-emerald-600', 
      bg: 'bg-emerald-500' 
    },
    { 
      id: 'discount', 
      name: '满折', 
      desc: '满额/满件达门槛后享折扣', 
      icon: Tag, 
      color: 'text-purple-600', 
      bg: 'bg-purple-600' 
    },
    { 
      id: 'limit', 
      name: '限购', 
      desc: '按日/月/活动期累计控量 (无每单上限)', 
      icon: ShoppingBag, 
      color: 'text-blue-600', 
      bg: 'bg-blue-600' 
    }
  ];

  const handleTypeChange = (type: PromotionType) => {
    setFormState(prev => ({ ...prev, type }));
  };

  const handleAddTier = () => {
    if (formState.tiers.length >= 5) return;
    const lastTier = formState.tiers[formState.tiers.length - 1];
    const newThreshold = lastTier ? lastTier.thresholdQty * 2 : 20;
    const newRate = lastTier ? Math.max(1, lastTier.discountRate - 0.5) : 7.5;
    
    setFormState(prev => ({
      ...prev,
      tiers: [
        ...prev.tiers,
        {
          id: `tier-${Date.now()}`,
          thresholdQty: newThreshold,
          discountRate: newRate,
        }
      ]
    }));
  };

  const handleRemoveTier = (id: string) => {
    if (formState.tiers.length <= 1) return;
    setFormState(prev => ({
      ...prev,
      tiers: prev.tiers.filter(t => t.id !== id)
    }));
  };

  const handleTierChange = (id: string, field: 'thresholdQty' | 'discountRate', val: number) => {
    setFormState(prev => ({
      ...prev,
      tiers: prev.tiers.map(t => t.id === id ? { ...t, [field]: val } : t)
    }));
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-50 text-slate-800 space-y-5">
      {/* Top Page Title & Current Type */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2 border-b border-slate-200">
        <div className="flex items-center space-x-2.5">
          <h1 className="text-lg font-bold text-slate-900 tracking-tight font-sans">新增促销活动</h1>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-purple-100 text-purple-700 border border-purple-200">
            {formState.type === 'discount' ? '阶梯满折' : formState.type === 'reduce' ? '阶梯满减' : formState.type === 'gift' ? '满赠' : '限购'}
          </span>
          <span className="text-[11px] text-slate-500 font-mono">CODE: {formState.code}</span>
        </div>

        <div className="flex items-center space-x-1.5">
          <button
            onClick={onScanConflicts}
            className="px-2.5 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-medium flex items-center space-x-1.5 transition-colors shadow-2xs"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            <span>规则冲突 ({formState.overlapWarningsCount})</span>
          </button>

          <button
            onClick={onSave}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium flex items-center space-x-1 transition-colors shadow-2xs"
          >
            <Save className="w-3.5 h-3.5 text-slate-500" />
            <span>保存草稿</span>
          </button>

          <button
            onClick={onSubmitAudit}
            className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center space-x-1 transition-colors shadow-2xs"
          >
            <Send className="w-3.5 h-3.5" />
            <span>提交审核</span>
          </button>
        </div>
      </div>

      {/* AI Assistance Blue Banner (Matching Image 1) */}
      {isAiBannerVisible && (
        <div className="bg-blue-50/90 border border-blue-200 rounded-xl p-3.5 text-xs text-blue-900 space-y-1.5 relative shadow-2xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 font-bold text-blue-800">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-xs">明奇AI 正在协助填表 (Vigio Copilot)</span>
            </div>
            <button 
              onClick={() => setIsAiBannerVisible(false)}
              className="text-blue-500 hover:text-blue-700 text-[10px] font-mono"
            >
              [收起提示]
            </button>
          </div>
          <p className="leading-relaxed text-slate-700 text-[11px]">
            已写入您明确给出的信息: 
            <span className="font-semibold text-slate-900"> 活动名称:</span> {formState.name}; 
            <span className="font-semibold text-slate-900"> 玩法规则:</span> 满折 · 满 10 箱 8 折; 
            <span className="font-semibold text-slate-900"> 适用商品:</span> {formState.selectedProduct.name} ({formState.selectedProduct.code}); 
            <span className="font-semibold text-slate-900"> 适用组织:</span> {formState.selectedStore.name}; 
            <span className="font-semibold text-slate-900"> 活动时间:</span> {formState.startDate} 至 {formState.endDate}; 
            <span className="font-semibold text-slate-900"> 币种:</span> {formState.currency}。
            核对后可在页内保存，或在右侧对话回复「保存」。
          </p>
        </div>
      )}

      {/* Yellow Overlap Warning Card (Matching Image 1) */}
      <div className="bg-amber-50/90 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-950 space-y-2 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 font-bold text-amber-900 text-xs">
            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span>发现 8 个重叠活动，需您先确认业务原因</span>
          </div>
          <button
            onClick={onScanConflicts}
            className="text-amber-800 hover:text-amber-950 font-medium text-[11px] flex items-center space-x-1 underline"
          >
            <span>查看完整 8 档列表</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px] text-amber-900/90 pl-5 list-disc">
          <div className="space-y-0.5">
            <p>• <span className="font-semibold">主重叠名称:</span> 华东大区·冻品满 1000 减 50 (编码 PR-20260401-0001)</p>
            <p>• <span className="font-semibold">关联重叠:</span> 另有 7 档同类大区/门店活动重叠</p>
            <p>• <span className="font-semibold">时段重叠:</span> 本次活动 (8.1~8.31) 完全落在对方区间 (4.1~12.31) 内</p>
          </div>
          <div className="space-y-0.5">
            <p>• <span className="font-semibold">组织重叠:</span> 组织范围部分重合 (涉及北京直营旗舰店)</p>
            <p>• <span className="font-semibold">物料重叠:</span> 物料范围可能重合 (水产冻品类目)</p>
            <p className="text-[10px] text-amber-700">⚠️ 重叠期间门店可能同时命中这些活动，可购量或让利会被共同约束。</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-amber-200/80 text-[10px] text-amber-800">
          <span>确认后仍可保存，或在对话回复「保存」。细查可说「再扫规则冲突」。</span>
          <button
            onClick={onScanConflicts}
            className="px-2.5 py-0.5 bg-amber-600 hover:bg-amber-700 text-white rounded font-medium transition-colors text-[11px]"
          >
            一键扫描排查
          </button>
        </div>
      </div>

      {/* Promotion Type Selector (Matching Image 1) */}
      <div className="space-y-2">
        <div className="flex items-center space-x-2">
          <label className="text-xs font-bold text-slate-700">促销类型</label>
          <span className="text-[11px] text-slate-600">先确定活动机制，再配置基础信息与规则 (创建后不建议修改)</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {promotionTypes.map((t) => {
            const isSelected = formState.type === t.id;
            const Icon = t.icon;
            return (
              <div
                key={t.id}
                id={`promo-type-${t.id}`}
                onClick={() => handleTypeChange(t.id)}
                className={`p-3 rounded-xl border cursor-pointer transition-all relative flex items-center space-x-3 ${
                  isSelected
                    ? 'border-purple-500 bg-purple-50/50 shadow-xs ring-1 ring-purple-500/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                }`}
              >
                <div className={`w-9 h-9 rounded-lg ${t.bg} flex items-center justify-center text-white shadow-xs flex-shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm text-slate-800">{t.name}</div>
                  <div className="text-[11px] text-slate-600 truncate">{t.desc}</div>
                </div>

                {isSelected && (
                  <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-purple-600 text-white flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Stepper Navigation (Matching Image 1) */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-6">
          <button 
            onClick={() => setCurrentStep(1)}
            className={`flex items-center space-x-2 font-medium ${currentStep === 1 ? 'text-blue-600 font-bold' : 'text-slate-700'}`}
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold">
              <Check className="w-3 h-3" />
            </div>
            <span>基础信息</span>
          </button>

          <div className="w-8 h-px bg-slate-200"></div>

          <button 
            onClick={() => setCurrentStep(2)}
            className={`flex items-center space-x-2 font-medium ${currentStep === 2 ? 'text-blue-600 font-bold' : 'text-slate-700'}`}
          >
            <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">
              2
            </div>
            <span>活动规则</span>
          </button>

          <div className="w-8 h-px bg-slate-200"></div>

          <button 
            onClick={() => setCurrentStep(3)}
            className={`flex items-center space-x-2 font-medium ${currentStep === 3 ? 'text-blue-600 font-bold' : 'text-slate-700'}`}
          >
            <div className="w-5 h-5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-[10px] font-bold">
              3
            </div>
            <span>适用范围</span>
          </button>
        </div>

        <div className="text-[11px] text-slate-600 hidden sm:block">
          第 {currentStep} / 3 步: 配置满折让利梯档与关联单品
        </div>
      </div>

      {/* Rule Preview Card (Matching Image 1) */}
      <div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-4 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-slate-800">规则预览</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-100 text-purple-700 font-semibold">
              满折
            </span>
          </div>
          <span className="text-[11px] text-slate-600">根据当前所填内容动态生成</span>
        </div>

        <div className="space-y-1 text-xs">
          <div className="font-bold text-slate-900 text-sm">
            1/{formState.tiers.length} 商品采购满 10 箱享 8 折
            {formState.tiers.length > 1 && ` (共 ${formState.tiers.length} 档阶梯)`}
          </div>
          <div className="text-slate-600 flex items-center space-x-2 text-[11px]">
            <span>指定适用 · 已选 1 个商品 ({formState.selectedProduct.name})</span>
            <span>•</span>
            <span>已选 1 个组织 ({formState.selectedStore.name})</span>
            <span>•</span>
            <span>币种: {formState.currency}</span>
          </div>
        </div>
      </div>

      {/* Main Form Fields (Matching Image 1) */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-6 shadow-xs">
        {/* Section Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-4 bg-blue-600 rounded-full"></div>
            <h2 className="text-sm font-bold text-slate-800">满折规则</h2>
            <span className="text-[11px] text-slate-600">促销条件 · 折扣 · 适用商品</span>
          </div>
        </div>

        {/* Basic Info Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              活动名称 <span className="text-rose-500">*</span>
            </label>
            <input
              id="promo-form-name-input"
              type="text"
              value={formState.name}
              onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:bg-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              适用商品 <span className="text-rose-500">*</span>
            </label>
            <div className="flex items-center space-x-2 p-1.5 bg-slate-50 border border-slate-300 rounded-lg">
              <Box className="w-4 h-4 text-blue-600 ml-1" />
              <div className="flex-1 min-w-0">
                <span className="text-xs font-medium text-slate-800 truncate block">
                  {formState.selectedProduct.name}
                </span>
                <span className="text-[10px] text-slate-600 block">
                  {formState.selectedProduct.code} · ¥{formState.selectedProduct.price}/箱
                </span>
              </div>
              <button 
                onClick={() => alert('已关联商品：冷冻巴沙鱼柳 AQ-F-001 (生鲜水产)')}
                className="text-[11px] text-blue-600 hover:underline px-2 py-0.5"
              >
                更换
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              适用门店 / 组织 <span className="text-rose-500">*</span>
            </label>
            <div className="flex items-center space-x-2 p-1.5 bg-slate-50 border border-slate-300 rounded-lg">
              <Building2 className="w-4 h-4 text-emerald-600 ml-1" />
              <div className="flex-1 min-w-0">
                <span className="text-xs font-medium text-slate-800 truncate block">
                  {formState.selectedStore.name}
                </span>
                <span className="text-[10px] text-slate-600 block">
                  {formState.selectedStore.code} · {formState.selectedStore.region}
                </span>
              </div>
              <button 
                onClick={() => alert('已绑定直营门店：朝阳大悦城店 (北京总仓配送)')}
                className="text-[11px] text-blue-600 hover:underline px-2 py-0.5"
              >
                切换
              </button>
            </div>
          </div>
        </div>

        {/* Condition Type */}
        <div className="space-y-1.5">
          <div className="flex items-center space-x-1.5">
            <label className="text-xs font-semibold text-slate-700">促销条件</label>
            <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
          </div>
          <div className="w-48">
            <select
              value={formState.conditionType}
              onChange={(e) => setFormState(prev => ({ ...prev, conditionType: e.target.value as any }))}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:bg-white focus:border-blue-500 focus:outline-none"
            >
              <option value="qty">按数量 (箱/件/包)</option>
              <option value="amount">按采购金额 (元)</option>
            </select>
          </div>
        </div>

        {/* Discount Tiers Thresholds (Matching Image 1) */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <label className="text-xs font-semibold text-slate-700">折扣门槛</label>
              <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
              <button
                id="add-promo-tier-btn"
                onClick={handleAddTier}
                disabled={formState.tiers.length >= 5}
                className="px-2.5 py-1 rounded-md bg-blue-50 text-blue-600 hover:bg-blue-100 disabled:opacity-50 text-xs font-medium flex items-center space-x-1 transition-colors border border-blue-200"
              >
                <Plus className="w-3 h-3" />
                <span>+ 添加第 {formState.tiers.length + 1} 段 还可 {5 - formState.tiers.length} 段</span>
              </button>
            </div>
            <span className="text-[11px] text-slate-600">最高高中档 · 可添加多段; 示例: 满5箱9折、满10箱85折</span>
          </div>

          {/* Tier Rows */}
          <div className="space-y-2.5">
            {formState.tiers.map((tier, index) => (
              <div 
                key={tier.id}
                className="flex flex-wrap items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              >
                <span className="px-2 py-0.5 bg-slate-200 text-slate-700 rounded font-semibold text-[11px]">
                  阶梯 {index + 1}
                </span>

                <div className="flex items-center space-x-2">
                  <span className="text-slate-600">商品采购满</span>
                  <input
                    type="number"
                    value={tier.thresholdQty}
                    onChange={(e) => handleTierChange(tier.id, 'thresholdQty', Number(e.target.value))}
                    className="w-20 px-2.5 py-1 bg-white border border-slate-300 rounded text-xs font-semibold text-slate-800 text-center focus:border-blue-500 focus:outline-none"
                  />
                  <span className="text-slate-600">箱</span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-slate-600">享</span>
                  <input
                    type="number"
                    step="0.1"
                    value={tier.discountRate}
                    onChange={(e) => handleTierChange(tier.id, 'discountRate', Number(e.target.value))}
                    className="w-18 px-2.5 py-1 bg-white border border-slate-300 rounded text-xs font-bold text-purple-700 text-center focus:border-purple-500 focus:outline-none"
                  />
                  <span className="text-slate-600">折</span>
                </div>

                {formState.tiers.length > 1 && (
                  <button
                    onClick={() => handleRemoveTier(tier.id)}
                    className="p-1 text-slate-400 hover:text-rose-600 rounded transition-colors ml-auto"
                    title="删除本阶梯"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Date and Currency */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              活动有效期 (档期)
            </label>
            <div className="flex items-center space-x-2">
              <div className="relative flex-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={`${formState.startDate} ~ ${formState.endDate}`}
                  readOnly
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800"
                />
              </div>
              <span className="text-xs text-slate-600 whitespace-nowrap">自然月整月</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              结算币种
            </label>
            <input
              type="text"
              value={formState.currency}
              readOnly
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800"
            />
          </div>
        </div>

        {/* Overlay policy note */}
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-[11px] text-slate-600 flex items-start space-x-2">
          <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <span className="font-semibold text-slate-800">互斥与叠加策略：</span> 
            默认不与同级单品特价叠加；与门店会员积分、总单优惠券按「先折后减」逻辑统一结算。
          </div>
        </div>
      </div>
    </div>
  );
};
