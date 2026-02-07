import React from 'react'
import { motion } from 'framer-motion';
import { ChevronRight, FileText, Scale, Truck, Users } from 'lucide-react';

const Process = () => {
    return (
        <section className="py-20 px-6 bg-gradient-to-br from-amber-50 to-orange-50">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h3 className="text-4xl lg:text-5xl font-black text-green-900 mb-4">
                        Qanday Ishlaydi?
                    </h3>
                    <p className="text-xl text-green-700 max-w-2xl mx-auto">
                        Oddiy 4 bosqichda savdo qiling
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-4 gap-6 relative">
                    {[
                        { title: "Ro'yxatdan o'tish", desc: "Platformaga qo'shiling", icon: <Users /> },
                        { title: "Taklif berish", desc: "Mahsulot yoki talab qo'shing", icon: <FileText /> },
                        { title: "Kelishuv", desc: "Fyuchers shartnoma tuzing", icon: <Scale /> },
                        { title: "Yetkazib berish", desc: "Mahsulotni oling yoki yuboring", icon: <Truck /> }
                    ].map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative"
                        >
                            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all border-2 border-green-200">
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-700 rounded-full flex items-center justify-center text-white font-black text-xl shadow-lg">
                                    {idx + 1}
                                </div>

                                <div className="mt-6 mb-4 flex justify-center">
                                    <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl flex items-center justify-center text-green-600">
                                        {React.cloneElement(step.icon, { className: "w-8 h-8" })}
                                    </div>
                                </div>

                                <h4 className="text-xl font-bold text-green-900 mb-2 text-center">
                                    {step.title}
                                </h4>
                                <p className="text-green-700 text-center">{step.desc}</p>
                            </div>

                            {idx < 3 && (
                                <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                                    <ChevronRight className="w-6 h-6 text-green-400" />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Process