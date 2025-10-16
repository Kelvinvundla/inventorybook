import { useState } from 'react';

type ActiveTab = 'dashboard' | 'inventory' | 'sales' | 'accounts' | 'reports' | 'production' | 'operations';

export const useNavigation = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');

  const navigateTo = (tab: ActiveTab, section?: string) => {
    setActiveTab(tab);
    
    // If section is provided, we can scroll to it or set a sub-tab
    if (section) {
      setTimeout(() => {
        const element = document.getElementById(section);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const navigateToLowStock = () => {
    navigateTo('inventory', 'low-stock');
  };

  const navigateToOutOfStock = () => {
    navigateTo('inventory', 'out-of-stock');
  };

  const navigateToOverStock = () => {
    navigateTo('inventory', 'over-stock');
  };

  const navigateToSalesReports = () => {
    navigateTo('reports', 'sales-reports');
  };

  const navigateToInventoryReports = () => {
    navigateTo('reports', 'inventory-reports');
  };

  const navigateToProductionOrders = () => {
    navigateTo('production', 'orders');
  };

  const navigateToProcurement = () => {
    navigateTo('operations', 'procurement');
  };

  const navigateToMaintenance = () => {
    navigateTo('operations', 'maintenance');
  };

  return {
    activeTab,
    setActiveTab,
    navigateTo,
    navigateToLowStock,
    navigateToOutOfStock,
    navigateToOverStock,
    navigateToSalesReports,
    navigateToInventoryReports,
    navigateToProductionOrders,
    navigateToProcurement,
    navigateToMaintenance
  };
};