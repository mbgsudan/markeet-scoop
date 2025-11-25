/**
 * NotificationContext
 * Global notification system using Supabase realtime
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabaseClient';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';

const NotificationContext = createContext();

export const useNotifications = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotifications must be used within NotificationProvider');
    }
    return context;
};

export const NotificationProvider = ({ children }) => {
    // Safe auth access - will be null if AuthProvider not available yet
    let user = null;
    try {
        const authContext = useAuth();
        user = authContext?.user;
    } catch (error) {
        // AuthProvider not available, continue without user
    }

    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [loading, setLoading] = useState(true);

    /**
     * Fetch notifications from Supabase
     */
    const fetchNotifications = useCallback(async () => {
        if (!user) {
            setNotifications([]);
            setUnreadCount(0);
            setLoading(false);
            return;
        }

        try {
            const { data, error } = await supabase
                .from('notifications')
                .select('*')
                .eq('user_id', user.id)
                .order('created_at', { ascending: false })
                .limit(50);

            if (error) throw error;

            setNotifications(data || []);
            setUnreadCount(data?.filter(n => !n.read).length || 0);
        } catch (error) {
            console.error('Failed to fetch notifications:', error);
        } finally {
            setLoading(false);
        }
    }, [user]);

    /**
     * Subscribe to realtime notifications
     */
    useEffect(() => {
        if (!user) return;

        // Initial fetch
        fetchNotifications();

        // Set up realtime subscription
        const channel = supabase
            .channel('notifications')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'notifications',
                    filter: `user_id=eq.${user.id}`,
                },
                (payload) => {
                    if (payload.eventType === 'INSERT') {
                        // New notification
                        const newNotification = payload.new;
                        setNotifications(prev => [newNotification, ...prev]);
                        setUnreadCount(prev => prev + 1);

                        // Show toast notification
                        showToast(newNotification);
                    } else if (payload.eventType === 'UPDATE') {
                        // Update existing notification
                        setNotifications(prev =>
                            prev.map(n => n.id === payload.new.id ? payload.new : n)
                        );

                        // Update unread count
                        if (payload.old.read !== payload.new.read) {
                            setUnreadCount(prev => payload.new.read ? prev - 1 : prev + 1);
                        }
                    } else if (payload.eventType === 'DELETE') {
                        // Remove deleted notification
                        setNotifications(prev => prev.filter(n => n.id !== payload.old.id));
                        if (!payload.old.read) {
                            setUnreadCount(prev => prev - 1);
                        }
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [user, fetchNotifications]);

    /**
     * Show toast notification
     */
    const showToast = (notification) => {
        const toastOptions = {
            duration: 5000,
            position: 'top-right',
        };

        switch (notification.type) {
            case 'success':
                toast.success(notification.message, toastOptions);
                break;
            case 'error':
                toast.error(notification.message, toastOptions);
                break;
            case 'warning':
                toast(notification.message, { ...toastOptions, icon: '⚠️' });
                break;
            default:
                toast(notification.message, toastOptions);
        }
    };

    /**
     * Mark notification as read
     */
    const markAsRead = async (notificationId) => {
        try {
            const { error } = await supabase
                .from('notifications')
                .update({ read: true })
                .eq('id', notificationId);

            if (error) throw error;
        } catch (error) {
            console.error('Failed to mark notification as read:', error);
        }
    };

    /**
     * Mark all notifications as read
     */
    const markAllAsRead = async () => {
        if (!user) return;

        try {
            const { error } = await supabase
                .from('notifications')
                .update({ read: true })
                .eq('user_id', user.id)
                .eq('read', false);

            if (error) throw error;

            setUnreadCount(0);
        } catch (error) {
            console.error('Failed to mark all as read:', error);
        }
    };

    /**
     * Delete notification
     */
    const deleteNotification = async (notificationId) => {
        try {
            const { error } = await supabase
                .from('notifications')
                .delete()
                .eq('id', notificationId);

            if (error) throw error;
        } catch (error) {
            console.error('Failed to delete notification:', error);
        }
    };

    /**
     * Create a new notification
     * (typically called by admin or system)
     */
    const createNotification = async (userId, title, message, type = 'info', category = 'system', metadata = {}) => {
        try {
            const { data, error } = await supabase
                .from('notifications')
                .insert([{
                    user_id: userId,
                    title,
                    message,
                    type,
                    category,
                    metadata,
                }])
                .select()
                .single();

            if (error) throw error;

            return data;
        } catch (error) {
            console.error('Failed to create notification:', error);
            return null;
        }
    };

    /**
     * Send notification to all users (broadcast)
     * (admin only)
     */
    const broadcastNotification = async (title, message, type = 'info', category = 'system', metadata = {}) => {
        try {
            // Get all user IDs
            const { data: users, error: usersError } = await supabase
                .from('auth.users')
                .select('id');

            if (usersError) throw usersError;

            // Create notification for each user
            const notifications = users.map(user => ({
                user_id: user.id,
                title,
                message,
                type,
                category,
                metadata,
            }));

            const { error } = await supabase
                .from('notifications')
                .insert(notifications);

            if (error) throw error;

            return true;
        } catch (error) {
            console.error('Failed to broadcast notification:', error);
            return false;
        }
    };

    const value = {
        notifications,
        unreadCount,
        loading,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        createNotification,
        broadcastNotification,
        refresh: fetchNotifications,
    };

    return (
        <NotificationContext.Provider value={value}>
            {children}
        </NotificationContext.Provider>
    );
};

export default NotificationContext;
