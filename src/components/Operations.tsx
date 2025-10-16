import React, { useState } from 'react';
import { Settings, Users, Calendar, Clock, MapPin, Phone, Mail, DollarSign, TrendingUp, AlertTriangle, CheckCircle, Plus, CreditCard as Edit, Trash2, UserPlus, Building, Truck, Package, FileText } from 'lucide-react';

interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  salary: number;
  hireDate: string;
  status: 'active' | 'inactive';
}

interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  phone: string;
  address: string;
  category: string;
  rating: number;
  lastOrder: string;
}

interface Expense {
  id: string;
  category: string;
  description: string;
  amount: number;
  date: string;
  status: 'pending' | 'approved' | 'paid';
  department: string;
}

export const Operations: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'employees' | 'suppliers' | 'expenses' | 'facilities'>('employees');
  const [showAddForm, setShowAddForm] = useState(false);

  // Sample data
  const employees: Employee[] = [
    {
      id: '1',
      name: 'Alice Cooper',
      position: 'Production Manager',
      department: 'Garment Production',
      email: 'alice@company.com',
      phone: '(555) 123-4567',
      salary: 75000,
      hireDate: '2022-03-15',
      status: 'active'
    },
    {
      id: '2',
      name: 'Bob Martinez',
      position: 'Print Manager',
      department: 'Print Production',
      email: 'bob@company.com',
      phone: '(555) 234-5678',
      salary: 68000,
      hireDate: '2021-08-20',
      status: 'active'
    },
    {
      id: '3',
      name: 'Carol Davis',
      position: 'Quality Manager',
      department: 'Quality Control',
      email: 'carol@company.com',
      phone: '(555) 345-6789',
      salary: 72000,
      hireDate: '2020-11-10',
      status: 'active'
    }
  ];

  const suppliers: Supplier[] = [
    {
      id: '1',
      name: 'Premium Fabrics Inc.',
      contact: 'John Smith',
      email: 'orders@premiumfabrics.com',
      phone: '(555) 111-2222',
      address: '123 Textile Ave, Fashion City, FC 12345',
      category: 'Raw Materials',
      rating: 4.8,
      lastOrder: '2024-01-10'
    },
    {
      id: '2',
      name: 'Print Solutions Ltd.',
      contact: 'Sarah Johnson',
      email: 'sales@printsolutions.com',
      phone: '(555) 333-4444',
      address: '456 Print St, Design Town, DT 67890',
      category: 'Printing Supplies',
      rating: 4.5,
      lastOrder: '2024-01-08'
    }
  ];

  const expenses: Expense[] = [
    {
      id: '1',
      category: 'Equipment',
      description: 'New sewing machine maintenance',
      amount: 1200,
      date: '2024-01-15',
      status: 'approved',
      department: 'Garment Production'
    },
    {
      id: '2',
      category: 'Utilities',
      description: 'Monthly electricity bill',
      amount: 850,
      date: '2024-01-14',
      status: 'paid',
      department: 'Facilities'
    },
    {
      id: '3',
      category: 'Supplies',
      description: 'Printing ink and paper',
      amount: 450,
      date: '2024-01-13',
      status: 'pending',
      department: 'Print Production'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': case 'approved': case 'paid': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`text-sm ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
        ★
      </span>
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Operations Management</h1>
          <p className="text-gray-600 mt-1">Manage employees, suppliers, expenses, and facilities</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add New
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1">
        <div className="flex space-x-1">
          {[
            { id: 'employees', name: 'Employees', icon: Users },
            { id: 'suppliers', name: 'Suppliers', icon: Truck },
            { id: 'expenses', name: 'Expenses', icon: DollarSign },
            { id: 'facilities', name: 'Facilities', icon: Building },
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

      {/* Employees */}
      {activeTab === 'employees' && (
        <div className="space-y-6">
          {/* Employee Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Employees</p>
                  <p className="text-2xl font-bold text-blue-600">{employees.length}</p>
                </div>
                <Users className="w-8 h-8 text-blue-600" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active</p>
                  <p className="text-2xl font-bold text-green-600">
                    {employees.filter(e => e.status === 'active').length}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Salary</p>
                  <p className="text-2xl font-bold text-purple-600">
                    ${Math.round(employees.reduce((sum, e) => sum + e.salary, 0) / employees.length).toLocaleString()}
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-purple-600" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Departments</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {new Set(employees.map(e => e.department)).size}
                  </p>
                </div>
                <Building className="w-8 h-8 text-orange-600" />
              </div>
            </div>
          </div>

          {/* Employee List */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Employee Directory</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-2">Name</th>
                    <th className="text-left py-3 px-2">Position</th>
                    <th className="text-left py-3 px-2">Department</th>
                    <th className="text-left py-3 px-2">Contact</th>
                    <th className="text-left py-3 px-2">Salary</th>
                    <th className="text-left py-3 px-2">Status</th>
                    <th className="text-left py-3 px-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-2">
                        <div>
                          <p className="font-medium text-gray-900">{employee.name}</p>
                          <p className="text-sm text-gray-600">Hired: {employee.hireDate}</p>
                        </div>
                      </td>
                      <td className="py-3 px-2 font-medium text-gray-900">{employee.position}</td>
                      <td className="py-3 px-2 text-gray-600">{employee.department}</td>
                      <td className="py-3 px-2">
                        <div className="text-sm">
                          <p className="text-gray-900">{employee.email}</p>
                          <p className="text-gray-600">{employee.phone}</p>
                        </div>
                      </td>
                      <td className="py-3 px-2 font-medium text-gray-900">
                        ${employee.salary.toLocaleString()}
                      </td>
                      <td className="py-3 px-2">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(employee.status)}`}>
                          {employee.status}
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <div className="flex gap-2">
                          <button className="text-blue-600 hover:text-blue-800">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-800">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Suppliers */}
      {activeTab === 'suppliers' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {suppliers.map((supplier) => (
              <div key={supplier.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Truck className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{supplier.name}</h3>
                      <p className="text-sm text-gray-600">{supplier.category}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {getRatingStars(supplier.rating)}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{supplier.contact}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{supplier.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{supplier.phone}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gray-500 mt-0.5" />
                    <span className="text-sm text-gray-600">{supplier.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Last order: {supplier.lastOrder}</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200">
                  <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 px-3 rounded text-sm transition-colors">
                    Contact
                  </button>
                  <button className="flex-1 bg-green-50 hover:bg-green-100 text-green-700 py-2 px-3 rounded text-sm transition-colors">
                    Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Expenses */}
      {activeTab === 'expenses' && (
        <div className="space-y-6">
          {/* Expense Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Expenses</p>
                  <p className="text-2xl font-bold text-red-600">
                    ${expenses.reduce((sum, e) => sum + e.amount, 0).toLocaleString()}
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-red-600" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {expenses.filter(e => e.status === 'pending').length}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Approved</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {expenses.filter(e => e.status === 'approved').length}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-blue-600" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Paid</p>
                  <p className="text-2xl font-bold text-green-600">
                    {expenses.filter(e => e.status === 'paid').length}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>
          </div>

          {/* Expense List */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Expenses</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-2">Date</th>
                    <th className="text-left py-3 px-2">Category</th>
                    <th className="text-left py-3 px-2">Description</th>
                    <th className="text-left py-3 px-2">Department</th>
                    <th className="text-left py-3 px-2">Amount</th>
                    <th className="text-left py-3 px-2">Status</th>
                    <th className="text-left py-3 px-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.map((expense) => (
                    <tr key={expense.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-2 text-sm text-gray-600">{expense.date}</td>
                      <td className="py-3 px-2 font-medium text-gray-900">{expense.category}</td>
                      <td className="py-3 px-2 text-gray-600">{expense.description}</td>
                      <td className="py-3 px-2 text-gray-600">{expense.department}</td>
                      <td className="py-3 px-2 font-medium text-gray-900">
                        ${expense.amount.toLocaleString()}
                      </td>
                      <td className="py-3 px-2">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(expense.status)}`}>
                          {expense.status}
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <div className="flex gap-2">
                          <button className="text-blue-600 hover:text-blue-800">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="text-green-600 hover:text-green-800">
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Facilities */}
      {activeTab === 'facilities' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Facility Overview</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Building className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-gray-900">Main Production Floor</span>
                  </div>
                  <span className="text-sm text-green-600 font-medium">Operational</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Package className="w-5 h-5 text-purple-600" />
                    <span className="font-medium text-gray-900">Warehouse</span>
                  </div>
                  <span className="text-sm text-green-600 font-medium">Operational</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-orange-600" />
                    <span className="font-medium text-gray-900">Office Space</span>
                  </div>
                  <span className="text-sm text-green-600 font-medium">Operational</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Maintenance Schedule</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">HVAC System Check</p>
                    <p className="text-sm text-gray-600">Due: Jan 20, 2024</p>
                  </div>
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Fire Safety Inspection</p>
                    <p className="text-sm text-gray-600">Completed: Jan 10, 2024</p>
                  </div>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Equipment Calibration</p>
                    <p className="text-sm text-gray-600">Scheduled: Jan 25, 2024</p>
                  </div>
                  <Settings className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Utility Usage</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">$850</p>
                <p className="text-sm text-gray-600 mt-1">Electricity (Monthly)</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-2xl font-bold text-green-600">$320</p>
                <p className="text-sm text-gray-600 mt-1">Water (Monthly)</p>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <p className="text-2xl font-bold text-orange-600">$180</p>
                <p className="text-sm text-gray-600 mt-1">Gas (Monthly)</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};