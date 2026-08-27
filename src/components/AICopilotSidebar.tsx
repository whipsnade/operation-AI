import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  X, 
  Send, 
  Mic, 
  Bot, 
  ChevronDown, 
  ChevronRight, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldAlert, 
  RefreshCw,
  Maximize2,
  Minimize2,
  Sliders,
  Play
} from 'lucide-react';
import { CopilotMessage, PromotionFormState } from '../types';
import { COPILOT_PRESET_PROMPTS } from '../data/mockData';

interface AICopilotSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  messages: CopilotMessage[];
  onSendMessage: (text: string) => void;
  onActionClick: (action: string) => void;
  formState: PromotionFormState;
  onScanConflicts: () => void;
  onOpenAIDeepAnalysis: () => void;
}

export const AICopilotSidebar: React.FC<AICopilotSidebarProps> = ({
  isOpen,
  onClose,
  messages,
  onSendMessage,
  onActionClick,
  onScanConflicts,
  onOpenAIDeepAnalysis
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'chat' | 'agents' | 'alerts'>('chat');
  const [inputText, setInputText] = useState('');
  const [isThinkingOpen, setIsThinkingOpen] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeSubTab]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const handleVoiceSimulate = () => {
    setIsRecording(true);
    setTimeout(() => {
      setInputText('请检查冷冻巴沙鱼柳在朝阳大悦城店的当前库存与周度消耗速率');
      setIsRecording(false);
    }, 1200);
  };

  if (!isOpen) {
    return (
      <button
        id="floating-copilot-trigger"
        onClick={onClose}
        className="fixed bottom-6 right-6 z-40 flex items-center space-x-2 px-4 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xl shadow-blue-500/30 hover:scale-105 transition-all group"
      >
        <Sparkles className="w-5 h-5 text-white animate-spin" style={{ animationDuration: '6s' }} />
        <span className="font-semibold text-sm">明奇AI</span>
        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
      </button>
    );
  }

  return (
    <aside 
      id="ai-copilot-sidebar"
      className={`border-l border-slate-200 bg-white flex flex-col transition-all duration-300 z-30 shadow-lg relative ${
        isExpanded ? 'w-full md:w-[480px]' : 'w-full md:w-[380px]'
      }`}
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-xs">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-bold text-slate-800 text-sm">明奇AI</span>
              <span className="text-[10px] text-blue-600 bg-blue-50 px-1 py-0.5 rounded border border-blue-200 font-medium">
                Vigio Copilot
              </span>
            </div>
          </div>
        </div>

        {/* Sub-nav tabs */}
        <div className="flex items-center space-x-1 bg-slate-200/80 p-0.5 rounded-lg text-xs">
          <button
            id="copilot-tab-chat"
            onClick={() => setActiveSubTab('chat')}
            className={`px-2.5 py-1 rounded-md transition-all font-medium ${
              activeSubTab === 'chat'
                ? 'bg-white text-slate-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            对话
          </button>
          <button
            id="copilot-tab-agents"
            onClick={() => setActiveSubTab('agents')}
            className={`px-2.5 py-1 rounded-md transition-all font-medium ${
              activeSubTab === 'agents'
                ? 'bg-white text-slate-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            智能体
          </button>
          <button
            id="copilot-tab-alerts"
            onClick={() => setActiveSubTab('alerts')}
            className={`px-2 py-1 rounded-md transition-all font-medium flex items-center space-x-1 ${
              activeSubTab === 'alerts'
                ? 'bg-white text-rose-700 shadow-xs'
                : 'text-rose-600 hover:text-rose-700'
            }`}
          >
            <span>3 预警</span>
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
          </button>
        </div>

        {/* Window controls */}
        <div className="flex items-center space-x-1">
          <button
            id="copilot-expand-toggle-btn"
            onClick={() => setIsExpanded(!isExpanded)}
            title={isExpanded ? '缩小侧边栏' : '展开侧边栏'}
            className="p-1 text-slate-400 hover:text-slate-700 rounded transition-colors hidden md:block"
          >
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
          <button
            id="copilot-close-btn"
            onClick={onClose}
            title="关闭侧边栏"
            className="p-1 text-slate-400 hover:text-slate-700 rounded transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content based on sub-tab */}
      {activeSubTab === 'chat' && (
        <>
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5 bg-slate-50/50 text-xs">
            {messages.map((msg) => (
              <div key={msg.id} className="space-y-2">
                {msg.sender === 'user' ? (
                  <div className="flex justify-end">
                    <div className="max-w-[88%] bg-blue-600 text-white rounded-2xl rounded-tr-xs px-3.5 py-2.5 text-xs shadow-sm leading-relaxed">
                      {msg.content}
                    </div>
                  </div>
                ) : (
                  <div className="flex space-x-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex-shrink-0 flex items-center justify-center text-white mt-0.5 shadow-xs">
                      <Sparkles className="w-3 h-3" />
                    </div>
                    <div className="flex-1 space-y-2 max-w-[92%]">
                      {/* Standard AI content */}
                      {msg.content && !msg.isFormAction && !msg.hasConflictWarning && (
                        <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-xs p-3 shadow-xs text-slate-700 leading-relaxed">
                          {msg.content}
                        </div>
                      )}

                      {/* Structured Form Action Message (Image 1 Style) */}
                      {msg.isFormAction && (
                        <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-xs space-y-2.5">
                          <div className="flex items-center space-x-1.5 text-emerald-600 font-semibold text-xs">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>已理解您的问题</span>
                          </div>

                          {/* Thinking Accordion */}
                          {msg.thinkingProcess && (
                            <div className="border border-slate-100 bg-slate-50/80 rounded-lg p-2">
                              <button
                                onClick={() => setIsThinkingOpen(!isThinkingOpen)}
                                className="w-full flex items-center justify-between text-[11px] text-slate-500 font-medium hover:text-slate-700"
                              >
                                <span>思考过程</span>
                                {isThinkingOpen ? (
                                  <ChevronDown className="w-3 h-3 text-slate-400" />
                                ) : (
                                  <ChevronRight className="w-3 h-3 text-slate-400" />
                                )}
                              </button>
                              {isThinkingOpen && (
                                <div className="mt-1.5 pt-1.5 border-t border-slate-200/60 space-y-1 text-[10px] text-slate-500 font-mono">
                                  {msg.thinkingProcess.map((step, idx) => (
                                    <div key={idx} className="leading-tight">{step}</div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}

                          {/* Highlight list */}
                          <div className="space-y-1.5 pt-1">
                            <div className="flex items-center space-x-1 text-slate-800 font-medium">
                              <span className="text-blue-600 font-bold">➔</span>
                              <span>已将明确信息写入表单</span>
                            </div>
                            <p className="text-[11px] text-slate-500 leading-relaxed">
                              营运专员已按您提供的信息写入表单（高亮项可改）。请在页内核对，或直接回复「保存」。
                            </p>

                            {msg.formDataPreview && (
                              <div className="bg-blue-50/60 border border-blue-100 rounded-lg p-2.5 space-y-1 text-[11px] text-slate-700">
                                <div><span className="font-semibold text-slate-900">1. 活动名称:</span> {msg.formDataPreview.name}</div>
                                <div><span className="font-semibold text-slate-900">2. 玩法规则:</span> {msg.formDataPreview.rule}</div>
                                <div><span className="font-semibold text-slate-900">3. 具体商品:</span> {msg.formDataPreview.product}</div>
                                <div><span className="font-semibold text-slate-900">4. 具体门店:</span> {msg.formDataPreview.store}</div>
                                <div><span className="font-semibold text-slate-900">5. 活动时间:</span> {msg.formDataPreview.period}</div>
                                <div><span className="font-semibold text-slate-900">6. 币种:</span> {msg.formDataPreview.currency}</div>
                              </div>
                            )}

                            <p className="text-[10px] text-slate-400">
                              核对无误后可点页内保存，或在对话回复「保存」。不会自动提交审核。
                            </p>
                          </div>

                          {/* Action Button */}
                          {msg.actionButtons && (
                            <div className="flex items-center space-x-2 pt-1">
                              <span className="text-[11px] text-slate-400">下一步</span>
                              {msg.actionButtons.map((btn, bIdx) => (
                                <button
                                  key={bIdx}
                                  id={`copilot-action-btn-${btn.action}`}
                                  onClick={() => onActionClick(btn.action)}
                                  className="px-3 py-1 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs transition-colors shadow-xs"
                                >
                                  {btn.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Conflict Alert Bubble */}
                      {msg.hasConflictWarning && (
                        <div className="bg-amber-50/90 border border-amber-200 rounded-xl p-3 shadow-xs space-y-2">
                          <div className="flex items-start space-x-2">
                            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                            <div className="text-[11px] text-amber-900 leading-relaxed">
                              {msg.conflictText}
                            </div>
                          </div>

                          {msg.actionButtons && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              <span className="text-[10px] text-amber-700/80 self-center mr-1">快捷执行:</span>
                              {msg.actionButtons.map((btn, bIdx) => (
                                <button
                                  key={bIdx}
                                  onClick={() => onActionClick(btn.action)}
                                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                                    btn.variant === 'primary'
                                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                                      : btn.variant === 'warning'
                                      ? 'bg-amber-600 text-white hover:bg-amber-700'
                                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                                  }`}
                                >
                                  {btn.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Preset Prompts */}
          <div className="px-3 py-2 bg-slate-50 border-t border-slate-200">
            <div className="text-[10px] text-slate-400 mb-1.5 flex items-center space-x-1">
              <Sparkles className="w-2.5 h-2.5 text-blue-500" />
              <span>快速指令 / 营运提示</span>
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto no-scrollbar">
              {COPILOT_PRESET_PROMPTS.map((prompt, pIdx) => (
                <button
                  key={pIdx}
                  onClick={() => onSendMessage(prompt)}
                  className="px-2.5 py-1 bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-300 rounded-full text-[11px] transition-colors whitespace-nowrap shadow-2xs"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <div className="p-3 bg-white border-t border-slate-200">
            <div className="relative bg-slate-50 border border-slate-200 rounded-xl focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500/30 transition-all p-1.5">
              <textarea
                id="copilot-chat-input"
                rows={2}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="补充活动名、商品编码、门店、档期、币种，或点击上方指令..."
                className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 resize-none focus:outline-none px-1.5 py-1"
              />
              <div className="flex items-center justify-between pt-1 px-1 border-t border-slate-100">
                <div className="flex items-center space-x-1.5">
                  <button
                    id="copilot-voice-btn"
                    onClick={handleVoiceSimulate}
                    title="语音录入"
                    className={`p-1.5 rounded-lg transition-colors ${
                      isRecording 
                        ? 'bg-rose-500 text-white animate-pulse' 
                        : 'text-slate-400 hover:text-blue-600 hover:bg-slate-200/60'
                    }`}
                  >
                    <Mic className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] text-slate-400">
                    {isRecording ? '正在倾听语音...' : '支持自然语言与业务指令'}
                  </span>
                </div>

                <button
                  id="copilot-send-msg-btn"
                  onClick={handleSend}
                  disabled={!inputText.trim()}
                  className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-xs font-medium flex items-center space-x-1 transition-colors shadow-xs"
                >
                  <span>发送</span>
                  <Send className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Agents Sub-Tab */}
      {activeSubTab === 'agents' && (
        <div className="flex-1 p-4 space-y-3 overflow-y-auto bg-slate-50 text-xs">
          <div className="text-slate-500 text-[11px] mb-2 font-medium">
            明奇营运多智能体协同引擎 (Vigio Autonomous Agents)
          </div>

          <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-800">促销规则冲突审计 Agent</div>
                  <div className="text-[10px] text-slate-400">实时监听多大区规则重叠与毛利穿底</div>
                </div>
              </div>
              <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-50 text-emerald-600 border border-emerald-200">运行中</span>
            </div>
            <button 
              onClick={onScanConflicts}
              className="w-full mt-2 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg text-xs font-medium transition-colors flex items-center justify-center space-x-1.5"
            >
              <Play className="w-3 h-3" />
              <span>立即执行规则冲突排查</span>
            </button>
          </div>

          <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                  <Sliders className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-800">采购履约与交付预测 Agent</div>
                  <div className="text-[10px] text-slate-400">对标行业90%健康线，识别延迟供应商</div>
                </div>
              </div>
              <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-50 text-emerald-600 border border-emerald-200">运行中</span>
            </div>
            <button 
              onClick={onOpenAIDeepAnalysis}
              className="w-full mt-2 py-1.5 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-lg text-xs font-medium transition-colors flex items-center justify-center space-x-1.5"
            >
              <Sparkles className="w-3 h-3" />
              <span>打开采购深度诊断报告</span>
            </button>
          </div>

          <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                  <RefreshCw className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-800">智能补货调拨推荐 Agent</div>
                  <div className="text-[10px] text-slate-400">按门店消耗速率自动平衡仓储库存</div>
                </div>
              </div>
              <span className="px-1.5 py-0.5 rounded text-[10px] bg-slate-100 text-slate-500">待触发</span>
            </div>
          </div>
        </div>
      )}

      {/* Alerts Sub-Tab */}
      {activeSubTab === 'alerts' && (
        <div className="flex-1 p-4 space-y-3 overflow-y-auto bg-slate-50 text-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-slate-800">当前活跃预警 (3 项需关注)</span>
            <span className="text-[10px] text-slate-400">实时对标行业健康基准线</span>
          </div>

          {/* Alert 1 */}
          <div className="bg-white border-l-4 border-l-rose-500 border border-slate-200 rounded-lg p-3 space-y-2 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="px-1.5 py-0.5 bg-rose-100 text-rose-700 font-bold text-[10px] rounded">高风险</span>
              <span className="font-mono text-rose-600 font-bold">80.0%</span>
            </div>
            <div className="font-semibold text-slate-900 text-xs">采购订单满足率低于异常线</div>
            <p className="text-[11px] text-slate-500">
              当前满足率 80.0% 远低于预警线 90.0%，华夏水产与铭基冷链发生交付延期。
            </p>
            <button 
              onClick={onOpenAIDeepAnalysis}
              className="text-xs text-blue-600 hover:underline font-medium flex items-center space-x-1"
            >
              <span>查看诊断与单据 &rarr;</span>
            </button>
          </div>

          {/* Alert 2 */}
          <div className="bg-white border-l-4 border-l-amber-500 border border-slate-200 rounded-lg p-3 space-y-2 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="px-1.5 py-0.5 bg-amber-100 text-amber-800 font-bold text-[10px] rounded">同步关注</span>
              <span className="font-mono text-slate-700 font-bold">¥23,870.00</span>
            </div>
            <div className="font-semibold text-slate-900 text-xs">采购退货金额环比上升 (+12.5%)</div>
            <p className="text-[11px] text-slate-500">
              主要退货集中于轻盈饮品保质期临界批次，已进入同步监控区间。
            </p>
          </div>

          {/* Alert 3 */}
          <div className="bg-white border-l-4 border-l-amber-500 border border-slate-200 rounded-lg p-3 space-y-2 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="px-1.5 py-0.5 bg-amber-100 text-amber-800 font-bold text-[10px] rounded">规则重叠</span>
              <span className="font-mono text-amber-700 font-bold">8 档活动</span>
            </div>
            <div className="font-semibold text-slate-900 text-xs">新增促销与华东大区规则冲突</div>
            <p className="text-[11px] text-slate-500">
              巴沙鱼满箱满折与华东生鲜水产满减存在交叉周期与物料重叠。
            </p>
            <button 
              onClick={onScanConflicts}
              className="text-xs text-amber-700 hover:underline font-medium flex items-center space-x-1"
            >
              <span>查看 8 档重叠活动明细 &rarr;</span>
            </button>
          </div>
        </div>
      )}
    </aside>
  );
};
