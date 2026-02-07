import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, LogOut, Calendar, MapPin, TrendingUp,
  CheckCircle2, Leaf
} from 'lucide-react';
import MonthlySalesChart from '../components/MonthlySalesChart';
import WeatherModal from '../components/WeatherModal';
import Content from '../components/Content';
import pomidor from '../assets/Помидор-2-680x454.jpg';
import kartoshka from '../assets/images-1.jpeg'
import bodiring from '../assets/images.jpeg'
import semichki from '../assets/photo_2025-12-18_09-13-19-d2194188.jpg'

const productImages = {
  "Тыквенные семечки": semichki,
  'Pomidor': pomidor,
  'Kartoshka': kartoshka,
  'Bodiring': bodiring
};

const FarmerPage = ({ user, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [showNewContract, setShowNewContract] = useState(false);
  const [showNewProduct, setShowNewProduct] = useState(false);
  const [myProducts, setMyProducts] = useState([
    { id: 1, name: 'Тыквенные семечки', quantity: '5000 dona', area: '4 gektar', nextHarvest: '2024-06-15', price: '25,000 so\'m/dona' },
    { id: 2, name: 'Pomidor', quantity: '5000 kg', area: '4 gektar', nextHarvest: '2024-06-15', price: '2,500 so\'m/kg' },
    { id: 3, name: 'Bodiring', quantity: '8000 kg', area: '6 gektar', nextHarvest: '2024-09-20', price: '3,000 so\'m/kg' },
    { id: 4, name: 'Kartoshka', quantity: '12000 kg', area: '5 gektar', nextHarvest: '2024-08-10', price: '2,400 so\'m/kg' }
  ]);
  const [newProduct, setNewProduct] = useState({
    name: '',
    quantity: '',
    area: '',
    price: '',
    nextHarvest: ''
  });
  const [contracts, setContracts] = useState([
    {
      id: 1,
      buyer: 'Fresh Market LLC',
      product: 'Pomidor',
      quantity: '5000 kg',
      price: '12,500,000 so\'m',
      status: 'active',
      date: '2024-02-01',
      endDate: '2024-06-30',
      advance: '3,000,000 so\'m'
    },
    {
      id: 2,
      buyer: 'Mega Planet',
      product: 'Olma',
      quantity: '8000 kg',
      price: '24,000,000 so\'m',
      status: 'completed',
      date: '2024-01-15',
      endDate: '2024-02-05',
      advance: 'Paid'
    }
  ]);

  const [newContract, setNewContract] = useState({
    product: '',
    quantity: '',
    expectedPrice: '',
    area: '',
    startDate: '',
    endDate: ''
  });

  const handleAddContract = () => {
    if (newContract.product && newContract.quantity && newContract.expectedPrice) {
      const contract = {
        id: contracts.length + 1,
        buyer: 'Pending',
        product: newContract.product,
        quantity: newContract.quantity,
        price: newContract.expectedPrice,
        status: 'pending',
        date: new Date().toISOString().split('T')[0],
        endDate: newContract.endDate,
        advance: 'Pending'
      };
      setContracts([...contracts, contract]);
      setNewContract({
        product: '',
        quantity: '',
        expectedPrice: '',
        area: '',
        startDate: '',
        endDate: ''
      });
      setShowNewContract(false);
    }
  };

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.quantity && newProduct.area && newProduct.price && newProduct.nextHarvest) {
      const product = {
        id: myProducts.length + 1,
        name: newProduct.name,
        quantity: newProduct.quantity,
        area: newProduct.area,
        price: newProduct.price,
        nextHarvest: newProduct.nextHarvest
      };
      setMyProducts([...myProducts, product]);
      setNewProduct({
        name: '',
        quantity: '',
        area: '',
        price: '',
        nextHarvest: ''
      });
      setShowNewProduct(false);
    }
  };

  const statistics = [
    { label: 'Faol Shartnomalar', value: '3', icon: <CheckCircle2 className="w-6 h-6" />, color: 'from-green-500 to-emerald-600' },
    { label: 'Jami Daromad', value: '36,500,000', icon: <TrendingUp className="w-6 h-6" />, color: 'from-blue-500 to-cyan-600' },
    { label: 'Tayyorlangan Maydoni', value: '15 gektar', icon: <MapPin className="w-6 h-6" />, color: 'from-orange-500 to-red-600' },
    { label: 'Yakinda Yetib Keluvchi', value: '2', icon: <Calendar className="w-6 h-6" />, color: 'from-purple-500 to-pink-600' }
  ];

  // Mock monthly sales data (oylik savdo dinamikasi)
  const monthlySales = [1200000, 900000, 1500000, 1800000, 1250000, 2100000, 2400000, 2000000, 1900000, 2300000, 2100000, 2500000];
  const monthlyLabels = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active':
        return 'Faol';
      case 'completed':
        return 'Yakunlangan';
      case 'pending':
        return 'Kutilmoqda';
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-lg shadow-lg border-b border-green-200"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-700 rounded-xl flex items-center justify-center">
                <Leaf className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-green-900">AGROMARKET</h1>
                <p className="text-xs text-green-700 font-semibold">Fermer Paneli</p>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-8">
              <div className="text-right">
                <p className="font-bold text-green-900">{user.name}</p>
                <p className="text-sm text-green-700">{user.company}</p>
              </div>
              <div className="hidden xl:block">
                <WeatherModal />
              </div>
              <button
                onClick={onLogout}
                className="px-4 py-2 bg-red-100 text-red-700 rounded-xl font-semibold hover:bg-red-200 transition-colors flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Chiqish
              </button>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-green-800"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-green-200"
            >
              <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
                <button
                  onClick={onLogout}
                  className="px-4 py-2 bg-red-100 text-red-700 rounded-xl font-semibold flex items-center gap-2 justify-center"
                >
                  <LogOut className="w-4 h-4" />
                  Chiqish
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Main Content */}
      <Content
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        statistics={statistics}
        user={user}
        contracts={contracts}
        myProducts={myProducts}
        onAddContract={handleAddContract}
        onAddProduct={handleAddProduct}
        newContract={newContract}
        setNewContract={setNewContract}
        newProduct={newProduct}
        setNewProduct={setNewProduct}
        getStatusColor={getStatusColor}
        getStatusLabel={getStatusLabel}
        monthlySales={monthlySales}
        monthlyLabels={monthlyLabels}
        productImages={productImages}
        showNewContract={showNewContract}
        setShowNewContract={setShowNewContract}
        showNewProduct={showNewProduct}
        setShowNewProduct={setShowNewProduct}
        MonthlySalesChart={MonthlySalesChart}
      />
    </div>
  );
};

export default FarmerPage;
