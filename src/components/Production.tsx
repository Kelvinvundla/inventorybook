import React, { useState } from 'react';
import { 
  Factory, 
  Plus, 
  Users, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Play,
  Pause,
  Settings,
  Shirt,
  Printer,
  ClipboardCheck,
  TrendingUp,
  Calendar,
  User,
  Package
} from 'lucide-react';

interface ProductionOrder {
  id: string;
  productName: string;
  quantity: number;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  startDate: string;
  expectedEndDate: string;
  assignedDepartment: string;
  assignedWorkers: string[];
  progress: number;
  notes: string;
}

interface Department {
  id: string;
  name: string;
  manager: string;
  capacity: number;
  currentLoad: number;
  workers: number;
  efficiency: number;
  equipment: string[];
}

export const Production: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'orders' | 'departments' | 'capacity' | 'quality'>('orders');
  const [showNewOrderForm, setShowNewOrderForm] = useState(false);

  // Sample data
  const productionOrders: ProductionOrder[] = [
    {
      id: 'PO-001',
      productName: 'Custom T-Shirt Design A',
      quantity: 500,
      status: 'in_progress',
      startDate: '2024-01-10',
      expectedEndDate: '2024-01-20',
      assignedDepartment: 'Garment Production',
      assignedWorkers: ['John Doe', 'Jane Smith'],
      progress: 65,
      notes: 'Rush order for client event'
    },
    {
      id: 'PO-002',
      productName: 'Business Cards - Premium',
      quantity: 1000,
      status: 'pending',
      startDate: '2024-01-15',
      expectedEndDate: '2024-01-18',
      assignedDepartment: 'Print Production',
      assignedWorkers: ['Mike Johnson'],
      progress: 0,
      notes: 'High-quality cardstock required'
    },
    {
      id: 'PO-003',
      productName: 'Promotional Banners',
      quantity: 50,
      status: 'completed',
      startDate: '2024-01-05',
      expectedEndDate: '2024-01-12',
      assignedDepartment: 'Print Production',
      assignedWorkers: ['Sarah Wilson'],
      progress: 100,
      notes: 'Delivered on time'
    }
  ];

  const departments: Department[] = [
    {
      id: 'garment',
      name: 'Garment Production',
      manager: 'Alice Cooper',
      capacity: 1000,
      currentLoad: 650,
      workers: 8,
      efficiency: 87,
      equipment: ['Industrial Sewing Machines', 'Cutting Tables', 'Steam Press', 'Embroidery Machine']
    },
    {
      id: 'print',
      name: 'Print Production',
      manager: 'Bob Martinez',
      capacity: 800,
      currentLoad: 520,
      workers: 6,
      efficiency: 82,
      equipment: ['Digital Printers', 'Screen Printing Setup', 'Vinyl Cutter', 'Heat Press']
    },
    {
      id: 'quality',
      name: 'Quality Control',
      manager: 'Carol Davis',
      capacity: 1500,
      currentLoad: 890,
      workers: 4,
      efficiency: 95,
      equipment: ['Inspection Tables', 'Measuring Tools', 'Color Matching Booth', 'Testing Equipment']
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'in_progress': return <Play className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'cancelled': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getDepartmentIcon = (department: string) => {
    switch (department) {
      case 'Garment Production': return <Shirt className="w-5 h-5" />;
      case 'Print Production': return <Printer className="w-5 h-5" />;
      case 'Quality Control': return <ClipboardCheck className="w-5 h-5" />;
      default: return <Factory className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Production Management</h1>
          <p className="text-gray-600 mt-1">Manage production orders, capacity, and quality control</p>
        </div>
        <button
          onClick={() => setShowNewOrderForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Production Order
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1">
        <div className="flex space-x-1">
          {[
            { id: 'orders', name: 'Production Orders', icon: Factory },
            { id: 'departments', name: 'Departments', icon: Users },
            { id: 'capacity', name: 'Capacity Planning', icon: TrendingUp },
            { id: 'quality', name: 'Quality Control', icon: ClipboardCheck },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === tab.id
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

      {/* Production Orders */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Orders</p>
                  <p className="text-2xl font-bold text-blue-600">{productionOrders.length}</p>
                </div>
                <Factory className="w-8 h-8 text-blue-600" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">In Progress</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {productionOrders.filter(o => o.status === 'in_progress').length}
                  </p>
                </div>
                <Play className="w-8 h-8 text-orange-600" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-green-600">
                    {productionOrders.filter(o => o.status === 'completed').length}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Efficiency</p>
                  <p className="text-2xl font-bold text-purple-600">88%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
            </div>
          </div>

          {/* Orders List */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Production Orders</h2>
            <div className="space-y-4">
              {productionOrders.map((order) => (
                <div key={order.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        {getDepartmentIcon(order.assignedDepartment)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{order.productName}</h3>
                        <p className="text-sm text-gray-600">Order #{order.id}</p>
                        <p className="text-sm text-gray-600 mt-1">{order.notes}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        <span className="ml-1">{order.status.replace('_', ' ')}</span>
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Quantity</p>
                      <p className="font-medium text-gray-900">{order.quantity} units</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Department</p>
                      <p className="font-medium text-gray-900">{order.assignedDepartment}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Start Date</p>
                      <p className="font-medium text-gray-900">{order.startDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Expected End</p>
                      <p className="font-medium text-gray-900">{order.expectedEndDate}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Progress</span>
                      <span className="text-sm text-gray-600">{order.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${order.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">
                        Assigned to: {order.assignedWorkers.join(', ')}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button className="text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50 transition-colors">
                        <Settings className="w-4 h-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-800 p-2 rounded-lg hover:bg-green-50 transition-colors">
                        <Play className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Departments */}
      {activeTab === 'departments' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <div key={dept.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    {getDepartmentIcon(dept.name)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{dept.name}</h3>
                    <p className="text-sm text-gray-600">Manager: {dept.manager}</p>
                  </div>
                </div>
                <button className="text-gray-500 hover:text-gray-700">
                  <Settings className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Workers</p>
                    <p className="text-lg font-semibold text-gray-900">{dept.workers}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Efficiency</p>
                    <p className="text-lg font-semibold text-green-600">{dept.efficiency}%</p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Capacity Utilization</span>
                    <span className="text-sm text-gray-600">
                      {dept.currentLoad} / {dept.capacity}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        (dept.currentLoad / dept.capacity) > 0.8 ? 'bg-red-600' :
                        (dept.currentLoad / dept.capacity) > 0.6 ? 'bg-yellow-600' : 'bg-green-600'
                      }`}
                      style={{ width: `${(dept.currentLoad / dept.capacity) * 100}%` }}
                    />
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Equipment</p>
                  <div className="space-y-1">
                    {dept.equipment.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Capacity Planning */}
      {activeTab === 'capacity' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Capacity Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {departments.map((dept) => (
                <div key={dept.id} className="p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-3">{dept.name}</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Daily Capacity</span>
                      <span className="text-sm font-medium">{dept.capacity} units</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Current Load</span>
                      <span className="text-sm font-medium">{dept.currentLoad} units</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Available</span>
                      <span className="text-sm font-medium text-green-600">
                        {dept.capacity - dept.currentLoad} units
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          (dept.currentLoad / dept.capacity) > 0.8 ? 'bg-red-600' :
                          (dept.currentLoad / dept.capacity) > 0.6 ? 'bg-yellow-600' : 'bg-green-600'
                        }`}
                        style={{ width: `${(dept.currentLoad / dept.capacity) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Workforce Management</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-2">Department</th>
                    <th className="text-left py-3 px-2">Current Workers</th>
                    <th className="text-left py-3 px-2">Recommended</th>
                    <th className="text-left py-3 px-2">Efficiency</th>
                    <th className="text-left py-3 px-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {departments.map((dept) => {
                    const recommended = Math.ceil((dept.currentLoad / dept.capacity) * dept.workers);
                    const status = dept.workers >= recommended ? 'Optimal' : 'Understaffed';
                    
                    return (
                      <tr key={dept.id} className="border-b border-gray-100">
                        <td className="py-3 px-2 font-medium text-gray-900">{dept.name}</td>
                        <td className="py-3 px-2">{dept.workers}</td>
                        <td className="py-3 px-2">{recommended}</td>
                        <td className="py-3 px-2">
                          <span className="text-green-600 font-medium">{dept.efficiency}%</span>
                        </td>
                        <td className="py-3 px-2">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            status === 'Optimal' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Quality Control */}
      {activeTab === 'quality' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Inspections</p>
                  <p className="text-2xl font-bold text-blue-600">2,140</p>
                </div>
                <ClipboardCheck className="w-8 h-8 text-blue-600" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pass Rate</p>
                  <p className="text-2xl font-bold text-green-600">97.9%</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Failed Items</p>
                  <p className="text-2xl font-bold text-red-600">45</p>
                </div>
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Check Time</p>
                  <p className="text-2xl font-bold text-purple-600">3.2m</p>
                </div>
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quality Metrics by Department</h2>
            <div className="space-y-4">
              {departments.map((dept) => (
                <div key={dept.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-gray-900">{dept.name}</h3>
                    <span className="text-sm text-green-600 font-medium">98.5% Pass Rate</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Inspected</p>
                      <p className="font-medium text-gray-900">
                        {Math.floor(dept.currentLoad * 0.8)} units
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Passed</p>
                      <p className="font-medium text-green-600">
                        {Math.floor(dept.currentLoad * 0.8 * 0.985)} units
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Failed</p>
                      <p className="font-medium text-red-600">
                        {Math.floor(dept.currentLoad * 0.8 * 0.015)} units
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Efficiency</p>
                      <p className="font-medium text-blue-600">{dept.efficiency}%</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* New Order Form Modal */}
      {showNewOrderForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">New Production Order</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter product name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter quantity"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select department</option>
                    {departments.map((dept) => (
                      <option key={dept.id} value={dept.name}>{dept.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Expected End Date</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Additional notes..."
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors"
                  >
                    Create Order
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowNewOrderForm(false)}
                    className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-2 px-4 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};