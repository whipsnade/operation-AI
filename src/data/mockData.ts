import { PurchaseOrder, ConflictActivity, CopilotMessage, PromotionFormState } from '../types';

export const INITIAL_PROMOTION_FORM: PromotionFormState = {
  name: '巴沙鱼满箱满折',
  code: 'PR-20260801-0089',
  type: 'discount',
  conditionType: 'qty',
  tiers: [
    {
      id: 'tier-1',
      thresholdQty: 10,
      discountRate: 8.0,
    }
  ],
  selectedProduct: {
    code: 'AQ-F-001',
    name: '冷冻巴沙鱼柳',
    spec: '10kg/箱',
    price: 188.00,
    category: '生鲜冻品 / 水产'
  },
  selectedStore: {
    code: 'BJ-CY-008',
    name: '朝阳大悦城店',
    region: '华北大区 · 北京直营'
  },
  startDate: '2026-08-01 00:00',
  endDate: '2026-08-31 23:59',
  currency: 'CNY 人民币',
  remark: '明奇AI 智能识别自动录入，待人工复核确认',
  overlapWarningsCount: 8,
};

export const CONFLICT_ACTIVITIES: ConflictActivity[] = [
  {
    id: 'c1',
    name: '华东大区·冻品满 1000 减 50',
    code: 'PR-20260401-0001',
    type: '满减',
    region: '华东全区 (含部分北区联营店)',
    period: '2026-04-01 至 2026-12-31',
    materials: '生鲜冻品全类目 (包含巴沙鱼柳等水产)',
    overlapType: 'all',
    impact: '时段完全覆盖，物料重叠，可能导致消费者叠加享受双重让利'
  },
  {
    id: 'c2',
    name: '北京大悦城店·开学季生鲜大促销 9折',
    code: 'PR-20260815-0012',
    type: '满折',
    region: '朝阳大悦城店',
    period: '2026-08-15 至 2026-08-25',
    materials: '水产冻品指定 12 款',
    overlapType: 'time',
    impact: '同一门店在8月中旬双重折扣规则竞争'
  },
  {
    id: 'c3',
    name: '全国连锁·生鲜水产采购节满赠活动',
    code: 'PR-20260701-0044',
    type: '满赠',
    region: '全国直营门店',
    period: '2026-07-01 至 2026-08-15',
    materials: '冷冻巴沙鱼、黑虎虾、去骨鸡腿肉',
    overlapType: 'material',
    impact: '前15天与全国满赠策略重叠'
  },
  {
    id: 'c4',
    name: '华北生鲜季·水产专场特惠 满300减30',
    code: 'PR-20260801-0023',
    type: '满减',
    region: '华北大区全部门店',
    period: '2026-08-01 至 2026-08-10',
    materials: 'AQ-F-001 冷冻巴沙鱼柳及同级单品',
    overlapType: 'all',
    impact: '活动首旬门槛重叠，让利额度超出大区毛利基准线'
  },
  {
    id: 'c5',
    name: '餐饮VIP采购特权 满5箱享85折',
    code: 'PR-20260101-0005',
    type: '满折',
    region: '华北全渠道',
    period: '2026-01-01 至 2026-12-31',
    materials: '全品类冻品原箱',
    overlapType: 'time',
    impact: '企业客户采购可能同时触发VIP折扣与满10箱8折'
  },
  {
    id: 'c6',
    name: '大宗采购周度阶梯返利',
    code: 'PR-20260805-0077',
    type: '满返',
    region: '北京仓储直供店',
    period: '2026-08-05 至 2026-08-20',
    materials: '冻品食材组',
    overlapType: 'material',
    impact: '返利计算池可能重复计入满折销量'
  },
  {
    id: 'c7',
    name: '月末清库特价满赠调料包',
    code: 'PR-20260825-0099',
    type: '满赠',
    region: '朝阳大悦城店',
    period: '2026-08-25 至 2026-08-31',
    materials: '冷冻巴沙鱼柳 AQ-F-001',
    overlapType: 'all',
    impact: '月末阶段赠品库存将被大单快速消耗'
  },
  {
    id: 'c8',
    name: '会员专享日冷冻生鲜额外95折',
    code: 'PR-20260818-0033',
    type: '满折',
    region: '北京及天津门店',
    period: '2026-08-18 至 2026-08-20',
    materials: '指定冷冻水产',
    overlapType: 'time',
    impact: '会员日可能出现折上折叠加毛利穿底风险'
  }
];

export const PURCHASE_ORDERS_DATA: PurchaseOrder[] = [
  {
    id: '1',
    orderNo: 'PO26022800001',
    isPromotion: true,
    isMarketingPromo: false,
    orderDate: '2026-02-28',
    expectedDate: '2026-03-02',
    docStatus: '已审核',
    paymentStatus: '已部分付款',
    shipStatus: '部分发货',
    receiptStatus: '部分收货',
    supplier: '铭基食品冷链供应链',
    materialAmount: 1148.00,
    freightAmount: 120.00,
    totalAmount: 1268.00,
    buyer: 'zhangh',
    region: '北京配送中心'
  },
  {
    id: '2',
    orderNo: 'PO26022800011',
    isPromotion: false,
    isMarketingPromo: true,
    orderDate: '2026-02-28',
    expectedDate: '2026-03-01',
    docStatus: '已审核',
    paymentStatus: '已付款',
    shipStatus: '已发货',
    receiptStatus: '已收货',
    supplier: '鲜丰生鲜直采集团',
    materialAmount: 3780.50,
    freightAmount: 120.00,
    totalAmount: 3900.50,
    buyer: 'zhangh',
    region: '北京配送中心'
  },
  {
    id: '3',
    orderNo: 'PO26022300006',
    isPromotion: true,
    isMarketingPromo: false,
    orderDate: '2026-02-23',
    expectedDate: '2026-02-25',
    docStatus: '已审核',
    paymentStatus: '已付款',
    shipStatus: '已发货',
    receiptStatus: '已收货',
    supplier: '华夏冷冻水产实业',
    materialAmount: 5480.00,
    freightAmount: 120.00,
    totalAmount: 5600.00,
    buyer: 'zhangh',
    region: '北京配送中心'
  },
  {
    id: '4',
    orderNo: 'PO26022400005',
    isPromotion: false,
    isMarketingPromo: false,
    orderDate: '2026-02-24',
    expectedDate: '2026-02-26',
    docStatus: '已审核',
    paymentStatus: '已付款',
    shipStatus: '已发货',
    receiptStatus: '已收货',
    supplier: '永利餐饮调料商贸',
    materialAmount: 3250.00,
    freightAmount: 50.00,
    totalAmount: 3300.00,
    buyer: 'zhangh',
    region: '北京配送中心'
  },
  {
    id: '5',
    orderNo: 'PO26022800012',
    isPromotion: false,
    isMarketingPromo: true,
    orderDate: '2026-02-28',
    expectedDate: '2026-03-03',
    docStatus: '已审核',
    paymentStatus: '待付款',
    shipStatus: '-',
    receiptStatus: '-',
    supplier: '铭基食品冷链供应链',
    materialAmount: 3080.00,
    freightAmount: 120.00,
    totalAmount: 3200.00,
    buyer: 'zhangh',
    region: '北京配送中心'
  },
  {
    id: '6',
    orderNo: 'PO26022300007',
    isPromotion: true,
    isMarketingPromo: false,
    orderDate: '2026-02-23',
    expectedDate: '2026-02-24',
    docStatus: '已审核',
    paymentStatus: '已付款',
    shipStatus: '已发货',
    receiptStatus: '已收货',
    supplier: '轻盈饮品供应链',
    materialAmount: 1380.00,
    freightAmount: 120.00,
    totalAmount: 1500.00,
    buyer: 'zhangh',
    region: '北京配送中心'
  },
  {
    id: '7',
    orderNo: 'PO26030300013',
    isPromotion: false,
    isMarketingPromo: false,
    orderDate: '2026-03-03',
    expectedDate: '2026-03-05',
    docStatus: '待审核',
    paymentStatus: '待付款',
    shipStatus: '-',
    receiptStatus: '-',
    supplier: '华夏冷冻水产实业',
    materialAmount: 3780.00,
    freightAmount: 120.00,
    totalAmount: 3900.00,
    buyer: 'zhangh',
    region: '北京配送中心'
  },
  {
    id: '8',
    orderNo: 'PO26030400021',
    isPromotion: true,
    isMarketingPromo: false,
    orderDate: '2026-03-04',
    expectedDate: '2026-03-06',
    docStatus: '待审核',
    paymentStatus: '待付款',
    shipStatus: '-',
    receiptStatus: '-',
    supplier: '鲜丰生鲜直采集团',
    materialAmount: 6520.00,
    freightAmount: 120.00,
    totalAmount: 6640.00,
    buyer: 'zhangh',
    region: '北京配送中心'
  },
  {
    id: '9',
    orderNo: 'PO26030500008',
    isPromotion: true,
    isMarketingPromo: false,
    orderDate: '2026-03-05',
    expectedDate: '2026-03-07',
    docStatus: '已审核',
    paymentStatus: '待确认付款',
    shipStatus: '待发货',
    receiptStatus: '-',
    supplier: '永利餐饮调料商贸',
    materialAmount: 1800.00,
    freightAmount: 120.00,
    totalAmount: 1920.00,
    buyer: 'zhangh',
    region: '北京配送中心'
  },
  {
    id: '10',
    orderNo: 'PO26030600012',
    isPromotion: true,
    isMarketingPromo: false,
    orderDate: '2026-03-06',
    expectedDate: '2026-03-08',
    docStatus: '已审核',
    paymentStatus: '已部分付款',
    shipStatus: '待发货',
    receiptStatus: '-',
    supplier: '铭基食品冷链供应链',
    materialAmount: 1480.00,
    freightAmount: 80.00,
    totalAmount: 1560.00,
    buyer: 'zhangh',
    region: '北京配送中心'
  },
  {
    id: '11',
    orderNo: 'PO26030600015',
    isPromotion: true,
    isMarketingPromo: false,
    orderDate: '2026-03-06',
    expectedDate: '2026-03-09',
    docStatus: '已审核',
    paymentStatus: '待付款',
    shipStatus: '-',
    receiptStatus: '-',
    supplier: '轻盈饮品供应链',
    materialAmount: 1190.00,
    freightAmount: 60.00,
    totalAmount: 1250.00,
    buyer: 'zhangh',
    region: '北京配送中心'
  },
  {
    id: '12',
    orderNo: 'PO26030100019',
    isPromotion: true,
    isMarketingPromo: false,
    orderDate: '2026-03-01',
    expectedDate: '2026-03-03',
    docStatus: '已归档',
    paymentStatus: '待付款',
    shipStatus: '-',
    receiptStatus: '-',
    supplier: '永利调味料行',
    materialAmount: 2100.00,
    freightAmount: 0.00,
    totalAmount: 2100.00,
    buyer: 'zhangh',
    region: '北京配送中心'
  }
];

export const INITIAL_COPILOT_MESSAGES: CopilotMessage[] = [
  {
    id: 'msg-1',
    sender: 'user',
    time: '14:28:10',
    content: '活动名叫巴沙鱼满箱满折，商品用冷冻巴沙鱼柳 AQ-F-001，满 10 箱 8 折，适用朝阳大悦城店，档期本月，币种人民币'
  },
  {
    id: 'msg-2',
    sender: 'ai',
    time: '14:28:12',
    isFormAction: true,
    thinkingProcess: [
      '1. 语义识别：用户意图为【创建阶梯折扣促销】',
      '2. 物料解析：商品编码 AQ-F-001 对应「冷冻巴沙鱼柳（10kg/箱）」',
      '3. 规则抽取：门槛条件 = 采购数量满 10 箱；让利方式 = 享受 8.0 折',
      '4. 适用范围：匹配直营门店「朝阳大悦城店」',
      '5. 档期与币种：本月匹配 2026-08-01 至 2026-08-31，币种 CNY',
      '6. 冲突扫描：正在调用规则冲突检查引擎，发现 8 档潜在交叉活动'
    ],
    formDataPreview: {
      name: '巴沙鱼满箱满折',
      rule: '满折 · 满 10 箱 8 折',
      product: '冷冻巴沙鱼柳 (AQ-F-001)',
      store: '朝阳大悦城店',
      period: '2026-08-01 00:00 至 2026-08-31 23:59',
      currency: 'CNY 人民币'
    },
    actionButtons: [
      { label: '保存表单', action: 'save_form', variant: 'primary' },
      { label: '查看规则预览', action: 'preview_rules', variant: 'secondary' }
    ]
  },
  {
    id: 'msg-3',
    sender: 'ai',
    time: '14:28:14',
    hasConflictWarning: true,
    conflictText: '页头已标出与「华东大区·冻品满 1000 减 50」的重叠：本次活动（8.1~8.31）完全落在对方区间（4.1~12.31）内。请告诉我你想怎么调整，或直接回复「保存」。细查可说「再扫规则冲突」。',
    actionButtons: [
      { label: '保存', action: 'save_form', variant: 'primary' },
      { label: '再扫规则冲突', action: 'scan_conflicts', variant: 'warning' },
      { label: '智能错峰排期', action: 'auto_reschedule', variant: 'secondary' }
    ]
  }
];

export const COPILOT_PRESET_PROMPTS = [
  '帮我再加一档满20箱75折',
  '再扫规则冲突',
  '分析采购订单满足率低于90%原因',
  '切换到采购订单列表',
  '一键生成朝阳大悦城店补货单'
];
