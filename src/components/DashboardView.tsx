import React from 'react';
import { 
  TrendingUp, 
  AlertTriangle, 
  ShoppingBag, 
  Truck, 
  Tag, 
  Sparkles, 
  ArrowUpRight, 
  ArrowDownRight, 
  Store, 
  Package, 
  Clock, 
  CheckCircle2,
  FileText,
  Activity,
  Terminal,
  Layers,
  ChevronRight,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { ActiveTabKey } from '../types';

interface DashboardViewProps {
  onNavigateTab: (tab: ActiveTabKey) => void;
  onScanConflicts: () => void;
  onOpenAIDeepAnalysis: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigateTab,
  onScanConflicts,
  onOpenAIDeepAnalysis,
}) => {
  const terminalLogs = [
    { time: '14:28:12', level: 'INFO', msg: '[EDI-SYNC] 华夏冷冻水产 PO2603060001 报文确认延迟 48h (在途停滞)' },
    { time: '14:27:50', level: 'WARN', msg: '[RULE-AUDIT] 巴沙鱼满折与华东大区 1000减50 命中物料冲突交叉区' },
    { time: '14:25:03', level: 'AI-EXEC', msg: '[AUTO-FORM] 巴沙鱼满箱满折 (满10箱8折) 结构化草稿写入完成' },
    { time: '14:20:19', level: 'STORE', msg: '[POS-SYNC] 朝阳大悦城店完成大宗团购订单 SO20260826-0088 核销' },
    { time: '14:15:44', level: 'INFO', msg: '[FLEET] 上海普陀冷链枢纽仓 -> 北京总仓 紧急调拨路由已规划' },
  ];

  const tasksList = [
    { id: 'TK-402', name: '冷冻巴沙鱼柳 40箱紧急跨仓调拨申请', type: '调拨审批', priority: '紧急', status: '待审批', progress: 75, owner: 'zhangh (营运)' },
    { id: 'TK-399', name: '华北大区开学季促销互斥规则配置', type: '规则维护', priority: '中等', status: '执行中', progress: 40, owner: 'AI Agent' },
    { id: 'TK-395', name: '鲜丰生鲜直采集团 采购备用单 PO2603060003', type: '采购下单', priority: '高', status: '待付款', progress: 90, owner: '财务联合' },
    { id: 'TK-391', name: '朝阳大悦城店冷柜温控与损耗预警排查', type: '巡店协同', priority: '普通', status: '已完成', progress: 100, owner: '王店长' },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-3 md:p-5 bg-slate-50 text-slate-800 space-y-4">
      {/* Header Greeting & Cockpit Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-slate-200">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-lg font-bold text-slate-900 tracking-tight font-sans">
              明奇营运协同驾驶舱
            </h1>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 border border-blue-200">
              VIGIO REAL-TIME
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            欢迎回来，zhangh (华北大区营运主管) · 当前连接华北区域中心与 14 家直营门店网络
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => onNavigateTab('add-promotion')}
            className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold flex items-center space-x-1.5 transition-colors shadow-2xs"
          >
            <Tag className="w-3.5 h-3.5" />
            <span>+ 新增促销活动</span>
          </button>
          <button
            onClick={() => onNavigateTab('purchase-orders')}
            className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center space-x-1.5 transition-colors shadow-2xs"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>进入采购订单</span>
          </button>
        </div>
      </div>

      {/* Top 4 Metrics Cards - High Density Archetype */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Metric 1 */}
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">今日全渠道销售总额</span>
            <Store className="w-4 h-4 text-blue-600" />
          </div>
          <div className="font-mono font-bold text-2xl text-slate-900">
            ¥428,950.00
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-full rounded-full" style={{ width: '84%' }}></div>
          </div>
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-emerald-600 font-semibold flex items-center">
              <ArrowUpRight className="w-3 h-3" /> +8.4% 较昨日
            </span>
            <span className="text-slate-400 font-mono">14 家直营门店</span>
          </div>
        </div>

        {/* Metric 2: Alert */}
        <div 
          onClick={onOpenAIDeepAnalysis}
          className="bg-white p-3.5 rounded-xl border border-rose-200 shadow-2xs space-y-2 cursor-pointer hover:border-rose-400 hover:shadow-xs transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1">
              <span>采购满足率 (警戒)</span>
            </span>
            <span className="px-1.5 py-0.2 bg-rose-100 text-rose-700 font-bold text-[9px] rounded font-mono">
              HIGH RISK
            </span>
          </div>
          <div className="font-mono font-bold text-2xl text-rose-600">
            80.0%
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-rose-500 h-full rounded-full" style={{ width: '80%' }}></div>
          </div>
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-rose-600 font-semibold flex items-center">
              <ArrowDownRight className="w-3 h-3" /> 基准线 95.0%
            </span>
            <span className="text-blue-600 font-medium group-hover:underline">点击诊断 &rarr;</span>
          </div>
        </div>

        {/* Metric 3: Warning */}
        <div 
          onClick={onScanConflicts}
          className="bg-white p-3.5 rounded-xl border border-amber-200 shadow-2xs space-y-2 cursor-pointer hover:border-amber-400 hover:shadow-xs transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">活跃促销与规则审计</span>
            <Tag className="w-4 h-4 text-purple-600" />
          </div>
          <div className="font-mono font-bold text-2xl text-slate-900">
            14 档
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-amber-500 h-full rounded-full" style={{ width: '68%' }}></div>
          </div>
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-amber-700 font-semibold flex items-center space-x-0.5">
              <AlertTriangle className="w-3 h-3" />
              <span>8 档规则重叠</span>
            </span>
            <span className="text-amber-700 font-medium group-hover:underline">排查 &rarr;</span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">待处理审批与协同</span>
            <Clock className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="font-mono font-bold text-2xl text-slate-900">
            4 项
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-indigo-600 h-full rounded-full" style={{ width: '92%' }}></div>
          </div>
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-slate-600 font-mono">采购 2 · 促销 2</span>
            <span className="text-slate-400 font-mono">已结 18 项</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Left AI Operations Stream + Right Realtime Alerts & Console */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
        {/* Left 2 Cols: AI Operations Stream & Real-time Task Stream */}
        <div className="lg:col-span-2 space-y-3">
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between pb-1 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  明奇AI 重点任务与营运干预流
                </h2>
              </div>
              <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                ALGO-SCAN: LIVE
              </span>
            </div>

            {/* Task Card 1: Auto Form */}
            <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-1.5 py-0.2 bg-blue-600 text-white font-bold text-[9px] rounded font-mono">
                    AI 自动填表
                  </span>
                  <span className="font-bold text-slate-900 text-xs">促销表单已就绪：巴沙鱼满箱满折 (8折)</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  自然语言指令已解析为结构化满折表单，已绑定朝阳大悦城店及 8 月档期。
                </p>
              </div>

              <button
                onClick={() => onNavigateTab('add-promotion')}
                className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-semibold whitespace-nowrap shadow-2xs transition-colors"
              >
                查看表单 &rarr;
              </button>
            </div>

            {/* Task Card 2: Supply Chain Risk */}
            <div className="p-3 bg-rose-50/70 border border-rose-100 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-1.5 py-0.2 bg-rose-600 text-white font-bold text-[9px] rounded font-mono">
                    供应链高风险
                  </span>
                  <span className="font-bold text-slate-900 text-xs">采购满足率 80.0% 低于异常线 90%</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  华夏冷冻水产在途延期 48 小时，朝阳大悦城店冷冻水产库存告急。
                </p>
              </div>

              <button
                onClick={onOpenAIDeepAnalysis}
                className="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-md text-xs font-semibold whitespace-nowrap shadow-2xs transition-colors"
              >
                紧急调拨方案 &rarr;
              </button>
            </div>

            {/* Task Card 3: Conflict Warning */}
            <div className="p-3 bg-amber-50/70 border border-amber-100 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-1.5 py-0.2 bg-amber-500 text-slate-950 font-bold text-[9px] rounded font-mono">
                    规则冲突
                  </span>
                  <span className="font-bold text-slate-900 text-xs">检测到华东大区 1000减50 与北京生鲜折扣重叠</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  可能导致消费者重复叠加让利，建议开启单品互斥或错峰排期至 9 月。
                </p>
              </div>

              <button
                onClick={onScanConflicts}
                className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-md text-xs font-semibold whitespace-nowrap shadow-2xs transition-colors"
              >
                排查重叠 &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* Right Col: High Density Alert Queue & System Console */}
        <div className="space-y-3">
          {/* Real-time Alert Queue (High Density Style) */}
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-2xs space-y-2.5">
            <div className="flex items-center justify-between pb-1 border-b border-slate-100">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                <span>实时告警队列 (Alert Queue)</span>
              </h3>
              <span className="text-[9px] font-mono text-rose-600 bg-rose-50 border border-rose-200 px-1 py-0.2 rounded font-bold">
                3 ACTIVE
              </span>
            </div>

            <div className="space-y-2 text-xs">
              {/* Alert 1 */}
              <div 
                onClick={onOpenAIDeepAnalysis}
                className="p-2.5 rounded-lg border-l-4 border-l-rose-500 border border-slate-200 bg-slate-50/50 hover:bg-rose-50/30 transition-colors cursor-pointer space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-[11px]">水产冷链在途延期告警</span>
                  <span className="text-[9px] font-mono text-slate-400">14:28</span>
                </div>
                <div className="text-[10px] text-slate-500">
                  华夏冷冻水产延期 48h，影响华北 3 家主力店。
                </div>
              </div>

              {/* Alert 2 */}
              <div 
                onClick={onScanConflicts}
                className="p-2.5 rounded-lg border-l-4 border-l-amber-500 border border-slate-200 bg-slate-50/50 hover:bg-amber-50/30 transition-colors cursor-pointer space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-[11px]">跨大区促销规则重叠 (8档)</span>
                  <span className="text-[9px] font-mono text-slate-400">14:27</span>
                </div>
                <div className="text-[10px] text-slate-500">
                  华东 1000减50 与北京生鲜折扣重叠。
                </div>
              </div>

              {/* Alert 3 */}
              <div 
                onClick={() => onNavigateTab('store-orders')}
                className="p-2.5 rounded-lg border-l-4 border-l-blue-500 border border-slate-200 bg-slate-50/50 hover:bg-blue-50/30 transition-colors cursor-pointer space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-[11px]">大宗团购订单促销核销完成</span>
                  <span className="text-[9px] font-mono text-slate-400">14:20</span>
                </div>
                <div className="text-[10px] text-slate-500">
                  朝阳大悦城店完成 ¥3,008 实付订单出库。
                </div>
              </div>
            </div>
          </div>

          {/* System Console & EDI Telemetry Log */}
          <div className="bg-slate-900 rounded-xl p-3 text-white font-mono text-[10px] leading-relaxed shadow-sm space-y-2">
            <div className="flex items-center justify-between pb-1.5 border-b border-slate-800 text-[9px] text-slate-400 uppercase tracking-wider">
              <span className="flex items-center space-x-1">
                <Terminal className="w-3 h-3 text-emerald-400" />
                <span className="text-slate-300 font-bold">EDI 实时日志流</span>
              </span>
              <span className="text-emerald-400">CONNECTED</span>
            </div>
            <div className="space-y-1 text-[10px] text-slate-300 max-h-32 overflow-y-auto no-scrollbar">
              {terminalLogs.map((log, idx) => (
                <div key={idx} className="flex items-start space-x-1">
                  <span className="text-slate-500">{log.time}</span>
                  <span className={log.level === 'WARN' ? 'text-amber-400 font-bold' : log.level === 'AI-EXEC' ? 'text-blue-400' : 'text-emerald-400'}>
                    {log.level}
                  </span>
                  <span className="text-slate-300 truncate">{log.msg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: High Density Task Execution Table */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-2xs space-y-2.5">
        <div className="flex items-center justify-between pb-1 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <Layers className="w-4 h-4 text-blue-600" />
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              今日重点营运工单与协同执行表
            </h3>
          </div>
          <span className="text-[10px] font-mono text-slate-500">
            AUTO-SYNCED WITH STORE NETWORK
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200 text-[10px] uppercase tracking-wider">
                <th className="py-2 px-2.5">工单编号</th>
                <th className="py-2 px-2.5">任务名称</th>
                <th className="py-2 px-2.5">类型</th>
                <th className="py-2 px-2.5">优先级</th>
                <th className="py-2 px-2.5">执行进度</th>
                <th className="py-2 px-2.5">责任人</th>
                <th className="py-2 px-2.5 text-center">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {tasksList.map((task) => (
                <tr key={task.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-2 px-2.5 font-mono font-bold text-blue-600">{task.id}</td>
                  <td className="py-2 px-2.5 font-medium text-slate-900">{task.name}</td>
                  <td className="py-2 px-2.5 text-slate-600">{task.type}</td>
                  <td className="py-2 px-2.5">
                    <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold font-mono ${
                      task.priority === '紧急' ? 'bg-rose-100 text-rose-700' :
                      task.priority === '高' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {task.priority}
                    </span>
                  </td>
                  <td className="py-2 px-2.5 w-32">
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${task.progress === 100 ? 'bg-emerald-500' : 'bg-blue-600'}`} 
                          style={{ width: `${task.progress}%` }}
                        ></div>
                      </div>
                      <span className="font-mono text-[10px] text-slate-500 w-7">{task.progress}%</span>
                    </div>
                  </td>
                  <td className="py-2 px-2.5 text-slate-600 font-mono text-[11px]">{task.owner}</td>
                  <td className="py-2 px-2.5 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      task.status === '已完成' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                      task.status === '待审批' ? 'bg-rose-50 text-rose-700 border border-rose-200' :
                      'bg-blue-50 text-blue-700 border border-blue-200'
                    }`}>
                      {task.status}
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

