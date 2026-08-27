import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Calendar, 
  Building2, 
  Tag, 
  RotateCcw, 
  CheckCircle2, 
  Download, 
  Filter
} from 'lucide-react';

export const StoreOrdersView: React.FC = () => {
  const [selectedStore, setSelectedStore] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const storeOrders = [
    {
      id: 'SO20260826-0091',
      store: '朝阳大悦城店',
      time: '2026-08-26 14:15:20',
      customer: '会员 (尾号 8821)',
      items: '冷冻巴沙鱼柳 AQ-F-001 x 10 箱',
      originalAmount: 1880.00,
      discountAmount: 376.00,
      actualAmount: 1504.00,
      appliedPromotion: '巴沙鱼满箱满折 (满10箱8折)',
      status: '已提货完成'
    },
    {
      id: 'SO20260826-0088',
      store: '朝阳大悦城店',
      time: '2026-08-26 13:40:11',
      customer: '大宗采购客户 (北京食汇餐饮)',
      items: '冷冻巴沙鱼柳 AQ-F-001 x 20 箱',
      originalAmount: 3760.00,
      discountAmount: 752.00,
      actualAmount: 3008.00,
      appliedPromotion: '巴沙鱼满箱满折 (满10箱8折)',
      status: '已提货完成'
    },
    {
      id: 'SO20260826-0075',
      store: '西单大悦城店',
      time: '2026-08-26 11:22:05',
      customer: '散客',
      items: '生鲜黑虎虾 x 4 箱, 调味料 x 2 箱',
      originalAmount: 1120.00,
      discountAmount: 50.00,
      actualAmount: 1070.00,
      appliedPromotion: '冻品满 1000 减 50',
      status: '已核销'
    },
    {
      id: 'SO20260826-0062',
      store: '北京王府井直营店',
      time: '2026-08-26 10:18:49',
      customer: 'VIP 会员',
      items: '冷冻调味肉排 x 8 箱',
      originalAmount: 1680.00,
      discountAmount: 168.00,
      actualAmount: 1512.00,
      appliedPromotion: '会员专享日 9折',
      status: '已发货在途'
    }
  ];

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-50 text-slate-800 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">门店销售订单</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            监控直营与加盟终端销售实况、促销命中与核销流水
          </p>
        </div>

        <button
          onClick={() => alert('已导出今日销售订单报表 (Excel)')}
          className="px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center space-x-1.5 transition-colors shadow-2xs self-start"
        >
          <Download className="w-3.5 h-3.5 text-slate-500" />
          <span>导出销售流水</span>
        </button>
      </div>

      {/* Filter */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-3 shadow-xs">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="block text-slate-700 font-semibold mb-1">所属门店</label>
            <select
              value={selectedStore}
              onChange={(e) => setSelectedStore(e.target.value)}
              className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:bg-white focus:outline-none"
            >
              <option value="all">全部直营门店</option>
              <option value="朝阳大悦城店">朝阳大悦城店</option>
              <option value="西单大悦城店">西单大悦城店</option>
              <option value="北京王府井直营店">北京王府井直营店</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">搜索订单/会员</label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="输入单号/商品名/会员信息..."
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-end space-x-2">
            <button className="flex-1 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center justify-center space-x-1">
              <Search className="w-3.5 h-3.5" />
              <span>查询</span>
            </button>
            <button 
              onClick={() => { setSelectedStore('all'); setSearchTerm(''); }}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-medium"
            >
              重置
            </button>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/90 text-slate-600 font-semibold border-b border-slate-200">
                <th className="p-3">销售订单号</th>
                <th className="p-3">门店</th>
                <th className="p-3">下单时间</th>
                <th className="p-3">客户/会员</th>
                <th className="p-3">订购明细</th>
                <th className="p-3 text-right">原价金额</th>
                <th className="p-3 text-right">促销让利</th>
                <th className="p-3 text-right">实付金额</th>
                <th className="p-3">命中促销规则</th>
                <th className="p-3 text-center">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {storeOrders.map((order, idx) => (
                <tr key={order.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="p-3 font-mono font-semibold text-blue-600">
                    {order.id}
                  </td>
                  <td className="p-3 font-medium text-slate-900">{order.store}</td>
                  <td className="p-3 text-slate-500 font-mono">{order.time}</td>
                  <td className="p-3 text-slate-700">{order.customer}</td>
                  <td className="p-3 text-slate-800 font-medium">{order.items}</td>
                  <td className="p-3 text-right font-mono text-slate-400 line-through">
                    ¥{order.originalAmount.toFixed(2)}
                  </td>
                  <td className="p-3 text-right font-mono text-rose-600 font-bold">
                    -¥{order.discountAmount.toFixed(2)}
                  </td>
                  <td className="p-3 text-right font-mono font-bold text-slate-900">
                    ¥{order.actualAmount.toFixed(2)}
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                      {order.appliedPromotion}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
