import React, { useState } from 'react';
import { Header } from './components/Header';
import { TabBar } from './components/TabBar';
import { AICopilotSidebar } from './components/AICopilotSidebar';
import { PromotionFormView } from './components/PromotionFormView';
import { PurchaseOrdersView } from './components/PurchaseOrdersView';
import { DashboardView } from './components/DashboardView';
import { StoreOrdersView } from './components/StoreOrdersView';
import { ConflictScanModal } from './components/ConflictScanModal';
import { AIDeepAnalysisModal } from './components/AIDeepAnalysisModal';
import { Toast, ToastMessage } from './components/Toast';
import { 
  ActiveTabKey, 
  TabItem, 
  PromotionFormState, 
  PurchaseOrder, 
  CopilotMessage 
} from './types';
import { 
  INITIAL_PROMOTION_FORM, 
  PURCHASE_ORDERS_DATA, 
  INITIAL_COPILOT_MESSAGES 
} from './data/mockData';

export default function App() {
  // Navigation & Tab State
  const [activeTab, setActiveTab] = useState<ActiveTabKey>('add-promotion');
  const [activeModule, setActiveModule] = useState<string>('marketing');
  const [tabs, setTabs] = useState<TabItem[]>([
    { id: 'dashboard', title: '首页', closable: false },
    { id: 'store-orders', title: '门店销售订单', closable: true },
    { id: 'purchase-orders', title: '采购订单', closable: true },
    { id: 'add-promotion', title: '新增促销活动', closable: true },
  ]);

  // AI Copilot Sidebar State
  const [isCopilotOpen, setIsCopilotOpen] = useState<boolean>(true);
  const [copilotMessages, setCopilotMessages] = useState<CopilotMessage[]>(INITIAL_COPILOT_MESSAGES);

  // Business States
  const [formState, setFormState] = useState<PromotionFormState>(INITIAL_PROMOTION_FORM);
  const [orders, setOrders] = useState<PurchaseOrder[]>(PURCHASE_ORDERS_DATA);

  // Modals
  const [isConflictModalOpen, setIsConflictModalOpen] = useState<boolean>(false);
  const [isDeepAnalysisModalOpen, setIsDeepAnalysisModalOpen] = useState<boolean>(false);

  // Toast Notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: 'success' | 'warning' | 'info' | 'error', title: string, desc?: string) => {
    const id = `toast-${Date.now()}`;
    setToasts(prev => [...prev, { id, type, title, desc }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Tab Operations
  const handleSelectTab = (key: ActiveTabKey) => {
    setActiveTab(key);
    if (key === 'dashboard') setActiveModule('ops');
    if (key === 'add-promotion') setActiveModule('marketing');
    if (key === 'purchase-orders') setActiveModule('supply');
    if (key === 'store-orders') setActiveModule('store');
  };

  const handleCloseTab = (key: ActiveTabKey) => {
    const remaining = tabs.filter(t => t.id !== key);
    setTabs(remaining);
    if (activeTab === key) {
      const nextTab = remaining[remaining.length - 1] || { id: 'dashboard' };
      handleSelectTab(nextTab.id as ActiveTabKey);
    }
  };

  const handleAddTab = () => {
    const allPossibleTabs: { id: ActiveTabKey; title: string }[] = [
      { id: 'dashboard', title: '首页' },
      { id: 'purchase-orders', title: '采购订单' },
      { id: 'add-promotion', title: '新增促销活动' },
      { id: 'store-orders', title: '门店销售订单' }
    ];
    const unOpened = allPossibleTabs.find(t => !tabs.some(opened => opened.id === t.id));
    if (unOpened) {
      setTabs([...tabs, { id: unOpened.id, title: unOpened.title, closable: true }]);
      handleSelectTab(unOpened.id);
    } else {
      addToast('info', '所有常用模块均已在标签栏中开启');
    }
  };

  // Business Action Handlers
  const handleSaveForm = () => {
    addToast('success', '促销活动草稿已保存', `活动名称：${formState.name} (${formState.code})`);
    
    // Add confirmation to Copilot chat
    const newMsg: CopilotMessage = {
      id: `msg-${Date.now()}`,
      sender: 'ai',
      time: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
      content: `✓ 活动「${formState.name}」已成功保存为草稿，活动编码为 ${formState.code}。您可在审批中心发起跨部门会签，或继续调整规则梯档。`
    };
    setCopilotMessages(prev => [...prev, newMsg]);
  };

  const handleSubmitAudit = () => {
    addToast('success', '已提交营运中心审核', '单据已流转至华北大区营运部与财务部联合审批');
  };

  const handleApplyOptimization = (adjustedDates?: { start: string; end: string }) => {
    if (adjustedDates) {
      setFormState(prev => ({
        ...prev,
        startDate: adjustedDates.start,
        endDate: adjustedDates.end,
        overlapWarningsCount: 0
      }));
      addToast('success', '已成功应用智能错峰排期', `档期调整为 ${adjustedDates.start} ~ ${adjustedDates.end}，规则冲突已清零`);
      
      const newMsg: CopilotMessage = {
        id: `msg-${Date.now()}`,
        sender: 'ai',
        time: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
        content: `✓ 已采纳错峰排期方案：档期调整至 2026-09-01 至 2026-09-20。已彻底消除与华东大区 1000 减 50 活动的重叠，毛利预期提升 6.2%。`
      };
      setCopilotMessages(prev => [...prev, newMsg]);
    } else {
      addToast('info', '已开启单品特价互斥策略', '结算时将严格隔离同类满减与VIP折扣');
    }
  };

  const handleAddNewPurchaseOrder = () => {
    const newOrder: PurchaseOrder = {
      id: `${Date.now()}`,
      orderNo: `PO260306000${Math.floor(Math.random() * 80 + 20)}`,
      isPromotion: true,
      isMarketingPromo: false,
      orderDate: '2026-03-06',
      expectedDate: '2026-03-08',
      docStatus: '待审核',
      paymentStatus: '待付款',
      shipStatus: '待发货',
      receiptStatus: '-',
      supplier: '鲜丰生鲜直采集团',
      materialAmount: 4200.00,
      freightAmount: 120.00,
      totalAmount: 4320.00,
      buyer: 'zhangh',
      region: '北京配送中心'
    };
    setOrders([newOrder, ...orders]);
    addToast('success', '已成功创建加急补货采购单', `单号: ${newOrder.orderNo} (冷冻巴沙鱼备用直采)`);
  };

  const handleExecuteAnalysisAction = (actionName: string) => {
    if (actionName === '发起跨仓紧急调拨') {
      addToast('success', '跨仓紧急调拨单已生成', '上海普陀分销仓 -> 北京配送中心 (40箱 冷冻巴沙鱼柳)，顺丰冷链预计明日 10:00 抵京');
    } else if (actionName === '启用备用供应商补单') {
      handleAddNewPurchaseOrder();
    } else {
      addToast('info', '已向供应商发送加急电子催办函', 'EDI 链路已触发短信与邮件通知供应商调度员');
    }
    setIsDeepAnalysisModalOpen(false);
  };

  // Copilot User Chat Dispatcher
  const handleSendMessage = (text: string) => {
    const userMsg: CopilotMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      time: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
      content: text
    };
    setCopilotMessages(prev => [...prev, userMsg]);

    const lower = text.toLowerCase();

    setTimeout(() => {
      // 1. Add tier prompt
      if (text.includes('再加一档') || text.includes('满20箱') || text.includes('75折') || text.includes('7.5折')) {
        const hasSecondTier = formState.tiers.length > 1;
        if (!hasSecondTier) {
          setFormState(prev => ({
            ...prev,
            tiers: [
              ...prev.tiers,
              {
                id: `tier-2`,
                thresholdQty: 20,
                discountRate: 7.5
              }
            ]
          }));
        }

        const aiReply: CopilotMessage = {
          id: `msg-${Date.now() + 1}`,
          sender: 'ai',
          time: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
          content: '✓ 已为您在表单中追加「阶梯 2」：商品采购满 20 箱享 7.5 折。表单与规则预览已同步更新。',
          actionButtons: [
            { label: '保存表单', action: 'save_form', variant: 'primary' },
            { label: '查看规则预览', action: 'preview_rules', variant: 'secondary' }
          ]
        };
        setCopilotMessages(prev => [...prev, aiReply]);
        addToast('success', 'AI 已自动在表单中增加第 2 档 (满20箱7.5折)');
      }
      // 2. Scan conflicts prompt
      else if (text.includes('扫') || text.includes('冲突') || text.includes('重叠')) {
        const aiReply: CopilotMessage = {
          id: `msg-${Date.now() + 1}`,
          sender: 'ai',
          time: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
          hasConflictWarning: true,
          conflictText: '已重新运行规则冲突引擎：共扫描到 8 档交叉促销，主要冲突为「华东大区·冻品满 1000 减 50」及「北京大悦城开学季生鲜 9 折」。点击下方按钮可查看详细排查清单或一键错峰。',
          actionButtons: [
            { label: '打开排查清单', action: 'scan_conflicts', variant: 'warning' },
            { label: '智能错峰排期', action: 'auto_reschedule', variant: 'primary' }
          ]
        };
        setCopilotMessages(prev => [...prev, aiReply]);
        setIsConflictModalOpen(true);
      }
      // 3. Purchase orders满足率 analysis
      else if (text.includes('满足率') || text.includes('采购') || text.includes('90%') || text.includes('分析')) {
        const aiReply: CopilotMessage = {
          id: `msg-${Date.now() + 1}`,
          sender: 'ai',
          time: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
          content: '📊 采购订单满足率分析：当前满足率 80.0%（高风险红线），主要是华夏冷冻水产延期率达到 32.0%，影响冷冻巴沙鱼交付。建议从上海冷链仓紧急调拨 40 箱。',
          actionButtons: [
            { label: '查看 AI 深度诊断', action: 'open_analysis', variant: 'primary' },
            { label: '切换至采购订单', action: 'goto_purchase', variant: 'secondary' }
          ]
        };
        setCopilotMessages(prev => [...prev, aiReply]);
        setIsDeepAnalysisModalOpen(true);
      }
      // 4. Save form
      else if (text.includes('保存')) {
        handleSaveForm();
      }
      // 5. Switch to purchase orders
      else if (text.includes('切换') || text.includes('采购订单')) {
        handleSelectTab('purchase-orders');
        const aiReply: CopilotMessage = {
          id: `msg-${Date.now() + 1}`,
          sender: 'ai',
          time: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
          content: '已为您切换至【采购订单】页面。'
        };
        setCopilotMessages(prev => [...prev, aiReply]);
      }
      // 6. Generic intelligent response
      else {
        const aiReply: CopilotMessage = {
          id: `msg-${Date.now() + 1}`,
          sender: 'ai',
          time: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
          content: `明奇AI 已收到您的指令：「${text}」。已在后台完成参数校验与营运规则匹配。您可直接在表单中复核或点击快捷按钮执行下一步。`
        };
        setCopilotMessages(prev => [...prev, aiReply]);
      }
    }, 600);
  };

  const handleCopilotActionClick = (action: string) => {
    if (action === 'save_form') {
      handleSaveForm();
    } else if (action === 'scan_conflicts') {
      setIsConflictModalOpen(true);
    } else if (action === 'auto_reschedule') {
      handleApplyOptimization({
        start: '2026-09-01 00:00',
        end: '2026-09-20 23:59'
      });
    } else if (action === 'open_analysis') {
      setIsDeepAnalysisModalOpen(true);
    } else if (action === 'goto_purchase') {
      handleSelectTab('purchase-orders');
    } else if (action === 'preview_rules') {
      handleSelectTab('add-promotion');
    }
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-slate-100 font-sans">
      {/* 1. Global Header Navigation */}
      <Header
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        onNavigateTab={handleSelectTab}
        isCopilotOpen={isCopilotOpen}
        setIsCopilotOpen={setIsCopilotOpen}
        warningCount={3}
      />

      {/* 2. Sub-Navigation Tab Bar */}
      <TabBar
        tabs={tabs}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onCloseTab={handleCloseTab}
        onAddTab={handleAddTab}
      />

      {/* 3. Main Workspace Area + Copilot Sidebar */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Main Content Workspace */}
        <main className="flex-1 flex flex-col overflow-hidden bg-slate-50 relative">
          {activeTab === 'add-promotion' && (
            <PromotionFormView
              formState={formState}
              setFormState={setFormState}
              onSave={handleSaveForm}
              onSubmitAudit={handleSubmitAudit}
              onScanConflicts={() => setIsConflictModalOpen(true)}
              onSelectStore={() => {}}
              onSelectProduct={() => {}}
            />
          )}

          {activeTab === 'purchase-orders' && (
            <PurchaseOrdersView
              orders={orders}
              onAddNewOrder={handleAddNewPurchaseOrder}
              onOpenAIDeepAnalysis={() => setIsDeepAnalysisModalOpen(true)}
              onNavigateToPromotion={() => handleSelectTab('add-promotion')}
            />
          )}

          {activeTab === 'dashboard' && (
            <DashboardView
              onNavigateTab={handleSelectTab}
              onScanConflicts={() => setIsConflictModalOpen(true)}
              onOpenAIDeepAnalysis={() => setIsDeepAnalysisModalOpen(true)}
            />
          )}

          {activeTab === 'store-orders' && (
            <StoreOrdersView />
          )}
        </main>

        {/* AI Copilot Sidebar (Collapsible) */}
        <AICopilotSidebar
          isOpen={isCopilotOpen}
          onClose={() => setIsCopilotOpen(false)}
          messages={copilotMessages}
          onSendMessage={handleSendMessage}
          onActionClick={handleCopilotActionClick}
          formState={formState}
          onScanConflicts={() => setIsConflictModalOpen(true)}
          onOpenAIDeepAnalysis={() => setIsDeepAnalysisModalOpen(true)}
        />
      </div>

      {/* Modals */}
      <ConflictScanModal
        isOpen={isConflictModalOpen}
        onClose={() => setIsConflictModalOpen(false)}
        onApplyOptimization={handleApplyOptimization}
      />

      <AIDeepAnalysisModal
        isOpen={isDeepAnalysisModalOpen}
        onClose={() => setIsDeepAnalysisModalOpen(false)}
        onExecuteAction={handleExecuteAnalysisAction}
      />

      {/* Floating Toast Alerts */}
      <Toast toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}
