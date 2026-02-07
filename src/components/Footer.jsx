import React from 'react'
import Logo from './Logo'
import { Mail, MapPin, Phone } from 'lucide-react'

const Footer = () => {
    return (
        <footer className="bg-green-900 text-white py-16 px-6" id="aloqa">
            <div className="container mx-auto">
                <div className="grid md:grid-cols-4 gap-8 mb-12">
                    <div>
                        <Logo />
                        <p className="text-green-200 mt-4">
                            Qishloq xo'jaligini raqamlashtirish orqali barqaror kelajak quramiz.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-4">Havolalar</h4>
                        <ul className="space-y-2">
                            {['Biz haqimizda', 'Xizmatlar', 'Blog', 'Hamkorlik'].map((item, idx) => (
                                <li key={idx}>
                                    <a href="#" className="text-green-200 hover:text-white transition-colors">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-4">Yordam</h4>
                        <ul className="space-y-2">
                            {['FAQ', 'Qo\'llab-quvvatlash', 'Maxfiylik', 'Shartlar'].map((item, idx) => (
                                <li key={idx}>
                                    <a href="#" className="text-green-200 hover:text-white transition-colors">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-4">Aloqa</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2">
                                <Phone className="w-4 h-4" />
                                <span className="text-green-200">+998 12 345 67 89</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="w-4 h-4" />
                                <span className="text-green-200">info@agromarket.uz</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                <span className="text-green-200">Nukus, O'zbekiston</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-green-800 pt-8 text-center text-green-300">
                    <p>&copy; 2024 Agromarket. Barcha huquqlar himoyalangan.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer