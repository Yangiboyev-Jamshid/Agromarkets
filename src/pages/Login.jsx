import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";

// Login Page Component
const LoginPage = ({ onClose, onSwitchToRegister, onLogin }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [showDemoUsers, setShowDemoUsers] = useState(false);

    const DEMO_USERS = {
        admin: {
            email: 'admin@agromarket.uz',
            password: 'admin123',
            role: 'admin',
            name: 'Admin User'
        },
        farmer: {
            email: 'fermer@agromarket.uz',
            password: 'fermer123',
            role: 'farmer',
            name: 'Alisher Rahmonov',
            phone: '+998 91 123 45 67',
            region: 'Samarqand',
            company: 'Rahmonov Fermer Xo\'jaligi'
        },
        buyer: {
            email: 'xaridor@agromarket.uz',
            password: 'xaridor123',
            role: 'buyer',
            name: 'Nodira Karimova',
            phone: '+998 93 456 78 90',
            region: 'Nukus',
            company: 'Fresh Market LLC'
        },
        processor: {
            email: 'zavod@agromarket.uz',
            password: 'zavod123',
            role: 'processor',
            name: 'Sardor Ibragimov',
            phone: '+998 94 789 01 23',
            region: 'Buxoro',
            company: 'Buxoro Qayta Ishlash Zavodi'
        }
    };

    const handleLogin = (e) => {
        e.preventDefault();
        const user = Object.values(DEMO_USERS).find(
            u => u.email === formData.email && u.password === formData.password
        );

        if (user) {
            onLogin(user);
            setError('');
        } else {
            setError('Email yoki parol noto\'g\'ri');
        }
    };

    const handleDemoLogin = (userKey) => {
        onLogin(DEMO_USERS[userKey]);
    };

    return (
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
                    <h2 className="text-3xl font-black text-green-900">Kirish</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-green-100 rounded-lg"
                    >
                        <X className="w-6 h-6 text-green-600" />
                    </button>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-4 p-3 bg-red-100 text-red-800 rounded-lg text-sm font-semibold"
                    >
                        {error}
                    </motion.div>
                )}

                <form onSubmit={handleLogin} className="space-y-4 mb-6">
                    <div>
                        <label className="block text-sm font-semibold text-green-900 mb-2">Email</label>
                        <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:border-green-600"
                            placeholder="email@example.uz"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-green-900 mb-2">Parol</label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:border-green-600"
                                placeholder="Parolni kiriting"
                            />
                        </div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        type="submit"
                        className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-xl font-bold hover:shadow-lg transition-all"
                    >
                        Kirish
                    </motion.button>
                </form>

                <div className="border-t border-green-200 pt-6">
                    <button
                        onClick={() => setShowDemoUsers(!showDemoUsers)}
                        className="text-sm text-green-600 font-semibold hover:text-green-700 mb-3"
                    >
                        {showDemoUsers ? '✕ Demo Foydalanuvchilarni Yashirish' : '+ Demo Foydalanuvchilar'}
                    </button>

                    {showDemoUsers && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="space-y-2"
                        >
                            {Object.entries(DEMO_USERS).map(([key, user]) => (
                                <motion.button
                                    key={key}
                                    whileHover={{ scale: 1.02 }}
                                    onClick={() => handleDemoLogin(key)}
                                    className="w-full px-3 py-2 text-left bg-green-50 hover:bg-green-100 rounded-lg text-sm transition-colors"
                                >
                                    <p className="font-semibold text-green-900">{user.name}</p>
                                    <p className="text-xs text-green-700">{user.email}</p>
                                </motion.button>
                            ))}
                        </motion.div>
                    )}
                </div>

                <p className="text-sm text-center text-green-700 mt-4">
                    Akkauntingiz yo'qmi?{' '}
                    <button
                        onClick={onSwitchToRegister}
                        className="text-green-600 font-bold hover:text-green-700"
                    >
                        Ro'yxatdan o'ting
                    </button>
                </p>
            </motion.div>
        </motion.div>
    );
};

export default LoginPage;