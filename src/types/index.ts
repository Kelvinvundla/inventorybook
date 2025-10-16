export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  minStock: number;
  sku: string;
  colors?: string[];
  sizes?: string[];
  design?: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SaleItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Sale {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  customerAddress?: string;
  items: SaleItem[];
  subtotal: number;
  tax: number;
  total: number;
  createdAt: string;
  status: 'completed' | 'pending' | 'cancelled';
  receiptNumber: string;
}

export interface Receipt {
  id: string;
  receiptNumber: string;
  saleId: string;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  items: SaleItem[];
  subtotal: number;
  tax: number;
  total: number;
  date: string;
  companyInfo: {
    name: string;
    address: string;
    phone: string;
    email: string;
    taxId?: string;
  };
}

export interface DashboardStats {
  totalProducts: number;
  totalValue: number;
  lowStockItems: number;
  outOfStockItems: number;
  overStockItems: number;
  totalSales: number;
  recentSales: Sale[];
  topProducts: Array<{
    product: Product;
    totalSold: number;
    revenue: number;
  }>;
}

export interface InventoryAlert {
  id: string;
  type: 'low_stock' | 'out_of_stock' | 'reorder' | 'overstock';
  productId: string;
  productName: string;
  message: string;
  severity: 'high' | 'medium' | 'low';
  createdAt: string;
}

// User Management and Roles
export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: Permission[];
  department?: string;
  createdAt: string;
  lastLogin?: string;
  status: 'active' | 'inactive';
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  createdAt: string;
  updatedAt: string;
}

export interface Permission {
  id: string;
  name: string;
  resource: string;
  action: 'create' | 'read' | 'update' | 'delete' | 'manage';
}

// Procurement and Outsourcing
export interface ProcurementRequest {
  id: string;
  requestedBy: string;
  department: string;
  items: ProcurementItem[];
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'approved' | 'assigned' | 'procured' | 'delivered' | 'cancelled';
  requestDate: string;
  requiredDate: string;
  assignedTo?: string;
  notes: string;
  totalEstimatedCost: number;
  actualCost?: number;
}

export interface ProcurementItem {
  id: string;
  name: string;
  description: string;
  category: string;
  quantity: number;
  unit: string;
  estimatedPrice: number;
  actualPrice?: number;
  specifications?: {
    color?: string;
    size?: string;
    dimensions?: {
      length?: number;
      width?: number;
      height?: number;
      unit: string;
    };
    material?: string;
    brand?: string;
  };
  supplier?: string;
  status: 'pending' | 'procured' | 'delivered';
}

// Production Management
export interface ProductionOrder {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  batchSize: number;
  currentBatch: number;
  totalBatches: number;
  status: 'pending' | 'in_progress' | 'completed' | 'on_hold' | 'cancelled';
  currentStage: 'design' | 'cutting' | 'sewing' | 'printing' | 'quality_check' | 'packaging' | 'completed';
  stages: ProductionStage[];
  startDate: string;
  expectedEndDate: string;
  actualEndDate?: string;
  assignedTo: string[];
  notes: string;
  createdAt: string;
  holdReason?: string;
  procurementNeeded?: ProcurementRequest[];
}

export interface ProductionStage {
  id: string;
  name: string;
  department: string;
  status: 'pending' | 'in_progress' | 'completed' | 'on_hold';
  startDate?: string;
  endDate?: string;
  assignedWorkers: string[];
  notes: string;
  qualityCheck?: QualityCheck;
}

export interface QualityCheck {
  id: string;
  productionOrderId: string;
  stage: string;
  checkedBy: string;
  checkDate: string;
  status: 'passed' | 'failed' | 'pending';
  defects: string[];
  notes: string;
  batchNumber: number;
}

// Maintenance Management
export interface Equipment {
  id: string;
  name: string;
  type: string;
  department: string;
  model: string;
  serialNumber: string;
  purchaseDate: string;
  lastServiceDate?: string;
  nextServiceDate: string;
  status: 'operational' | 'maintenance' | 'broken' | 'retired';
  maintenanceHistory: MaintenanceRecord[];
}

export interface MaintenanceRecord {
  id: string;
  equipmentId: string;
  type: 'routine' | 'repair' | 'emergency';
  description: string;
  problem?: string;
  solution?: string;
  performedBy: string;
  date: string;
  cost: number;
  partsUsed?: string[];
  nextServiceDate?: string;
  status: 'scheduled' | 'in_progress' | 'completed';
}

// Financial Management
export interface Account {
  id: string;
  name: string;
  type: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';
  subType: string;
  balance: number;
  createdAt: string;
  updatedAt: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  debitAccount: string;
  creditAccount: string;
  amount: number;
  reference?: string;
  category: string;
  createdAt: string;
}

export interface FinancialStatement {
  id: string;
  type: 'balance_sheet' | 'income_statement' | 'cash_flow' | 'trial_balance' | 'profit_loss';
  period: {
    start: string;
    end: string;
  };
  data: any;
  generatedAt: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  customerName: string;
  customerAddress: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  dueDate: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  createdAt: string;
  paidAt?: string;
  template?: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

// Employee Management
export interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  salary: number;
  hireDate: string;
  status: 'active' | 'inactive';
  permissions: Permission[];
  manager?: string;
}

// Reports
export interface Report {
  id: string;
  type: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  category: 'sales' | 'inventory' | 'production' | 'financial' | 'quality' | 'operations';
  title: string;
  data: any;
  charts?: ChartData[];
  notes?: string;
  generatedAt: string;
  period: {
    start: string;
    end: string;
  };
  generatedBy: string;
}

export interface ChartData {
  type: 'line' | 'bar' | 'pie' | 'area';
  title: string;
  data: any[];
  labels: string[];
}

export interface BusinessDocument {
  id: string;
  name: string;
  type: 'invoice' | 'receipt' | 'purchase_order' | 'contract' | 'tax_document' | 'financial_statement';
  content: any;
  template?: string;
  createdAt: string;
  updatedAt: string;
}