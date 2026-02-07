import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import FullWeather from './FullWeather';
import { X } from 'lucide-react';

const WeatherModal = () => {
    const [weather, setWeather] = useState({ temp: 22, condition: 'Quyoshli', humidity: 45, wind: 12 });
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setWeather(prev => ({ ...prev, temp: Math.floor(Math.random() * 10) + 18 }));
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="px-3 py-2 bg-transparent hover:bg-gray-100 rounded-xl text-green-900 font-bold"
                title="Ob-havo batafsil"
            >
                {weather.temp}°C
            </button>

            {open && createPortal(
                <AnimatePresence>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6"
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="max-w-md w-full"
                        >
                            <div className="flex items-center justify-end mb-4">
                                <button onClick={() => setOpen(false)} className="p-2 bg-white rounded-full shadow">
                                    <X className="w-5 h-5 text-gray-700" />
                                </button>
                            </div>
                            <FullWeather weather={weather} />
                        </motion.div>
                    </motion.div>
                </AnimatePresence>,
                document.body
            )}
        </>
    );
};

export default WeatherModal;
