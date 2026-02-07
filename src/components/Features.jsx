import React from 'react'
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Features = ({ features }) => {
    return (
        <section className="py-20 px-6 bg-white" id="xizmatlar">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h3 className="text-4xl lg:text-5xl font-black text-green-900 mb-4">
                        Asosiy Xizmatlar
                    </h3>
                    <p className="text-xl text-green-700 max-w-2xl mx-auto">
                        Zamonaviy texnologiyalar yordamida qishloq xo'jaligi bozorini yangilaymiz
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all border border-green-200 overflow-hidden"
                        >
                            <motion.div
                                className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity`}
                            />

                            <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg`}>
                                {feature.icon}
                            </div>

                            <h4 className="text-xl font-bold text-green-900 mb-3">
                                {feature.title}
                            </h4>

                            <p className="text-green-700 leading-relaxed">
                                {feature.description}
                            </p>

                            <motion.div
                                className="mt-4 text-green-600 font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                Batafsil <ChevronRight className="w-4 h-4" />
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Features