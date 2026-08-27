import React, { useState } from 'react';
import { 
  Sparkles, 
  Plus, 
  Printer, 
  CreditCard, 
  Search, 
  RotateCcw, 
  ChevronDown, 
  Calendar, 
  ArrowUpRight, 
  ArrowDownRight, 
  AlertCircle, 
  TrendingUp, 
  FileText, 
  CheckSquare, 
  Square, 
  Filter, 
  Download, 
  Share2, 
  Eye, 
  Package, 
  Clock, 
  Layers,
  CheckCircle2,
  X
} from 'lucide-react';
import { PurchaseOrder } from '../types';

interface PurchaseOrdersViewProps {
  orders: PurchaseOrder[];
  onAddNewOrder: () => void;
  onOpenAIDeepAnalysis: () => void;
  onNavigateToPromotion: () => void;
}

export const PurchaseOrdersView: React.FC<PurchaseOrdersViewProps> = ({
  orders,
  onAddNewOrder,
  onOpenAIDeepAnalysis,
  onNavigateToPromotion,
}) => {
  const [selectedStatusTab, setSelectedStatusTab] = useState<string>('all');
  const [showAiOverview, setShowAiOverview] = useState<boolean>(true);
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
  const [searchOrderNo, setSearchOrderNo] = useState<string>('');
  const [selectedSupplier, setSelectedSupplier] = useState<string>('all');

  // Filter orders based on status tab and search
  const filteredOrders = orders.filter((order) => {
    if (selectedStatusTab === 'pending_audit' && order.docStatus !== '待审核') return false;
    if (selectedStatusTab === 'pending_pay' && order.paymentStatus !== '待付款') return false;
    if (selectedStatusTab === 'partial_pay' && order.paymentStatus !== '已部分付款') return false;
    if (searchOrderNo && !order.orderNo.toLowerCase().includes(searchOrderNo.toLowerCase())) return false;
    if (selectedSupplier !== 'all' && order.supplier !== selectedSupplier) return false;
    return true;
  });

  const toggleSelectAll = () => {
    if (selectedOrderIds.length === filteredOrders.length) {
      setSelectedOrderIds([]);
    } else {
      setSelectedOrderIds(filteredOrders.map(o => o.id));
    }
  };

  const toggleSelectOrder = (id: string) => {
    setSelectedOrderIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Calculate totals
  const totalMaterialAmount = filteredOrders.reduce((sum, o) => sum + o.materialAmount, 0);
  const totalFreightAmount = filteredOrders.reduce((sum, o) => sum + o.freightAmount, 0);
  const grandTotal = totalMaterialAmount + totalFreightAmount;

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-50 text-slate-800 space-y-4 relative">
      {/* Top Header & Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2 border-b border-slate-200">
        <div className="flex items-center space-x-2.5">
          <h1 className="text-lg font-bold text-slate-900 tracking-tight font-sans">采购订单</h1>
          <span className="text-[10px] font-mono text-slate-600 bg-slate-200/80 px-2 py-0.5 rounded-md font-bold">
            TOTAL {orders.length} ORDERS
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* AI Analysis Toggle / Trigger (Matching Image 2) */}
          <div className="relative">
            <button
              id="ai-analysis-popover-trigger"
              onClick={() => setShowAiOverview(!showAiOverview)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-2xs ${
                showAiOverview
                  ? 'bg-purple-600 text-white shadow-purple-500/20 ring-2 ring-purple-400/40'
                  : 'bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
              <span>AI 经营分析</span>
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
            </button>
          </div>

          <button
            onClick={onAddNewOrder}
            className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center space-x-1 transition-colors shadow-2xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ 新增</span>
            <ChevronDown className="w-3 h-3 ml-0.5" />
          </button>

          <button
            onClick={() => alert('已为您调起批量付款收银台')}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium flex items-center space-x-1 transition-colors shadow-2xs"
          >
            <CreditCard className="w-3.5 h-3.5 text-slate-500" />
            <span>批量付款</span>
          </button>

          <button
            onClick={() => window.print()}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium flex items-center space-x-1 transition-colors shadow-2xs"
          >
            <Printer className="w-3.5 h-3.5 text-slate-500" />
            <span>打印</span>
          </button>
        </div>
      </div>

      {/* Filter Bar - High Density */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2.5 shadow-2xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
          {/* Date Filter */}
          <div>
            <label className="block text-slate-600 font-semibold mb-1 text-[11px]">采购日期范围</label>
            <div className="flex items-center space-x-1 bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1 text-slate-800">
              <Calendar className="w-3.5 h-3.5 text-slate-400 mr-1" />
              <input
                type="text"
                placeholder="2026-02-20 ~ 2026-03-06"
                defaultValue="2026-02-20 至 2026-03-06"
                className="bg-transparent w-full text-xs text-slate-800 focus:outline-none font-mono"
              />
            </div>
          </div>

          {/* Order No Filter */}
          <div>
            <label className="block text-slate-600 font-semibold mb-1 text-[11px]">采购订单号</label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchOrderNo}
                onChange={(e) => setSearchOrderNo(e.target.value)}
                placeholder="输入订单号，如 PO2602..."
                className="w-full pl-8 pr-3 py-1 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:bg-white focus:border-blue-500 focus:outline-none font-mono"
              />
            </div>
          </div>

          {/* Supplier Filter */}
          <div>
            <label className="block text-slate-600 font-semibold mb-1 text-[11px]">供应商网络</label>
            <select
              value={selectedSupplier}
              onChange={(e) => setSelectedSupplier(e.target.value)}
              className="w-full px-2.5 py-1 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:bg-white focus:border-blue-500 focus:outline-none"
            >
              <option value="all">全部供应商 (5)</option>
              <option value="铭基食品冷链供应链">铭基食品冷链供应链</option>
              <option value="鲜丰生鲜直采集团">鲜丰生鲜直采集团</option>
              <option value="华夏冷冻水产实业">华夏冷冻水产实业</option>
              <option value="永利餐饮调料商贸">永利餐饮调料商贸</option>
              <option value="轻盈饮品供应链">轻盈饮品供应链</option>
            </select>
          </div>

          {/* Actions */}
          <div className="flex items-end space-x-2">
            <button
              onClick={() => {}}
              className="flex-1 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition-colors flex items-center justify-center space-x-1 shadow-2xs"
            >
              <Search className="w-3.5 h-3.5" />
              <span>查询</span>
            </button>
            <button
              onClick={() => {
                setSearchOrderNo('');
                setSelectedSupplier('all');
                setSelectedStatusTab('all');
              }}
              className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-medium transition-colors flex items-center space-x-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重置</span>
            </button>
          </div>
        </div>
      </div>

      {/* Status Filter Tabs (Matching Image 2) */}
      <div className="flex items-center space-x-2 border-b border-slate-200 text-xs">
        {[
          { key: 'all', label: '全部', count: orders.length },
          { key: 'pending_audit', label: '待审核', count: orders.filter(o => o.docStatus === '待审核').length },
          { key: 'pending_pay', label: '待付款', count: orders.filter(o => o.paymentStatus === '待付款').length },
          { key: 'partial_pay', label: '已部分付款', count: orders.filter(o => o.paymentStatus === '已部分付款').length },
        ].map(tab => (
          <button
            key={tab.key}
            id={`status-filter-${tab.key}`}
            onClick={() => setSelectedStatusTab(tab.key)}
            className={`pb-2.5 px-3 font-semibold transition-all border-b-2 flex items-center space-x-1.5 ${
              selectedStatusTab === tab.key
                ? 'text-blue-600 border-blue-600'
                : 'text-slate-500 border-transparent hover:text-slate-800'
            }`}
          >
            <span>{tab.label}</span>
            <span className={`text-[11px] px-1.5 py-0.2 rounded-full ${
              selectedStatusTab === tab.key ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Main Container with Table and Optional Floating/Docked AI Overview */}
      <div className="relative">
        {/* Table Container */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50/90 text-slate-600 font-semibold border-b border-slate-200">
                  <th className="p-3 w-10 text-center">
                    <button onClick={toggleSelectAll} className="p-0.5">
                      {selectedOrderIds.length === filteredOrders.length && filteredOrders.length > 0 ? (
                        <CheckSquare className="w-4 h-4 text-blue-600" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400" />
                      )}
                    </button>
                  </th>
                  <th className="p-3 w-10">#</th>
                  <th className="p-3">采购订单号</th>
                  <th className="p-3">采购日期</th>
                  <th className="p-3">期望到货日期</th>
                  <th className="p-3">单据状态</th>
                  <th className="p-3">付款状态</th>
                  <th className="p-3">发货状态</th>
                  <th className="p-3">收货状态</th>
                  <th className="p-3">供应商</th>
                  <th className="p-3 text-right">物料金额</th>
                  <th className="p-3 text-right">运费</th>
                  <th className="p-3 text-center w-36">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredOrders.map((order, idx) => {
                  const isChecked = selectedOrderIds.includes(order.id);
                  return (
                    <tr 
                      key={order.id}
                      className={`hover:bg-blue-50/40 transition-colors ${
                        isChecked ? 'bg-blue-50/60' : idx % 2 === 1 ? 'bg-slate-50/40' : 'bg-white'
                      }`}
                    >
                      <td className="p-3 text-center">
                        <button onClick={() => toggleSelectOrder(order.id)} className="p-0.5">
                          {isChecked ? (
                            <CheckSquare className="w-4 h-4 text-blue-600" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-400" />
                          )}
                        </button>
                      </td>
                      <td className="p-3 text-slate-400 font-mono">{idx + 1}</td>
                      <td className="p-3">
                        <div className="flex items-center space-x-1.5">
                          <span className="font-mono font-semibold text-blue-600 hover:underline cursor-pointer">
                            {order.orderNo}
                          </span>
                          {order.isPromotion && (
                            <span className="text-[10px] font-bold px-1 py-0.2 rounded bg-amber-100 text-amber-800 border border-amber-300">
                              促
                            </span>
                          )}
                          {order.isMarketingPromo && (
                            <span className="text-[10px] font-bold px-1 py-0.2 rounded bg-teal-100 text-teal-800 border border-teal-300">
                              营促
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-3 text-slate-600 font-mono">{order.orderDate}</td>
                      <td className="p-3 text-slate-600 font-mono">{order.expectedDate}</td>
                      <td className="p-3">
                        <div className="flex items-center space-x-1.5">
                          <span className={`w-2 h-2 rounded-full ${
                            order.docStatus === '已审核' ? 'bg-emerald-500' :
                            order.docStatus === '待审核' ? 'bg-amber-500' : 'bg-slate-400'
                          }`} />
                          <span className="font-medium">{order.docStatus}</span>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center space-x-1.5">
                          <span className={`w-2 h-2 rounded-full ${
                            order.paymentStatus === '已付款' ? 'bg-emerald-500' :
                            order.paymentStatus === '已部分付款' ? 'bg-blue-500' :
                            order.paymentStatus === '待付款' ? 'bg-amber-500' : 'bg-cyan-500'
                          }`} />
                          <span className="font-medium">{order.paymentStatus}</span>
                        </div>
                      </td>
                      <td className="p-3">
                        <span className={`font-medium ${
                          order.shipStatus === '已发货' ? 'text-emerald-600' :
                          order.shipStatus === '部分发货' ? 'text-blue-600' : 'text-slate-400'
                        }`}>
                          {order.shipStatus}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`font-medium ${
                          order.receiptStatus === '已收货' ? 'text-emerald-600' :
                          order.receiptStatus === '部分收货' ? 'text-blue-600' : 'text-slate-400'
                        }`}>
                          {order.receiptStatus}
                        </span>
                      </td>
                      <td className="p-3 text-slate-800 font-medium max-w-[140px] truncate" title={order.supplier}>
                        {order.supplier}
                      </td>
                      <td className="p-3 text-right font-mono font-semibold text-slate-900">
                        ¥{order.materialAmount.toFixed(2)}
                      </td>
                      <td className="p-3 text-right font-mono text-slate-600">
                        ¥{order.freightAmount.toFixed(2)}
                      </td>
                      <td className="p-3 text-center">
                        <div className="flex items-center justify-center space-x-2 text-[11px] text-blue-600">
                          {order.docStatus === '已审核' ? (
                            <>
                              <button className="hover:underline">反审核</button>
                              <button className="hover:underline">付款</button>
                              <button className="hover:underline">打印</button>
                              <button className="hover:underline">导出</button>
                            </>
                          ) : (
                            <>
                              <button className="hover:underline font-bold text-amber-600">审核</button>
                              <button className="hover:underline">编辑</button>
                              <button className="hover:underline text-slate-400">归档</button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Table Summary & Pagination Footer */}
          <div className="bg-slate-50 px-4 py-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600 gap-3">
            <div className="flex items-center space-x-4">
              <span className="font-semibold text-slate-800">合计</span>
              <span>物料金额: <strong className="font-mono text-slate-900">¥{totalMaterialAmount.toFixed(2)}</strong></span>
              <span>运费: <strong className="font-mono text-slate-900">¥{totalFreightAmount.toFixed(2)}</strong></span>
              <span>总金额: <strong className="font-mono text-blue-700 text-sm">¥{grandTotal.toFixed(2)}</strong></span>
            </div>

            <div className="flex items-center space-x-2">
              <span>共 {filteredOrders.length} 条</span>
              <div className="flex items-center space-x-1">
                <button className="px-2 py-1 rounded bg-white border border-slate-200 text-slate-400 disabled:opacity-50" disabled>&lt;</button>
                <span className="px-2.5 py-1 rounded bg-blue-600 text-white font-bold">1</span>
                <button className="px-2 py-1 rounded bg-white border border-slate-200 text-slate-400 disabled:opacity-50" disabled>&gt;</button>
              </div>
              <span className="text-slate-400">20 条/页</span>
            </div>
          </div>
        </div>

        {/* AI "经营速览" Popover / Drawer Overlay (Matching Image 2) */}
        {showAiOverview && (
          <div 
            id="ai-business-overview-card"
            className="w-full lg:w-[390px] bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl shadow-2xl p-4.5 space-y-4 mt-4 lg:mt-0 lg:absolute lg:top-2 lg:right-4 z-20 transition-all ring-1 ring-slate-900/5 animate-in fade-in slide-in-from-top-2"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <span className="font-bold text-slate-900 text-sm">经营速览</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-200">
                  3 项需关注
                </span>
              </div>
              <button 
                onClick={() => setShowAiOverview(false)}
                className="text-slate-400 hover:text-slate-700 p-1"
                title="关闭速览"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Alert List (Matching Image 2 Top Section) */}
            <div className="space-y-2.5 text-xs">
              {/* Alert 1: High Risk */}
              <div className="bg-rose-50/80 border border-rose-200 rounded-xl p-3 space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5">
                    <span className="px-1.5 py-0.2 bg-rose-600 text-white font-bold text-[10px] rounded">
                      高风险
                    </span>
                    <span className="font-bold text-slate-800">采购订单满足率</span>
                  </div>
                  <span className="font-mono font-bold text-rose-600 text-sm">80.0%</span>
                </div>
                <div className="text-[11px] text-slate-600 flex items-center justify-between">
                  <span>低于异常线 90%, 需紧急干预</span>
                  <button 
                    onClick={onOpenAIDeepAnalysis}
                    className="text-blue-600 hover:underline font-semibold text-[11px]"
                  >
                    查看单据 &rarr;
                  </button>
                </div>
              </div>

              {/* Alert 2 */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5">
                    <span className="px-1.5 py-0.2 bg-blue-100 text-blue-700 font-bold text-[10px] rounded">
                      同步关注
                    </span>
                    <span className="font-bold text-slate-800">采购退货金额</span>
                  </div>
                  <span className="font-mono font-bold text-slate-900">¥23,870.00</span>
                </div>
                <div className="text-[11px] text-slate-600">
                  环比 +12.5%, 处于正常预警范围
                </div>
              </div>

              {/* Alert 3 */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5">
                    <span className="px-1.5 py-0.2 bg-blue-100 text-blue-700 font-bold text-[10px] rounded">
                      同步关注
                    </span>
                    <span className="font-bold text-slate-800">采购入库金额</span>
                  </div>
                  <span className="font-mono font-bold text-slate-900">¥90,017.00</span>
                </div>
                <div className="text-[11px] text-slate-600">
                  环比 +3.8%, 处于正常预警范围
                </div>
              </div>
            </div>

            {/* 经营指标全景 6-Card Grid (Matching Image 2) */}
            <div className="space-y-2 pt-1 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800 flex items-center space-x-1">
                  <Layers className="w-3.5 h-3.5 text-blue-600" />
                  <span>经营指标全景</span>
                </span>
                <span className="text-[11px] text-slate-600">环比基准</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                {/* 1 */}
                <div className="p-2.5 bg-slate-50/80 border border-slate-200 rounded-xl space-y-1">
                  <div className="text-[11px] text-slate-600 flex items-center space-x-1">
                    <Package className="w-3 h-3 text-amber-600" />
                    <span>采购入库金额</span>
                  </div>
                  <div className="font-mono font-bold text-slate-900 text-sm">¥90,017.00</div>
                  <div className="text-[10px] text-slate-600 flex items-center space-x-1">
                    <span className="text-rose-600 font-bold">环比 ↑ +3.8%</span>
                    <span className="px-1 bg-amber-100 text-amber-800 rounded font-semibold text-[9px]">需关注</span>
                  </div>
                </div>

                {/* 2 */}
                <div className="p-2.5 bg-slate-50/80 border border-slate-200 rounded-xl space-y-1">
                  <div className="text-[11px] text-slate-600 flex items-center space-x-1">
                    <Package className="w-3 h-3 text-amber-600" />
                    <span>采购退货金额</span>
                  </div>
                  <div className="font-mono font-bold text-slate-900 text-sm">¥23,870.00</div>
                  <div className="text-[10px] text-slate-600 flex items-center space-x-1">
                    <span className="text-rose-600 font-bold">环比 ↑ +12.5%</span>
                    <span className="px-1 bg-amber-100 text-amber-800 rounded font-semibold text-[9px]">需关注</span>
                  </div>
                </div>

                {/* 3 */}
                <div className="p-2.5 bg-slate-50/80 border border-slate-200 rounded-xl space-y-1">
                  <div className="text-[11px] text-slate-600 flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-blue-600" />
                    <span>折后采购占比</span>
                  </div>
                  <div className="font-mono font-bold text-slate-900 text-sm">34.6%</div>
                  <div className="text-[10px] text-slate-600 flex items-center space-x-1">
                    <span className="text-rose-600 font-bold">环比 ↑ +1.2pp</span>
                    <span className="px-1 bg-amber-100 text-amber-800 rounded font-semibold text-[9px]">需关注</span>
                  </div>
                </div>

                {/* 4 */}
                <div className="p-2.5 bg-slate-50/80 border border-slate-200 rounded-xl space-y-1">
                  <div className="text-[11px] text-slate-600 flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>折后无计划采购占比</span>
                  </div>
                  <div className="font-mono font-bold text-slate-900 text-sm">3.8%</div>
                  <div className="text-[10px] text-slate-600 flex items-center space-x-1">
                    <span className="text-slate-600">环比 ↑ +0.6pp</span>
                    <span className="px-1 bg-slate-200 text-slate-700 rounded font-semibold text-[9px]">平稳</span>
                  </div>
                </div>

                {/* 5: High Risk */}
                <div className="p-2.5 bg-rose-50/90 border border-rose-200 rounded-xl space-y-1">
                  <div className="text-[11px] text-rose-900 font-medium flex items-center space-x-1">
                    <CheckCircle2 className="w-3 h-3 text-rose-600" />
                    <span>采购订单满足率</span>
                  </div>
                  <div className="font-mono font-bold text-rose-600 text-sm">80.0%</div>
                  <div className="text-[10px] text-slate-600 flex items-center space-x-1">
                    <span className="text-rose-600 font-bold">环比 ↓ -1.8pp</span>
                    <span className="px-1 bg-rose-200 text-rose-800 rounded font-semibold text-[9px]">高风险</span>
                  </div>
                </div>

                {/* 6 */}
                <div className="p-2.5 bg-slate-50/80 border border-slate-200 rounded-xl space-y-1">
                  <div className="text-[11px] text-slate-600 flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>采购退货率</span>
                  </div>
                  <div className="font-mono font-bold text-slate-900 text-sm">1.9%</div>
                  <div className="text-[10px] text-slate-600 flex items-center space-x-1">
                    <span className="text-slate-600">环比 ↑ +0.4pp</span>
                    <span className="px-1 bg-slate-200 text-slate-700 rounded font-semibold text-[9px]">平稳</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom CTA Button (Matching Image 2) */}
            <button
              id="ai-deep-analysis-btn"
              onClick={onOpenAIDeepAnalysis}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md shadow-blue-500/25 flex items-center justify-center space-x-2 transition-all hover:scale-[1.01]"
            >
              <Sparkles className="w-4 h-4 text-blue-200" />
              <span>⚡ AI 深度分析</span>
            </button>
          </div>
        )}
      </div>

      {/* Watermark/Subtitle banner matching screenshot caption */}
      <div className="text-center py-2 text-xs text-slate-600 font-medium">
        ✨ 对标行业健康线清晰展示 · 高风险项标红 · 物料/时间/门店自动匹配
      </div>
    </div>
  );
};
