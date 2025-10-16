import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, User, DollarSign, Calendar, Check } from 'lucide-react';
import { useInventory } from '../hooks/useInventory';
import { useSales } from '../hooks/useSales';
import { SaleItem } from '../types';

interface SalesProps {
  initialSection?: string;
}

export const Sales: React.FC<SalesProps> = ({ initialSection }) => {
  const { products, updateStock } = useInventory();
  const { addSale, sales } = useSales();
  
  const [cart, setCart] = useState<SaleItem[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);
  const [activeSection, setActiveSection] = useState<'pos' | 'history' | 'reports'>('pos');

  useEffect(() => {
    if (initialSection) {
      if (initialSection === 'history' || initialSection === 'recent') {
        setActiveSection('history');
      } else if (initialSection === 'reports') {
        setActiveSection('reports');
      } else {
        setActiveSection('pos');
      }
    }
  }, [initialSection]);

  const addToCart = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (!product || product.stock <= 0) return;

    const existingItem = cart.find(item => item.productId === productId);
    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        setCart(cart.map(item =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.price }
            : item
        ));
      }
    } else {
      setCart([...cart, {
        productId,
        productName: product.name,
        quantity: 1,
        price: product.price,
        total: product.price,
      }]);
    }
  };

  const removeFromCart = (productId: string) => {
    const existingItem = cart.find(item => item.productId === productId);
    if (!existingItem) return;

    if (existingItem.quantity > 1) {
      setCart(cart.map(item =>
        item.productId === productId
          ? { ...item, quantity: item.quantity - 1, total: (item.quantity - 1) * item.price }
          : item
      ));
    } else {
      setCart(cart.filter(item => item.productId !== productId));
    }
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.total, 0);
  };

  const handleCheckout = () => {
    if (cart.length === 0 || !customerName) return;

    const subtotal = getCartTotal();
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + tax;

    const sale = addSale({
      customerName,
      customerEmail,
      items: cart,
      subtotal,
      tax,
      total,
      status: 'completed' as const,
    });

    // Update inventory
    cart.forEach(item => {
      const product = products.find(p => p.id === item.productId);
      if (product) {
        updateStock(item.productId, product.stock - item.quantity);
      }
    });

    // Reset form
    setCart([]);
    setCustomerName('');
    setCustomerEmail('');
    setShowCheckout(false);
    
    alert(`Sale completed! Order #${sale.id}`);
  };

  const availableProducts = products.filter(p => p.stock > 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Sales Management</h1>
          <p className="text-gray-600 mt-1">Process sales and track performance</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">
            Cart: {cart.length} items
          </div>
          {cart.length > 0 && (
            <button
              onClick={() => setShowCheckout(true)}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              Checkout (${getCartTotal().toFixed(2)})
            </button>
          )}
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1">
        <div className="flex space-x-1">
          {[
            { id: 'pos', name: 'Point of Sale', icon: ShoppingCart },
            { id: 'history', name: 'Sales History', icon: Calendar },
            { id: 'reports', name: 'Sales Reports', icon: BarChart3 },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                activeSection === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.name}
            </button>
          ))}
        </div>
      </div>

      {/* Point of Sale */}
      {activeSection === 'pos' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Products */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Available Products</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {availableProducts.map((product) => {
                  const cartItem = cart.find(item => item.productId === product.id);
                  const availableStock = product.stock - (cartItem?.quantity || 0);
                  
                  return (
                    <div key={product.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">{product.name}</h3>
                          <p className="text-sm text-gray-600 mt-1">{product.category}</p>
                          <p className="text-lg font-semibold text-green-600 mt-2">
                            ${product.price.toFixed(2)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Stock: {availableStock}</p>
                          {cartItem && (
                            <p className="text-sm font-medium text-blue-600">
                              In cart: {cartItem.quantity}
                            </p>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => removeFromCart(product.id)}
                            disabled={!cartItem}
                            className="p-1 text-gray-600 hover:text-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-medium">
                            {cartItem?.quantity || 0}
                          </span>
                          <button
                            onClick={() => addToCart(product.id)}
                            disabled={availableStock <= 0}
                            className="p-1 text-gray-600 hover:text-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => addToCart(product.id)}
                          disabled={availableStock <= 0}
                          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white px-3 py-1 rounded text-sm transition-colors"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              {availableProducts.length === 0 && (
                <div className="text-center py-8">
                  <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500">No products available for sale</p>
                </div>
              )}
            </div>
          </div>

          {/* Cart */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Shopping Cart</h2>
            
            {cart.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">Cart is empty</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.productId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{item.productName}</p>
                      <p className="text-sm text-gray-600">
                        ${item.price.toFixed(2)} × {item.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">${item.total.toFixed(2)}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <button
                          onClick={() => removeFromCart(item.productId)}
                          className="p-1 text-gray-600 hover:text-red-600"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => addToCart(item.productId)}
                          className="p-1 text-gray-600 hover:text-green-600"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between font-semibold text-lg">
                    <span>Total:</span>
                    <span>${getCartTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sales History */}
      {activeSection === 'history' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Sales History</h2>
          {sales.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">No sales recorded yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-2">Order ID</th>
                    <th className="text-left py-3 px-2">Customer</th>
                    <th className="text-left py-3 px-2">Items</th>
                    <th className="text-left py-3 px-2">Total</th>
                    <th className="text-left py-3 px-2">Date</th>
                    <th className="text-left py-3 px-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {sales.slice(0, 10).map((sale) => (
                    <tr key={sale.id} className="border-b border-gray-100">
                      <td className="py-3 px-2 text-sm font-mono">#{sale.id}</td>
                      <td className="py-3 px-2">
                        <div>
                          <p className="font-medium text-gray-900">{sale.customerName}</p>
                          {sale.customerEmail && (
                            <p className="text-sm text-gray-600">{sale.customerEmail}</p>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-2 text-sm text-gray-600">
                        {sale.items.length} item{sale.items.length !== 1 ? 's' : ''}
                      </td>
                      <td className="py-3 px-2 font-medium">${sale.total.toFixed(2)}</td>
                      <td className="py-3 px-2 text-sm text-gray-600">
                        {new Date(sale.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-2">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          sale.status === 'completed' ? 'bg-green-100 text-green-800' :
                          sale.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {sale.status === 'completed' && <Check className="w-3 h-3 mr-1" />}
                          {sale.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Sales Reports */}
      {activeSection === 'reports' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Sales:</span>
                  <span className="font-medium">${sales.reduce((sum, s) => sum + s.total, 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Orders:</span>
                  <span className="font-medium">{sales.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Avg Order Value:</span>
                  <span className="font-medium">
                    ${sales.length > 0 ? (sales.reduce((sum, s) => sum + s.total, 0) / sales.length).toFixed(2) : '0.00'}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 px-3 rounded text-sm transition-colors">
                  Generate Sales Report
                </button>
                <button className="w-full bg-green-50 hover:bg-green-100 text-green-700 py-2 px-3 rounded text-sm transition-colors">
                  Export to PDF
                </button>
                <button className="w-full bg-purple-50 hover:bg-purple-100 text-purple-700 py-2 px-3 rounded text-sm transition-colors">
                  View Analytics
                </button>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Products</h3>
              <div className="space-y-2">
                {sales.slice(0, 3).map((sale, index) => (
                  <div key={sale.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">{sale.items[0]?.productName || 'Product'}</span>
                    <span className="font-medium">${sale.total.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Checkout</h2>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter customer name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Customer Email
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter customer email"
                  />
                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>${getCartTotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (8%):</span>
                    <span>${(getCartTotal() * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg border-t pt-2">
                    <span>Total:</span>
                    <span>${(getCartTotal() * 1.08).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleCheckout}
                  disabled={!customerName || cart.length === 0}
                  className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <DollarSign className="w-4 h-4" />
                  Complete Sale
                </button>
                <button
                  onClick={() => setShowCheckout(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-2 px-4 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};