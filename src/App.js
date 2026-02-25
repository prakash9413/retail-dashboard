import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Package, DollarSign, AlertCircle, Calendar, BarChart3 } from 'lucide-react';

export default function RetailDashboard() {
  const [selectedStore, setSelectedStore] = useState('All Stores');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [timeRange, setTimeRange] = useState('30');

  // Sample data - in real app, this would come from your Python backend
  const salesData = [
    { date: 'Jan', actual: 1200, predicted: 1180, accuracy: 98 },
    { date: 'Feb', actual: 1100, predicted: 1120, accuracy: 98 },
    { date: 'Mar', actual: 1400, predicted: 1380, accuracy: 99 },
    { date: 'Apr', actual: 1350, predicted: 1340, accuracy: 99 },
    { date: 'May', actual: 1600, predicted: 1590, accuracy: 99 },
    { date: 'Jun', actual: 1550, predicted: 1570, accuracy: 99 },
    { date: 'Jul', actual: 1700, predicted: 1680, accuracy: 99 },
    { date: 'Aug', actual: 1650, predicted: 1660, accuracy: 99 },
    { date: 'Sep', actual: 1500, predicted: 1520, accuracy: 99 },
    { date: 'Oct', actual: 1750, predicted: 1730, accuracy: 99 },
    { date: 'Nov', actual: 1900, predicted: 1880, accuracy: 99 },
    { date: 'Dec', actual: 2200, predicted: 2180, accuracy: 99 }
  ];

  const categoryData = [
    { name: 'Electronics', sales: 3500, forecast: 3800 },
    { name: 'Clothing', sales: 2800, forecast: 2900 },
    { name: 'Home & Garden', sales: 2200, forecast: 2400 },
    { name: 'Sports', sales: 1800, forecast: 1900 },
    { name: 'Books', sales: 1200, forecast: 1300 }
  ];

  const storePerformance = [
    { store: 'Store A', sales: 4200, growth: 12 },
    { store: 'Store B', sales: 3800, growth: 8 },
    { store: 'Store C', sales: 3500, growth: 15 },
    { store: 'Store D', sales: 3000, growth: 5 }
  ];

  const featureImportance = [
    { feature: 'Sales Lag 7', importance: 28 },
    { feature: 'Rolling Avg 30', importance: 22 },
    { feature: 'Month', importance: 18 },
    { feature: 'Is Weekend', importance: 12 },
    { feature: 'Promotion Active', importance: 10 },
    { feature: 'Price', importance: 10 }
  ];

  const COLORS = ['#3b82f6', '#06b6d4', '#8b5cf6', '#f59e0b', '#ec4899'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-gray-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          Retail Demand Forecasting Dashboard
        </h1>
        <p className="text-gray-400">Real-time sales predictions powered by Machine Learning</p>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <select 
          className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-gray-100 focus:outline-none focus:border-blue-500"
          value={selectedStore}
          onChange={(e) => setSelectedStore(e.target.value)}
        >
          <option>All Stores</option>
          <option>Store A</option>
          <option>Store B</option>
          <option>Store C</option>
          <option>Store D</option>
        </select>

        <select 
          className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-gray-100 focus:outline-none focus:border-blue-500"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option>All Categories</option>
          <option>Electronics</option>
          <option>Clothing</option>
          <option>Home & Garden</option>
          <option>Sports</option>
          <option>Books</option>
        </select>

        <select 
          className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-gray-100 focus:outline-none focus:border-blue-500"
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
        >
          <option value="7">Last 7 Days</option>
          <option value="30">Last 30 Days</option>
          <option value="90">Last 90 Days</option>
          <option value="365">Last Year</option>
        </select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-blue-100 text-sm">Model Accuracy</p>
              <h3 className="text-3xl font-bold text-white">92.4%</h3>
            </div>
            <div className="bg-blue-500 rounded-full p-3">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
          </div>
          <p className="text-blue-100 text-sm">↑ 2.3% from last month</p>
        </div>

        <div className="bg-gradient-to-br from-cyan-600 to-cyan-700 rounded-xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-cyan-100 text-sm">Total Sales</p>
              <h3 className="text-3xl font-bold text-white">$18.5M</h3>
            </div>
            <div className="bg-cyan-500 rounded-full p-3">
              <DollarSign className="w-8 h-8 text-white" />
            </div>
          </div>
          <p className="text-cyan-100 text-sm">↑ 12% from forecast</p>
        </div>

        <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-purple-100 text-sm">Forecast Next 30d</p>
              <h3 className="text-3xl font-bold text-white">$6.2M</h3>
            </div>
            <div className="bg-purple-500 rounded-full p-3">
              <Calendar className="w-8 h-8 text-white" />
            </div>
          </div>
          <p className="text-purple-100 text-sm">Based on ML model</p>
        </div>

        <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-orange-100 text-sm">Stock Alerts</p>
              <h3 className="text-3xl font-bold text-white">23</h3>
            </div>
            <div className="bg-orange-500 rounded-full p-3">
              <AlertCircle className="w-8 h-8 text-white" />
            </div>
          </div>
          <p className="text-orange-100 text-sm">Items need restocking</p>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Sales Forecast Chart */}
        <div className="bg-slate-800 rounded-xl p-6 shadow-xl">
          <h3 className="text-xl font-bold mb-4 text-gray-100">Actual vs Predicted Sales</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                labelStyle={{ color: '#e5e7eb' }}
              />
              <Legend />
              <Line type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={3} name="Actual Sales" />
              <Line type="monotone" dataKey="predicted" stroke="#06b6d4" strokeWidth={3} strokeDasharray="5 5" name="Predicted" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category Performance */}
        <div className="bg-slate-800 rounded-xl p-6 shadow-xl">
          <h3 className="text-xl font-bold mb-4 text-gray-100">Category Sales & Forecast</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                labelStyle={{ color: '#e5e7eb' }}
              />
              <Legend />
              <Bar dataKey="sales" fill="#3b82f6" name="Current Sales" />
              <Bar dataKey="forecast" fill="#06b6d4" name="Forecast" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Feature Importance */}
        <div className="bg-slate-800 rounded-xl p-6 shadow-xl">
          <h3 className="text-xl font-bold mb-4 text-gray-100">Model Feature Importance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={featureImportance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis type="number" stroke="#9ca3af" />
              <YAxis dataKey="feature" type="category" stroke="#9ca3af" width={120} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                labelStyle={{ color: '#e5e7eb' }}
              />
              <Bar dataKey="importance" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Store Performance */}
        <div className="bg-slate-800 rounded-xl p-6 shadow-xl">
          <h3 className="text-xl font-bold mb-4 text-gray-100">Store Performance</h3>
          <div className="space-y-4">
            {storePerformance.map((store, idx) => (
              <div key={idx} className="bg-slate-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-100">{store.store}</span>
                  <span className="text-cyan-400 font-bold">${(store.sales / 1000).toFixed(1)}K</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-slate-600 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(store.sales / 4200) * 100}%` }}
                    ></div>
                  </div>
                  <span className={`text-sm font-medium ${store.growth > 10 ? 'text-green-400' : 'text-yellow-400'}`}>
                    ↑ {store.growth}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-8 bg-slate-800 rounded-xl p-6 border-l-4 border-blue-500">
        <div className="flex items-start gap-4">
          <BarChart3 className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-bold text-gray-100 mb-2">Model Information</h4>
            <p className="text-sm text-gray-400">
              Using Gradient Boosting algorithm trained on 5,000+ historical transactions. 
              Model updates daily with new sales data. Features include: sales lag, rolling averages, 
              seasonality, promotions, and external factors. Last updated: 2 hours ago.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}