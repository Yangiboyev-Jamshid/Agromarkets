import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Menu, X, LogOut, Plus, Package, TrendingUp, Users, MessageSquare, Zap, Phone, Mail, Home, Factory
} from 'lucide-react';
import MonthlySalesChart from '../components/MonthlySalesChart';
import WeatherModal from '../components/WeatherModal';

const ProcessorPage = ({ user, onLogout }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');
    const [showNewRawMaterial, setShowNewRawMaterial] = useState(false);

    const [supplies, setSupplies] = useState([
        {
            id: 1,
            farmer: 'Alisher Rahmonov',
            product: 'Pomidor',
            quantity: '5000 kg',
            price: '12,500,000 so\'m',
            status: 'active',
            date: '2024-02-01',
            endDate: '2024-06-30',
            processingCost: '1,500,000 so\'m'
        },
        {
            id: 2,
            farmer: 'Dilshod Usmonov',
            product: 'Olma',
            quantity: '8000 kg',
            price: '24,000,000 so\'m',
            status: 'completed',
            date: '2024-01-15',
            endDate: '2024-02-05',
            processingCost: 'Yakunlandi'
        }
    ]);

    const [newSupply, setNewSupply] = useState({
        product: '',
        quantity: '',
        expectedPrice: '',
        processingDate: '',
        capacity: ''
    });

    const handleAddSupply = () => {
        if (newSupply.product && newSupply.quantity && newSupply.expectedPrice) {
            const supply = {
                id: supplies.length + 1,
                farmer: 'Qidirilmoqda',
                product: newSupply.product,
                quantity: newSupply.quantity,
                price: newSupply.expectedPrice,
                status: 'pending',
                date: new Date().toISOString().split('T')[0],
                endDate: newSupply.processingDate,
                processingCost: 'Hisoblash jarayonida'
            };
            setSupplies([...supplies, supply]);
            setNewSupply({
                product: '',
                quantity: '',
                expectedPrice: '',
                processingDate: '',
                capacity: ''
            });
            setShowNewRawMaterial(false);
        }
    };

    const statistics = [
        { label: 'Faol Xomashyo', value: '3', icon: <Package className="w-6 h-6" />, color: 'from-orange-500 to-red-600' },
        { label: 'Jami O\'tkaziulgan', value: '36,500,000', icon: <TrendingUp className="w-6 h-6" />, color: 'from-purple-500 to-pink-600' },
        { label: 'Ishlab Chiqarish Quvvati', value: '80%', icon: <Zap className="w-6 h-6" />, color: 'from-yellow-500 to-orange-600' },
        { label: 'Fermer Sheriklar', value: '12', icon: <Users className="w-6 h-6" />, color: 'from-green-500 to-emerald-600' }
    ];

    const productionMonthly = [800000, 900000, 750000, 1200000, 1100000, 1400000, 1500000, 1300000, 1250000, 1600000, 1550000, 1700000];
    const productionLabels = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];

    const getStatusColor = (status) => {
        switch (status) {
            case 'active':
                return 'bg-green-100 text-green-800';
            case 'completed':
                return 'bg-blue-100 text-blue-800';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusLabel = (status) => {
        switch (status) {
            case 'active':
                return 'Ishlab Chiqarilmoqda';
            case 'completed':
                return 'Yakunlangan';
            case 'pending':
                return 'Kutilmoqda';
            default:
                return status;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
            {/* Navigation */}
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-lg shadow-lg border-b border-orange-200"
            >
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-red-700 rounded-xl flex items-center justify-center">
                                <Factory className="w-7 h-7 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-black text-orange-900">AGROMARKET</h1>
                                <p className="text-xs text-orange-700 font-semibold">Qayta Ishlash Paneli</p>
                            </div>
                        </div>

                        <div className="hidden lg:flex items-center gap-8">
                            <div className="text-right">
                                <p className="font-bold text-orange-900">{user.name}</p>
                                <p className="text-sm text-orange-700">{user.company}</p>
                            </div>
                            <div className="hidden xl:block">
                                <WeatherModal />
                            </div>
                            <button
                                onClick={onLogout}
                                className="px-4 py-2 bg-red-100 text-red-700 rounded-xl font-semibold hover:bg-red-200 transition-colors flex items-center gap-2"
                            >
                                <LogOut className="w-4 h-4" />
                                Chiqish
                            </button>
                        </div>

                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="lg:hidden p-2 text-orange-800"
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
                            className="lg:hidden bg-white border-t border-orange-200"
                        >
                            <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
                                <button
                                    onClick={onLogout}
                                    className="px-4 py-2 bg-red-100 text-red-700 rounded-xl font-semibold flex items-center gap-2 justify-center"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Chiqish
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>

            {/* Main Content */}
            <div className="pt-24 pb-12 px-6">
                <div className="container mx-auto">
                    {/* Statistics */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        {statistics.map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-white shadow-lg`}
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-semibold text-sm opacity-90">{stat.label}</h3>
                                    {stat.icon}
                                </div>
                                <div className="text-3xl font-black">{stat.value}</div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Tabs */}
                    <div className="flex flex-wrap gap-2 mb-8">
                        {[
                            { id: 'overview', label: 'Umumiy Ko\'rinish', icon: <Home className="w-5 h-5" /> },
                            { id: 'supplies', label: 'Xomashyo', icon: <Package className="w-5 h-5" /> },
                            { id: 'production', label: 'Ishlab Chiqarish', icon: <Factory className="w-5 h-5" /> },
                            { id: 'messages', label: 'Xabarlar', icon: <MessageSquare className="w-5 h-5" /> }
                        ].map((tab) => (
                            <motion.button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${activeTab === tab.id
                                        ? 'bg-gradient-to-r from-orange-600 to-red-700 text-white shadow-lg'
                                        : 'bg-white text-orange-900 hover:bg-orange-50 border-2 border-orange-200'
                                    }`}
                            >
                                {tab.icon}
                                {tab.label}
                            </motion.button>
                        ))}
                    </div>

                    {/* Content */}
                    <AnimatePresence mode="wait">
                        {activeTab === 'overview' && (
                            <motion.div
                                key="overview"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="space-y-6"
                            >
                                <motion.div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-orange-100">
                                    <h2 className="text-3xl font-black text-orange-900 mb-6">Salamlar, {user.name}!</h2>

                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div>
                                            <h3 className="text-xl font-bold text-orange-900 mb-4">Zavod Ma'lumoti</h3>
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-3">
                                                    <Phone className="w-5 h-5 text-orange-600" />
                                                    <span className="text-orange-700">{user.phone}</span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <Mail className="w-5 h-5 text-orange-600" />
                                                    <span className="text-orange-700">{user.email}</span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <Factory className="w-5 h-5 text-orange-600" />
                                                    <span className="text-orange-700">{user.company}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="text-xl font-bold text-orange-900 mb-4">Tez Bosqichlar</h3>
                                            <div className="space-y-3">
                                                <motion.button
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={() => setShowNewRawMaterial(true)}
                                                    className="w-full px-6 py-3 bg-gradient-to-r from-orange-600 to-red-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
                                                >
                                                    <Plus className="w-5 h-5" />
                                                    Xomashyo Sourcing
                                                </motion.button>
                                                <motion.button
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    className="w-full px-6 py-3 bg-orange-100 text-orange-900 rounded-xl font-bold hover:bg-orange-200 transition-all"
                                                >
                                                    Ishlab Chiqarish Rejasi
                                                </motion.button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>

                                <motion.div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-orange-100">
                                    <h3 className="text-2xl font-bold text-orange-900 mb-6">Faol Xomashyo</h3>
                                    <div className="space-y-4">
                                        {supplies.slice(0, 3).map((supply) => (
                                            <motion.div
                                                key={supply.id}
                                                whileHover={{ scale: 1.02, y: -5 }}
                                                className="p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border-2 border-orange-200"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <h4 className="font-bold text-orange-900">{supply.product}</h4>
                                                        <p className="text-sm text-orange-700">Fermer: {supply.farmer}</p>
                                                        <p className="text-sm text-orange-700">{supply.quantity} @ {supply.price}</p>
                                                    </div>
                                                    <span className={`px-4 py-2 rounded-lg font-bold text-sm ${getStatusColor(supply.status)}`}>
                                                        {getStatusLabel(supply.status)}
                                                    </span>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            </motion.div>
                        )}

                        {activeTab === 'supplies' && (
                            <motion.div
                                key="supplies"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="space-y-6"
                            >
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-3xl font-black text-orange-900">Xomashyo Ta'minotlari</h2>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setShowNewRawMaterial(true)}
                                        className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-700 text-white rounded-xl font-bold flex items-center gap-2 shadow-lg"
                                    >
                                        <Plus className="w-5 h-5" />
                                        Yangi Xomashyo
                                    </motion.button>
                                </div>

                                <div className="grid gap-6">
                                    {supplies.map((supply, idx) => (
                                        <motion.div
                                            key={supply.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.1 }}
                                            className="bg-white rounded-2xl p-6 shadow-lg border-2 border-orange-100"
                                        >
                                            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
                                                <div>
                                                    <p className="text-sm text-orange-700 font-semibold">Mahsulot</p>
                                                    <p className="text-xl font-bold text-orange-900">{supply.product}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-orange-700 font-semibold">Fermer</p>
                                                    <p className="text-lg font-bold text-orange-900">{supply.farmer}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-orange-700 font-semibold">Miqdori</p>
                                                    <p className="text-lg font-bold text-orange-900">{supply.quantity}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-orange-700 font-semibold">Narxi</p>
                                                    <p className="text-lg font-bold text-orange-900">{supply.price}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-orange-700 font-semibold">Ishlab Ch. Xaraji</p>
                                                    <p className="text-lg font-bold text-orange-900">{supply.processingCost}</p>
                                                </div>
                                            </div>

                                            <div className="grid md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-orange-200">
                                                <div>
                                                    <p className="text-sm text-orange-700">Boshlanish Sanasi</p>
                                                    <p className="font-semibold text-orange-900">{supply.date}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-orange-700">Oxirgi Sanasi</p>
                                                    <p className="font-semibold text-orange-900">{supply.endDate}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-orange-700">Holati</p>
                                                    <span className={`px-3 py-1 rounded-lg font-bold text-sm inline-block ${getStatusColor(supply.status)}`}>
                                                        {getStatusLabel(supply.status)}
                                                    </span>
                                                </div>
                                                <motion.button
                                                    whileHover={{ scale: 1.05 }}
                                                    className="px-4 py-2 bg-orange-100 text-orange-900 rounded-lg font-bold hover:bg-orange-200 transition-all"
                                                >
                                                    Tafsilotlar
                                                </motion.button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'production' && (
                            <motion.div
                                key="production"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                            >
                                <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-orange-100">
                                    <h2 className="text-3xl font-black text-orange-900 mb-8">Ishlab Chiqarish Jarayoni</h2>

                                    <div className="space-y-6">
                                        <div className="mb-6">
                                            <h3 className="text-xl font-bold text-orange-900 mb-4">Oyma-oy Ishlab Chiqarish</h3>
                                            <div className="bg-white rounded-2xl p-4 shadow-sm border border-orange-100">
                                                <MonthlySalesChart data={productionMonthly} labels={productionLabels} height={160} />
                                            </div>
                                        </div>
                                        {[
                                            {
                                                product: 'Pomidor Pastasi',
                                                input: '5000 kg Pomidor',
                                                output: '1200 litr Pasta',
                                                progress: 85,
                                                status: 'Ishlab chiqarilmoqda',
                                                startDate: '2024-02-01',
                                                expectedEnd: '2024-02-28'
                                            },
                                            {
                                                product: 'Olma Kompoti',
                                                input: '8000 kg Olma',
                                                output: '3500 litr Kompot',
                                                progress: 40,
                                                status: 'Qabul jarayonida',
                                                startDate: '2024-02-05',
                                                expectedEnd: '2024-03-10'
                                            },
                                            {
                                                product: 'Sabzi Kukunasi',
                                                input: '3000 kg Sabzi',
                                                output: '800 kg Kukunasi',
                                                progress: 0,
                                                status: 'Kutilmoqda',
                                                startDate: '2024-02-15',
                                                expectedEnd: '2024-03-15'
                                            }
                                        ].map((item, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: idx * 0.1 }}
                                                className="p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl border-2 border-orange-200"
                                            >
                                                <h3 className="text-xl font-bold text-orange-900 mb-4">{item.product}</h3>

                                                <div className="grid md:grid-cols-2 gap-4 mb-6">
                                                    <div>
                                                        <p className="text-sm text-orange-700">Xomashyo Kiritish</p>
                                                        <p className="font-bold text-orange-900">{item.input}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-orange-700">Chiqish Mahsuloti</p>
                                                        <p className="font-bold text-orange-900">{item.output}</p>
                                                    </div>
                                                </div>

                                                <div className="mb-4">
                                                    <div className="flex justify-between mb-2">
                                                        <span className="text-sm font-semibold text-orange-700">Bajarilish</span>
                                                        <span className="text-sm font-bold text-orange-900">{item.progress}%</span>
                                                    </div>
                                                    <div className="w-full h-4 bg-orange-200 rounded-full overflow-hidden">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${item.progress}%` }}
                                                            transition={{ duration: 1, ease: 'easeOut' }}
                                                            className="h-full bg-gradient-to-r from-orange-600 to-red-600"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-3 gap-4">
                                                    <div>
                                                        <p className="text-xs text-orange-700">Holati</p>
                                                        <p className="font-semibold text-orange-900">{item.status}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-orange-700">Boshlangan</p>
                                                        <p className="font-semibold text-orange-900">{item.startDate}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-orange-700">Kutilayotgan Oxir</p>
                                                        <p className="font-semibold text-orange-900">{item.expectedEnd}</p>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'messages' && (
                            <motion.div
                                key="messages"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                            >
                                <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-orange-100">
                                    <h2 className="text-3xl font-black text-orange-900 mb-8">Xabarlar</h2>

                                    <div className="space-y-4">
                                        {[
                                            {
                                                from: 'Alisher Rahmonov',
                                                message: 'Pomidor mahsuloti qabul sharti haqida savol',
                                                time: '2 soat oldin',
                                                read: false
                                            },
                                            {
                                                from: 'Agromarket Admin',
                                                message: 'Sertifikat tayyorlandi. Bugungi kuni yetkazib beriladi',
                                                time: '5 kun oldin',
                                                read: true
                                            },
                                            {
                                                from: 'Dilshod Usmonov',
                                                message: 'Olma xomashyosi qabul qilindi. Shukriya',
                                                time: '1 hafta oldin',
                                                read: true
                                            }
                                        ].map((msg, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: idx * 0.1 }}
                                                className={`p-4 rounded-xl border-2 ${msg.read
                                                        ? 'bg-gray-50 border-gray-200'
                                                        : 'bg-orange-50 border-orange-300'
                                                    }`}
                                            >
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <h4 className="font-bold text-orange-900">{msg.from}</h4>
                                                        <p className="text-orange-700 mt-2">{msg.message}</p>
                                                        <p className="text-sm text-orange-600 mt-2">{msg.time}</p>
                                                    </div>
                                                    {!msg.read && (
                                                        <div className="w-3 h-3 bg-orange-600 rounded-full ml-4 mt-1"></div>
                                                    )}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* New Raw Material Modal */}
                    <AnimatePresence>
                        {showNewRawMaterial && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6"
                            >
                                <motion.div
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.9, opacity: 0 }}
                                    className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
                                >
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-2xl font-black text-orange-900">Xomashyo Sourcing</h2>
                                        <button
                                            onClick={() => setShowNewRawMaterial(false)}
                                            className="p-2 hover:bg-orange-100 rounded-lg transition-all"
                                        >
                                            <X className="w-6 h-6 text-orange-600" />
                                        </button>
                                    </div>

                                    <div className="space-y-4">
                                        <input
                                            type="text"
                                            placeholder="Mahsulot nomi"
                                            value={newSupply.product}
                                            onChange={(e) => setNewSupply({ ...newSupply, product: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-600"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Kerakli miqdor (kg)"
                                            value={newSupply.quantity}
                                            onChange={(e) => setNewSupply({ ...newSupply, quantity: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-600"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Maksimal narx"
                                            value={newSupply.expectedPrice}
                                            onChange={(e) => setNewSupply({ ...newSupply, expectedPrice: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-600"
                                        />
                                        <input
                                            type="date"
                                            placeholder="Ishlab chiqarish sanasi"
                                            value={newSupply.processingDate}
                                            onChange={(e) => setNewSupply({ ...newSupply, processingDate: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-600"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Zarur o'tkazish quvvati"
                                            value={newSupply.capacity}
                                            onChange={(e) => setNewSupply({ ...newSupply, capacity: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-600"
                                        />

                                        <div className="flex gap-4 pt-6">
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => setShowNewRawMaterial(false)}
                                                className="flex-1 px-6 py-3 bg-gray-100 text-gray-900 rounded-xl font-bold hover:bg-gray-200 transition-all"
                                            >
                                                Bekor qilish
                                            </motion.button>
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={handleAddSupply}
                                                className="flex-1 px-6 py-3 bg-gradient-to-r from-orange-600 to-red-700 text-white rounded-xl font-bold shadow-lg"
                                            >
                                                Qo'shish
                                            </motion.button>
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default ProcessorPage;
