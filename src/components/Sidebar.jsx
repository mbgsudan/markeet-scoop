
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { 
  X, LayoutDashboard, Library, Target, PieChart, BarChart2, 
  Search, Tag, Users, Shield, FileText, Settings, LogOut, 
  Zap
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const { logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const t = language === 'en' ? {
    dashboard: 'Dashboard',
    analytics: 'Analytics',
    settings: 'Settings',
    logout: 'Logout',
    items: {
      dash: 'Overview',
      ads: 'Ads Library',
      comp: 'Competitors',
      sect: 'Sector Intel',
      cont: 'Content Intel',
      inf: 'Influencers',
      price: 'Price Monitor',
      brand: 'Brand Health',
      rep: 'Reports',
      set: 'Account'
    }
  } : {
    dashboard: 'لوحة التحكم',
    analytics: 'التحليلات',
    settings: 'الإعدادات',
    logout: 'خروج',
    items: {
      dash: 'نظرة عامة',
      ads: 'مكتبة الإعلانات',
      comp: 'المنافسين',
      sect: 'ذكاء القطاعات',
      cont: 'ذكاء المحتوى',
      inf: 'المؤثرين',
      price: 'مراقب الأسعار',
      brand: 'صحة العلامة',
      rep: 'التقارير',
      set: 'الحساب'
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const NavItem = ({ to, icon: Icon, label }) => (
    <Link
      to={to}
      onClick={onClose}
      className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-xl transition-all duration-200 group relative overflow-hidden ${
        isActive(to)
          ? 'bg-[#16E0F6] text-[#071421] shadow-lg shadow-[#16E0F6]/20 font-bold'
          : 'text-gray-400 hover:bg-[#1E3A5F] hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 flex-shrink-0 ${isActive(to) ? 'text-[#071421]' : 'text-gray-500 group-hover:text-[#16E0F6] transition-colors'}`} />
      <span className="text-sm font-medium truncate">{label}</span>
      {isActive(to) && (
        <div className={`absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#071421] ${language === 'ar' ? 'left-2' : 'right-2'}`}></div>
      )}
    </Link>
  );

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}
      
      <div className={`
        fixed top-0 bottom-0 z-50 w-[260px] bg-[#071421] border-r border-[#1E3A5F] flex flex-col transition-transform duration-300 shadow-2xl
        ${language === 'ar' ? 'right-0 border-l border-r-0' : 'left-0'}
        ${isOpen ? 'translate-x-0' : (language === 'ar' ? 'translate-x-full' : '-translate-x-full')}
        lg:translate-x-0
      `}>
        {/* Header */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-[#1E3A5F]/50 flex-shrink-0">
          <Link to="/dashboard" className="flex items-center gap-2 overflow-hidden" onClick={onClose}>
             <img 
               src="https://horizons-cdn.hostinger.com/063d55ae-4971-4283-9e3e-8986e7454d80/logo-LZ1S7.png" 
               alt="Markeet Scope" 
               className="h-8 w-auto object-contain" 
             />
             <span className="text-lg font-bold text-white tracking-tight whitespace-nowrap">Markeet<span className="text-[#16E0F6]">Scope</span></span>
          </Link>
          <button className="lg:hidden text-white/50 hover:text-white bg-[#1E3A5F] p-1.5 rounded-lg transition-colors" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto py-6 px-2 space-y-6 custom-scrollbar">
          
          {/* Dashboard Group */}
          <div>
            <div className="px-6 mb-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider">{t.dashboard}</div>
            <NavItem to="/dashboard" icon={LayoutDashboard} label={t.items.dash} />
          </div>

          {/* Analytics Group */}
          <div>
            <div className="px-6 mb-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider">{t.analytics}</div>
            <div className="space-y-1">
              <NavItem to="/dashboard/ads-library" icon={Library} label={t.items.ads} />
              <NavItem to="/dashboard/competitor-tracking" icon={Target} label={t.items.comp} />
              <NavItem to="/dashboard/sector-intelligence" icon={PieChart} label={t.items.sect} />
              <NavItem to="/dashboard/content-intelligence" icon={BarChart2} label={t.items.cont} />
              <NavItem to="/dashboard/influencers" icon={Users} label={t.items.inf} />
              <NavItem to="/dashboard/price-monitor" icon={Tag} label={t.items.price} />
              <NavItem to="/dashboard/brand-health" icon={Shield} label={t.items.brand} />
              <NavItem to="/dashboard/reports-center" icon={FileText} label={t.items.rep} />
            </div>
          </div>

          {/* Settings Group */}
          <div>
            <div className="px-6 mb-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider">{t.settings}</div>
            <NavItem to="/profile" icon={Settings} label={t.items.set} />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-[#1E3A5F] bg-[#071421] flex-shrink-0">
          <div className="mb-4 p-3 rounded-xl bg-gradient-to-r from-[#16E0F6]/10 to-blue-600/10 border border-[#16E0F6]/20">
            <div className="flex items-center gap-2 text-[#16E0F6] font-bold text-xs mb-1">
              <Zap className="w-3 h-3" /> Pro Plan
            </div>
            <div className="w-full h-1 bg-[#071421] rounded-full overflow-hidden mt-2">
              <div className="w-3/4 h-full bg-[#16E0F6]"></div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-red-400 bg-red-500/5 hover:bg-red-500/10 hover:text-red-300 transition-all font-medium text-sm border border-red-500/10"
          >
            <LogOut className="w-4 h-4" />
            <span>{t.logout}</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
