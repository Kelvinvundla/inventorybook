import { useState, useEffect } from 'react';
import { Sale, SaleItem, Receipt } from '../types';

const STORAGE_KEY = 'inventory_sales';
const RECEIPTS_STORAGE_KEY = 'business_receipts';

const COMPANY_INFO = {
  name: 'StockFlow Business',
  address: '123 Business Street, City, State 12345',
  phone: '(555) 123-4567',
  email: 'info@stockflow.com',
  taxId: 'TAX123456789'
};

export const useSales = () => {
  const [sales, setSales] = useState<Sale[]>([]);
  const [receipts, setReceipts] = useState<Receipt[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const savedReceipts = localStorage.getItem(RECEIPTS_STORAGE_KEY);
    
    if (saved) {
      setSales(JSON.parse(saved));
    }
    
    if (savedReceipts) {
      setReceipts(JSON.parse(savedReceipts));
    }
  }, []);

  const saveSales = (newSales: Sale[]) => {
    setSales(newSales);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newSales));
  };

  const saveReceipts = (newReceipts: Receipt[]) => {
    setReceipts(newReceipts);
    localStorage.setItem(RECEIPTS_STORAGE_KEY, JSON.stringify(newReceipts));
  };

  const generateReceiptNumber = () => {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    
    // Count receipts for today
    const today = now.toDateString();
    const todayReceipts = receipts.filter(r => new Date(r.date).toDateString() === today);
    const receiptCount = todayReceipts.length + 1;
    
    return `${day}${month}${hours}${minutes}${receiptCount}`;
  };

  const addSale = (sale: Omit<Sale, 'id' | 'createdAt'>) => {
    const receiptNumber = generateReceiptNumber();
    const newSale: Sale = {
      ...sale,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      receiptNumber,
    };
    
    // Create receipt
    const receipt: Receipt = {
      id: `receipt-${newSale.id}`,
      receiptNumber,
      saleId: newSale.id,
      customerName: sale.customerName,
      customerEmail: sale.customerEmail,
      customerPhone: sale.customerPhone,
      items: sale.items,
      subtotal: sale.subtotal,
      tax: sale.tax,
      total: sale.total,
      date: new Date().toISOString(),
      companyInfo: COMPANY_INFO
    };
    
    saveSales([...sales, newSale]);
    saveReceipts([...receipts, receipt]);
    
    return newSale;
  };

  const updateSaleStatus = (id: string, status: Sale['status']) => {
    const updatedSales = sales.map(sale =>
      sale.id === id ? { ...sale, status } : sale
    );
    saveSales(updatedSales);
  };

  const getTotalSales = () => {
    return sales.reduce((total, sale) => total + sale.total, 0);
  };

  const getRecentSales = (limit = 5) => {
    return sales
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit);
  };

  const getSalesStats = () => {
    const totalRevenue = getTotalSales();
    const totalOrders = sales.length;
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    
    return {
      totalRevenue,
      totalOrders,
      averageOrderValue,
    };
  };

  const getSalesTrend = (timeRange: '7d' | '30d' | '90d') => {
    const now = new Date();
    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
    const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
    
    const recentSales = sales.filter(sale => 
      new Date(sale.createdAt) >= startDate
    );
    
    const previousStartDate = new Date(startDate.getTime() - days * 24 * 60 * 60 * 1000);
    const previousSales = sales.filter(sale => {
      const saleDate = new Date(sale.createdAt);
      return saleDate >= previousStartDate && saleDate < startDate;
    });
    
    const recentRevenue = recentSales.reduce((sum, sale) => sum + sale.total, 0);
    const previousRevenue = previousSales.reduce((sum, sale) => sum + sale.total, 0);
    
    if (previousRevenue === 0) return recentRevenue > 0 ? 100 : 0;
    
    return ((recentRevenue - previousRevenue) / previousRevenue) * 100;
  };

  const getSalesByTimeRange = (timeRange: '7d' | '30d' | '90d') => {
    const now = new Date();
    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
    const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
    
    return sales.filter(sale => new Date(sale.createdAt) >= startDate);
  };

  const generateSalesReport = (timeRange: '7d' | '30d' | '90d' = '30d') => {
    const salesInRange = getSalesByTimeRange(timeRange);
    const totalRevenue = salesInRange.reduce((sum, sale) => sum + sale.total, 0);
    const totalOrders = salesInRange.length;
    
    // Product performance
    const productPerformance = salesInRange.reduce((acc, sale) => {
      sale.items.forEach(item => {
        if (!acc[item.productName]) {
          acc[item.productName] = { quantity: 0, revenue: 0 };
        }
        acc[item.productName].quantity += item.quantity;
        acc[item.productName].revenue += item.total;
      });
      return acc;
    }, {} as Record<string, { quantity: number; revenue: number }>);
    
    const topProducts = Object.entries(productPerformance)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10);
    
    // Daily sales trend
    const dailySales = salesInRange.reduce((acc, sale) => {
      const date = new Date(sale.createdAt).toDateString();
      if (!acc[date]) {
        acc[date] = { orders: 0, revenue: 0 };
      }
      acc[date].orders++;
      acc[date].revenue += sale.total;
      return acc;
    }, {} as Record<string, { orders: number; revenue: number }>);
    
    return {
      period: timeRange,
      totalRevenue,
      totalOrders,
      averageOrderValue: totalOrders > 0 ? totalRevenue / totalOrders : 0,
      topProducts,
      dailySales: Object.entries(dailySales).map(([date, data]) => ({
        date,
        ...data
      })),
      generatedAt: new Date().toISOString()
    };
  };

  const getReceiptById = (id: string) => {
    return receipts.find(receipt => receipt.id === id);
  };

  const printReceipt = (receiptId: string) => {
    const receipt = getReceiptById(receiptId);
    if (!receipt) return;
    
    // Create printable receipt HTML
    const receiptHTML = `
      <div style="max-width: 300px; margin: 0 auto; font-family: monospace; font-size: 12px;">
        <div style="text-align: center; border-bottom: 1px dashed #000; padding-bottom: 10px; margin-bottom: 10px;">
          <h2 style="margin: 0;">${receipt.companyInfo.name}</h2>
          <p style="margin: 2px 0;">${receipt.companyInfo.address}</p>
          <p style="margin: 2px 0;">${receipt.companyInfo.phone}</p>
          <p style="margin: 2px 0;">${receipt.companyInfo.email}</p>
          ${receipt.companyInfo.taxId ? `<p style="margin: 2px 0;">Tax ID: ${receipt.companyInfo.taxId}</p>` : ''}
        </div>
        
        <div style="margin-bottom: 10px;">
          <p><strong>Receipt #:</strong> ${receipt.receiptNumber}</p>
          <p><strong>Date:</strong> ${new Date(receipt.date).toLocaleString()}</p>
          <p><strong>Customer:</strong> ${receipt.customerName}</p>
          ${receipt.customerEmail ? `<p><strong>Email:</strong> ${receipt.customerEmail}</p>` : ''}
          ${receipt.customerPhone ? `<p><strong>Phone:</strong> ${receipt.customerPhone}</p>` : ''}
        </div>
        
        <div style="border-top: 1px dashed #000; border-bottom: 1px dashed #000; padding: 10px 0;">
          ${receipt.items.map(item => `
            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
              <div>
                <div>${item.productName}</div>
                <div style="font-size: 10px;">${item.quantity} x $${item.price.toFixed(2)}</div>
              </div>
              <div>$${item.total.toFixed(2)}</div>
            </div>
          `).join('')}
        </div>
        
        <div style="margin-top: 10px;">
          <div style="display: flex; justify-content: space-between;">
            <span>Subtotal:</span>
            <span>$${receipt.subtotal.toFixed(2)}</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span>Tax:</span>
            <span>$${receipt.tax.toFixed(2)}</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-weight: bold; border-top: 1px solid #000; padding-top: 5px; margin-top: 5px;">
            <span>Total:</span>
            <span>$${receipt.total.toFixed(2)}</span>
          </div>
        </div>
        
        <div style="text-align: center; margin-top: 20px; font-size: 10px;">
          <p>Thank you for your business!</p>
          <p>Please keep this receipt for your records</p>
        </div>
      </div>
    `;
    
    // Open print window
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head><title>Receipt ${receipt.receiptNumber}</title></head>
          <body>${receiptHTML}</body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return {
    sales,
    receipts,
    addSale,
    updateSaleStatus,
    getTotalSales,
    getRecentSales,
    getSalesStats,
    getSalesTrend,
    getSalesByTimeRange,
    generateSalesReport,
    getReceiptById,
    printReceipt,
  };
};