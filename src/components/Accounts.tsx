import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  Download,
  Eye,
  Search,
  Filter,
  CreditCard,
  Building,
  Receipt,
  PieChart
} from 'lucide-react';

interface Account {
  id: string;
  name: string;
  type: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';
  balance: number;
  lastTransaction: string;
}

interface Transaction {
  id: string;
  date: string;
  description: string;
  account: string;
  debit: number;
  credit: number;
  balance: number;
}

interface Document {
  id: string;
  name: string;
  type: string;
  date: string;
  amount?: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
}

export const Accounts: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'overview' | 'accounts' | 'transactions' | 'documents'>('overview');
  const [searchTerm, setSearchTerm] = useState('');

  // Sample data
  const accounts: Account[] = [
    { id: '1', name: 'Cash', type: 'asset', balance: 25000, lastTransaction: '2024-01-15' },
    { id: '2', name: 'Accounts Receivable', type: 'asset', balance: 15000, lastTransaction: '2024-01-14' },
    { id: '3', name: 'Inventory', type: 'asset', balance: 45000, lastTransaction: '2024-01-15' },
    { id: '4', name: 'Accounts Payable', type: 'liability', balance: 8000, lastTransaction: '2024-01-13' },
    { id: '5', name: 'Sales Revenue', type: 'revenue', balance: 125000, lastTransaction: '2024-01-15' },
    { id: '6', name: 'Cost of Goods Sold', type: 'expense', balance: 75000, lastTransaction: '2024-01-15' },
  ];

  const transactions: Transaction[] = [
    { id: '1', date: '2024-01-15', description: 'Product Sale #1001', account: 'Cash', debit: 500, credit: 0, balance: 25000 },
    { id: '2', date: '2024-01-15', description: 'Inventory Purchase', account: 'Inventory', debit: 1200, credit: 0, balance: 45000 },
    { id: '3', date: '2024-01-14', description: 'Customer Payment', account: 'Accounts Receivable', debit: 0, credit: 800, balance: 15000 },
  ];

  const documents: Document[] = [
    { id: '1', name: 'Invoice #INV-001', type: 'Invoice', date: '2024-01-15', amount: 1500, status: 'sent' },
    { id: '2', name: 'Receipt #REC-001', type: 'Receipt', date: '2024-01-15', amount: 500, status: 'paid' },
    { id: '3', name: 'Purchase Order #PO-001', type: 'Purchase Order', date: '2024-01-14', amount: 2000, status: 'sent' },
    { id: '4', name: 'Tax Return Q4 2023', type: 'Tax Document', date: '2024-01-10', status: 'draft' },
  ];

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'asset': return 'bg-green-100 text-green-800';
      case 'liability': return 'bg-red-100 text-red-800';
      case 'equity': return 'bg-blue-100 text-blue-800';
      case 'revenue': return 'bg-purple-100 text-purple-800';
      case 'expense': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'sent': return 'bg-blue-100 text-blue-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const totalAssets = accounts.filter(a => a.type === 'asset').reduce((sum, a) => sum + a.balance, 0);
  const totalLiabilities = accounts.filter(a => a.type === 'liability').reduce((sum, a) => sum + a.balance, 0);
  const totalRevenue = accounts.filter(a => a.type === 'revenue').reduce((sum, a) => sum + a.balance, 0);
  const totalExpenses = accounts.filter(a => a.type === 'expense').reduce((sum, a) => sum + a.balance, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Accounts & Finance</h1>
          <p className="text-gray-600 mt-1">Complete financial management and business documents</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
            <Plus className="w-4 h-4" />
            New Transaction
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1">
        <div className="flex space-x-1">
          {[
            { id: 'overview', name: 'Overview', icon: PieChart },
            { id: 'accounts', name: 'Chart of Accounts', icon: Building },
            { id: 'transactions', name: 'Transactions', icon: CreditCard },
            { id: 'documents', name: 'Documents', icon: FileText },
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

      {/* Overview Section */}
      {activeSection === 'overview' && (
        <div className="space-y-6">
          {/* Financial Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Assets</p>
                  <p className="text-2xl font-bold text-green-600">${totalAssets.toLocaleString()}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Liabilities</p>
                  <p className="text-2xl font-bold text-red-600">${totalLiabilities.toLocaleString()}</p>
                </div>
                <div className="bg-red-100 p-3 rounded-lg">
                  <TrendingDown className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-purple-600">${totalRevenue.toLocaleString()}</p>
                </div>
                <div className="bg-purple-100 p-3 rounded-lg">
                  <DollarSign className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Net Profit</p>
                  <p className="text-2xl font-bold text-blue-600">${(totalRevenue - totalExpenses).toLocaleString()}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="flex items-center justify-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors group">
                <Receipt className="w-5 h-5 text-green-600 mr-2 group-hover:scale-110 transition-transform" />
                <span className="font-medium text-green-700">Create Invoice</span>
              </button>
              <button className="flex items-center justify-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group">
                <CreditCard className="w-5 h-5 text-blue-600 mr-2 group-hover:scale-110 transition-transform" />
                <span className="font-medium text-blue-700">Record Payment</span>
              </button>
              <button className="flex items-center justify-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors group">
                <FileText className="w-5 h-5 text-purple-600 mr-2 group-hover:scale-110 transition-transform" />
                <span className="font-medium text-purple-700">Generate Report</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Chart of Accounts */}
      {activeSection === 'accounts' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Chart of Accounts</h2>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
              <Plus className="w-4 h-4" />
              Add Account
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-2">Account Name</th>
                  <th className="text-left py-3 px-2">Type</th>
                  <th className="text-left py-3 px-2">Balance</th>
                  <th className="text-left py-3 px-2">Last Transaction</th>
                  <th className="text-left py-3 px-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {accounts.map((account) => (
                  <tr key={account.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-2 font-medium text-gray-900">{account.name}</td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getAccountTypeColor(account.type)}`}>
                        {account.type}
                      </span>
                    </td>
                    <td className="py-3 px-2 font-medium">${account.balance.toLocaleString()}</td>
                    <td className="py-3 px-2 text-sm text-gray-600">{account.lastTransaction}</td>
                    <td className="py-3 px-2">
                      <button className="text-blue-600 hover:text-blue-800 mr-3">
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Transactions */}
      {activeSection === 'transactions' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Recent Transactions</h2>
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search transactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
                <Plus className="w-4 h-4" />
                New Transaction
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-2">Date</th>
                  <th className="text-left py-3 px-2">Description</th>
                  <th className="text-left py-3 px-2">Account</th>
                  <th className="text-left py-3 px-2">Debit</th>
                  <th className="text-left py-3 px-2">Credit</th>
                  <th className="text-left py-3 px-2">Balance</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-2 text-sm text-gray-600">{transaction.date}</td>
                    <td className="py-3 px-2 font-medium text-gray-900">{transaction.description}</td>
                    <td className="py-3 px-2 text-sm text-gray-600">{transaction.account}</td>
                    <td className="py-3 px-2 text-green-600 font-medium">
                      {transaction.debit > 0 ? `$${transaction.debit.toLocaleString()}` : '-'}
                    </td>
                    <td className="py-3 px-2 text-red-600 font-medium">
                      {transaction.credit > 0 ? `$${transaction.credit.toLocaleString()}` : '-'}
                    </td>
                    <td className="py-3 px-2 font-medium">${transaction.balance.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Documents */}
      {activeSection === 'documents' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Business Documents</h2>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
              <Plus className="w-4 h-4" />
              Create Document
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {documents.map((doc) => (
              <div key={doc.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <div>
                      <h3 className="font-medium text-gray-900">{doc.name}</h3>
                      <p className="text-sm text-gray-600">{doc.type}</p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(doc.status)}`}>
                    {doc.status}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Date:</span>
                    <span className="text-gray-900">{doc.date}</span>
                  </div>
                  {doc.amount && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Amount:</span>
                      <span className="text-gray-900 font-medium">${doc.amount.toLocaleString()}</span>
                    </div>
                  )}
                </div>
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 px-3 rounded text-sm transition-colors">
                    View
                  </button>
                  <button className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 px-3 rounded text-sm transition-colors">
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};