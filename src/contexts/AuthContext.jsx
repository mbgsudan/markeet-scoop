
import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/components/ui/use-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Check active sessions and subscribe to auth changes
    const getSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        setSession(session);
        if (session?.user) {
            const enrichedUser = {
                ...session.user,
                role: session.user.user_metadata?.role || 'user',
                name: session.user.user_metadata?.full_name || session.user.email.split('@')[0],
                avatar: (session.user.user_metadata?.full_name || 'U')[0].toUpperCase()
            };
            setUser(enrichedUser);
        } else {
            setUser(null);
        }
      } catch (error) {
        console.error('Session check failed', error);
      } finally {
        setLoading(false);
      }
    };

    getSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setSession(session);
      if (session?.user) {
         const enrichedUser = {
            ...session.user,
            role: session.user.user_metadata?.role || 'user',
            name: session.user.user_metadata?.full_name || session.user.email.split('@')[0],
            avatar: (session.user.user_metadata?.full_name || 'U')[0].toUpperCase()
        };
        setUser(enrichedUser);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      toast({
        title: "Login Failed",
        description: error.message,
        variant: "destructive"
      });
      setLoading(false);
      return false;
    }

    toast({
      title: "Welcome back!",
      description: "Successfully logged in."
    });
    setLoading(false);
    return true;
  };

  const logout = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signOut();
    if (error) {
        console.error('Logout error', error);
    }
    setUser(null);
    setSession(null);
    setLoading(false);
    toast({
        title: "Logged out",
        description: "See you soon!"
    });
  };

  const signup = async (name, email, password) => {
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          role: 'user',
        },
        // Important: This is where we set the callback URL for confirmation emails
        emailRedirectTo: "https://orchid-falcon-781296.hostingersite.com/auth/callback", 
      },
    });

    if (error) {
      toast({
        title: "Signup Failed",
        description: error.message,
        variant: "destructive"
      });
      setLoading(false);
      return false;
    }

    if (data?.user && !data?.session) {
         toast({
            title: "Account Created",
            description: "Please check your email for the verification link."
         });
    } else {
         toast({
            title: "Account Created",
            description: "Welcome to Markeet Scope!"
         });
    }
    
    setLoading(false);
    return true;
  };

  return (
    <AuthContext.Provider value={{ user, session, login, logout, signup, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
