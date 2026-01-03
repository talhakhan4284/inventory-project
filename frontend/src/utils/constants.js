export const USER_ROLES = {
  ADMIN: 'Admin',
  STORE_MANAGER: 'Store Manager',
};

export const TRANSACTION_TYPES = {
  IN: 'IN',
  OUT: 'OUT',
  ADJUSTMENT: 'ADJUSTMENT',
  RETURN: 'RETURN',
  TRANSFER: 'TRANSFER',
  LOSS: 'LOSS',
};

export const TRANSACTION_TYPE_OPTIONS = [
  { value: 'IN', label: 'Stock In', color: 'success' },
  { value: 'OUT', label: 'Stock Out', color: 'error' },
  { value: 'ADJUSTMENT', label: 'Adjustment', color: 'info' },
  { value: 'RETURN', label: 'Return', color: 'warning' },
  { value: 'TRANSFER', label: 'Transfer', color: 'primary' },
  { value: 'LOSS', label: 'Loss', color: 'error' },
];

export const UNIT_OPTIONS = [
  { value: 'pcs', label: 'Pieces' },
  { value: 'kg', label: 'Kilograms' },
  { value: 'g', label: 'Grams' },
  { value: 'l', label: 'Liters' },
  { value: 'ml', label: 'Milliliters' },
  { value: 'm', label: 'Meters' },
  { value: 'cm', label: 'Centimeters' },
  { value: 'box', label: 'Boxes' },
  { value: 'pack', label: 'Packs' },
];

export const PAYMENT_TERMS = [
  { value: 'NET_7', label: 'Net 7 Days' },
  { value: 'NET_15', label: 'Net 15 Days' },
  { value: 'NET_30', label: 'Net 30 Days' },
  { value: 'NET_60', label: 'Net 60 Days' },
  { value: 'CASH', label: 'Cash on Delivery' },
];

export const REFERENCE_TYPES = [
  { value: 'PURCHASE_ORDER', label: 'Purchase Order' },
  { value: 'SALES_ORDER', label: 'Sales Order' },
  { value: 'INVOICE', label: 'Invoice' },
  { value: 'ADJUSTMENT', label: 'Adjustment' },
  { value: 'RETURN', label: 'Return' },
  { value: 'TRANSFER', label: 'Transfer' },
];

export const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Date Created' },
  { value: 'name', label: 'Name' },
  { value: 'sku', label: 'SKU' },
  { value: 'quantity', label: 'Quantity' },
  { value: 'price', label: 'Price' },
  { value: 'lastUpdated', label: 'Last Updated' },
];

export const STATUS_OPTIONS = [
  { value: 'true', label: 'Active' },
  { value: 'false', label: 'Inactive' },
];

export const PAGE_SIZES = [10, 25, 50, 100];

// Navigation items
export const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: 'dashboard' },
  { path: '/products', label: 'Products', icon: 'inventory' },
  { path: '/categories', label: 'Categories', icon: 'category' },
  { path: '/suppliers', label: 'Suppliers', icon: 'people' },
  { path: '/transactions', label: 'Transactions', icon: 'swap_horiz' },
  { path: '/alerts', label: 'Alerts', icon: 'warning' },
  { path: '/reports', label: 'Reports', icon: 'assessment' },
];

// Table columns
export const PRODUCT_COLUMNS = [
  { id: 'sku', label: 'SKU', minWidth: 120 },
  { id: 'name', label: 'Name', minWidth: 200 },
  { id: 'category', label: 'Category', minWidth: 150 },
  { id: 'quantity', label: 'Quantity', minWidth: 100, align: 'right' },
  { id: 'price', label: 'Price', minWidth: 100, align: 'right' },
  { id: 'status', label: 'Status', minWidth: 100 },
  { id: 'actions', label: 'Actions', minWidth: 150, align: 'center' },
];

export const TRANSACTION_COLUMNS = [
  { id: 'date', label: 'Date', minWidth: 150 },
  { id: 'product', label: 'Product', minWidth: 200 },
  { id: 'type', label: 'Type', minWidth: 100 },
  { id: 'quantity', label: 'Quantity', minWidth: 100, align: 'right' },
  { id: 'reference', label: 'Reference', minWidth: 150 },
  { id: 'performedBy', label: 'User', minWidth: 120 },
];