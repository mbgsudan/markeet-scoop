

import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  User, Shield, Bell, Lock, CreditCard, Save,
  Activity, LogOut, Smartphone, Globe, Key, Search, Target, FileText, Zap
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const UserProfile = () => {
  const { language } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('profile');

  const handleSave = () => {
    toast({
      title: language === 'en' ? 'Changes Saved' : 'تم حفظ التغييرات',
      description: language === 'en' ? 'Your profile has been updated.' : 'تم تحديث ملفك الشخصي.'
    });
  };

  const t = language === 'en' ? {
    title: "Profile & Settings",
    tabs: { profile: "Profile Info", security: "Security & Logs", activity: "Activity" },
    btns: { save: "Save Changes", upgrade: "Upgrade Plan" }
  } : {
    title: "الملف الشخصي والإعدادات",
    tabs: { profile: "المعلومات الشخصية", security: "الأمان والسجلات", activity: "النشاط" },
    btns: { save: "حفظ التغييرات", upgrade: "ترقية الخطة" }
  };

  return (
    <>
      <Helmet>
        <title>{t.title} - Markeet Scope</title>
      </Helmet>

      <div className="space-y-8 pb-10">
        {/* User Card Section */}
        <div className="bg-[#0F2439] rounded-2xl p-8 border border-[#1E3A5F] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-[#16E0F6]/5 blur-3xl"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-start justify-between gap-8">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#16E0F6] to-blue-600 p-1 shadow-xl">
                <div className="w-full h-full rounded-full bg-[#071421] flex items-center justify-center text-3xl font-bold text-white">
                  {user?.avatar || 'U'}
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white mb-1">{user?.name || 'User'}</h1>
                <p className="text-gray-400 mb-4">{user?.email}</p>
                <div className="flex flex-wrap gap-3">
                  <span className="bg-[#16E0F6]/10 text-[#16E0F6] px-3 py-1 rounded-full text-xs font-bold border border-[#16E0F6]/20">Business Plan</span>
                  <span className="bg-[#071421] text-gray-300 px-3 py-1 rounded-full text-xs font-medium border border-[#1E3A5F]">3,500 AI Credits</span>
                  <span className="bg-[#071421] text-gray-300 px-3 py-1 rounded-full text-xs font-medium border border-[#1E3A5F]">Ends Dec 2025</span>
                </div>
              </div>
            </div>
            <Button className="bg-[#16E0F6] text-[#071421] hover:bg-[#16E0F6]/90 font-bold h-10 px-6 rounded-xl shadow-lg shadow-[#16E0F6]/20">
              {t.btns.upgrade}
            </Button>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Navigation Tabs */}
          <div className="lg:col-span-1 space-y-2">
            {[
              { id: 'profile', label: t.tabs.profile, icon: User },
              { id: 'security', label: t.tabs.security, icon: Shield },
              { id: 'activity', label: t.tabs.activity, icon: Activity },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all font-medium text-sm ${activeTab === tab.id
                  ? 'bg-[#16E0F6] text-[#071421] font-bold shadow-lg shadow-[#16E0F6]/20'
                  : 'bg-[#0F2439] text-gray-400 hover:text-white border border-[#1E3A5F]'
                  }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#0F2439] border border-[#1E3A5F] rounded-2xl p-6 md:p-8"
            >
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-6 pb-4 border-b border-[#1E3A5F]">
                    <User className="w-5 h-5 text-[#16E0F6]" /> {t.tabs.profile}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm text-gray-400">Full Name</label>
                      <input type="text" defaultValue={user?.name || ''} className="w-full bg-[#071421] border border-[#1E3A5F] rounded-xl px-4 py-3 text-white focus:border-[#16E0F6] outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-gray-400">Email Address</label>
                      <input type="email" defaultValue={user?.email || ''} readOnly className="w-full bg-[#071421] border border-[#1E3A5F] rounded-xl px-4 py-3 text-white/50 focus:border-[#16E0F6] outline-none cursor-not-allowed" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-gray-400">Phone</label>
                      <input type="text" defaultValue={user?.phone || ''} className="w-full bg-[#071421] border border-[#1E3A5F] rounded-xl px-4 py-3 text-white focus:border-[#16E0F6] outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-gray-400">Company</label>
                      <input type="text" defaultValue={user?.user_metadata?.company || ''} className="w-full bg-[#071421] border border-[#1E3A5F] rounded-xl px-4 py-3 text-white focus:border-[#16E0F6] outline-none" />
                    </div>
                  </div>
                  <div className="flex justify-end pt-4">
                    <Button onClick={handleSave} className="bg-[#16E0F6] text-[#071421] hover:bg-[#16E0F6]/90 font-bold rounded-xl px-8">
                      {t.btns.save}
                    </Button>
                  </div>
                </div>
              )}

              {activeTab === 'security' && (
                <div className="space-y-8">
                  {/* Change Password */}
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-6 pb-4 border-b border-[#1E3A5F]">
                      <Key className="w-5 h-5 text-[#16E0F6]" /> Change Password
                    </h3>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm text-gray-400">Current Password</label>
                        <input type="password" placeholder="••••••••" className="w-full bg-[#071421] border border-[#1E3A5F] rounded-xl px-4 py-3 text-white focus:border-[#16E0F6] outline-none" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm text-gray-400">New Password</label>
                        <input type="password" placeholder="••••••••" className="w-full bg-[#071421] border border-[#1E3A5F] rounded-xl px-4 py-3 text-white focus:border-[#16E0F6] outline-none" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm text-gray-400">Confirm Password</label>
                        <input type="password" placeholder="••••••••" className="w-full bg-[#071421] border border-[#1E3A5F] rounded-xl px-4 py-3 text-white focus:border-[#16E0F6] outline-none" />
                      </div>
                    </div>
                    <div className="flex justify-end pt-4 mt-4">
                      <Button onClick={handleSave} className="bg-[#1E3A5F] text-white hover:bg-[#2A4B74] font-bold rounded-xl px-6">
                        Update Password
                      </Button>
                    </div>
                  </div>

                  {/* Security Logs */}
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-6 pb-4 border-b border-[#1E3A5F]">
                      <Shield className="w-5 h-5 text-[#16E0F6]" /> Security Logs
                    </h3>
                    <div className="space-y-3">
                      {[1, 2].map(i => (
                        <div key={i} className="flex items-center justify-between p-4 bg-[#071421] border border-[#1E3A5F] rounded-xl">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-[#16E0F6]/10 flex items-center justify-center text-[#16E0F6]">
                              <Globe className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="text-white font-medium text-sm">Login from Chrome / Windows</p>
                              <p className="text-gray-500 text-xs">Khartoum, Sudan • 192.168.1.{i}</p>
                            </div>
                          </div>
                          <div className="text-gray-400 text-xs">Nov {20 + i}, 2025 • 10:3{i} AM</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'activity' && (
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-6 pb-4 border-b border-[#1E3A5F]">
                    <Activity className="w-5 h-5 text-[#16E0F6]" /> Activity Logs
                  </h3>
                  <div className="space-y-4">
                    {[
                      { action: "Analyzed 'Zain Ramadan Campaign'", points: "-50 AI", date: "Today, 10:42 AM", icon: Search },
                      { action: "Added 'MTN Sudan' to Competitors", points: "", date: "Yesterday, 2:15 PM", icon: Target },
                      { action: "Generated Monthly Report PDF", points: "", date: "Nov 20, 9:00 AM", icon: FileText },
                      { action: "Used AI Content Recommendations", points: "-20 AI", date: "Nov 18, 4:30 PM", icon: Zap },
                    ].map((log, i) => (
                      <div key={i} className="flex items-center gap-4 p-4 border-b border-[#1E3A5F] last:border-0">
                        <div className="w-10 h-10 rounded-full bg-[#071421] border border-[#1E3A5F] flex items-center justify-center text-gray-400">
                          <log.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <p className="text-white text-sm font-medium">{log.action}</p>
                          <p className="text-gray-500 text-xs mt-0.5">{log.date}</p>
                        </div>
                        {log.points && <span className="text-yellow-500 font-bold text-xs">{log.points}</span>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserProfile;
