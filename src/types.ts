export type ActiveTabKey = 'dashboard' | 'purchase-orders' | 'add-promotion' | 'store-orders';

export interface TabItem {
  id: ActiveTabKey;
  title: string;
  closable: boolean;
  badge?: string | number;
}

export type PromotionType = 'discount' | 'reduce' | 'gift' | 'limit';

export interface PromotionRuleTier {
  id: string;
  thresholdQty: number; // 箱数或金额
  discountRate: number; // 如 8.0 代表 8折
  reduceAmount?: number;
  giftItemName?: string;
}

export interface PromotionFormState {
  name: string;
  code: string;
  type: PromotionType;
  conditionType: 'qty' | 'amount';
  tiers: PromotionRuleTier[];
  selectedProduct: {
    code: string;
    name: string;
    spec: string;
    price: number;
    category: string;
  };
  selectedStore: {
    code: string;
    name: string;
    region: string;
  };
  startDate: string;
  endDate: string;
  currency: string;
  remark: string;
  overlapWarningsCount: number;
}

export interface ConflictActivity {
  id: string;
  name: string;
  code: string;
  type: string;
  region: string;
  period: string;
  materials: string;
  overlapType: 'time' | 'org' | 'material' | 'all';
  impact: string;
}

export interface PurchaseOrder {
  id: string;
  orderNo: string;
  isPromotion: boolean;
  isMarketingPromo: boolean;
  orderDate: string;
  expectedDate: string;
  docStatus: '已审核' | '待审核' | '已归档' | '草稿';
  paymentStatus: '已付款' | '待付款' | '已部分付款' | '待确认付款';
  shipStatus: '已发货' | '部分发货' | '待发货' | '-';
  receiptStatus: '已收货' | '部分收货' | '未收货' | '-';
  supplier: string;
  materialAmount: number;
  freightAmount: number;
  totalAmount: number;
  buyer: string;
  region: string;
}

export interface CopilotMessage {
  id: string;
  sender: 'user' | 'ai';
  time: string;
  content?: string;
  isFormAction?: boolean;
  formDataPreview?: {
    name: string;
    rule: string;
    product: string;
    store: string;
    period: string;
    currency: string;
  };
  hasConflictWarning?: boolean;
  conflictText?: string;
  thinkingProcess?: string[];
  actionButtons?: {
    label: string;
    action: string;
    variant?: 'primary' | 'secondary' | 'warning';
  }[];
}
