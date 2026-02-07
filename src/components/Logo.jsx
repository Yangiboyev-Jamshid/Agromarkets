
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";
// Logo Component
const Logo = () => (
    <motion.a
        className="flex items-center gap-3 cursor-pointer"
        transition={{ type: "spring", stiffness: 400 }}
        href="/"
    >
        <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-700 rounded-xl flex items-center justify-center shadow-lg">
                <Leaf className="w-7 h-7 text-white" />
            </div>
            <motion.div
                className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
            />
        </div>
        <div>
            <h1 className="text-2xl font-black text-green-600 tracking-tight">AGROMARKET</h1>
            <p className="text-xs text-green-700 font-semibold">Sanli Agrar Ekosistemasi</p>
        </div>
    </motion.a>
);

export default Logo;