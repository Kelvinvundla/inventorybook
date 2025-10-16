import React, { useState, useEffect } from 'react';
import { 
  Package, 
  DollarSign, 
  AlertTriangle, 
  TrendingUp, 
  ShoppingCart, 
  Users, 
  ArrowUp, 
  ArrowDown,
  Calendar,
  Eye,
  Bell,
  RefreshCw,
  MousePointer
} from 'lucide-react';
import { useInventory } from '../hooks/useInventory';
import { useSales } from '../hooks/useSales';
import { useNavigation } from '../hooks/useNavigation';

interface DashboardProps {
  onNavigate: (tab: string, section?: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { products, getLowStockProducts, getOutOfStockProducts, getOverStockProducts, getTotalValue, getTopProducts } = useInventory();
  const { getRecentSales, getSalesStats, getSalesTrend } = useSales();
  const [selectedTimeRange, setSelectedTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [refreshTime, setRefreshTime] = useState(new Date());

  const lowStockProducts = getLowStockProducts();
  const outOfStockProducts = getOutOfStockProducts();
  const overStockProducts = getOverStockProducts();
  const recentSales = getRecentSales(5);
  const salesStats = getSalesStats();
  const totalValue = getTotalValue();
  const topProducts = getTopProducts(5);
  const salesTrend = getSalesTrend(selectedTimeRange);

  useEffect(() => {
    // Auto-refresh every 30 seconds
    const interval = setInterval(() => {
      setRefreshTime(new Date());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    {
      title: 'Total Products',
      value: products.length,
      icon: Package,
      color: 'bg-blue-500',
      trend: '+2.5%',
      trendUp: true,
      description: 'Active products in inventory',
      onClick: () => onNavigate('inventory', 'products'),
    },
    {
      title: 'Inventory Value',
      value: `$${totalValue.toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-green-500',
      trend: '+8.2%',
      trendUp: true,
      description: 'Total value of current stock',
      onClick: () => onNavigate('inventory', 'summary'),
    },
    {
      title: 'Low Stock Items',
      value: lowStockProducts.length,
      icon: AlertTriangle,
      color: lowStockProducts.length > 0 ? 'bg-red-500' : 'bg-gray-400',
      trend: lowStockProducts.length > 0 ? 'Action needed' : 'All good',
      trendUp: false,
      description: 'Products below minimum stock',
      onClick: () => onNavigate('inventory', 'stock-alerts'),
    },
    {
      title: 'Total Sales',
      value: `$${salesStats.totalRevenue.toLocaleString()}`,
      icon: TrendingUp,
      color: 'bg-purple-500',
      trend: salesTrend > 0 ? `+${salesTrend.toFixed(1)}%` : `${salesTrend.toFixed(1)}%`,
      trendUp: salesTrend > 0,
      description: `Revenue for last ${selectedTimeRange}`,
      onClick: () => onNavigate('sales', 'overview'),
    },
  ];

  const handleRefresh = () => {
    setRefreshTime(new Date());
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Real-time overview of your business</p>
        </div>
        <div className="flex items-center gap-4">
          <select
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value as '7d' | '30d' | '90d')}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <button
            onClick={handleRefresh}
            className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="text-sm">Refresh</span>
          </button>
          <div className="text-sm text-gray-500">
            Last updated: {refreshTime.toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all cursor-pointer group"
            onClick={stat.onClick}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg shadow-sm`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                {stat.trendUp ? (
                  <ArrowUp className="w-4 h-4 text-green-600" />
                ) : (
                  <ArrowDown className="w-4 h-4 text-red-600" />
                )}
                <span className={`text-sm font-medium ${
                  stat.trendUp ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.trend}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-xs text-gray-500">vs last period</span>
                <MousePointer className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Low Stock Alert */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6" id="low-stock">
          <div className="flex items-center justify-between mb-4">
            <h2 
              className="text-lg font-semibold text-gray-900 cursor-pointer hover:text-blue-600 transition-colors"
              onClick={() => onNavigate('inventory', 'alerts')}
            >
              Stock Alerts
            </h2>
            <div className="flex items-center gap-2">
              {lowStockProducts.length > 0 && (
                <div className="flex items-center gap-1">
                  <Bell className="w-4 h-4 text-red-500" />
                  <span className="text-sm font-medium text-red-600">{lowStockProducts.length}</span>
                </div>
              )}
              <AlertTriangle className="w-5 h-5 text-red-500" />
            </div>
          </div>
          
          {lowStockProducts.length === 0 ? (
            <div className="text-center py-8">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">All products well stocked!</p>
              <p className="text-sm text-gray-400 mt-1">No immediate action required</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {lowStockProducts.map((product) => (
                <div 
                  key={product.id} 
                  className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-100 cursor-pointer hover:bg-red-100 transition-colors"
                  onClick={() => onNavigate('inventory', 'products')}
                >
                  <div className="flex items-center gap-3">
                    {product.color && (
                      <div 
                        className="w-4 h-4 rounded-full border border-gray-300"
                        style={{ backgroundColor: product.color }}
                      />
                    )}
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-gray-600">SKU: {product.sku}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-red-600">
                      {product.stock} / {product.minStock}
                    </p>
                    <p className="text-xs text-gray-500">units left</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {/* Additional Stock Info */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div 
                className="text-center p-2 bg-red-50 rounded cursor-pointer hover:bg-red-100 transition-colors"
                onClick={() => onNavigate('inventory', 'alerts')}
              >
                <p className="font-medium text-red-600">{outOfStockProducts.length}</p>
                <p className="text-gray-600">Out of Stock</p>
              </div>
              <div 
                className="text-center p-2 bg-green-50 rounded cursor-pointer hover:bg-green-100 transition-colors"
                onClick={() => onNavigate('inventory', 'alerts')}
              >
                <p className="font-medium text-green-600">{overStockProducts.length}</p>
                <p className="text-gray-600">Overstock</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Sales */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 
              className="text-lg font-semibold text-gray-900 cursor-pointer hover:text-blue-600 transition-colors"
              onClick={() => onNavigate('sales', 'recent')}
            >
              Recent Sales
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">{salesStats.totalOrders} total</span>
              <ShoppingCart className="w-5 h-5 text-blue-500" />
            </div>
          </div>
          
          {recentSales.length === 0 ? (
            <div className="text-center py-8">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">No sales recorded yet</p>
              <p className="text-sm text-gray-400 mt-1">Start making sales to see data</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {recentSales.map((sale) => (
                <div 
                  key={sale.id} 
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  onClick={() => onNavigate('sales', 'history')}
                >
                  <div>
                    <p className="font-medium text-gray-900">{sale.customerName}</p>
                    <p className="text-sm text-gray-600">
                      {sale.items.length} item{sale.items.length !== 1 ? 's' : ''} • #{sale.id}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">${sale.total.toFixed(2)}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(sale.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 
              className="text-lg font-semibold text-gray-900 cursor-pointer hover:text-blue-600 transition-colors"
              onClick={() => onNavigate('reports', 'sales')}
            >
              Top Products
            </h2>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          
          {topProducts.length === 0 ? (
            <div className="text-center py-8">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">No sales data yet</p>
              <p className="text-sm text-gray-400 mt-1">Top products will appear here</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {topProducts.map((item, index) => (
                <div 
                  key={item.product.id} 
                  className="flex items-center justify-between p-3 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors"
                  onClick={() => onNavigate('inventory', 'products')}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-6 h-6 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                      {index + 1}
                    </div>
                    {item.product.color && (
                      <div 
                        className="w-4 h-4 rounded-full border border-gray-300"
                        style={{ backgroundColor: item.product.color }}
                      />
                    )}
                    <div>
                      <p className="font-medium text-gray-900">{item.product.name}</p>
                      <p className="text-sm text-gray-600">{item.totalSold} sold</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">${item.revenue.toFixed(2)}</p>
                    <p className="text-xs text-gray-500">revenue</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Sales Performance Chart Placeholder */}
      <div 
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 cursor-pointer hover:shadow-md transition-shadow"
        onClick={() => onNavigate('reports', 'sales')}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Sales Performance</h2>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">Last {selectedTimeRange}</span>
            <MousePointer className="w-4 h-4 text-gray-400 ml-2" />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-2xl font-bold text-blue-600">${salesStats.totalRevenue.toLocaleString()}</p>
            <p className="text-sm text-gray-600 mt-1">Total Revenue</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-2xl font-bold text-green-600">{salesStats.totalOrders}</p>
            <p className="text-sm text-gray-600 mt-1">Total Orders</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <p className="text-2xl font-bold text-purple-600">${salesStats.averageOrderValue.toFixed(2)}</p>
            <p className="text-sm text-gray-600 mt-1">Avg Order Value</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button 
            className="flex items-center justify-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group"
            onClick={() => onNavigate('inventory', 'products')}
          >
            <Package className="w-5 h-5 text-blue-600 mr-2 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-blue-700">Add Product</span>
          </button>
          <button 
            className="flex items-center justify-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors group"
            onClick={() => onNavigate('sales', 'pos')}
          >
            <ShoppingCart className="w-5 h-5 text-green-600 mr-2 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-green-700">New Sale</span>
          </button>
          <button 
            className="flex items-center justify-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors group"
            onClick={() => onNavigate('reports', 'overview')}
          >
            <TrendingUp className="w-5 h-5 text-purple-600 mr-2 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-purple-700">View Reports</span>
          </button>
          <button 
            className="flex items-center justify-center p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors group"
            onClick={() => onNavigate('inventory', 'overview')}
          >
            <Eye className="w-5 h-5 text-orange-600 mr-2 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-orange-700">Inventory</span>
          </button>
        </div>
      </div>
    </div>
  );
};