import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Menu, X, LogOut, Plus, ShoppingCart,
    TrendingDown, Users, MessageSquare, Star,
    Phone, Mail, Home, Search
} from 'lucide-react';
import WeatherModal from '../components/WeatherModal';
import pomidor from '../assets/Помидор-2-680x454.jpg';
import kartoshka from '../assets/images-1.jpeg'
import bodiring from '../assets/images.jpeg'
import semichki from '../assets/photo_2025-12-18_09-13-19-d2194188.jpg'

const productImages = {
    "Тыквенные семечки": semichki,
    'Pomidor': pomidor,
    'Kartoshka': kartoshka,
    'Bodiring': bodiring
};


const BuyerPage = ({ user, onLogout }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');
    const [showNewOrder, setShowNewOrder] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const [orders, setOrders] = useState([
        {
            id: 1,
            farmer: 'Alisher Rahmonov',
            product: 'Pomidor',
            quantity: '5000 kg',
            expectedPrice: '12,500,000 so\'m',
            status: 'active',
            date: '2024-02-01',
            quality: 'A',
            deliveryDate: '2024-03-15'
        },
        {
            id: 2,
            farmer: 'Dilshod Usmonov',
            product: 'Olma',
            quantity: '8000 kg',
            expectedPrice: '24,000,000 so\'m',
            status: 'completed',
            date: '2024-01-15',
            quality: 'A+',
            deliveryDate: '2024-02-05'
        }
    ]);

    const [availableProducts] = useState([
        {
            id: 1,
            name: 'Тыквенные семечки',
            farmers: 12,
            avgPrice: '25,000 so\'m/dona',
            inStock: '4500 dona',
            quality: 'A',
            region: 'Nukus'
        },
        {
            id: 2,
            name: 'Pomidor',
            farmers: 18,
            avgPrice: '3,000 so\'m/kg',
            inStock: '78000 kg',
            quality: 'A+',
            region: 'Samarqand'
        },
        {
            id: 3,
            name: 'Kartoshka',
            farmers: 8,
            avgPrice: '1,500 so\'m/kg',
            inStock: '25000 kg',
            quality: 'A',
            region: 'Farg\'ona'
        },
        {
            id: 4,
            name: 'Bodiring',
            farmers: 15,
            avgPrice: '1,200 so\'m/kg',
            inStock: '90000 kg',
            quality: 'B',
            region: 'Buxoro'
        }
    ]);

    const [newOrder, setNewOrder] = useState({
        product: '',
        quantity: '',
        maxPrice: '',
        deliveryDate: '',
        quality: 'A'
    });

    const handleAddOrder = () => {
        if (newOrder.product && newOrder.quantity && newOrder.maxPrice) {
            const order = {
                id: orders.length + 1,
                farmer: 'Qidirilmoqda',
                product: newOrder.product,
                quantity: newOrder.quantity,
                expectedPrice: newOrder.maxPrice,
                status: 'pending',
                date: new Date().toISOString().split('T')[0],
                quality: newOrder.quality,
                deliveryDate: newOrder.deliveryDate
            };
            setOrders([...orders, order]);
            setNewOrder({
                product: '',
                quantity: '',
                maxPrice: '',
                deliveryDate: '',
                quality: 'A'
            });
            setShowNewOrder(false);
        }
    };

    const statistics = [
        { label: 'Faol Buyurtmalar', value: '5', icon: <ShoppingCart className="w-6 h-6" />, color: 'from-green-500 to-emerald-600' },
        { label: 'Jami Xaridlar', value: '36,500,000', icon: <TrendingDown className="w-6 h-6" />, color: 'from-blue-500 to-cyan-600' },
        { label: 'Fermer Sheriklar', value: '23', icon: <Users className="w-6 h-6" />, color: 'from-orange-500 to-red-600' },
        { label: 'O\'rtacha Reyting', value: '4.8/5.0', icon: <Star className="w-6 h-6" />, color: 'from-purple-500 to-pink-600' }
    ];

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
                return 'Faol';
            case 'completed':
                return 'Yakunlangan';
            case 'pending':
                return 'Kutilmoqda';
            default:
                return status;
        }
    };

    const filteredProducts = availableProducts.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
            {/* Navigation */}
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-lg shadow-lg border-b border-blue-200"
            >
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-700 rounded-xl flex items-center justify-center">
                                <ShoppingCart className="w-7 h-7 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-black text-blue-900">AGROMARKET</h1>
                                <p className="text-xs text-blue-700 font-semibold">Xaridor Paneli</p>
                            </div>
                        </div>

                        <div className="hidden lg:flex items-center gap-8">
                            <div className="text-right">
                                <p className="font-bold text-blue-900">{user.name}</p>
                                <p className="text-sm text-blue-700">{user.company}</p>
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
                            className="lg:hidden p-2 text-blue-800"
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
                            className="lg:hidden bg-white border-t border-blue-200"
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
                            { id: 'orders', label: 'Buyurtmalar', icon: <ShoppingCart className="w-5 h-5" /> },
                            { id: 'marketplace', label: 'Bozor', icon: <Search className="w-5 h-5" /> },
                            { id: 'messages', label: 'Xabarlar', icon: <MessageSquare className="w-5 h-5" /> }
                        ].map((tab) => (
                            <motion.button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${activeTab === tab.id
                                    ? 'bg-gradient-to-r from-blue-600 to-cyan-700 text-white shadow-lg'
                                    : 'bg-white text-blue-900 hover:bg-blue-50 border-2 border-blue-200'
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
                                <motion.div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-blue-100">
                                    <h2 className="text-3xl font-black text-blue-900 mb-6">Salamlar, {user.name}!</h2>

                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div>
                                            <h3 className="text-xl font-bold text-blue-900 mb-4">Profil Ma'lumoti</h3>
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-3">
                                                    <Phone className="w-5 h-5 text-blue-600" />
                                                    <span className="text-blue-700">{user.phone}</span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <Mail className="w-5 h-5 text-blue-600" />
                                                    <span className="text-blue-700">{user.email}</span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <ShoppingCart className="w-5 h-5 text-blue-600" />
                                                    <span className="text-blue-700">Xaridor akkaunt</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="text-xl font-bold text-blue-900 mb-4">Tez Bosqichlar</h3>
                                            <div className="space-y-3">
                                                <motion.button
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={() => setShowNewOrder(true)}
                                                    className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
                                                >
                                                    <Plus className="w-5 h-5" />
                                                    Yangi Buyurtma
                                                </motion.button>
                                                <motion.button
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    className="w-full px-6 py-3 bg-blue-100 text-blue-900 rounded-xl font-bold hover:bg-blue-200 transition-all"
                                                >
                                                    Fermerlarni Ko'rish
                                                </motion.button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>

                                <motion.div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-blue-100">
                                    <h3 className="text-2xl font-bold text-blue-900 mb-6">Yakungi Buyurtmalar</h3>
                                    <div className="space-y-4">
                                        {orders.slice(0, 3).map((order) => (
                                            <motion.div
                                                key={order.id}
                                                whileHover={{ scale: 1.02, y: -5 }}
                                                className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <h4 className="font-bold text-blue-900">{order.product}</h4>
                                                        <p className="text-sm text-blue-700">Fermer: {order.farmer}</p>
                                                        <p className="text-sm text-blue-700">{order.quantity} @ {order.expectedPrice}</p>
                                                    </div>
                                                    <span className={`px-4 py-2 rounded-lg font-bold text-sm ${getStatusColor(order.status)}`}>
                                                        {getStatusLabel(order.status)}
                                                    </span>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            </motion.div>
                        )}

                        {activeTab === 'orders' && (
                            <motion.div
                                key="orders"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="space-y-6"
                            >
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-3xl font-black text-blue-900">Buyurtmalar</h2>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setShowNewOrder(true)}
                                        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-700 text-white rounded-xl font-bold flex items-center gap-2 shadow-lg"
                                    >
                                        <Plus className="w-5 h-5" />
                                        Yangi Buyurtma
                                    </motion.button>
                                </div>

                                <div className="grid gap-6">
                                    {orders.map((order, idx) => (
                                        <motion.div
                                            key={order.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.1 }}
                                            className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-100"
                                        >
                                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                                                <div>
                                                    <p className="text-sm text-blue-700 font-semibold">Mahsulot</p>
                                                    <p className="text-xl font-bold text-blue-900">{order.product}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-blue-700 font-semibold">Fermer</p>
                                                    <p className="text-lg font-bold text-blue-900">{order.farmer}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-blue-700 font-semibold">Miqdori</p>
                                                    <p className="text-lg font-bold text-blue-900">{order.quantity}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-blue-700 font-semibold">Narxi</p>
                                                    <p className="text-lg font-bold text-blue-900">{order.expectedPrice}</p>
                                                </div>
                                            </div>

                                            <div className="grid md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-blue-200">
                                                <div>
                                                    <p className="text-sm text-blue-700">Sifati</p>
                                                    <p className="font-semibold text-blue-900">{order.quality}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-blue-700">Buyurtma Sanasi</p>
                                                    <p className="font-semibold text-blue-900">{order.date}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-blue-700">Yetkazib Berish</p>
                                                    <p className="font-semibold text-blue-900">{order.deliveryDate}</p>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <p className="text-sm text-blue-700">Holati</p>
                                                        <span className={`px-3 py-1 rounded-lg font-bold text-sm inline-block ${getStatusColor(order.status)}`}>
                                                            {getStatusLabel(order.status)}
                                                        </span>
                                                    </div>
                                                    <motion.button
                                                        whileHover={{ scale: 1.05 }}
                                                        className="px-4 py-2 bg-blue-100 text-blue-900 rounded-lg font-bold hover:bg-blue-200 transition-all"
                                                    >
                                                        Tafsilotlar
                                                    </motion.button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'marketplace' && (
                            <motion.div
                                key="marketplace"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="space-y-6"
                            >
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-3xl font-black text-blue-900">Mahsulot Bozori</h2>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="Qidirish..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="px-4 py-3 pl-10 border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-600"
                                        />
                                        <Search className="absolute left-3 top-3.5 w-5 h-5 text-blue-600" />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {filteredProducts.map((product, idx) => (
                                        <motion.div
                                            key={product.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.1 }}
                                            whileHover={{ y: -10 }}
                                            className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-100 hover:border-blue-300"
                                        >
                                            <div className="mb-4">
                                                <div className="w-full h-45 from-blue-200 to-cyan-200 rounded-xl flex items-center justify-center text-5xl">
                                                    <motion.img
                                                        src={productImages[product.name] || ''}
                                                        alt={product.name}
                                                        className="w-full h-full object-contain rounded-xl"
                                                    />
                                                </div>
                                            </div>

                                            <h3 className="text-xl font-bold text-blue-900 mb-3">{product.name}</h3>

                                            <div className="space-y-2 mb-6">
                                                <div className="flex justify-between">
                                                    <span className="text-blue-700">O'rtacha Narx</span>
                                                    <span className="font-bold text-blue-900">{product.avgPrice}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-blue-700">Fermerlar</span>
                                                    <span className="font-bold text-blue-900">{product.farmers}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-blue-700">Sifati</span>
                                                    <span className="font-bold text-blue-900">{product.quality}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-blue-700">Qo'lda</span>
                                                    <span className="font-bold text-blue-900 text-sm">{product.inStock}</span>
                                                </div>
                                            </div>

                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                onClick={() => setShowNewOrder(true)}
                                                className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-700 text-white rounded-xl font-bold hover:shadow-lg transition-all"
                                            >
                                                Buyurtma Qilish
                                            </motion.button>
                                        </motion.div>
                                    ))}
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
                                <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-blue-100">
                                    <h2 className="text-3xl font-black text-blue-900 mb-8">Xabarlar</h2>

                                    <div className="space-y-4">
                                        {[
                                            {
                                                from: 'Alisher Rahmonov',
                                                message: 'Pomidor mahsuloti tayyor. Yetkazib berish 2024-03-15 ga',
                                                time: '1 soat oldin',
                                                read: false
                                            },
                                            {
                                                from: 'Agromarket Admin',
                                                message: 'Sizning to\'lov muvaffaqiyatli amalga oshirildi',
                                                time: '3 kun oldin',
                                                read: true
                                            },
                                            {
                                                from: 'Dilshod Usmonov',
                                                message: 'Olma sifat nazorati yakunlandi. Sertifikat yuboriladi',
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
                                                    : 'bg-blue-50 border-blue-300'
                                                    }`}
                                            >
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <h4 className="font-bold text-blue-900">{msg.from}</h4>
                                                        <p className="text-blue-700 mt-2">{msg.message}</p>
                                                        <p className="text-sm text-blue-600 mt-2">{msg.time}</p>
                                                    </div>
                                                    {!msg.read && (
                                                        <div className="w-3 h-3 bg-blue-600 rounded-full ml-4 mt-1"></div>
                                                    )}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* New Order Modal */}
                    <AnimatePresence>
                        {showNewOrder && (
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
                                        <h2 className="text-2xl font-black text-blue-900">Yangi Buyurtma</h2>
                                        <button
                                            onClick={() => setShowNewOrder(false)}
                                            className="p-2 hover:bg-blue-100 rounded-lg transition-all"
                                        >
                                            <X className="w-6 h-6 text-blue-600" />
                                        </button>
                                    </div>

                                    <div className="space-y-4">
                                        <input
                                            type="text"
                                            placeholder="Mahsulot nomi"
                                            value={newOrder.product}
                                            onChange={(e) => setNewOrder({ ...newOrder, product: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-600"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Miqdori (kg)"
                                            value={newOrder.quantity}
                                            onChange={(e) => setNewOrder({ ...newOrder, quantity: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-600"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Maksimal narx"
                                            value={newOrder.maxPrice}
                                            onChange={(e) => setNewOrder({ ...newOrder, maxPrice: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-600"
                                        />
                                        <input
                                            type="date"
                                            placeholder="Yetkazib berish sanasi"
                                            value={newOrder.deliveryDate}
                                            onChange={(e) => setNewOrder({ ...newOrder, deliveryDate: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-600"
                                        />
                                        <select
                                            value={newOrder.quality}
                                            onChange={(e) => setNewOrder({ ...newOrder, quality: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-600"
                                        >
                                            <option value="A">Sifati A</option>
                                            <option value="A+">Sifati A+</option>
                                            <option value="B">Sifati B</option>
                                        </select>

                                        <div className="flex gap-4 pt-6">
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => setShowNewOrder(false)}
                                                className="flex-1 px-6 py-3 bg-gray-100 text-gray-900 rounded-xl font-bold hover:bg-gray-200 transition-all"
                                            >
                                                Bekor qilish
                                            </motion.button>
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={handleAddOrder}
                                                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-700 text-white rounded-xl font-bold shadow-lg"
                                            >
                                                Yaratish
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

export default BuyerPage;
