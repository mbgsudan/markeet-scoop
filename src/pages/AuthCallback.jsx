
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabaseClient';
import { Loader2, CheckCircle2, XCircle } from 'lucide-react';

const AuthCallback = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState('loading'); // loading, success, error
  const [message, setMessage] = useState('جاري التحقق من حسابك...');

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        // Check for hash parameters (access_token, refresh_token, type, etc.)
        // or code (for PKCE flow which is default in newer Supabase clients)
        // Supabase JS client handles the session automatically if it detects tokens in URL
        
        // However, if we need to manually handle it or verify session:
        const { data: { session }, error } = await supabase.auth.getSession();

        if (error) throw error;

        if (session) {
            setStatus('success');
            setMessage('تم التحقق بنجاح! جاري تحويلك...');
            // Short delay for UX
            setTimeout(() => {
                navigate('/dashboard');
            }, 1500);
        } else {
            // If no session found immediately, try to exchange code if present (PKCE)
            // In standard hash-based implicit flow, getSession() usually picks it up.
            // Let's listen for the state change event just in case.
            const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
                if (event === 'SIGNED_IN' && session) {
                    setStatus('success');
                    setMessage('تم تسجيل الدخول بنجاح!');
                    setTimeout(() => navigate('/dashboard'), 1000);
                }
            });
            
            // Fallback if nothing happens after a timeout
            setTimeout(() => {
                if (status === 'loading') {
                     // Try parsing hash manually if needed, but usually getSession works.
                     // If we are here, it might be a link click without hash or invalid link.
                     setStatus('error');
                     setMessage('لم نتمكن من التحقق من الجلسة. الرجاء تسجيل الدخول مرة أخرى.');
                }
            }, 4000);
            
            return () => subscription.unsubscribe();
        }

      } catch (error) {
        console.error('Auth callback error:', error);
        setStatus('error');
        setMessage('حدث خطأ أثناء عملية المصادقة.');
      }
    };

    handleAuthCallback();
  }, [navigate, status]);

  return (
    <div className="min-h-screen bg-[#0A2540] flex items-center justify-center p-4 font-arabic">
      <div className="bg-[#1A1F25] border border-white/10 rounded-xl p-8 max-w-md w-full text-center shadow-2xl">
        <div className="flex justify-center mb-6">
            {status === 'loading' && (
                <div className="w-16 h-16 bg-[#0094FF]/20 rounded-full flex items-center justify-center animate-pulse">
                    <Loader2 className="w-8 h-8 text-[#0094FF] animate-spin" />
                </div>
            )}
            {status === 'success' && (
                <div className="w-16 h-16 bg-[#42FFB6]/20 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-[#42FFB6]" />
                </div>
            )}
            {status === 'error' && (
                <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
                    <XCircle className="w-8 h-8 text-red-400" />
                </div>
            )}
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-2">
            {status === 'loading' && 'جاري التحقق...'}
            {status === 'success' && 'تم بنجاح!'}
            {status === 'error' && 'خطأ في المصادقة'}
        </h2>
        
        <p className="text-[#F8F9FA]/70 mb-6">{message}</p>
        
        {status === 'error' && (
             <button 
                onClick={() => navigate('/login')}
                className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-6 py-2 rounded-lg transition-colors"
             >
                العودة لتسجيل الدخول
             </button>
        )}
      </div>
    </div>
  );
};

export default AuthCallback;
