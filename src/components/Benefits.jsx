import React from 'react'
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
const Benefits = ({ benefits }) => {
    return (
        <section className="py-20 px-6 bg-gradient-to-br from-green-900 to-emerald-900 text-white" id="afzalliklar">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h3 className="text-4xl lg:text-5xl font-black mb-4">
                        Kimlar Uchun Foydali?
                    </h3>
                    <p className="text-xl text-green-200 max-w-2xl mx-auto">
                        Har bir ishtirokchi o'z maqsadiga erishadi
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {benefits.map((benefit, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:border-white/40 transition-all"
                        >
                            <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mb-6">
                                {React.cloneElement(benefit.icon, { className: "w-7 h-7 text-white" })}
                            </div>

                            <h4 className="text-2xl font-bold mb-6">{benefit.title}</h4>

                            <ul className="space-y-3">
                                {benefit.points.map((point, pointIdx) => (
                                    <motion.li
                                        key={pointIdx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 + pointIdx * 0.1 }}
                                        className="flex items-center gap-3"
                                    >
                                        <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                                        <span className="text-green-100">{point}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Benefits