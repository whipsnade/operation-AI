import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  AlertTriangle, 
  TrendingDown, 
  CheckCircle2, 
  ArrowRight, 
  Truck, 
  Building2, 
  Package, 
  ShieldAlert, 
  Send, 
  RotateCw,
  Clock
} from 'lucide-react';

interface AIDeepAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExecuteAction: (actionName: string) => void;
}

export const AIDeepAnalysisModal: React.FC<AIDeepAnalysisModalProps> = ({
  isOpen,
  onClose,
  onExecuteAction,
}) => {
  const [activeTab, setActiveTab] = useState<'root_cause' | 'suppliers' | 'remedy'>('root_cause');
  const [isExecuting, setIsExecuting] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAction = (name: string) => {
    setIsExecuting(name);
    setTimeout(() => {
      setIsExecuting(null);
      onExecuteAction(name);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center border border-blue-400/30">
              <Sparkles className="w-5 h-5 text-blue-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-white">明奇AI 供应链履约与采购满足率深度诊断</h3>
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-rose-500 text-white">
                  高风险告警 · 满足率 80.0%
                </span>
              </div>
              <p className="text-xs text-blue-200/80">
                对标全国零售行业健康基准线 (95.0%) 与企业预警线 (90.0%)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1 rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Diagnosis Navigation */}
        <div className="px-6 bg-slate-100/80 border-b border-slate-200 flex items-center space-x-6 text-xs">
          <button
            onClick={() => setActiveTab('root_cause')}
            className={`py-3 font-semibold border-b-2 transition-all ${
              activeTab === 'root_cause'
                ? 'text-blue-600 border-blue-600'
                : 'text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            1. 异常归因分析 (Root Cause)
          </button>
          <button
            onClick={() => setActiveTab('suppliers')}
            className={`py-3 font-semibold border-b-2 transition-all ${
              activeTab === 'suppliers'
                ? 'text-blue-600 border-blue-600'
                : 'text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            2. 供应商履约延期排行 (Top 3)
          </button>
          <button
            onClick={() => setActiveTab('remedy')}
            className={`py-3 font-semibold border-b-2 transition-all ${
              activeTab === 'remedy'
                ? 'text-blue-600 border-blue-600'
                : 'text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            3. 智能补救与调拨执行方案
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50 text-xs">
          {activeTab === 'root_cause' && (
            <div className="space-y-4">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-white p-4 rounded-xl border border-rose-200 shadow-2xs space-y-1">
                  <div className="text-slate-500 font-medium">当前采购满足率</div>
                  <div className="text-2xl font-bold font-mono text-rose-600">80.0%</div>
                  <div className="text-[11px] text-rose-700 flex items-center space-x-1">
                    <TrendingDown className="w-3.5 h-3.5" />
                    <span>低于行业警戒线 10.0pp</span>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-1">
                  <div className="text-slate-500 font-medium">受影响待交付订单</div>
                  <div className="text-2xl font-bold font-mono text-slate-800">4 笔</div>
                  <div className="text-[11px] text-slate-500">
                    涉及金额 ¥13,620.00
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-1">
                  <div className="text-slate-500 font-medium">门店断货风险预警</div>
                  <div className="text-2xl font-bold font-mono text-amber-600">2 家直营店</div>
                  <div className="text-[11px] text-slate-500">
                    朝阳大悦城店、西单大悦城店
                  </div>
                </div>
              </div>

              {/* Detailed Breakdown */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3 shadow-xs">
                <div className="font-bold text-slate-800 text-sm flex items-center space-x-2">
                  <ShieldAlert className="w-4 h-4 text-rose-600" />
                  <span>AI 核心诊断结论</span>
                </div>

                <div className="space-y-2.5 text-slate-700 leading-relaxed text-xs">
                  <div className="p-3 bg-rose-50/60 rounded-lg border border-rose-100 flex items-start space-x-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500 mt-1.5 flex-shrink-0"></span>
                    <div>
                      <strong className="text-slate-900">1. 冷冻水产单品供应链断点：</strong>
                      华夏冷冻水产实业受台风天气物流停滞，导致「冷冻巴沙鱼柳 AQ-F-001」在途延误 48 小时，预计 3 月 2 日前无法足额交付。
                    </div>
                  </div>

                  <div className="p-3 bg-amber-50/60 rounded-lg border border-amber-100 flex items-start space-x-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 flex-shrink-0"></span>
                    <div>
                      <strong className="text-slate-900">2. 促销上架与库存缺口冲突：</strong>
                      朝阳大悦城店今日拟开启「巴沙鱼满箱满折」促销，预计日消耗量由 4箱/天 激增至 15箱/天，门店当前可用现货仅剩 8箱 (预计 1.5 天断货)。
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50/60 rounded-lg border border-blue-100 flex items-start space-x-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></span>
                    <div>
                      <strong className="text-slate-900">3. 采购退货率同步走高 (+12.5%)：</strong>
                      轻盈饮品供应链近期入库批次外包装破损率偏高，产生 2.3 万元退货，进一步消耗了仓管收发货吞吐带宽。
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'suppliers' && (
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                <div className="font-bold text-slate-800 text-sm mb-3">
                  供应商履约评分与交付延迟排行
                </div>

                <div className="space-y-3">
                  {[
                    {
                      name: '华夏冷冻水产实业',
                      delayRate: '32.0%',
                      delayedOrders: 'PO26022300006, PO26030300013',
                      mainSKU: '冷冻巴沙鱼柳, 冷冻黑虎虾',
                      status: '高风险 · 建议催单/替代'
                    },
                    {
                      name: '铭基食品冷链供应链',
                      delayRate: '18.5%',
                      delayedOrders: 'PO26022800001, PO26022800012',
                      mainSKU: '冷冻调味肉排',
                      status: '中风险 · 部分在途'
                    },
                    {
                      name: '永利餐饮调料商贸',
                      delayRate: '6.2%',
                      delayedOrders: 'PO26022400005',
                      mainSKU: '复合调味汁',
                      status: '低风险 · 正常'
                    }
                  ].map((sup, sIdx) => (
                    <div key={sIdx} className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-slate-900">{sup.name}</span>
                          <span className={`px-2 py-0.2 rounded text-[10px] font-bold ${
                            sIdx === 0 ? 'bg-rose-100 text-rose-700' :
                            sIdx === 1 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-700'
                          }`}>
                            {sup.status}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500">
                          涉及单据: {sup.delayedOrders} | 核心物料: {sup.mainSKU}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-[11px] text-slate-400">平均延迟率</div>
                        <div className={`text-base font-bold font-mono ${sIdx === 0 ? 'text-rose-600' : 'text-slate-800'}`}>
                          {sup.delayRate}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'remedy' && (
            <div className="space-y-3">
              <div className="font-bold text-slate-800 text-sm">
                明奇AI 智能推荐解决方案 (一键协同执行)
              </div>

              {/* Solution 1 */}
              <div className="bg-white p-4 rounded-xl border border-blue-200 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-700 font-bold text-[10px]">
                      推荐方案 A · 最优速度
                    </span>
                    <span className="font-bold text-slate-900 text-sm">上海冷链仓紧急调拨 40 箱</span>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    上海普陀仓现存 180 箱冷冻巴沙鱼柳（周转天数 28 天），通过顺丰冷链次日达调往北京配送中心，耗时 18 小时即可补足门店缺口。
                  </p>
                </div>

                <button
                  id="execute-inter-warehouse-transfer-btn"
                  onClick={() => handleAction('发起跨仓紧急调拨')}
                  disabled={isExecuting !== null}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg font-semibold flex items-center space-x-1.5 transition-colors whitespace-nowrap shadow-xs"
                >
                  {isExecuting === '发起跨仓紧急调拨' ? (
                    <RotateCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Truck className="w-3.5 h-3.5" />
                  )}
                  <span>一键生成调拨单</span>
                </button>
              </div>

              {/* Solution 2 */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold text-[10px]">
                      推荐方案 B · 备用直采
                    </span>
                    <span className="font-bold text-slate-900 text-sm">启用备用供应商「鲜丰生鲜直采集团」</span>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    鲜丰生鲜北京本地仓有同规格（10kg/箱）冷冻巴沙鱼现货，单价略高 3%，可优先采购 20 箱保障促销首周活动。
                  </p>
                </div>

                <button
                  onClick={() => handleAction('启用备用供应商补单')}
                  disabled={isExecuting !== null}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-900 disabled:opacity-50 text-white rounded-lg font-semibold flex items-center space-x-1.5 transition-colors whitespace-nowrap"
                >
                  <Package className="w-3.5 h-3.5" />
                  <span>生成备用采购单</span>
                </button>
              </div>

              {/* Solution 3 */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-bold text-[10px]">
                      常规协同
                    </span>
                    <span className="font-bold text-slate-900 text-sm">一键发送 EDI 供应商加急履约催办函</span>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    向华夏冷冻水产、铭基食品发送官方电子催办函，要求对方升级冷链调度车次。
                  </p>
                </div>

                <button
                  onClick={() => handleAction('发送供应商催办函')}
                  disabled={isExecuting !== null}
                  className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-lg font-semibold flex items-center space-x-1.5 transition-colors whitespace-nowrap"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>发送催办函</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
          <span className="text-slate-500">
            明奇营运智能算法将持续以每 15 分钟频次刷新供应链履约健康线
          </span>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-slate-800 hover:bg-slate-900 text-white font-semibold transition-colors"
          >
            完成查看
          </button>
        </div>
      </div>
    </div>
  );
};
