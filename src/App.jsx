
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { Toaster } from '@/components/ui/toaster';
import Layout from '@/components/Layout';
import DashboardLayout from '@/components/DashboardLayout';

// Pages
import Home from '@/pages/Home.jsx';
import Landing from '@/pages/Landing.jsx';
import Login from '@/pages/Login.jsx';
import Signup from '@/pages/Signup.jsx';
import Pricing from '@/pages/Pricing.jsx';
import Dashboard from '@/pages/Dashboard.jsx';
import Admin from '@/pages/Admin.jsx';
import AuthCallback from '@/pages/AuthCallback.jsx';
import About from '@/pages/About.jsx';
import WhySubscribe from '@/pages/WhySubscribe.jsx';
import UserProfile from '@/pages/UserProfile.jsx';

import ProductsOverview from '@/pages/ProductsOverview.jsx';

// Admin Pages
import AdminLayout from '@/pages/admin/AdminLayout.jsx';
import AdminHome from '@/pages/admin/AdminHome.jsx';
import Users from '@/pages/admin/Users.jsx';
import Products from '@/pages/admin/Products.jsx';
import Ads from '@/pages/admin/Ads.jsx';
import Influencers from '@/pages/admin/Influencers.jsx';
import Logs from '@/pages/admin/Logs.jsx';
import Notifications from '@/pages/admin/Notifications.jsx';
import Automation from '@/pages/admin/Automation.jsx';

import Contact from '@/pages/Contact.jsx';
import Demo from '@/pages/Demo.jsx';
import LockScreen from '@/components/LockScreen';

// Public Product Pages (Marketing)
import AdsLibrary from '@/pages/products/AdsLibrary.jsx';
import CompetitorTracking from '@/pages/products/CompetitorTracking.jsx';
import SectorIntelligence from '@/pages/products/SectorIntelligence.jsx';
import ContentHub from '@/pages/products/ContentHub.jsx';
import ReportsCenter from '@/pages/products/CustomReports.jsx';
import CampaignAnalyzer from '@/pages/products/CampaignAnalyzer.jsx';
import PriceMonitor from '@/pages/products/PriceMonitor.jsx';
import BrandHealth from '@/pages/products/BrandHealth.jsx';
import Influencers from '@/pages/products/Influencers.jsx';
import WhiteLabel from '@/pages/products/WhiteLabel.jsx';
import ApiAccess from '@/pages/products/ApiAccess.jsx';

// Dashboard Modules
import AdsLibraryModule from '@/pages/dashboard/modules/AdsLibraryModule.jsx';
import AdDetailsPage from '@/pages/dashboard/modules/AdDetailsPage.jsx';
import CompetitorTrackingModule from '@/pages/dashboard/modules/CompetitorTrackingModule.jsx';
import SectorIntelligenceModule from '@/pages/dashboard/modules/SectorIntelligenceModule.jsx';
import ContentIntelligenceModule from '@/pages/dashboard/modules/ContentIntelligenceModule.jsx';
import InfluencersModule from '@/pages/dashboard/modules/InfluencersModule.jsx';
import InfluencerDetailsPage from '@/pages/dashboard/modules/InfluencerDetailsPage.jsx';
import PriceMonitorModule from '@/pages/dashboard/modules/PriceMonitorModule.jsx';
import BrandHealthModule from '@/pages/dashboard/modules/BrandHealthModule.jsx';
import ReportsCenterModule from '@/pages/dashboard/modules/ReportsCenterModule.jsx';

import { useEffect } from 'react';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="min-h-screen bg-[#071421] flex items-center justify-center"><div className="w-8 h-8 border-4 border-[#3EC7E0] border-t-transparent rounded-full animate-spin"></div></div>;
  if (!user) return <Layout><LockScreen /></Layout>;

  return <DashboardLayout>{children}</DashboardLayout>;
};

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="min-h-screen bg-[#071421] flex items-center justify-center"><div className="w-8 h-8 border-4 border-[#3EC7E0] border-t-transparent rounded-full animate-spin"></div></div>;

  // Check for admin role
  if (!user || user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Layout><Home /></Layout>} />
            <Route path="/landing" element={<Layout><Landing /></Layout>} />
            <Route path="/login" element={<Layout><Login /></Layout>} />
            <Route path="/signup" element={<Layout><Signup /></Layout>} />
            <Route path="/pricing" element={<Layout><Pricing /></Layout>} />
            <Route path="/about" element={<Layout><About /></Layout>} />
            <Route path="/why-subscribe" element={<Layout><WhySubscribe /></Layout>} />
            <Route path="/products" element={<Layout><ProductsOverview /></Layout>} />
            <Route path="/auth/callback" element={<AuthCallback />} />

            {/* Public Product Pages */}
            <Route path="/products/ads-library" element={<Layout><AdsLibrary /></Layout>} />
            <Route path="/products/competitor-tracking" element={<Layout><CompetitorTracking /></Layout>} />
            <Route path="/products/sector-intelligence" element={<Layout><SectorIntelligence /></Layout>} />
            <Route path="/products/content-intelligence" element={<Layout><ContentHub /></Layout>} />
            <Route path="/products/reports-center" element={<Layout><ReportsCenter /></Layout>} />
            <Route path="/products/campaign-analyzer" element={<Layout><CampaignAnalyzer /></Layout>} />
            <Route path="/products/price-monitor" element={<Layout><PriceMonitor /></Layout>} />
            <Route path="/products/brand-health" element={<Layout><BrandHealth /></Layout>} />
            <Route path="/products/influencers" element={<Layout><Influencers /></Layout>} />
            <Route path="/products/white-label" element={<Layout><WhiteLabel /></Layout>} />
            <Route path="/products/api-access" element={<Layout><ApiAccess /></Layout>} />

            {/* Legacy Redirects */}
            <Route path="/products/market-intelligence" element={<Navigate to="/products/sector-intelligence" replace />} />
            <Route path="/products/content-hub" element={<Navigate to="/products/content-intelligence" replace />} />
            <Route path="/products/custom-reports" element={<Navigate to="/products/reports-center" replace />} />

            {/* Protected Dashboard Routes */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
            <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
              <Route index element={<AdminHome />} />
              <Route path="users" element={<Users />} />
              <Route path="products" element={<Products />} />
              <Route path="ads" element={<Ads />} />
              <Route path="influencers" element={<Influencers />} />
              <Route path="logs" element={<Logs />} />
              <Route path="notifications" element={<Notifications />} />
              <Route path="automation" element={<Automation />} />
            </Route>

            {/* Dashboard Modules */}
            <Route path="/dashboard/ads-library" element={<ProtectedRoute><AdsLibraryModule /></ProtectedRoute>} />
            <Route path="/dashboard/ads-library/:id" element={<ProtectedRoute><AdDetailsPage /></ProtectedRoute>} />

            <Route path="/dashboard/competitor-tracking" element={<ProtectedRoute><CompetitorTrackingModule /></ProtectedRoute>} />
            <Route path="/dashboard/sector-intelligence" element={<ProtectedRoute><SectorIntelligenceModule /></ProtectedRoute>} />
            <Route path="/dashboard/content-intelligence" element={<ProtectedRoute><ContentIntelligenceModule /></ProtectedRoute>} />

            <Route path="/dashboard/influencers" element={<ProtectedRoute><InfluencersModule /></ProtectedRoute>} />
            <Route path="/dashboard/influencers/:id" element={<ProtectedRoute><InfluencerDetailsPage /></ProtectedRoute>} />

            <Route path="/dashboard/price-monitor" element={<ProtectedRoute><PriceMonitorModule /></ProtectedRoute>} />
            <Route path="/dashboard/brand-health" element={<ProtectedRoute><BrandHealthModule /></ProtectedRoute>} />
            <Route path="/dashboard/reports-center" element={<ProtectedRoute><ReportsCenterModule /></ProtectedRoute>} />

            {/* Fallbacks */}
            <Route path="/contact" element={<Layout><Contact /></Layout>} />
            <Route path="/demo" element={<Layout><Demo /></Layout>} />
          </Routes>
          <Toaster />
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;
