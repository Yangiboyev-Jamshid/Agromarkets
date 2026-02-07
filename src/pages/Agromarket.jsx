import { Award, BarChart3, CheckCircle2, FileText, Package, Shield, ShoppingCart, Sprout, Target, TrendingUp, Truck } from "lucide-react";
import React, { useState } from "react";
import Footer from "../components/Footer";
import Cta from "../components/CTA";
import Process from "../components/Process";
import Benefits from "../components/Benefits";
import Features from "../components/Features";
import Hero from "../components/Hero";
import Navigation from "../components/Navigation";

const AgromarketWebsite = ({ onShowLogin, currentUser }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    const features = [
        {
            icon: <FileText className="w-8 h-8" />,
            title: "Fyuchers Shartnomalar",
            description: "Kelajakdagi hosil uchun oldindan kelishuv. Fermerga sotish kafolati, xaridorga rejalashtirish imkoniyati.",
            color: "from-blue-500 to-cyan-600"
        },
        {
            icon: <BarChart3 className="w-8 h-8" />,
            title: "Real-Time Analitika",
            description: "Bozor tahlillari, talab prognozlari va narx dinamikasi haqida to'liq ma'lumot.",
            color: "from-purple-500 to-pink-600"
        },
        {
            icon: <Truck className="w-8 h-8" />,
            title: "Logistika Integratsiya",
            description: "Yetkazib berish zanjiriga to'liq nazorat. Transport va saqlash xizmatlari.",
            color: "from-orange-500 to-red-600"
        },
        {
            icon: <Shield className="w-8 h-8" />,
            title: "Xavfsiz To'lovlar",
            description: "Shaffof elektron to'lov tizimi. Har bir bitim kafolatlangan va himoyalangan.",
            color: "from-green-500 to-emerald-600"
        }
    ];

    const benefits = [
        {
            icon: <Sprout />,
            title: "Fermerlar uchun",
            points: [
                "100% sotish kafolati",
                "Adolatli narxlar",
                "Yo'qotishlarni kamaytirish",
                "Rejali ekin ekish"
            ]
        },
        {
            icon: <ShoppingCart />,
            title: "Xaridorlar uchun",
            points: [
                "Sifatli mahsulot",
                "Barqaror yetkazib berish",
                "Oldindan rejalashtirish",
                "To'g'ridan-to'g'ri aloqa"
            ]
        },
        {
            icon: <Package />,
            title: "Qayta ishlovchilar uchun",
            points: [
                "Doimiy xomashyo manbasi",
                "Hajm kafolati",
                "Sifat nazorati",
                "Logistika qulayligi"
            ]
        }
    ];

    const stats = [
        { value: "15-30%", label: "Hosil yo'qotilishi kamayadi", icon: <TrendingUp /> },
        { value: "100%", label: "Sotish kafolati", icon: <CheckCircle2 /> },
        { value: "24/7", label: "Platforma ishlaydi", icon: <Award /> },
        { value: "0%", label: "Oraliq vositachilar", icon: <Target /> }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 font-sans overflow-x-hidden">
            {/* Navigation */}
            <Navigation isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} onShowLogin={onShowLogin} currentUser={currentUser} />
            {/* Hero Section */}
            <Hero onShowLogin={onShowLogin} stats={stats} />
            {/* Features Section */}
            <Features features={features} />
            {/* Benefits Section */}
            <Benefits benefits={benefits} />
            {/* Process Section */}
            <Process />
            {/* CTA Section */}
            <Cta />
            {/* Footer */}
            <Footer />
        </div>
    );
};

export default AgromarketWebsite;