import React from 'react'
import { Menu, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

const Navigation = ({ isMenuOpen, setIsMenuOpen, onShowLogin, currentUser }) => {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg shadow-lg border-b border-green-200"
        >
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <Logo />
                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center gap-8">
                        {['Bosh sahifa', 'Xizmatlar', 'Afzalliklar', 'Aloqa'].map((item, idx) => (
                            <motion.a
                                key={idx}
                                href={`#${item.toLowerCase().replace(' ', '-')}`}
                                className="text-green-800 font-semibold hover:text-green-600 transition-colors relative group"
                                whileHover={{ y: -2 }}
                            >
                                {item}
                                <motion.div
                                    className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-300"
                                />
                            </motion.a>
                        ))}
                        <div className="hidden lg:flex items-center gap-8">
                            {currentUser ? (
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2 bg-green-50 px-4 py-2 rounded-xl">
                                        <User className="w-5 h-5 text-green-600" />
                                        <span className="font-bold text-green-900">{currentUser.name}</span>
                                    </div>
                                </div>
                            ) : (
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={onShowLogin}
                                    className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
                                >
                                    Kirish
                                </motion.button>
                            )}
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="lg:hidden p-2 text-green-800"
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-t border-green-200"
                    >
                        <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
                            {[
                                { name: 'Bosh sahifa', link: "/" },
                                { name: 'Xizmatlar', link: "#services" },
                                { name: 'Afzalliklar', link: "#features" },
                                { name: 'Aloqa', link: "#contact" }
                            ].map((item, idx) => (
                                <motion.a
                                    key={idx}
                                    href={item.link}
                                    className="text-green-800 font-semibold hover:text-green-600 py-2"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.name}
                                </motion.a>
                            ))}
                            <button onClick={onShowLogin} className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-xl font-bold">
                                Kirish
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    )
}

export default Navigation