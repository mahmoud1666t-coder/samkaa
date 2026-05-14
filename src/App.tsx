import React from 'react';
import { 
  Home, 
  ShoppingCart, 
  Settings2, 
  User, 
  Menu, 
  Search, 
  ArrowRight,
  Trash2,
  Plus,
  Minus,
  CheckCircle2,
  Info,
  Heart,
  CreditCard,
  Wallet as WalletIcon,
  Search as SearchIcon,
  Play,
  Settings,
  Bell,
  MapPin,
  LogOut,
  Verified,
  Headphones as HeadphonesIcon,
  Star,
  ChevronLeft,
  Lock,
  GitCompare,
  X,
  LayoutDashboard,
  Package,
  Download,
  Clock,
  TrendingUp,
  BarChart3,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Screen = 'home' | 'store' | 'cart' | 'details' | 'checkout' | 'profile' | 'compare' | 'orders' | 'dashboard';

interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  category: string;
  image: string;
  suitability?: string;
  rating?: number;
  reviews?: number;
  specs?: Record<string, string>;
  description?: string;
}

// --- Mock Data ---
const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'نظام عادم تيتانيوم برو-سيريز',
    price: 4850,
    oldPrice: 5200,
    category: 'نظام العادم',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-mi34xviszWjB4lXOIIV2-Gg5imrefY6eIXTX4TQ6AKs85c0GtZzwfIYqN47AGG5aBTYxugDBbKdsKLoKHowqmLw332rYqLdVAl368Y7J7tnwzKIlKQDz4pWoXTrtR4ohkeVcjb1uH4w8tU4pB9EQFpnn8Nh3abGoh6s71na_RfHUypIyH1MTlWg9lhlWODOkSOepBp5mnWrwFN62ICieHezrwRKT3nbpVCoizS4RKd3VwP1xaQgrrRgEXBgIpY2idQApPspSXLY',
    suitability: 'بي إم دبليو S1000RR (2020-2024)',
    rating: 4.8,
    reviews: 48,
    description: 'نظام عادم كامل مصمم خصيصاً للمتسابقين المحترفين، يقلل الوزن بنسبة 40٪ ويزيد من قوة المحرك بفعالية قصوى.',
    specs: {
      'المادة': 'تيتانيوم درجة أولى / كربون فايبر',
      'الوزن': '3.2 كجم (خفيف الوزن)',
      'زيادة القوة': '+8.5 حصان',
      'مستوى الصوت': '105 ديسيبل (بدون كاتم)',
      'نوع النظام': 'نظام كامل (4-2-1)'
    }
  },
  {
    id: '2',
    name: 'طقم بستم رياضي (Piston Kit)',
    price: 850,
    category: 'المحركات',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUSGE8I_B2KNI4BvNnPAUbsulnLKfCUYeydaI0w4r2KQkpwE1RzYdYesS32nnGvgMr8T_wZJyIKgGz4o8RHJx_ZVJ1euNkrQLpZqMH72WUGSZCLs1chXN4YSJWze-oVKxQiosUXV9ZY2YI58l8Tcq0wRc-ljgjGibN28-_7EcYowGTu1i5v_-rmjG95B2vpicjJEkPc_xNkhCm1sgfia0agdwvvOnTJrJAFgqtZ5XdSesMlUK9-dR8-V2HKz_LZkdiDwGOlp3fLAU',
    rating: 4.8,
    suitability: 'ياماها • سلسلة R1',
    specs: {
      'المادة': 'سبيكة ألومنيوم معالجة',
      'القطر': '79 ملم',
      'نوع الحلقات': 'ستيل معالج',
      'الضغط': '13.5:1',
      'الوزن': '180 جرام'
    }
  },
  {
    id: '3',
    name: 'عمود كرنك معزز (Crankshaft)',
    price: 1420,
    category: 'المحركات',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaQhnc-YF5xrSVy5xxovPHtmVBs7B3eoyrzkse9DOqhcgZD-vrQfFtgcyw3ryRvthfv37OoP-A6CplcNYDXOCeTKVJCB7rOPKAP2p08KFf35bzKDFKfUygetagATfPdXMMokP-uP2zCqmeD5_cII5ibaULsnc6MKZTz5Zo6jcYnkpQNjureQfz87vpsC5wXgBCA0H_uPZpABNExFnvM4NIhM4mERpSuDiwxIrlIVxvqtrSgwYBNUVWEhYQtXDTCWkQtQW7E9u8BFo',
    rating: 4.9,
    suitability: 'هوندا • CBR1000RR',
    specs: {
      'المادة': 'فولاذ مشكل 4340',
      'التوازن': 'ديناميكي محوسب',
      'الوزن': '8.4 كجم',
      'زيادة العزم': '+4.2 نيوتن متر',
      'الحد الأقصى للدوران': '16,000 دورة'
    }
  },
  {
    id: '4',
    name: 'بيستون بريمبو عالي الأداء',
    price: 450,
    oldPrice: 520,
    category: 'المحركات',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpquukOZj4bNDkh9pOTX9DP6XNq1Qd9HDzECmhFuOMPx8MOeuRYAU6ev25LsRpZcalF0O9tj2leThLQ4orgHIeKGMH1eg3fb1MZRBFJmZ3t17Hm6HJnGvsRSuAWUkOlxaPX01x151skwzhavGqSufNz-nlze9DbI3fb6oRg0f3b-REYWG_iUy455OemihOUoQKUBxEKAQyut3MWieFOavBZLULqtuRcPbawKfJC2qp8WgfTClyFZHqImLmD8o0JVb0IpuW2gNSA5A',
    suitability: 'متوافق مع دراجتك'
  }
];

const CART_ITEMS = [
  { ...PRODUCTS[0], quantity: 1 },
  { 
    id: 'c2', 
    name: 'فحمات فراملك سيراميك', 
    price: 450, 
    quantity: 2, 
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnw7TJUbTUzxfrxbitbtppWS4ggc7_UhiJGZI_Yy69NMeiZR4wlyoBw8XsYvmO936usPQRXVOUdPBOipwGW023Tal7X399jIGfqFB6UJOhNplnSsGTZLMETgA3O-PdDhS7jEH9z5PKfmBjvSAVFEqX4fgi3rnUp3_AUnY-eP3FjvDthkCov3mYQYio6r5tfKNOsJUgxT3tbu8xoc0YKYyq19GFN-efXL5gDq7AU2mzhw84LexT44Cl79hmq8uaNk8zOC0x24EZpKA', 
    suitability: 'جميع الفئات الرياضية' 
  }
];

const CATEGORIES = [
  { name: 'الإطارات', icon: <Settings2 size={24} />, count: '80+ موديل' },
  { name: 'المحرك', icon: <Play size={24} />, count: '150+ قطعة', active: true },
  { name: 'الإكسسوارات', icon: <Heart size={24} />, count: '300+ منتج' },
  { name: 'الإلكترونيات', icon: <Settings2 size={24} />, count: '200+ مكون' }
];

// --- Sub-components ---

const TopBar = ({ title, onMenuClick, onCartClick, showBack, onBack }: { title?: string, onMenuClick: () => void, onCartClick: () => void, showBack?: boolean, onBack?: () => void }) => (
  <header className="bg-surface sticky top-0 z-50 h-16 flex flex-row-reverse justify-between items-center px-4 md:px-12 w-full border-b border-outline-variant">
    <div className="flex items-center gap-4">
      <button onClick={onCartClick} className="active:scale-95 duration-150 hover:bg-surface-container-high p-2 rounded-full transition-colors">
        <ShoppingCart className="text-primary-container" size={24} />
      </button>
      <button onClick={onMenuClick} className="active:scale-95 duration-150 hover:bg-surface-container-high p-2 rounded-full transition-colors">
        <Menu className="text-primary-container" size={24} />
      </button>
    </div>
    
    <div className="flex items-center gap-4">
      {showBack && (
        <button onClick={onBack} className="p-2 hover:bg-surface-container-high rounded-full transition-colors">
          <ArrowRight className="text-on-surface" size={24} />
        </button>
      )}
      <div className={`font-headline text-2xl font-bold tracking-tighter text-primary-container ${!title ? 'absolute left-1/2 -translate-x-1/2' : ''}`}>
        Samkaa
      </div>
      {title && <h1 className="font-headline text-lg font-bold text-on-surface mr-2">{title}</h1>}
    </div>
  </header>
);

const BottomNav = ({ activeTab, onTabClick }: { activeTab: Screen, onTabClick: (s: Screen) => void }) => (
  <nav className="fixed bottom-0 left-0 w-full z-50 flex flex-row-reverse justify-around items-center px-4 py-2 bg-surface-container border-t border-outline-variant shadow-lg md:hidden">
    <button onClick={() => onTabClick('home')} className={`flex flex-col items-center justify-center px-4 py-1 transition-colors ${activeTab === 'home' ? 'text-primary-container' : 'text-on-surface-variant'}`}>
      <Home size={24} />
      <span className="font-headline text-[10px] mt-1">الرئيسية</span>
    </button>
    <button onClick={() => onTabClick('store')} className={`flex flex-col items-center justify-center px-4 py-1 transition-colors ${activeTab === 'store' ? 'text-primary-container' : 'text-on-surface-variant'}`}>
      <Settings2 size={24} />
      <span className="font-headline text-[10px] mt-1">المتجر</span>
    </button>
    <button onClick={() => onTabClick('cart')} className={`flex flex-col items-center justify-center px-4 py-1 transition-colors ${activeTab === 'cart' ? 'bg-secondary-container rounded-xl scale-110 text-primary-container' : 'text-on-surface-variant'}`}>
      <ShoppingCart size={24} />
      <span className="font-headline text-[10px] mt-1">السلة</span>
    </button>
    <button onClick={() => onTabClick('profile')} className={`flex flex-col items-center justify-center px-4 py-1 transition-colors ${activeTab === 'profile' ? 'text-primary-container' : 'text-on-surface-variant'}`}>
      <User size={24} />
      <span className="font-headline text-[10px] mt-1">حسابي</span>
    </button>
  </nav>
);

const OrdersScreen = ({ onNavigate }: { onNavigate: (s: Screen) => void }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-32 px-4 mt-8">
    <header className="mb-8">
      <h2 className="font-headline text-3xl font-bold mb-2">طلباتي</h2>
      <p className="text-on-surface-variant">تتبع حالة طلباتك ومشترياتك السابقة</p>
    </header>

    <div className="space-y-6">
      {[
        { 
          id: 'ORD-98421', 
          date: '12 مايو 2024', 
          items: 1, 
          total: '4,850', 
          status: 'تم التوصيل', 
          statusKey: 'delivered',
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-mi34xviszWjB4lXOIIV2-Gg5imrefY6eIXTX4TQ6AKs85c0GtZzwfIYqN47AGG5aBTYxugDBbKdsKLoKHowqmLw332rYqLdVAl368Y7J7tnwzKIlKQDz4pWoXTrtR4ohkeVcjb1uH4w8tU4pB9EQFpnn8Nh3abGoh6s71na_RfHUypIyH1MTlWg9lhlWODOkSOepBp5mnWrwFN62ICieHezrwRKT3nbpVCoizS4RKd3VwP1xaQgrrRgEXBgIpY2idQApPspSXLY'
        },
        { 
          id: 'ORD-98405', 
          date: '08 مايو 2024', 
          items: 2, 
          total: '350', 
          status: 'قيد الشحن', 
          statusKey: 'shipping',
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMvblzCUDiadXJ081yQ3mDcGNZZlec2H72RISy-pAmRjhh5cAg95s-Zu4UUvH-zMUhaZMLFioPf8QVVfqxEEtvKWq7cAIcsbiB3CM_OVZKLGW7OrGEsJTGABdT4r2JwwgL4XslNY0ggOkQMlwHJrTNK7Fz0fRSx6FzRTPkh2lm6LdykOn5_1OR9zLlq5rdAfmEkClk-n_8cx2o6WtqaXqpZ3EAkvYMGLEcnYEEj4n-gw4vAczpEsUXgqulCVio_oSdqOKytsKF810'
        },
        { 
          id: 'ORD-98382', 
          date: '25 أبريل 2024', 
          items: 4, 
          total: '1,200', 
          status: 'ملغي', 
          statusKey: 'cancelled',
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpquukOZj4bNDkh9pOTX9DP6XNq1Qd9HDzECmhFuOMPx8MOeuRYAU6ev25LsRpZcalF0O9tj2leThLQ4orgHIeKGMH1eg3fb1MZRBFJmZ3t17Hm6HJnGvsRSuAWUkOlxaPX01x151skwzhavGqSufNz-nlze9DbI3fb6oRg0f3b-REYWG_iUy455OemihOUoQKUBxEKAQyut3MWieFOavBZLULqtuRcPbawKfJC2qp8WgfTClyFZHqImLmD8o0JVb0IpuW2gNSA5A'
        }
      ].map(order => (
        <div key={order.id} className="bg-surface-container-low border border-outline-variant rounded-2xl overflow-hidden metallic-stroke">
          <div className="p-4 flex gap-4">
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-container-high flex-shrink-0">
              <img src={order.image} alt="order item" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold text-outline uppercase">{order.id}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  order.statusKey === 'delivered' ? 'bg-green-500/10 text-green-400' :
                  order.statusKey === 'shipping' ? 'bg-blue-500/10 text-blue-400' :
                  'bg-error/10 text-error'
                }`}>{order.status}</span>
              </div>
              <h4 className="font-headline font-bold text-sm mt-1">{order.date}</h4>
              <p className="text-[10px] text-on-surface-variant mt-1">{order.items} منتجات • الإجمالي: {order.total} ر.س</p>
            </div>
          </div>
          <div className="bg-surface-container-high/50 p-3 flex justify-between items-center border-t border-outline-variant">
            <button className="text-primary-container text-[10px] font-bold hover:underline">عرض التفاصيل</button>
            {order.statusKey === 'delivered' && (
              <button className="bg-primary-container text-white px-4 py-1.5 rounded-lg text-[10px] font-bold hover:brightness-110 active:scale-95 transition-all">إعادة طلب</button>
            )}
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

const DashboardScreen = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-32 px-4 mt-8">
    <header className="mb-8">
      <h2 className="font-headline text-3xl font-bold mb-2">لوحة التحكم</h2>
      <p className="text-on-surface-variant">نظرة عامة على نشاطك وأداء دراجتك</p>
    </header>

    <div className="grid grid-cols-2 gap-4">
       <div className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant metallic-stroke">
          <TrendingUp className="text-primary-container mb-4" size={24} />
          <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">إجمالي الإنفاق</p>
          <p className="font-headline text-2xl font-bold mt-1">12,450 <span className="text-sm">ر.س</span></p>
       </div>
       <div className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant metallic-stroke">
          <Star className="text-yellow-400 mb-4" size={24} fill="currentColor" />
          <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">نقاط Samkaa</p>
          <p className="font-headline text-2xl font-bold mt-1">850 <span className="text-sm">نقطة</span></p>
       </div>
    </div>

    <section className="mt-8 bg-surface-container-high rounded-3xl p-6 metallic-stroke">
       <div className="flex justify-between items-center mb-6">
          <h3 className="font-headline font-bold">إحصائيات الصيانة</h3>
          <BarChart3 size={20} className="text-on-surface-variant" />
       </div>
       <div className="space-y-6">
          <div>
             <div className="flex justify-between text-[10px] font-bold mb-2">
                <span>استهلاك الإطارات</span>
                <span className="text-primary-container">65%</span>
             </div>
             <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-primary-container w-[65%]" />
             </div>
          </div>
          <div>
             <div className="flex justify-between text-[10px] font-bold mb-2">
                <span>زيت المحرك</span>
                <span className="text-green-400">80%</span>
             </div>
             <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-green-500 w-[80%]" />
             </div>
          </div>
          <div>
             <div className="flex justify-between text-[10px] font-bold mb-2">
                <span>عمر البطارية</span>
                <span className="text-yellow-400">40%</span>
             </div>
             <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-yellow-500 w-[40%]" />
             </div>
          </div>
       </div>
    </section>

    <section className="mt-8">
       <h3 className="font-headline text-xl font-bold mb-4">التذكيرات القادمة</h3>
       <div className="bg-surface-container-low border border-outline-variant rounded-2xl p-4 flex gap-4 items-center">
          <div className="bg-primary-container/10 p-3 rounded-xl text-primary-container">
             <Calendar size={24} />
          </div>
          <div>
             <p className="font-bold text-sm">فحص المحرك الدوري</p>
             <p className="text-[10px] text-on-surface-variant">بعد 15 يوم • الخميس 30 مايو</p>
          </div>
       </div>
    </section>
  </motion.div>
);

const HomeScreen = ({ onNavigate }: { onNavigate: (s: Screen) => void }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-24">
    <div className="px-4 mt-6">
      <div className="relative">
        <input 
          type="text" 
          placeholder="ابحث عن قطع الغيار، الموديلات، أو العلامات التجارية..."
          className="w-full bg-surface-container border border-outline-variant rounded-xl p-4 pr-12 text-on-surface focus:outline-none focus:ring-1 focus:ring-primary-container font-headline text-sm"
        />
        <SearchIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
      </div>
    </div>

    {/* Hero Banner */}
    <div className="px-4 mt-6">
      <div className="relative h-64 rounded-2xl overflow-hidden shadow-2xl">
        <img 
          src="https://images.unsplash.com/photo-1558981403-c5f91cbba527?q=80&w=2070&auto=format&fit=crop" 
          alt="Banner" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/40 to-transparent flex flex-col justify-center p-8 text-right">
          <span className="bg-primary-container text-white px-3 py-1 rounded-full text-[10px] font-bold w-fit mb-4">عرض لفترة محدودة</span>
          <h2 className="font-headline text-3xl font-bold mb-2">تخفيضات معدات الصيف الحارة</h2>
          <p className="text-on-surface-variant text-sm mb-6 max-w-[200px]">احصل على خصم يصل إلى 40٪ على الخوذات، القفازات، ومعدات الحماية الفاخرة.</p>
          <button 
            onClick={() => onNavigate('store')}
            className="bg-primary-container text-white py-3 px-8 rounded-xl font-bold flex items-center justify-center gap-2 w-fit hover:brightness-110 active:scale-95 transition-all"
          >
            <span>تسوق الآن</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>

    {/* Categories */}
    <section className="mt-10 px-4">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-headline text-xl font-bold">التصنيفات الفنية</h3>
        <button onClick={() => onNavigate('store')} className="text-primary-container text-sm font-bold">عرض الكل</button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {CATEGORIES.map((cat, i) => (
          <div key={i} className="bg-surface-container-low p-6 rounded-2xl metallic-stroke flex flex-col items-center justify-center group cursor-pointer hover:bg-surface-container-high transition-colors">
            <div className="bg-surface-container-highest p-4 rounded-2xl mb-4 text-primary-container group-hover:scale-110 transition-transform">
              {cat.icon}
            </div>
            <span className="font-headline text-lg font-bold">{cat.name}</span>
            <span className="text-on-surface-variant text-[10px] mt-1">{cat.count}</span>
          </div>
        ))}
      </div>
    </section>

    {/* Featured Items */}
    <section className="mt-10 px-4">
      <h3 className="font-headline text-xl font-bold mb-6">قطع مميزة بدقة عالية</h3>
      <div className="space-y-4">
        {PRODUCTS.slice(3, 4).map(product => (
          <div key={product.id} className="bg-surface-container-low p-4 rounded-2xl metallic-stroke overflow-hidden cursor-pointer" onClick={() => onNavigate('details')}>
            <div className="relative h-64 bg-black rounded-xl overflow-hidden mb-4">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-2 border border-outline-variant">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-bold">متوافق مع دراجتك</span>
              </div>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <h4 className="font-headline text-lg font-bold mb-1">{product.name}</h4>
                <p className="text-on-surface-variant text-[10px]">الكود: BRM-992-XP</p>
              </div>
              <div className="text-left">
                <p className="text-primary-container font-headline text-xl font-bold">{product.price} ر.س</p>
                {product.oldPrice && <p className="text-on-surface-variant text-sm line-through">{product.oldPrice} ر.س</p>}
              </div>
            </div>
          </div>
        ))}
        {/* Simple list items */}
        <div className="bg-surface-container-low p-4 rounded-2xl metallic-stroke flex gap-4 items-center cursor-pointer" onClick={() => onNavigate('details')}>
          <div className="w-20 h-20 rounded-xl overflow-hidden bg-surface-container-high">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMvblzCUDiadXJ081yQ3mDcGNZZlec2H72RISy-pAmRjhh5cAg95s-Zu4UUvH-zMUhaZMLFioPf8QVVfqxEEtvKWq7cAIcsbiB3CM_OVZKLGW7OrGEsJTGABdT4r2JwwgL4XslNY0ggOkQMlwHJrTNK7Fz0fRSx6FzRTPkh2lm6LdykOn5_1OR9zLlq5rdAfmEkClk-n_8cx2o6WtqaXqpZ3EAkvYMGLEcnYEEj4n-gw4vAczpEsUXgqulCVio_oSdqOKytsKF810" alt="part" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <h4 className="font-headline text-sm font-bold">شمعات احتراق ليزر إيريديوم</h4>
            <p className="text-primary-container font-bold mt-1">85 ر.س</p>
          </div>
        </div>
      </div>
    </section>
  </motion.div>
);

const StoreScreen = ({ onNavigate, onToggleCompare, compareIds }: { onNavigate: (s: Screen) => void, onToggleCompare: (p: Product) => void, compareIds: string[] }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-24">
    <div className="px-4 mt-8 flex justify-between items-end mb-8">
      <div>
        <h2 className="font-headline text-4xl font-bold">المحركات</h2>
        <p className="text-on-surface-variant text-sm mt-1">تم عرض 12 من أصل 48 قطعة غيار</p>
      </div>
      <div className="bg-surface-container border border-outline-variant p-3 rounded-xl flex items-center gap-2">
        <span className="text-xs font-bold">الفلاتر</span>
        <Menu size={18} />
      </div>
    </div>

    <div className="grid grid-cols-1 gap-6 px-4">
      {PRODUCTS.slice(0, 3).map(product => {
        const isComparing = compareIds.includes(product.id);
        return (
          <article key={product.id} className="bg-surface-container-low rounded-2xl border border-outline-variant overflow-hidden group hover:border-primary-container transition-all">
            <div className="aspect-video relative overflow-hidden cursor-pointer" onClick={() => onNavigate('details')}>
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-outline-variant flex items-center gap-1">
                <Star size={14} className="fill-primary text-primary" />
                <span className="font-headline text-xs font-bold text-on-surface">{product.rating}</span>
              </div>
              
              {/* Compare Toggle */}
              <button 
                onClick={(e) => { e.stopPropagation(); onToggleCompare(product); }}
                className={`absolute top-4 right-4 p-2 rounded-xl border backdrop-blur-md transition-all ${isComparing ? 'bg-primary-container text-white border-primary-container' : 'bg-black/40 text-on-surface border-outline-variant hover:bg-black/60'}`}
              >
                <GitCompare size={18} />
              </button>
            </div>
            <div className="p-6">
              <div onClick={() => onNavigate('details')} className="cursor-pointer">
                <h3 className="font-headline text-lg font-bold mb-1">{product.name}</h3>
                <p className="text-on-surface-variant text-[10px] uppercase tracking-wider mb-6">{product.suitability}</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-primary-container font-headline text-2xl font-bold">{product.price} ر.س</span>
                <button className="bg-primary-container text-white p-3 rounded-xl hover:brightness-110 active:scale-95 transition-all">
                  <ShoppingCart size={20} />
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  </motion.div>
);

const CartScreen = ({ onNavigate }: { onNavigate: (s: Screen) => void }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-32 px-4">
    <header className="mt-8 mb-8">
      <h2 className="font-headline text-3xl font-bold mb-2">سلة التسوق</h2>
      <p className="text-on-surface-variant">لديك 3 قطع في سلة مشترياتك</p>
    </header>

    <div className="space-y-4">
      {CART_ITEMS.map((item, i) => (
        <div key={i} className="bg-surface-container-low p-4 rounded-2xl metallic-stroke flex gap-4">
          <div className="w-24 h-24 bg-surface-container-highest rounded-xl overflow-hidden flex-shrink-0">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex-grow flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-headline text-lg font-bold leading-tight">{item.name}</h3>
                <p className="text-[10px] text-outline mt-1">متوافق مع: {item.suitability}</p>
              </div>
              <button className="text-error p-1 hover:bg-error/10 rounded-full transition-colors">
                <Trash2 size={20} />
              </button>
            </div>
            <div className="flex justify-between items-end mt-2">
              <div className="flex items-center gap-4 bg-surface-container-high rounded-full px-4 py-1 metallic-stroke">
                <button className="text-primary-container"><Minus size={16} /></button>
                <span className="font-headline font-bold">{item.quantity}</span>
                <button className="text-primary-container"><Plus size={16} /></button>
              </div>
              <span className="text-primary-container font-headline text-lg font-bold">{item.price} ر.س</span>
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Summary */}
    <div className="mt-12 bg-surface-container-high p-8 rounded-3xl metallic-stroke space-y-6">
      <h3 className="font-headline text-xl font-bold border-b border-outline-variant pb-4">ملخص الطلب</h3>
      <div className="space-y-4 font-headline">
        <div className="flex justify-between text-on-surface-variant">
          <span>المجموع الفرعي</span>
          <span className="text-on-surface">1,650 ر.س</span>
        </div>
        <div className="flex justify-between text-on-surface-variant">
          <span>ضريبة القيمة المضافة (15%)</span>
          <span className="text-on-surface">247.5 ر.س</span>
        </div>
        <div className="flex justify-between text-on-surface-variant">
          <span>الشحن</span>
          <span className="text-green-400">مجاني</span>
        </div>
        <div className="border-t border-outline-variant pt-6 flex justify-between items-center">
          <span className="text-2xl font-bold">الإجمالي</span>
          <span className="text-3xl font-bold text-primary-container">1,897.5 ر.س</span>
        </div>
      </div>
      <button 
        onClick={() => onNavigate('checkout')}
        className="w-full bg-primary-container text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:brightness-110 active:scale-95 transition-all shadow-xl shadow-primary-container/20"
      >
        <WalletIcon size={24} />
        <span className="text-xl">إتمام عملية الشراء</span>
      </button>
      <div className="flex items-center gap-3 text-on-surface-variant">
        <Verified size={20} />
        <p className="text-[10px]">جميع الأجزاء أصلية 100% ومضمونة فنياً من Samkaa.</p>
      </div>
    </div>
  </motion.div>
);

const ProductDetailScreen = ({ onNavigate }: { onNavigate: (s: Screen) => void }) => {
  const product = PRODUCTS[0];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-32 px-4 mt-6">
      <div className="relative aspect-video rounded-3xl overflow-hidden border border-outline-variant mb-6 shadow-2xl">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-outline-variant text-[10px]">
          1 / 4
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[1, 2, 3, 4].map(idx => (
          <div key={idx} className={`aspect-square rounded-xl overflow-hidden border ${idx === 1 ? 'border-primary-container' : 'border-outline-variant'}`}>
            <img src={product.image} alt="thumb" className={`w-full h-full object-cover ${idx !== 1 ? 'opacity-50' : ''}`} />
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="bg-surface-container-high text-primary-container px-3 py-1 rounded-full border border-primary-container/30 text-[10px] font-bold">أداء عالي</span>
          <div className="flex items-center text-primary-container gap-1">
             <Star size={14} className="fill-primary text-primary" />
             <span className="text-on-surface-variant text-[10px]">(48 مراجعة)</span>
          </div>
        </div>
        
        <h1 className="font-headline text-3xl font-bold leading-tight">{product.name}</h1>
        <p className="text-on-surface-variant leading-relaxed">{product.description}</p>
        
        <div className="flex items-end gap-3 text-headline">
          <span className="text-4xl font-bold text-primary-container">4,850 ر.س</span>
          <span className="text-on-surface-variant line-through mb-1">5,200 ر.س</span>
        </div>

        {/* Compatibility */}
        <div className="bg-surface-container-low border border-outline-variant p-5 rounded-2xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-primary-container/10 p-3 rounded-xl">
              <CheckCircle2 className="text-primary-container" size={24} />
            </div>
            <div>
              <p className="text-[10px] font-bold">متوافق مع دراجتك</p>
              <p className="text-on-surface-variant text-sm">BMW S1000RR (2020-2024)</p>
            </div>
          </div>
          <Info className="text-on-surface-variant" size={20} />
        </div>

        {/* Specs Table */}
        <div className="space-y-4">
          <h3 className="font-headline text-xl font-bold">المواصفات الفنية</h3>
          <div className="rounded-2xl border border-outline-variant overflow-hidden divide-y divide-outline-variant">
            {Object.entries(product.specs || {}).map(([key, val], i) => (
              <div key={i} className={`flex justify-between p-4 ${i % 2 === 0 ? 'bg-surface-container-low' : 'bg-surface-container'}`}>
                <span className="text-on-surface-variant text-sm">{key}</span>
                <span className="font-bold text-sm">{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 pt-4">
          <button 
            onClick={() => onNavigate('cart')}
            className="flex-1 bg-primary-container text-white h-16 rounded-2xl font-bold flex items-center justify-center gap-3 hover:brightness-110 active:scale-95 transition-all shadow-xl"
          >
            <ShoppingCart size={24} />
            <span className="text-lg">أضف إلى السلة</span>
          </button>
          <button className="w-16 h-16 border-2 border-outline-variant rounded-2xl flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors">
            <Heart size={28} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const CheckoutScreen = ({ onNavigate }: { onNavigate: (s: Screen) => void }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-32 px-4 mt-8">
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-headline text-2xl font-bold flex items-center gap-2">
          <MapPin className="text-primary-container" size={24} />
          عنوان الشحن
        </h2>
        <button className="text-primary-container font-bold text-sm">تعديل</button>
      </div>
      <div className="bg-surface-container-low p-6 rounded-2xl metallic-stroke border-primary-container/40">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-bold mb-1">أحمد محمد</p>
            <p className="text-on-surface-variant text-sm">حي النرجس، شارع الملك فهد</p>
            <p className="text-on-surface-variant text-sm">الرياض، 12345، المملكة العربية السعودية</p>
            <div className="flex items-center gap-2 mt-4 text-on-surface-variant text-sm">
              <LogOut size={16} className="rotate-180" />
              <span>+966 50 123 4567</span>
            </div>
          </div>
          <CheckCircle2 className="text-primary-container fill-primary-container text-white" size={24} />
        </div>
      </div>
    </section>

    <section className="mt-12 space-y-6">
      <h2 className="font-headline text-2xl font-bold flex items-center gap-2">
        <CreditCard className="text-primary-container" size={24} />
        طريقة الدفع
      </h2>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-surface-container border-2 border-primary-container p-4 rounded-2xl flex flex-col items-center gap-2">
          <WalletIcon size={24} />
          <span className="text-[10px] font-bold">Apple Pay</span>
        </div>
        <div className="bg-surface-container border border-outline-variant p-4 rounded-2xl flex flex-col items-center gap-2 opacity-50">
          <CreditCard size={24} />
          <span className="text-[10px] font-bold">بطاقة ائتمان</span>
        </div>
        <div className="bg-surface-container border border-outline-variant p-4 rounded-2xl flex flex-col items-center gap-2 opacity-50">
          <WalletIcon size={24} />
          <span className="text-[10px] font-bold">STC Pay</span>
        </div>
      </div>

      <div className="bg-surface-container-low p-6 rounded-2xl metallic-stroke space-y-4">
        <div className="relative">
          <input type="text" placeholder="**** **** **** 4452" className="w-full bg-surface border border-outline-variant rounded-xl p-4 pr-12 text-on-surface" />
          <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <input type="text" placeholder="MM/YY" className="bg-surface border border-outline-variant rounded-xl p-4 text-on-surface" />
          <input type="text" placeholder="CVV" className="bg-surface border border-outline-variant rounded-xl p-4 text-on-surface" />
        </div>
      </div>
    </section>

    <div className="mt-12 bg-surface-container-high p-8 rounded-3xl metallic-stroke space-y-6">
      <h3 className="font-headline text-xl font-bold border-b border-outline-variant pb-4">تفاصيل الفاتورة</h3>
      <div className="space-y-4 font-headline">
        <div className="flex justify-between text-on-surface-variant">
          <span>المجموع الكلي</span>
          <span className="text-3xl font-bold text-primary-container">904.75 ر.س</span>
        </div>
      </div>
      <button 
        className="w-full bg-primary-container text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:brightness-110 active:scale-95 transition-all shadow-xl"
      >
        <Lock size={20} />
        <span className="text-xl">تأكيد الدفع</span>
      </button>
      <p className="text-center text-[10px] text-on-surface-variant">عملية دفع آمنة ومشفرة 100%</p>
    </div>
  </motion.div>
);

const ProfileScreen = ({ onNavigate }: { onNavigate: (s: Screen) => void }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-32 px-4 mt-12">
    <div className="flex flex-col items-center text-center">
      <div className="relative mb-4">
        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-primary-container p-1 bg-surface">
          <img 
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop" 
            alt="Profile" 
            className="w-full h-full object-cover rounded-full" 
          />
        </div>
        <button className="absolute bottom-0 left-0 bg-primary-container p-2 rounded-full border-2 border-surface">
          <Settings size={14} className="text-white" />
        </button>
      </div>
      <h2 className="font-headline text-2xl font-bold">أحمد منصور</h2>
      <p className="text-on-surface-variant text-sm mt-1">عضو مميز منذ ٢٠٢٢</p>
    </div>

    {/* Installation UI */}
    <section className="mt-10">
      <div className="bg-primary-container/10 border border-primary-container/30 p-6 rounded-3xl metallic-stroke flex flex-col items-center text-center">
        <Download className="text-primary-container mb-4" size={32} />
        <h3 className="font-headline text-xl font-bold mb-2">ثبّت تطبيق Samkaa</h3>
        <p className="text-on-surface-variant text-sm mb-6">احصل على وصول أسرع، تنبيهات فورية، وتصفح سلس لقطع الغيار بدون متصفح.</p>
        <button className="w-full bg-primary-container text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-primary-container/20">
          <Download size={20} />
          <span>تثبيت التطبيق</span>
        </button>
        <div className="mt-4 space-y-2 text-right w-full">
           <p className="text-[10px] font-bold text-primary-container flex items-center gap-2">
             <Info size={12} />
             <span>طريقة التثبيت اليدوية:</span>
           </p>
           <p className="text-[10px] text-on-surface-variant">• لمستخدمي iPhone: اضغط على زر المشاركة ثم "Add to Home Screen".</p>
           <p className="text-[10px] text-on-surface-variant">• لمستخدمي Android: اضغط على الثلاث نقاط بالأعلى ثم "Install App".</p>
        </div>
      </div>
    </section>

    {/* Garage */}
    <section className="mt-12">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-headline text-xl font-bold">مرآبي</h3>
        <button className="text-primary-container text-xs font-bold">+ إضافة دراجة</button>
      </div>
      <div className="bg-surface-container-high p-4 rounded-2xl metallic-stroke flex items-center gap-4">
        <div className="w-24 h-16 rounded-xl overflow-hidden bg-black">
          <img 
            src="https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=2070&auto=format&fit=crop" 
            alt="Bike" 
            className="w-full h-full object-cover opacity-80" 
          />
        </div>
        <div className="flex-1">
          <p className="font-bold">BMW S1000RR</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="bg-surface-container text-[10px] px-2 py-0.5 rounded text-on-surface-variant">٢٠٢٣</span>
            <span className="text-[10px] text-green-400 flex items-center gap-1">
              <CheckCircle2 size={12} fill="currentColor" className="text-green-900" />
              قطع متوافقة
            </span>
          </div>
        </div>
        <ChevronLeft size={20} className="text-on-surface-variant" />
      </div>
    </section>

    {/* Orders */}
    <section className="mt-10 space-y-4">
      <h3 className="font-headline text-xl font-bold">طلباتي الأخيرة</h3>
      {[
        { id: '98421', name: 'نظام عادم Akrapovič', status: 'تم التوصيل', price: '4,500', color: 'text-green-400' },
        { id: '98405', name: 'زيت محرك Motul 7100', status: 'قيد المعالجة', price: '350', color: 'text-on-surface-variant' }
      ].map(order => (
        <div key={order.id} className="bg-surface-container-low border border-outline-variant p-4 rounded-xl flex justify-between items-center">
          <div>
            <p className="text-[10px] text-on-surface-variant mb-1">طلب #{order.id}</p>
            <p className="font-bold">{order.name}</p>
          </div>
          <div className="text-left">
            <p className="text-primary-container font-bold">{order.price} ر.س</p>
            <p className={`text-[10px] ${order.color}`}>{order.status}</p>
          </div>
        </div>
      ))}
    </section>

    {/* List */}
    <section className="mt-10 bg-surface-container-high rounded-3xl overflow-hidden divide-y divide-outline-variant">
      {[
        { icon: <LayoutDashboard size={20} />, label: 'لوحة التحكم', screen: 'dashboard' },
        { icon: <Package size={20} />, label: 'طلباتي', screen: 'orders' },
        { icon: <MapPin size={20} />, label: 'عناوين التوصيل' },
        { icon: <WalletIcon size={20} />, label: 'وسائل الدفع' },
        { icon: <Bell size={20} />, label: 'التنبيهات' },
        { icon: <Settings size={20} />, label: 'إعدادات الحساب' }
      ].map((item, i) => (
        <div 
          key={i} 
          onClick={() => item.screen && onNavigate(item.screen as Screen)}
          className="flex items-center justify-between p-5 hover:bg-surface-variant transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <span className="text-on-surface-variant">{item.icon}</span>
            <span className="font-headline font-bold">{item.label}</span>
          </div>
          <ChevronLeft size={20} className="text-on-surface-variant" />
        </div>
      ))}
    </section>

    <button className="w-full mt-8 bg-error-container/20 text-error py-4 rounded-2xl font-bold flex items-center justify-center gap-3 active:scale-95 transition-all">
      <LogOut size={20} />
      <span>تسجيل الخروج</span>
    </button>
  </motion.div>
);

const CompareScreen = ({ products, onRemove }: { products: Product[], onRemove: (id: string) => void }) => {
  // Extract all unique spec keys from all products
  const allSpecKeys = Array.from(new Set(products.flatMap(p => Object.keys(p.specs || {}))));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-32 px-4 pt-8">
      <header className="mb-8">
        <h2 className="font-headline text-3xl font-bold mb-2">مقارنة المنتجات</h2>
        <p className="text-on-surface-variant">مقارنة فنية دقيقة لتقييم الأداء</p>
      </header>

      {products.length === 0 ? (
        <div className="bg-surface-container-low p-12 rounded-3xl metallic-stroke flex flex-col items-center text-center">
          <GitCompare size={48} className="text-outline mb-4 opacity-50" />
          <p className="text-on-surface-variant">لم تقم باختيار أي منتجات للمقارنة بعد.</p>
        </div>
      ) : (
        <div className="overflow-x-auto -mx-4 px-4 pb-4">
          <div className="min-w-[500px] space-y-4">
            {/* Headers / Images */}
            <div className="grid grid-cols-[100px_1fr_1fr_1fr] gap-4 items-end">
              <div /> {/* Spacer for labels */}
              {products.map(p => (
                <div key={p.id} className="relative group">
                  <div className="aspect-square rounded-2xl overflow-hidden mb-3 border border-outline-variant bg-surface-container-high">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-headline text-[10px] font-bold line-clamp-2 h-8 leading-tight">{p.name}</h3>
                  <button 
                    onClick={() => onRemove(p.id)}
                    className="absolute -top-2 -right-2 bg-error text-white p-1 rounded-full shadow-lg z-10"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
              {/* Fill placeholders if less than 3 */}
              {[...Array(3 - products.length)].map((_, i) => (
                <div key={i} className="aspect-square rounded-2xl border-2 border-dashed border-outline-variant flex items-center justify-center text-outline opacity-30">
                  <Plus size={24} />
                </div>
              ))}
            </div>

            {/* Price Row */}
            <div className="grid grid-cols-[100px_1fr_1fr_1fr] gap-4 bg-primary-container/10 p-4 rounded-xl border border-primary-container/20 items-center">
              <span className="font-headline text-[10px] font-bold text-primary-container uppercase">السعر</span>
              {products.map(p => (
                <span key={p.id} className="font-headline text-sm font-bold text-primary-container">{p.price} ر.س</span>
              ))}
              {[...Array(3 - products.length)].map((_, i) => <div key={i} />)}
            </div>

            {/* Specs Grid */}
            <div className="divide-y divide-outline-variant border border-outline-variant rounded-2xl overflow-hidden">
              {allSpecKeys.map((key, idx) => (
                <div key={idx} className={`grid grid-cols-[100px_1fr_1fr_1fr] gap-4 p-4 ${idx % 2 === 0 ? 'bg-surface-container-low' : 'bg-surface-container'}`}>
                  <span className="text-[10px] uppercase tracking-wider text-on-surface-variant font-bold">{key}</span>
                  {products.map(p => (
                    <span key={p.id} className="text-[10px] font-semibold">{p.specs?.[key] || '-'}</span>
                  ))}
                  {[...Array(3 - products.length)].map((_, i) => <div key={i} />)}
                </div>
              ))}
              <div className="grid grid-cols-[100px_1fr_1fr_1fr] gap-4 p-4 bg-surface-container-low">
                <span className="text-[10px] uppercase tracking-wider text-on-surface-variant font-bold">التوافق</span>
                {products.map(p => (
                  <span key={p.id} className="text-[10px] font-semibold">{p.suitability}</span>
                ))}
                {[...Array(3 - products.length)].map((_, i) => <div key={i} />)}
              </div>
            </div>
            
            <div className="pt-4 grid grid-cols-[100px_1fr_1fr_1fr] gap-4">
               <div />
               {products.map(p => (
                 <button key={p.id} className="bg-primary-container text-white py-3 rounded-xl font-bold text-[10px] hover:brightness-110 active:scale-95 transition-all">
                   أضف للسلة
                 </button>
               ))}
            </div>
          </div>
        </div>
      )}
    </motion.div>

  );
};

// --- Main App ---

export default function App() {
  const [screen, setScreen] = React.useState<Screen>('home');
  const [prevScreen, setPrevScreen] = React.useState<Screen>('home');
  const [compareList, setCompareList] = React.useState<Product[]>([]);

  const navigate = (s: Screen) => {
    setPrevScreen(screen);
    setScreen(s);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    navigate(prevScreen);
  };

  const toggleCompare = (product: Product) => {
    setCompareList(prev => {
      const isAlreadyIn = prev.find(p => p.id === product.id);
      if (isAlreadyIn) {
        return prev.filter(p => p.id !== product.id);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, product];
    });
  };

  const removeFromCompare = (id: string) => {
    setCompareList(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-background pb-safe">
      <TopBar 
        title={screen !== 'home' ? (
          screen === 'store' ? 'المتجر' : 
          screen === 'cart' ? 'السلة' : 
          screen === 'profile' ? 'حسابي' : 
          screen === 'details' ? 'تفاصيل المنتج' : 
          screen === 'compare' ? 'مقارنة فنية' :
          screen === 'orders' ? 'طلباتي' :
          screen === 'dashboard' ? 'لوحة التحكم' :
          'إتمام الدفع'
        ) : ''}
        showBack={screen !== 'home'}
        onBack={handleBack}
        onMenuClick={() => navigate('profile')}
        onCartClick={() => navigate('cart')}
      />

      <main className="max-w-md mx-auto relative min-h-[calc(100vh-64px)]">
        <AnimatePresence mode="wait">
          {screen === 'home' && <HomeScreen key="home" onNavigate={navigate} />}
          {screen === 'store' && (
            <StoreScreen 
              key="store" 
              onNavigate={navigate} 
              onToggleCompare={toggleCompare}
              compareIds={compareList.map(p => p.id)}
            />
          )}
          {screen === 'cart' && <CartScreen key="cart" onNavigate={navigate} />}
          {screen === 'details' && <ProductDetailScreen key="details" onNavigate={navigate} />}
          {screen === 'checkout' && <CheckoutScreen key="checkout" onNavigate={navigate} />}
          {screen === 'profile' && <ProfileScreen key="profile" onNavigate={navigate} />}
          {screen === 'orders' && <OrdersScreen key="orders" onNavigate={navigate} />}
          {screen === 'dashboard' && <DashboardScreen key="dashboard" />}
          {screen === 'compare' && (
            <CompareScreen 
              key="compare" 
              products={compareList} 
              onRemove={removeFromCompare} 
            />
          )}
        </AnimatePresence>
      </main>

      {/* Floating Compare Bar */}
      <AnimatePresence>
        {compareList.length > 0 && screen !== 'compare' && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-24 left-4 right-4 z-[60] bg-surface-container-high border border-primary-container p-4 rounded-2xl shadow-2xl metallic-stroke max-w-md mx-auto flex items-center justify-between"
          >
            <div className="flex -space-x-2 space-x-reverse">
              {compareList.map(p => (
                <div key={p.id} className="w-10 h-10 rounded-full border-2 border-surface overflow-hidden bg-black shadow-lg">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <p className="font-headline text-[10px] font-bold">
                {compareList.length} قطع مختارة
              </p>
              <button 
                onClick={() => navigate('compare')}
                disabled={compareList.length < 2}
                className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all ${compareList.length >= 2 ? 'bg-primary-container text-white active:scale-95' : 'bg-outline-variant text-on-surface-variant opacity-50'}`}
              >
                <GitCompare size={18} />
                <span>قارن</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav activeTab={screen} onTabClick={navigate} />

      {/* Meta Footer (Desktop/Large Mobile) */}
      <footer className="bg-surface-container-lowest border-t border-outline-variant py-12 mt-20 hidden md:block">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex gap-10 text-[10px] text-on-surface-variant font-headline font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-primary-container transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-primary-container transition-colors">الشروط والأحكام</a>
            <a href="#" className="hover:text-primary-container transition-colors">سياسة الإرجاع</a>
          </div>
          <p className="text-[10px] text-outline">© 2024 Samkaa - جميع الحقوق محفوظة لمحركات الأداء</p>
        </div>
      </footer>
    </div>
  );
}
