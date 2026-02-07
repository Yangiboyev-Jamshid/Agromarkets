import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Home, CheckCircle2, Leaf, BarChart3, MessageSquare, Plus, Phone, Mail, MapPin, Calendar, X } from 'lucide-react'

const Content = ({
    activeTab,
    setActiveTab,
    statistics,
    user,
    contracts,
    myProducts,
    monthlySales,
    monthlyLabels,
    getStatusColor,
    getStatusLabel,
    showNewContract,
    setShowNewContract,
    showNewProduct,
    setShowNewProduct,
    productImages,
    MonthlySalesChart

}) => {
    return (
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
                        { id: 'contracts', label: 'Shartnomalar', icon: <CheckCircle2 className="w-5 h-5" /> },
                        { id: 'products', label: 'Mahsulotlarim', icon: <Leaf className="w-5 h-5" /> },
                        { id: 'analytics', label: 'Tahlillar', icon: <BarChart3 className="w-5 h-5" /> },
                        { id: 'messages', label: 'Xabarlar', icon: <MessageSquare className="w-5 h-5" /> }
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
                            <motion.div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-green-100">
                                <h2 className="text-3xl font-black text-green-900 mb-6">Salamlar, {user.name}!</h2>

                                <div className="grid md:grid-cols-2 gap-8">
                                    <div>
                                        <h3 className="text-xl font-bold text-green-900 mb-4">Profil Ma'lumoti</h3>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3">
                                                <Phone className="w-5 h-5 text-green-600" />
                                                <span className="text-green-700">{user.phone}</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <Mail className="w-5 h-5 text-green-600" />
                                                <span className="text-green-700">{user.email}</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <MapPin className="w-5 h-5 text-green-600" />
                                                <span className="text-green-700">{user.region} viloyati</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-green-900 mb-4">Tez Bosqichlar</h3>
                                        <div className="space-y-3">
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => setShowNewContract(true)}
                                                className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
                                            >
                                                <Plus className="w-5 h-5" />
                                                Yangi Shartnoma
                                            </motion.button>
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                className="w-full px-6 py-3 bg-blue-100 text-blue-900 rounded-xl font-bold hover:bg-blue-200 transition-all"
                                            >
                                                Tahlillarni Ko'rish
                                            </motion.button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-green-100">
                                <h3 className="text-2xl font-bold text-green-900 mb-6">Yakungi Shartnomalar</h3>
                                <div className="space-y-4">
                                    {contracts.slice(0, 3).map((contract) => (
                                        <motion.div
                                            key={contract.id}
                                            whileHover={{ scale: 1.02, y: -5 }}
                                            className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-2 border-green-200"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <h4 className="font-bold text-green-900">{contract.product}</h4>
                                                    <p className="text-sm text-green-700">Xaridor: {contract.buyer}</p>
                                                    <p className="text-sm text-green-700">{contract.quantity} @ {contract.price}</p>
                                                </div>
                                                <span className={`px-4 py-2 rounded-lg font-bold text-sm ${getStatusColor(contract.status)}`}>
                                                    {getStatusLabel(contract.status)}
                                                </span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        </motion.div>
                    )}

                    {activeTab === 'contracts' && (
                        <motion.div
                            key="contracts"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="space-y-6"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-3xl font-black text-green-900">Shartnomalar</h2>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setShowNewContract(true)}
                                    className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-xl font-bold flex items-center gap-2 shadow-lg"
                                >
                                    <Plus className="w-5 h-5" />
                                    Yangi Shartnoma
                                </motion.button>
                            </div>

                            <div className="grid gap-6">
                                {contracts.map((contract, idx) => (
                                    <motion.div
                                        key={contract.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-100"
                                    >
                                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                                            <div>
                                                <p className="text-sm text-green-700 font-semibold">Mahsulot</p>
                                                <p className="text-xl font-bold text-green-900">{contract.product}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-green-700 font-semibold">Xaridor</p>
                                                <p className="text-lg font-bold text-green-900">{contract.buyer}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-green-700 font-semibold">Miqdori</p>
                                                <p className="text-lg font-bold text-green-900">{contract.quantity}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-green-700 font-semibold">Narxi</p>
                                                <p className="text-lg font-bold text-green-900">{contract.price}</p>
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-green-200">
                                            <div>
                                                <p className="text-sm text-green-700">Boshlanish Sanasi</p>
                                                <p className="font-semibold text-green-900 flex items-center gap-2">
                                                    <Calendar className="w-4 h-4" /> {contract.date}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-green-700">Oxirgi Sanasi</p>
                                                <p className="font-semibold text-green-900">{contract.endDate}</p>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm text-green-700">Holati</p>
                                                    <span className={`px-3 py-1 rounded-lg font-bold text-sm inline-block ${getStatusColor(contract.status)}`}>
                                                        {getStatusLabel(contract.status)}
                                                    </span>
                                                </div>
                                                <motion.button
                                                    whileHover={{ scale: 1.05 }}
                                                    className="px-4 py-2 bg-green-100 text-green-900 rounded-lg font-bold hover:bg-green-200 transition-all"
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

                    {activeTab === 'products' && (
                        <motion.div
                            key="products"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="space-y-6"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-3xl font-black text-green-900">Mening Mahsulotlarim</h2>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setShowNewProduct(true)}
                                    className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-xl font-bold flex items-center gap-2 shadow-lg"
                                >
                                    <Plus className="w-5 h-5" />
                                    Yangi Mahsulot
                                </motion.button>
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {myProducts.map((product, idx) => (
                                    <motion.div
                                        key={product.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        whileHover={{ y: -10 }}
                                        className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-100 hover:border-green-300"
                                    >
                                        <div className="mb-4">
                                            <div className="w-full h-40 from-green-200 to-emerald-200 rounded-xl flex items-center justify-center text-6xl">
                                                <motion.img
                                                    src={productImages[product.name]}
                                                    alt={product.name}
                                                    className="w-full h-full object-contain rounded-xl"
                                                />
                                            </div>
                                        </div>

                                        <h3 className="text-2xl font-bold text-green-900 mb-3">{product.name}</h3>

                                        <div className="space-y-2 mb-6 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-green-700">Miqdori</span>
                                                <span className="font-bold text-green-900">{product.quantity}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-green-700">Maydoni</span>
                                                <span className="font-bold text-green-900">{product.area}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-green-700">Narxi</span>
                                                <span className="font-bold text-green-900">{product.price}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-green-700">Yig'in vaqti</span>
                                                <span className="font-bold text-green-900">{product.nextHarvest}</span>
                                            </div>
                                        </div>

                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            className="w-full px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-xl font-bold hover:shadow-lg transition-all"
                                        >
                                            Tahrir Qilish
                                        </motion.button>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'analytics' && (
                        <motion.div
                            key="analytics"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                        >
                            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-green-100">
                                <h2 className="text-3xl font-black text-green-900 mb-8">Tahlillar va Statistika</h2>

                                <div className="grid md:grid-cols-2 gap-8 mb-8">
                                    <motion.div className="p-6 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl">
                                        <h3 className="text-xl font-bold text-green-900 mb-4">Yillik Daromad Tahlili</h3>
                                        <div className="space-y-2">
                                            <div className="flex justify-between">
                                                <span className="text-green-700">Yakunlangan Shartnomalar</span>
                                                <span className="font-bold text-green-900">24,000,000 so\'m</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-green-700">Faol Shartnomalar</span>
                                                <span className="font-bold text-green-900">12,500,000 so\'m</span>
                                            </div>
                                            <div className="flex justify-between pt-3 border-t-2 border-green-300">
                                                <span className="text-green-900 font-bold">Jami</span>
                                                <span className="font-black text-green-900">36,500,000 so\'m</span>
                                            </div>
                                        </div>
                                    </motion.div>

                                    <motion.div className="p-6 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl">
                                        <h3 className="text-xl font-bold text-blue-900 mb-4">Mahsulot Ko'rsatkichlari</h3>
                                        <div className="space-y-2">
                                            <div className="flex justify-between">
                                                <span className="text-blue-700">O'rtacha Mahsulot</span>
                                                <span className="font-bold text-blue-900">6500 kg/mausum</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-blue-700">Eng Yaxshi Narx</span>
                                                <span className="font-bold text-blue-900">3500 so\'m/kg</span>
                                            </div>
                                            <div className="flex justify-between pt-3 border-t-2 border-blue-300">
                                                <span className="text-blue-900 font-bold">Tayyorlangan Maydon</span>
                                                <span className="font-black text-blue-900">15 gektar</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>

                                <div className="mb-6">
                                    <h3 className="text-xl font-bold text-green-900 mb-4">Oylik Savdo Dinamikasi</h3>
                                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-green-100">
                                        <MonthlySalesChart data={monthlySales} labels={monthlyLabels} height={180} />
                                    </div>
                                </div>

                                <motion.div className="p-6 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl">
                                    <h3 className="text-xl font-bold text-orange-900 mb-4">Bahor 2024 Rejasi</h3>
                                    <div className="space-y-4">
                                        {[
                                            { month: 'Mart', planned: '4 gektar pomidor', status: 'faol' },
                                            { month: 'Aprel', planned: '6 gektar sabzi', status: 'kutilmoqda' },
                                            { month: 'May', planned: '5 gektar kartoshka', status: 'kutilmoqda' }
                                        ].map((plan, idx) => (
                                            <div key={idx} className="flex items-center justify-between pb-3 border-b border-orange-300">
                                                <div>
                                                    <p className="font-bold text-orange-900">{plan.month}</p>
                                                    <p className="text-sm text-orange-700">{plan.planned}</p>
                                                </div>
                                                <span className={`px-3 py-1 rounded-lg font-bold text-sm ${plan.status === 'faol'
                                                    ? 'bg-green-200 text-green-900'
                                                    : 'bg-yellow-200 text-yellow-900'
                                                    }`}>
                                                    {plan.status === 'faol' ? 'Faol' : 'Kutilmoqda'}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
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
                            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-green-100">
                                <h2 className="text-3xl font-black text-green-900 mb-8">Xabarlar</h2>

                                <div className="space-y-4">
                                    {[
                                        {
                                            from: 'Fresh Market LLC',
                                            message: 'Pomidor shartnomasi uchun qo\'shimcha 2000 kg buyurtma bermoqchimiz',
                                            time: '2 soat oldin',
                                            read: false
                                        },
                                        {
                                            from: 'Agromarket Admin',
                                            message: 'Sizning shartnomasi muvaffaqiyatli yakunlandi',
                                            time: '5 kun oldin',
                                            read: true
                                        },
                                        {
                                            from: 'Mega Planet',
                                            message: 'Olma mahsulotining sifat nazorati o\'tdi',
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
                                                : 'bg-green-50 border-green-300'
                                                }`}
                                        >
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <h4 className="font-bold text-green-900">{msg.from}</h4>
                                                    <p className="text-green-700 mt-2">{msg.message}</p>
                                                    <p className="text-sm text-green-600 mt-2">{msg.time}</p>
                                                </div>
                                                {!msg.read && (
                                                    <div className="w-3 h-3 bg-green-600 rounded-full ml-4 mt-1"></div>
                                                )}
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* New Contract Modal */}
                <AnimatePresence>
                    {showNewContract && (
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
                                    <h2 className="text-2xl font-black text-green-900">Yangi Shartnoma</h2>
                                    <button
                                        onClick={() => setShowNewContract(false)}
                                        className="p-2 hover:bg-green-100 rounded-lg transition-all"
                                    >
                                        <X className="w-6 h-6 text-green-600" />
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <input
                                        type="text"
                                        placeholder="Mahsulot nomi"
                                        value={newContract.product}
                                        onChange={(e) => setNewContract({ ...newContract, product: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:border-green-600"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Miqdori (kg)"
                                        value={newContract.quantity}
                                        onChange={(e) => setNewContract({ ...newContract, quantity: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:border-green-600"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Kutilayotgan narx"
                                        value={newContract.expectedPrice}
                                        onChange={(e) => setNewContract({ ...newContract, expectedPrice: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:border-green-600"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Maydoni (gektar)"
                                        value={newContract.area}
                                        onChange={(e) => setNewContract({ ...newContract, area: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:border-green-600"
                                    />
                                    <input
                                        type="date"
                                        placeholder="Boshlanish sanasi"
                                        value={newContract.startDate}
                                        onChange={(e) => setNewContract({ ...newContract, startDate: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:border-green-600"
                                    />
                                    <input
                                        type="date"
                                        placeholder="Oxirgi sana"
                                        value={newContract.endDate}
                                        onChange={(e) => setNewContract({ ...newContract, endDate: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:border-green-600"
                                    />

                                    <div className="flex gap-4 pt-6">
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => setShowNewContract(false)}
                                            className="flex-1 px-6 py-3 bg-gray-100 text-gray-900 rounded-xl font-bold hover:bg-gray-200 transition-all"
                                        >
                                            Bekor qilish
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={handleAddContract}
                                            className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-xl font-bold shadow-lg"
                                        >
                                            Yaratish
                                        </motion.button>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* New Product Modal */}
                <AnimatePresence>
                    {showNewProduct && (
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
                                    <h2 className="text-2xl font-black text-green-900">Yangi Mahsulot</h2>
                                    <button
                                        onClick={() => setShowNewProduct(false)}
                                        className="p-2 hover:bg-green-100 rounded-lg transition-all"
                                    >
                                        <X className="w-6 h-6 text-green-600" />
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <input
                                        type="text"
                                        placeholder="Mahsulot nomi"
                                        value={newProduct.name}
                                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:border-green-600"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Miqdori (kg)"
                                        value={newProduct.quantity}
                                        onChange={(e) => setNewProduct({ ...newProduct, quantity: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:border-green-600"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Maydoni (gektar)"
                                        value={newProduct.area}
                                        onChange={(e) => setNewProduct({ ...newProduct, area: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:border-green-600"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Narxi (so'm/kg)"
                                        value={newProduct.price}
                                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:border-green-600"
                                    />
                                    <input
                                        type="date"
                                        placeholder="Yig'in vaqti"
                                        value={newProduct.nextHarvest}
                                        onChange={(e) => setNewProduct({ ...newProduct, nextHarvest: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:border-green-600"
                                    />

                                    <div className="flex gap-4 pt-6">
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => setShowNewProduct(false)}
                                            className="flex-1 px-6 py-3 bg-gray-100 text-gray-900 rounded-xl font-bold hover:bg-gray-200 transition-all"
                                        >
                                            Bekor qilish
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={handleAddProduct}
                                            className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-xl font-bold shadow-lg"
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
    )
}

export default Content