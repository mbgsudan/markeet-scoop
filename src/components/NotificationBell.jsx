/**
 * NotificationBell Component
 * Displays notification badge and dropdown
 */

import React, { useState } from 'react';
import { Bell, X, Check, CheckCheck } from 'lucide-react';
import { useNotifications } from '@/contexts/NotificationContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { formatDistanceToNow } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

const NotificationBell = () => {
    const { language } = useLanguage();
    const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } = useNotifications();
    const [isOpen, setIsOpen] = useState(false);

    const t = language === 'en' ? {
        notifications: 'Notifications',
        markAllRead: 'Mark all as read',
        noNotifications: 'No notifications',
        noNotificationsDesc: 'You\'re all caught up!',
    } : {
        notifications: 'الإشعارات',
        markAllRead: 'تحديد الكل كمقروء',
        noNotifications: 'لا توجد إشعارات',
        noNotificationsDesc: 'لا توجد إشعارات جديدة!',
    };

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'success':
                return '✓';
            case 'error':
                return '✗';
            case 'warning':
                return '⚠';
            default:
                return 'ℹ';
        }
    };

    const getNotificationColor = (type) => {
        switch (type) {
            case 'success':
                return 'text-green-500';
            case 'error':
                return 'text-red-500';
            case 'warning':
                return 'text-yellow-500';
            default:
                return 'text-primary';
        }
    };

    return (
        <div className="relative">
            {/* Bell Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 hover:bg-muted rounded-lg transition-colors"
            >
                <Bell className="w-6 h-6 text-foreground" />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                )}
            </button>

            {/* Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <div
                            className="fixed inset-0 z-40"
                            onClick={() => setIsOpen(false)}
                        />

                        {/* Notification Panel */}
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute right-0 top-full mt-2 w-96 bg-card border border-border rounded-xl shadow-2xl z-50 max-h-[600px] flex flex-col"
                        >
                            {/* Header */}
                            <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                                <h3 className="font-bold text-foreground">{t.notifications}</h3>
                                {unreadCount > 0 && (
                                    <button
                                        onClick={markAllAsRead}
                                        className="text-sm text-primary hover:underline flex items-center gap-1"
                                    >
                                        <CheckCheck className="w-4 h-4" />
                                        {t.markAllRead}
                                    </button>
                                )}
                            </div>

                            {/* Notifications List */}
                            <div className="flex-1 overflow-y-auto">
                                {notifications.length === 0 ? (
                                    <div className="p-8 text-center">
                                        <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                                        <p className="text-foreground font-medium mb-1">{t.noNotifications}</p>
                                        <p className="text-sm text-muted-foreground">{t.noNotificationsDesc}</p>
                                    </div>
                                ) : (
                                    <div className="divide-y divide-border">
                                        {notifications.map((notification) => (
                                            <div
                                                key={notification.id}
                                                className={`p-4 hover:bg-muted/50 transition-colors cursor-pointer ${!notification.read ? 'bg-primary/5' : ''
                                                    }`}
                                                onClick={() => !notification.read && markAsRead(notification.id)}
                                            >
                                                <div className="flex items-start gap-3">
                                                    <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center ${getNotificationColor(notification.type)}`}>
                                                        {getNotificationIcon(notification.type)}
                                                    </div>

                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-start justify-between gap-2">
                                                            <h4 className="font-medium text-foreground text-sm">{notification.title}</h4>
                                                            {!notification.read && (
                                                                <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-1" />
                                                            )}
                                                        </div>

                                                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                                            {notification.message}
                                                        </p>

                                                        <div className="flex items-center justify-between mt-2">
                                                            <span className="text-xs text-muted-foreground">
                                                                {formatDistanceToNow(new Date(notification.created_at), { addSuffix: true })}
                                                            </span>

                                                            <button
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    deleteNotification(notification.id);
                                                                }}
                                                                className="text-muted-foreground hover:text-destructive transition-colors"
                                                            >
                                                                <X className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default NotificationBell;
