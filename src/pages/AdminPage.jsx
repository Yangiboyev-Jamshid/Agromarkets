import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, LogOut, Plus, BarChart3, FileText, Users, Package, Shield, Bell,
  TrendingUp, Eye, Edit, Trash2, Search, Filter, UserPlus, Archive, Activity,
  User, Leaf, LineChart, PieChart, Apple, DollarSign, Clock, CheckCircle2
} from 'lucide-react';

import WeatherModal from '../components/WeatherModal';
import MonthlySalesChart from '../components/MonthlySalesChart';

  // mock admin monthly sales (aggregated)
  const adminMonthlySales = [4200000, 3600000, 4800000, 5100000, 4500000, 6000000, 6300000, 5900000, 5800000, 6100000, 6000000, 6500000];
  const adminMonthlyLabels = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];

const productImages = {
  'Pomidor': '🍅',
  'Olma': '🍎',
  'Bug\'doy': '🌾',
  'Kartoshka': '🥔',
  'Sabzi': '🥬',
  'Qovun': '🍈',
  'Bodring': '🥒'
};

const AdminPage = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [contracts] = useState([
    { id: 1, farmer: 'Alisher Rahmonov', buyer: 'Fresh Market LLC', product: 'Pomidor', quantity: '5000 kg', price: '12,500,000 so\'m', status: 'active', date: '2024-02-01' },
    { id: 2, farmer: 'Dilshod Usmonov', buyer: 'Mega Planet', product: 'Olma', quantity: '10000 kg', price: '30,000,000 so\'m', status: 'completed', date: '2024-01-28' },
    { id: 3, farmer: 'Kamola Tursunova', buyer: 'Korzinka.uz', product: 'Kartoshka', quantity: '15000 kg', price: '18,000,000 so\'m', status: 'pending', date: '2024-02-05' },
  ]);

  const [users] = useState([
    { id: 1, name: 'Alisher Rahmonov', email: 'alisher@example.uz', role: 'farmer', region: 'Samarqand', status: 'active', joined: '2024-01-15' },
    { id: 2, name: 'Nodira Karimova', email: 'nodira@example.uz', role: 'buyer', region: 'Toshkent', status: 'active', joined: '2024-01-20' },
    { id: 3, name: 'Sardor Ibragimov', email: 'sardor@example.uz', role: 'processor', region: 'Buxoro', status: 'active', joined: '2024-01-18' },
  ]);

  const roleCounts = users.reduce((acc, u) => {
    acc[u.role] = (acc[u.role] || 0) + 1;
    return acc;
  }, {});
  const totalUsers = users.length || 1;
  const farmerPct = Math.round(((roleCounts.farmer || 0) / totalUsers) * 100);
  const buyerPct = Math.round(((roleCounts.buyer || 0) / totalUsers) * 100);
  const processorPct = Math.round(((roleCounts.processor || 0) / totalUsers) * 100);

  const [products] = useState([
    { id: 1, name: 'Pomidor', category: 'Sabzavot', farmers: 45, avgPrice: '2,500 so\'m/kg', demand: 'high' },
    { id: 2, name: 'Olma', category: 'Meva', farmers: 78, avgPrice: '3,000 so\'m/kg', demand: 'high' },
    { id: 3, name: 'Bug\'doy', category: 'Don', farmers: 120, avgPrice: '2,400 so\'m/kg', demand: 'medium' },
  ]);

  const dashboardStats = [
    { label: 'Jami Foydalanuvchilar', value: '2,547', change: '+12%', icon: <Users />, color: 'from-blue-500 to-cyan-600' },
    { label: 'Faol Shartnomalar', value: '156', change: '+8%', icon: <FileText />, color: 'from-green-500 to-emerald-600' },
    { label: 'Bugungi Savdo', value: '45M', change: '+23%', icon: <DollarSign />, color: 'from-purple-500 to-pink-600' },
    { label: 'Mahsulot Turlari', value: '89', change: '+5%', icon: <Package />, color: 'from-orange-500 to-red-600' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return 'Faol';
      case 'completed': return 'Tugallangan';
      case 'pending': return 'Kutilmoqda';
      default: return status;
    }
  };

  const getRoleText = (role) => {
    switch (role) {
      case 'farmer': return 'Fermer';
      case 'buyer': return 'Xaridor';
      case 'processor': return 'Qayta ishlovchi';
      default: return role;
    }
  };

  const getDemandColor = (demand) => {
    switch (demand) {
      case 'high': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-700 rounded-xl flex items-center justify-center">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-green-900">AGROMARKET</h1>
                <p className="text-xs text-green-700 font-semibold">Administrator Paneli</p>
              </div>
            </div>

              <div className="hidden lg:flex items-center gap-4">
              <div className="flex items-center gap-3 bg-green-50 px-4 py-2 rounded-xl">
                <Shield className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-xs text-green-700">Administrator</p>
                  <p className="font-bold text-green-900">{user.name}</p>
                </div>
              </div>

              <div className="hidden xl:block">
                <WeatherModal />
              </div>

              <button className="p-2 hover:bg-gray-100 rounded-xl relative">
                <Bell className="w-6 h-6 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-semibold">Chiqish</span>
              </button>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-green-800"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-200"
            >
              <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
                <button
                  onClick={onLogout}
                  className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-xl justify-center"
                >
                  <LogOut className="w-4 h-4" />
                  Chiqish
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {[
            { id: 'overview', label: 'Umumiy', icon: <BarChart3 /> },
            { id: 'contracts', label: 'Shartnomalar', icon: <FileText /> },
            { id: 'users', label: 'Foydalanuvchilar', icon: <Users /> },
            { id: 'products', label: 'Mahsulotlar', icon: <Package /> }
          ].map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${activeTab === tab.id
                ? 'bg-gradient-to-r from-green-600 to-emerald-700 text-white shadow-lg'
                : 'bg-white text-green-900 hover:bg-green-50 border-2 border-green-200'
                }`}
            >
              {tab.icon}
              {tab.label}
            </motion.button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Stats Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {dashboardStats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center text-white`}>
                      {stat.icon}
                    </div>
                    <span className="text-green-600 font-bold text-sm flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      {stat.change}
                    </span>
                  </div>
                  <div className="text-3xl font-black text-green-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
                  <LineChart className="w-6 h-6 text-green-600" />
                  Oylik Savdo Dinamikasi
                </h3>
                <div className="h-64 bg-white/0 rounded-xl">
                  <MonthlySalesChart data={adminMonthlySales} labels={adminMonthlyLabels} height={220} />
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
                  <PieChart className="w-6 h-6 text-green-600" />
                  Foydalanuvchilar Taqsimoti
                </h3>
                <div className="space-y-4">
                  <div className="text-4xl font-black text-green-900">{users.length}</div>
                  <p className="text-gray-600">Jami Foydalanuvchilar</p>

                  <div className="mt-4 space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-semibold text-green-900">Fermerlar</span>
                        <span className="text-sm text-gray-600">{roleCounts.farmer || 0} ({farmerPct}%)</span>
                      </div>
                      <div className="w-full h-3 bg-green-50 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-green-500 to-emerald-600" style={{ width: `${farmerPct}%` }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-semibold text-blue-900">Xaridorlar</span>
                        <span className="text-sm text-gray-600">{roleCounts.buyer || 0} ({buyerPct}%)</span>
                      </div>
                      <div className="w-full h-3 bg-blue-50 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-600" style={{ width: `${buyerPct}%` }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-semibold text-orange-900">Qayta ishlovchilar</span>
                        <span className="text-sm text-gray-600">{roleCounts.processor || 0} ({processorPct}%)</span>
                      </div>
                      <div className="w-full h-3 bg-orange-50 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-orange-500 to-red-600" style={{ width: `${processorPct}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
                <Activity className="w-6 h-6 text-green-600" />
                So'nggi Faoliyat
              </h3>
              <div className="space-y-3">
                {[
                  { user: 'Alisher Rahmonov', action: 'yangi shartnoma qo\'shdi', time: '5 daqiqa oldin', color: 'green' },
                  { user: 'Nodira Karimova', action: 'mahsulot sotib oldi', time: '15 daqiqa oldin', color: 'blue' },
                  { user: 'Sardor Ibragimov', action: 'profilni yangiladi', time: '1 soat oldin', color: 'purple' },
                  { user: 'Dilshod Usmonov', action: 'shartnomani tasdiqladi', time: '2 soat oldin', color: 'green' }
                ].map((activity, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                    <div className={`w-10 h-10 bg-${activity.color}-100 rounded-full flex items-center justify-center`}>
                      <User className={`w-5 h-5 text-${activity.color}-600`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-green-900">{activity.user}</p>
                      <p className="text-sm text-gray-600">{activity.action}</p>
                    </div>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Contracts Tab */}
        {activeTab === 'contracts' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
          >
            <div className="p-6 border-b border-gray-200 flex items-center justify-between flex-wrap gap-4">
              <h3 className="text-2xl font-black text-green-900">Barcha Shartnomalar</h3>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-xl hover:bg-green-200 transition-colors">
                  <Filter className="w-5 h-5" />
                  Filter
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-xl hover:shadow-lg transition-all">
                  <Plus className="w-5 h-5" />
                  Yangi
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-green-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-green-900">ID</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-green-900">Fermer</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-green-900">Xaridor</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-green-900">Mahsulot</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-green-900">Miqdor</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-green-900">Narx</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-green-900">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-green-900">Sana</th>
                  </tr>
                </thead>
                <tbody>
                  {contracts.map((contract) => (
                    <tr key={contract.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-green-900">#{contract.id}</td>
                      <td className="px-6 py-4 text-gray-700">{contract.farmer}</td>
                      <td className="px-6 py-4 text-gray-700">{contract.buyer}</td>
                      <td className="px-6 py-4 font-semibold text-green-900">{contract.product}</td>
                      <td className="px-6 py-4 text-gray-700">{contract.quantity}</td>
                      <td className="px-6 py-4 font-bold text-green-700">{contract.price}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(contract.status)}`}>
                          {getStatusText(contract.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-600 text-sm">{contract.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
          >
            <div className="p-6 border-b border-gray-200 flex items-center justify-between flex-wrap gap-4">
              <h3 className="text-2xl font-black text-green-900">Foydalanuvchilar</h3>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-xl hover:bg-green-200 transition-colors">
                  <Search className="w-5 h-5" />
                  Qidirish
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-xl hover:shadow-lg transition-all">
                  <UserPlus className="w-5 h-5" />
                  Yangi
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-green-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-green-900">ID</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-green-900">Ism</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-green-900">Email</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-green-900">Rol</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-green-900">Hudud</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-green-900">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-green-900">Qo'shilgan</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-green-900">#{user.id}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-700 rounded-full flex items-center justify-center text-white font-bold">
                            {user.name.charAt(0)}
                          </div>
                          <span className="font-semibold text-green-900">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-700">{user.email}</td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-bold">
                          {getRoleText(user.role)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-700">{user.region}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(user.status)}`}>
                          {getStatusText(user.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-600 text-sm">{user.joined}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                <h3 className="text-2xl font-black text-green-900">Mahsulotlar Katalogi</h3>
                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-xl hover:shadow-lg transition-all">
                  <Plus className="w-5 h-5" />
                  Yangi Mahsulot
                </button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <motion.div
                    key={product.id}
                    whileHover={{ y: -5 }}
                    className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-green-600 to-emerald-700 rounded-xl flex items-center justify-center text-2xl">
                        {productImages[product.name] || '🌾'}
                      </div>
                      <span className={`text-2xl font-black ${getDemandColor(product.demand)}`}>
                        {product.demand === 'high' ? '↑' : product.demand === 'medium' ? '→' : '↓'}
                      </span>
                    </div>

                    <h4 className="text-xl font-bold text-green-900 mb-2">{product.name}</h4>
                    <p className="text-sm text-green-700 mb-4">{product.category}</p>

                    <div className="space-y-2 mb-6">
                      <div className="flex justify-between">
                        <span className="text-gray-600 text-sm">Fermerlar:</span>
                        <span className="font-bold text-green-900">{product.farmers}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 text-sm">O'rtacha narx:</span>
                        <span className="font-bold text-green-900">{product.avgPrice}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 text-sm">Talab:</span>
                        <span className={`font-bold ${getDemandColor(product.demand)}`}>
                          {product.demand === 'high' ? 'Yuqori' : product.demand === 'medium' ? 'O\'rta' : 'Past'}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 py-2 bg-white text-green-700 rounded-xl hover:bg-green-100 transition-colors font-semibold text-sm">
                        Batafsil
                      </button>
                      <button className="flex-1 py-2 bg-green-100 text-green-700 rounded-xl hover:bg-green-200 transition-colors font-semibold text-sm">
                        Tahrir
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
