import React from 'react'
import { motion } from 'framer-motion';

const Cta = () => {
    return (
        <section className="py-20 px-6 bg-gradient-to-r from-green-600 to-emerald-700 text-white relative overflow-hidden">
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
            />

            <div className="container mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto"
                >
                    <h3 className="text-4xl lg:text-5xl font-black mb-6">
                        Kelajak Bugundan Boshlanadi
                    </h3>
                    <p className="text-xl text-green-100 mb-8">
                        Agromarket bilan qishloq xo'jaligi sohasida yangi imkoniyatlarga ega bo'ling.
                        Bugun ro'yxatdan o'ting va birinchilardan bo'ling!
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-5 bg-white text-green-700 rounded-2xl font-black text-lg shadow-2xl hover:shadow-3xl transition-all"
                        >
                            Ro'yxatdan O'tish
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-5 bg-green-800 text-white rounded-2xl font-black text-lg shadow-2xl hover:shadow-3xl transition-all border-2 border-white/30"
                        >
                            Demo Ko'rish
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Cta