# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# 🌾 AGROMARKET - Raqamli Agrar Ekosistemasi

## 📋 Loyiha Haqida

**Agromarket** - qishloq xo'jaligi sohasidagi barcha ishtirokchilarni yagona raqamli platformada birlashtiradigan zamonaviy web sayt.

### ✨ Asosiy Xususiyatlar

- 🎨 **Zamonaviy Dizayn**: Gradient ranglar, animatsiyalar va professional UI/UX
- 📱 **Responsive**: Barcha qurilmalarda mukammal ishlaydi
- 🌦️ **Ob-havo Widget**: Real-time ob-havo ma'lumotlari
- 🎭 **Animatsiyalar**: Framer Motion yordamida silliq animatsiyalar
- 🎯 **Professional Logo**: Maxsus dizayn qilingan logo

## 🚀 Texnologiyalar

- **React.js** - Frontend framework
- **Tailwind CSS** - Styling
- **Framer Motion** - Animatsiyalar
- **Lucide React** - Ikonlar

## 📦 O'rnatish

```bash
# 1. Loyihani yuklab oling
npx create-react-app agromarket

# 2. Loyiha papkasiga o'ting
cd agromarket

# 3. Kerakli paketlarni o'rnating
npm install framer-motion lucide-react

# 4. Tailwind CSS sozlash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## ⚙️ Konfiguratsiya

### tailwind.config.js
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### src/index.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### src/App.js
```javascript
import AgromarketWebsite from './agromarket';

function App() {
  return <AgromarketWebsite />;
}

export default App;
```

## 🎨 Dizayn Xususiyatlari

### Rang Palitrasi
- **Asosiy**: Green-600 to Emerald-700
- **Aktsent**: Amber-400 to Orange-500
- **Background**: Green-50 to Teal-50

### Logo
Logo 3 qismdan iborat:
1. Gradient yashil fon
2. Oq rang Leaf ikonka
3. Animatsiyali amber nuqta

### Animatsiyalar
- Hero section fade-in
- Hover effects
- Scroll animations
- Weather widget updates
- Floating elements

## 📱 Sahifalar va Qismlar

1. **Navigation** - Sticky header with smooth scroll
2. **Hero Section** - Main landing with stats
3. **Weather Widget** - Real-time weather information
4. **Features** - 4 asosiy xizmat
5. **Benefits** - 3 toifa foydalanuvchilar uchun
6. **Process** - 4 bosqichli jarayon
7. **CTA** - Call-to-action section
8. **Footer** - Aloqa ma'lumotlari

## 🎯 Asosiy Komponentlar

### WeatherWidget
```javascript
- Real-time ob-havo ma'lumotlari
- Temperatura, namlik, shamol tezligi
- Auto-update har 10 soniyada
- Gradient background
```

### Logo Component
```javascript
- Animatsiyali hover effect
- Gradient icon background
- Pulsing indicator
- Responsive sizing
```

## 🌟 Xususiyatlar

### Ob-havo Ma'lumotlari
- ☀️ Temperatura
- 💧 Namlik
- 💨 Shamol tezligi
- 🌤️ Ob-havo holati

### Statistika
- 📉 15-30% hosil yo'qotilishi kamayishi
- ✅ 100% sotish kafolati
- ⏰ 24/7 platforma ishlashi
- 🎯 0% oraliq vositachilar

## 🎨 UI Elementlari

- Gradient buttons
- Animated cards
- Hover effects
- Scroll animations
- Responsive grid layouts
- Custom shadows
- Border animations

## 📝 Ishlatish

```bash
# Loyihani ishga tushirish
npm start

# Production build
npm run build
```

## 🔧 Sozlamalar

### Mobile Menu
- Responsive hamburger menu
- Smooth transitions
- Full-screen overlay

### Smooth Scroll
- Anchor links
- Smooth scroll behavior
- Active section tracking

## 🎓 Qo'shimcha Ma'lumotlar

### Fermerlar uchun:
- 100% sotish kafolati
- Adolatli narxlar
- Yo'qotishlarni kamaytirish
- Rejali ekin ekish

### Xaridorlar uchun:
- Sifatli mahsulot
- Barqaror yetkazib berish
- Oldindan rejalashtirish
- To'g'ridan-to'g'ri aloqa

### Qayta ishlovchilar uchun:
- Doimiy xomashyo manbasi
- Hajm kafolati
- Sifat nazorati
- Logistika qulayligi

## 🚀 Kelajak Rejalari

1. ✅ Backend integratsiya
2. ✅ Real weather API
3. ✅ User authentication
4. ✅ Dashboard
5. ✅ Mobile app
6. ✅ Payment gateway
7. ✅ Analytics dashboard

## 📞 Aloqa

- 📱 Telefon: +998 71 123 45 67
- 📧 Email: info@agromarket.uz
- 📍 Manzil: Toshkent, O'zbekiston

## 📄 Litsenziya

© 2024 Agromarket. Barcha huquqlar himoyalangan.

---

**Made with ❤️ by Senior Frontend Developer**
