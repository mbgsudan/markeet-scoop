
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Loader2 } from 'lucide-react';

const Signup = () => {
  const { language } = useLanguage();
  const { signup } = useAuth();
  const t = translations[language];
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    setIsSubmitting(true);
    const success = await signup(formData.name, formData.email, formData.password);
    if (success) {
      navigate('/dashboard');
    }
    setIsSubmitting(false);
  };

  return (
    <>
      <Helmet>
        <title>{t.nav.signup} - Markeet Scope</title>
      </Helmet>
      <div className="min-h-screen flex items-center justify-center py-20 px-4 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-card rounded-xl p-8 shadow-2xl"
          style={{ border: '1px solid hsl(var(--border))' }}
        >
          <div className="text-center mb-8">
            <img src="https://horizons-cdn.hostinger.com/063d55ae-4971-4283-9e3e-8986e7454d80/f19f8876ce5784f063a286c1d6150a53.png" alt="Logo" className="h-10 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-foreground mb-2">{t.signup.title}</h1>
            <p className="text-muted-foreground">{t.signup.subtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t.signup.name}</label>
              <div className="relative">
                <User className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg py-3 px-10 text-foreground focus:outline-none focus:border-primary"
                  placeholder="John Doe"
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t.signup.email}</label>
              <div className="relative">
                <Mail className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg py-3 px-10 text-foreground focus:outline-none focus:border-primary"
                  placeholder="name@company.com"
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t.signup.password}</label>
              <div className="relative">
                <Lock className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg py-3 px-10 text-foreground focus:outline-none focus:border-primary"
                  placeholder="••••••••"
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t.signup.confirmPassword}</label>
              <div className="relative">
                <Lock className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg py-3 px-10 text-foreground focus:outline-none focus:border-primary"
                  placeholder="••••••••"
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-bold">
              {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : t.signup.submit}
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            {t.signup.hasAccount} <Link to="/login" className="text-primary font-semibold hover:underline">{t.signup.login}</Link>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default Signup;
