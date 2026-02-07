import React from 'react'
import { motion } from 'framer-motion';
import { ArrowRight, Leaf } from 'lucide-react';
import WeatherWidget from './WeatherWidget';
const Hero = ({ onShowLogin, stats }) => {
    return (
        <section className="pt-32 pb-20 px-6 relative overflow-hidden">
            <div className="container mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-block px-4 py-2 bg-green-100 rounded-full mb-6"
                        >
                            <span className="text-green-800 font-bold text-sm flex items-center gap-2">
                                <Leaf className="w-4 h-4" />
                                Raqamli Agrar Platformasi
                            </span>
                        </motion.div>

                        <h2 className="text-5xl lg:text-6xl font-black text-green-900 mb-6 leading-tight">
                            Qishloq Xo'jaligini
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">
                                Raqamlashtirish
                            </span>
                        </h2>

                        <p className="text-xl text-green-700 mb-8 leading-relaxed">
                            Fermerlar va xaridorlarni birlashtiradigan zamonaviy platforma.
                            Fyuchers shartnomalari orqali kafolatlangan savdo va barqaror daromad.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={onShowLogin}
                                className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-2xl font-bold shadow-2xl hover:shadow-3xl transition-all flex items-center gap-2"
                            >
                                Boshlaymiz
                                <ArrowRight className="w-5 h-5" />
                            </motion.button>

                            <motion.a
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href='#xizmatlar'
                                className="px-8 py-4 bg-white text-green-800 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all border-2 border-green-200"
                            >
                                Batafsil Ma'lumot
                            </motion.a>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-6 mt-12">
                            {stats.slice(0, 2).map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 + idx * 0.1 }}
                                    className="bg-white rounded-2xl p-6 shadow-lg"
                                >
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="text-green-600">{stat.icon}</div>
                                        <div className="text-3xl font-black text-green-900">{stat.value}</div>
                                    </div>
                                    <p className="text-sm text-green-700 font-medium">{stat.label}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative z-10">
                            <WeatherWidget />
                        </div>

                        <motion.div
                            animate={{
                                y: [0, -20, 0],
                                rotate: [0, 5, 0]
                            }}
                            transition={{
                                duration: 6,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="absolute top-1/4 -right-10 w-64 h-64 bg-gradient-to-br from-green-400/30 to-emerald-500/30 rounded-full blur-3xl"
                        />

                        <motion.div
                            animate={{
                                y: [0, 20, 0],
                                rotate: [0, -5, 0]
                            }}
                            transition={{
                                duration: 8,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="absolute bottom-1/4 -left-10 w-48 h-48 bg-gradient-to-br from-amber-400/30 to-orange-500/30 rounded-full blur-3xl"
                        />

                        <div className="mt-8 grid grid-cols-2 gap-4">
                            {stats.slice(2).map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.6 + idx * 0.1 }}
                                    className="bg-gradient-to-br from-white to-green-50 rounded-2xl p-6 shadow-lg border border-green-200"
                                >
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="text-green-600">{stat.icon}</div>
                                        <div className="text-3xl font-black text-green-900">{stat.value}</div>
                                    </div>
                                    <p className="text-sm text-green-700 font-medium">{stat.label}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Hero