import React, { useState } from 'react';
import { Package, AlertTriangle, TrendingUp, Search, Filter, Plus, FileText, BarChart3 } from 'lucide-react';
import { useInventory } from '../hooks/useInventory';
import { useNavigation } from '../hooks/useNavigation';

export const Inventory: React.FC = () => {
  const { items, addItem, updateItem, deleteItem, getLowStockItems, getOutOfStockItems, getOverstockItems } = useInventory();
  const { navigateToSection } = useNavigation();
  const [activeTab, setActiveTab] = useState('products');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);

  const [newItem, setNewItem] = useState({
    name: '',
    category: '',
    quantity: 0,
    minStock: 0,
    maxStock: 0,
    price: 0,
    supplier: '',
    colors: [] as string[],
    sizes: [] as string[],
    design: '',
    description: ''
  });

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = [...new Set(items.map(item => item.category))];
  const lowStockItems = getLowStockItems();
  const outOfStockItems = getOutOfStockItems();
  const overstockItems = getOverstockItems();

  const handleAddItem = () => {
    if (newItem.name && newItem.category) {
      addItem({
        ...newItem,
        id: Date.now().toString(),
        lastUpdated: new Date().toISOString()
      });
      setNewItem({
        name: '',
        category: '',
        quantity: 0,
        minStock: 0,
        maxStock: 0,
        price: 0,
        supplier: '',
        colors: [],
        sizes: [],
        design: '',
        description: ''
      });
      setShowAddForm(false);
    }
  };

  const generateInventoryReport = () => {
    const reportData = {
      totalItems: items.length,
      totalValue: items.reduce((sum, item) => sum + (item.quantity * item.price), 0),
      lowStockCount: lowStockItems.length,
      outOfStockCount: outOfStockItems.length,
      overstockCount: overstockItems.length,
      categories: categories.map(cat => ({
        name: cat,
        items: items.filter(item => item.category === cat).length,
        value: items.filter(item => item.category === cat)
                   .reduce((sum, item) => sum + (item.quantity * item.price), 0)
      })),
      items: filteredItems
    };

    const reportContent = `
INVENTORY REPORT
Generated: ${new Date().toLocaleDateString()}

SUMMARY:
- Total Items: ${reportData.totalItems}
- Total Value: $${reportData.totalValue.toLocaleString()}
- Low Stock Items: ${reportData.lowStockCount}
- Out of Stock Items: ${reportData.outOfStockCount}
- Overstock Items: ${reportData.overstockCount}

CATEGORIES:
${reportData.categories.map(cat => 
  `- ${cat.name}: ${cat.items} items ($${cat.value.toLocaleString()})`
).join('\n')}

DETAILED INVENTORY:
${reportData.items.map(item => 
  `${item.name} (${item.category}) - Qty: ${item.quantity}, Price: $${item.price}`
).join('\n')}
    `;

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `inventory-report-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Inventory Management</h2>
        <div className="flex gap-3">
          <button
            onClick={generateInventoryReport}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FileText className="w-4 h-4" />
            Generate Report
          </button>
          <button
            onClick={() => navigateToSection('reports', 'inventory')}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <BarChart3 className="w-4 h-4" />
            View Reports
          </button>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Item
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'products', name: 'Products', icon: Package },
            { id: 'alerts', name: 'Stock Alerts', icon: AlertTriangle },
            { id: 'summary', name: 'Summary', icon: TrendingUp }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div className="space-y-4">
          {/* Search and Filter */}
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-lg shadow border">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-800">{item.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    item.quantity <= item.minStock ? 'bg-red-100 text-red-800' :
                    item.quantity >= item.maxStock ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {item.quantity <= item.minStock ? 'Low Stock' :
                     item.quantity >= item.maxStock ? 'Overstock' : 'In Stock'}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{item.category}</p>
                {item.design && <p className="text-sm text-gray-600 mb-2">Design: {item.design}</p>}
                {item.colors && item.colors.length > 0 && (
                  <div className="flex gap-1 mb-2">
                    {item.colors.map(color => (
                      <span key={color} className="px-2 py-1 bg-gray-100 text-xs rounded">{color}</span>
                    ))}
                  </div>
                )}
                {item.sizes && item.sizes.length > 0 && (
                  <div className="flex gap-1 mb-2">
                    {item.sizes.map(size => (
                      <span key={size} className="px-2 py-1 bg-blue-100 text-xs rounded">{size}</span>
                    ))}
                  </div>
                )}
                <div className="flex justify-between items-center text-sm">
                  <span>Qty: {item.quantity}</span>
                  <span className="font-semibold">${item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stock Alerts Tab */}
      {activeTab === 'alerts' && (
        <div className="space-y-6">
          {/* Out of Stock */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-red-800 mb-3">Out of Stock ({outOfStockItems.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {outOfStockItems.map(item => (
                <div key={item.id} className="bg-white p-3 rounded border border-red-200">
                  <h4 className="font-medium text-gray-800">{item.name}</h4>
                  <p className="text-sm text-gray-600">{item.category}</p>
                  <p className="text-sm text-red-600">Quantity: {item.quantity}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Low Stock */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-yellow-800 mb-3">Low Stock ({lowStockItems.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {lowStockItems.map(item => (
                <div key={item.id} className="bg-white p-3 rounded border border-yellow-200">
                  <h4 className="font-medium text-gray-800">{item.name}</h4>
                  <p className="text-sm text-gray-600">{item.category}</p>
                  <p className="text-sm text-yellow-600">Quantity: {item.quantity} (Min: {item.minStock})</p>
                </div>
              ))}
            </div>
          </div>

          {/* Overstock */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">Overstock ({overstockItems.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {overstockItems.map(item => (
                <div key={item.id} className="bg-white p-3 rounded border border-blue-200">
                  <h4 className="font-medium text-gray-800">{item.name}</h4>
                  <p className="text-sm text-gray-600">{item.category}</p>
                  <p className="text-sm text-blue-600">Quantity: {item.quantity} (Max: {item.maxStock})</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Summary Tab */}
      {activeTab === 'summary' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow border">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Total Items</h3>
            <p className="text-3xl font-bold text-indigo-600">{items.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow border">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Total Value</h3>
            <p className="text-3xl font-bold text-green-600">
              ${items.reduce((sum, item) => sum + (item.quantity * item.price), 0).toLocaleString()}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow border">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Low Stock Items</h3>
            <p className="text-3xl font-bold text-yellow-600">{lowStockItems.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow border">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Out of Stock</h3>
            <p className="text-3xl font-bold text-red-600">{outOfStockItems.length}</p>
          </div>
        </div>
      )}

      {/* Add Item Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-4">Add New Item</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Item Name"
                value={newItem.name}
                onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg"
              />
              <input
                type="text"
                placeholder="Category"
                value={newItem.category}
                onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg"
              />
              <input
                type="text"
                placeholder="Design"
                value={newItem.design}
                onChange={(e) => setNewItem({...newItem, design: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Quantity"
                  value={newItem.quantity}
                  onChange={(e) => setNewItem({...newItem, quantity: parseInt(e.target.value) || 0})}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={newItem.price}
                  onChange={(e) => setNewItem({...newItem, price: parseFloat(e.target.value) || 0})}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Min Stock"
                  value={newItem.minStock}
                  onChange={(e) => setNewItem({...newItem, minStock: parseInt(e.target.value) || 0})}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                />
                <input
                  type="number"
                  placeholder="Max Stock"
                  value={newItem.maxStock}
                  onChange={(e) => setNewItem({...newItem, maxStock: parseInt(e.target.value) || 0})}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                />
              </div>
              <input
                type="text"
                placeholder="Supplier"
                value={newItem.supplier}
                onChange={(e) => setNewItem({...newItem, supplier: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg"
              />
              <textarea
                placeholder="Description"
                value={newItem.description}
                onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg"
                rows={3}
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleAddItem}
                className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Add Item
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};