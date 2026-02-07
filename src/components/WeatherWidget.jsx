import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Cloud, CloudRain, Sun } from "lucide-react";

const WeatherWidget = () => {
    const [weather, setWeather] = useState({
        temp: 22,
        condition: 'Quyoshli',
        humidity: 45,
        wind: 12
    });

    useEffect(() => {
        // Simulated weather update
        const interval = setInterval(() => {
            setWeather(prev => ({
                ...prev,
                temp: Math.floor(Math.random() * 10) + 18
            }));
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-amber-50 to-green-50 rounded-2xl p-6 shadow-lg border border-green-200"
        >
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <Sun className="w-8 h-8 text-amber-500" />
                    <div>
                        <h3 className="text-lg font-bold text-green-900">Bugungi Ob-havo</h3>
                        <p className="text-sm text-green-700">Nukus</p>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-4xl font-bold text-green-900">{weather.temp}°C</div>
                    <p className="text-sm text-green-700">{weather.condition}</p>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="flex items-center gap-2">
                    <Cloud className="w-5 h-5 text-green-600" />
                    <div>
                        <p className="text-xs text-green-700">Namlik</p>
                        <p className="font-semibold text-green-900">{weather.humidity}%</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <CloudRain className="w-5 h-5 text-green-600" />
                    <div>
                        <p className="text-xs text-green-700">Shamol</p>
                        <p className="font-semibold text-green-900">{weather.wind} km/s</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default WeatherWidget;