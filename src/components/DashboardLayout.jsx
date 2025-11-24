
import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import Sidebar from '@/components/Sidebar';
import { Bell, Globe, Menu, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const DashboardLayout = ({ children }) => {
  const { language, toggleLanguage } = useLanguage();
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div dir={language === 'ar' ? 'rtl' : 'ltr'} className={`min-h-screen bg-[#071421] ${language === 'ar' ? 'font-arabic' : 'font-english'}`}>
      
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Main Content Container */}
      <div className={`transition-all duration-300 ${language === 'ar' ? 'lg:mr-[260px]' : 'lg:ml-[260px]'}`}>
        
        {/* Top Header */}
        <header className="h-16 md:h-20 bg-[#071421]/95 backdrop-blur-xl border-b border-[#1E3A5F] sticky top-0 z-30 px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <Button 
              variant="ghost" 
              size="icon" 
              className="lg:hidden text-white hover:bg-[#1E3A5F]"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </Button>
            
            {/* Search */}
            <div className="hidden md:flex items-center max-w-md w-full bg-[#0F2439] border border-[#1E3A5F] rounded-xl px-4 py-2.5 text-gray-400 focus-within:border-[#16E0F6] focus-within:text-white transition-colors">
               <Search className="w-4 h-4 flex-shrink-0" />
               <input 
                 type="text" 
                 placeholder={language === 'en' ? "Search..." : "بحث..."}
                 className={`bg-transparent border-none outline-none w-full text-sm px-3 ${language === 'ar' ? 'text-right' : 'text-left'}`}
               />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={toggleLanguage} className="p-2.5 rounded-xl hover:bg-[#1E3A5F] text-gray-400 hover:text-[#16E0F6] transition-colors">
              <Globe className="w-5 h-5" />
            </button>
            
            <button className="p-2.5 rounded-xl hover:bg-[#1E3A5F] text-gray-400 hover:text-[#16E0F6] transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#16E0F6] rounded-full ring-2 ring-[#071421]"></span>
            </button>

            <div className="h-8 w-[1px] bg-[#1E3A5F] mx-1"></div>

            <Link to="/profile" className="flex items-center gap-3 hover:bg-[#1E3A5F] p-1.5 rounded-xl transition-colors border border-transparent hover:border-[#1E3A5F]">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#16E0F6] to-blue-600 p-[1px]">
                <div className="w-full h-full rounded-full bg-[#071421] flex items-center justify-center text-white font-bold text-xs">
                   {user?.avatar || 'U'}
                </div>
              </div>
              <div className="hidden md:block text-left rtl:text-right">
                <p className="text-sm font-bold text-white leading-none">{user?.name || 'User'}</p>
                <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-wider">{user?.role || 'Free'}</p>
              </div>
            </Link>
          </div>
        </header>

        <main className="p-4 md:p-6 lg:p-8 min-h-[calc(100vh-5rem)] w-full max-w-[1600px] mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
