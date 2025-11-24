
import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart,
  Eye,
  MessageSquare,
  Share2,
  Calendar,
  MapPin,
  Tag,
  BarChart2,
  DollarSign,
  Lightbulb,
  ThumbsUp,
  ThumbsDown,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

const AdDetails = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const { language } = useLanguage();

  const handleFavorite = () => {
    toast({
      title: 'تمت الإضافة للمفضلة!',
      description: "تمت إضافة الإعلان إلى قائمتك المفضلة بنجاح.",
    });
  };

  const ad = {
    id: id,
    title: "باقة زين ألترا الجديدة",
    company: "زين السودان",
    companyLogo: "https://horizons-cdn.hostinger.com/063d55ae-4971-4283-9e3e-8986e7454d80/dbf498c1995c65f9730248a313837cf8.png",
    platform: "فيسبوك",
    sector: "الاتصالات",
    region: "كل السودان",
    date: "2025-11-15",
    description: "استمتع بسرعات غير مسبوقة مع باقة زين ألترا الجديدة. إنترنت بلا حدود لكل احتياجاتك.",
    engagement: "18.2K",
    reach: "450K",
    comments: "2.1K",
    shares: "1.5K",
    estimatedCost: "$3,500",
    strengths: ["تصميم بصري جذاب", "رسالة واضحة ومباشرة", "استهداف دقيق للشباب"],
    weaknesses: ["تكلفة عالية نسبياً", "قد لا تكون متوفرة في كل المناطق"],
    recommendations: ["تقديم عروض بأسعار أقل", "توضيح مناطق التغطية بشكل أفضل"]
  };

  const similarAds = [
    { id: 2, company: 'MTN', title: 'دفع الفواتير مع Momo Pay', image: 'https://horizons-cdn.hostinger.com/063d55ae-4971-4283-9e3e-8986e7454d80/eb9e7eb22cc21e90e768e1ab3086ed52.png' },
    { id: 3, company: 'بنك الخرطوم', title: 'خدماتك المصرفية في مكان واحد', image: 'https://horizons-cdn.hostinger.com/063d55ae-4971-4283-9e3e-8986e7454d80/c897fcfef0f7c22986427d142d7658ed.png' },
    { id: 4, company: 'سيقا', title: 'عروض رمضان الخير', image: 'https://horizons-cdn.hostinger.com/063d55ae-4971-4283-9e3e-8986e7454d80/81c81180252b47f6312a0d9b4c062c3e.png' },
    { id: 7, company: 'كوفي تي', title: 'قهوة تعدل مزاجك', image: 'https://horizons-cdn.hostinger.com/063d55ae-4971-4283-9e3e-8986e7454d80/775c942857de703a830026e6d18721c1.png' },
    { id: 11, company: 'دال الغذائية', title: 'طازج من مزارعنا', image: 'https://horizons-cdn.hostinger.com/063d55ae-4971-4283-9e3e-8986e7454d80/06f2d2446702c2e02a11b93de7c71e8c.png' },
    { id: 12, company: 'عفراء مول', title: 'تخفيضات نهاية العام', image: 'https://horizons-cdn.hostinger.com/063d55ae-4971-4283-9e3e-8986e7454d80/b9947f6dd2b3fd23ef4545934988d408.png' }
  ];

  return (
    <>
      <Helmet>
        <title>{ad.title} - تفاصيل الإعلان | ماركيت سكوب</title>
        <meta name="description" content={`تفاصيل وتحليل إعلان "${ad.title}" من ${ad.company}.`} />
      </Helmet>

      <div className="py-20 bg-[#0A2540]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Ad Image */}
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-[#1A1F25] rounded-xl overflow-hidden shadow-lg shadow-black/20" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                <img src="https://horizons-cdn.hostinger.com/063d55ae-4971-4283-9e3e-8986e7454d80/f752a17684693b4a2e8c235c5c99e900.png" alt={`إعلان ${ad.title}`} className="w-full h-auto object-cover" />
              </motion.div>

              {/* Performance Metrics */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-[#1A1F25] p-6 rounded-xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                <h2 className="text-2xl font-bold mb-4">مقاييس الأداء</h2>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                  <div className="bg-[#0A2540] p-4 rounded-lg">
                    <Heart className="mx-auto w-6 h-6 text-[#42FFB6] mb-2" />
                    <p className="text-lg font-bold text-[#42FFB6]">{ad.engagement}</p>
                    <p className="text-sm text-white/60">تفاعل</p>
                  </div>
                  <div className="bg-[#0A2540] p-4 rounded-lg">
                    <Eye className="mx-auto w-6 h-6 text-[#0094FF] mb-2" />
                    <p className="text-lg font-bold text-[#0094FF]">{ad.reach}</p>
                    <p className="text-sm text-white/60">وصول</p>
                  </div>
                  <div className="bg-[#0A2540] p-4 rounded-lg">
                    <MessageSquare className="mx-auto w-6 h-6 text-white/80 mb-2" />
                    <p className="text-lg font-bold">{ad.comments}</p>
                    <p className="text-sm text-white/60">تعليقات</p>
                  </div>
                  <div className="bg-[#0A2540] p-4 rounded-lg">
                    <Share2 className="mx-auto w-6 h-6 text-white/80 mb-2" />
                    <p className="text-lg font-bold">{ad.shares}</p>
                    <p className="text-sm text-white/60">مشاركات</p>
                  </div>
                  <div className="bg-[#0A2540] p-4 rounded-lg">
                    <DollarSign className="mx-auto w-6 h-6 text-white/80 mb-2" />
                    <p className="text-lg font-bold">{ad.estimatedCost}</p>
                    <p className="text-sm text-white/60">تكلفة تقديرية</p>
                  </div>
                </div>
              </motion.div>

              {/* Performance Chart */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-[#1A1F25] p-6 rounded-xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                <h2 className="text-2xl font-bold mb-4">مخطط أداء التفاعل</h2>
                <div className="aspect-video bg-gradient-to-br from-[#0094FF]/10 to-[#42FFB6]/10 rounded-lg flex items-center justify-center text-white/50">
                  <BarChart2 className="w-16 h-16" />
                  <p>محاكاة لمخطط الأداء</p>
                </div>
              </motion.div>

              {/* AI Analysis */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-[#1A1F25] p-6 rounded-xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="flex items-center gap-3 mb-4">
                  <Lightbulb className="w-6 h-6 text-[#42FFB6]" />
                  <h2 className="text-2xl font-bold">تحليل بالذكاء الاصطناعي</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-[#0A2540] p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2 text-[#42FFB6]">
                      <ThumbsUp className="w-5 h-5" />
                      <h3 className="font-bold">نقاط القوة</h3>
                    </div>
                    <ul className="space-y-2 list-disc list-inside text-sm text-white/80">
                      {ad.strengths.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                  </div>
                  <div className="bg-[#0A2540] p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2 text-yellow-400">
                      <ThumbsDown className="w-5 h-5" />
                      <h3 className="font-bold">نقاط الضعف</h3>
                    </div>
                    <ul className="space-y-2 list-disc list-inside text-sm text-white/80">
                      {ad.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
                    </ul>
                  </div>
                  <div className="bg-[#0A2540] p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2 text-blue-400">
                      <ArrowRight className="w-5 h-5" />
                      <h3 className="font-bold">توصيات</h3>
                    </div>
                    <ul className="space-y-2 list-disc list-inside text-sm text-white/80">
                      {ad.recommendations.map((r, i) => <li key={i}>{r}</li>)}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#1A1F25] p-6 rounded-xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{ad.title}</h1>
                    <p className="text-lg text-[#0094FF] font-semibold">{ad.company}</p>
                  </div>
                  <Button onClick={handleFavorite} variant="outline" size="icon" className="border-white/10 hover:bg-white/5 shrink-0">
                    <Heart className="w-5 h-5" />
                  </Button>
                </div>
                <p className="text-white/70 mt-4">{ad.description}</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-[#1A1F25] p-6 rounded-xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                <h3 className="text-xl font-bold mb-4">معلومات الإعلان</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <img class="w-8 h-8 rounded-full" alt={`${ad.company} logo`} src="https://images.unsplash.com/photo-1485531865381-286666aa80a9" />
                    <p>{ad.company}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Tag className="w-5 h-5 text-[#42FFB6]" />
                    <p>القطاع: {ad.sector}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <img class="w-5 h-5" alt={`${ad.platform} logo`} src="https://images.unsplash.com/photo-1614680376739-414d95ff43df" />
                    <p>المنصة: {ad.platform}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-[#42FFB6]" />
                    <p>المنطقة: {ad.region}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-[#42FFB6]" />
                    <p>تاريخ النشر: {ad.date}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Similar Ads */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-16">
            <h2 className="text-3xl font-bold mb-6">إعلانات مشابهة</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {similarAds.map((similar) => (
                <Link to={`/ad/${similar.id}`} key={similar.id} className="block group">
                  <div className="bg-[#1A1F25] rounded-xl overflow-hidden relative aspect-[3/4] shadow-lg shadow-black/20 group-hover:scale-105 group-hover:shadow-blue-500/20 transition-all duration-300" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                    <img src={similar.image} alt={`إعلان ${similar.title}`} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <p className="text-xs font-bold text-white truncate">{similar.title}</p>
                      <p className="text-[10px] text-white/70">{similar.company}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default AdDetails;
