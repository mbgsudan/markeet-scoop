/**
 * RealtimeContext
 * Manages real-time subscriptions for the app
 */

import React, { createContext, useContext, useEffect, useCallback, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import logger from '@/lib/logger';

const RealtimeContext = createContext();

export const useRealtime = () => {
    const context = useContext(RealtimeContext);
    if (!context) {
        throw new Error('useRealtime must be used within RealtimeProvider');
    }
    return context;
};

export const RealtimeProvider = ({ children }) => {
    const [isConnected, setIsConnected] = useState(true);
    const [subscriptions, setSubscriptions] = useState({});

    /**
     * Subscribe to a table's changes
     * @param {string} table - Table name
     * @param {function} callback - Callback function when data changes
     * @param {object} filter - Optional filter
     * @returns {function} Unsubscribe function
     */
    const subscribe = useCallback((table, callback, filter = null) => {
        const channelName = `realtime:${table}:${Date.now()}`;

        let channelConfig = supabase
            .channel(channelName)
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: table,
                    ...(filter && { filter }),
                },
                (payload) => {
                    callback(payload);
                }
            );

        const channel = channelConfig.subscribe((status) => {
            if (status === 'SUBSCRIBED') {
                setIsConnected(true);
                logger.system.info('Realtime subscription established', { table, channelName });
            } else if (status === 'CLOSED') {
                setIsConnected(false);
                logger.system.warning('Realtime subscription closed', { table, channelName });
            } else if (status === 'CHANNEL_ERROR') {
                setIsConnected(false);
                logger.system.error(new Error('Realtime channel error'), { table, channelName });
            }
        });

        // Store subscription
        setSubscriptions(prev => ({
            ...prev,
            [channelName]: channel,
        }));

        // Return unsubscribe function
        return () => {
            supabase.removeChannel(channel);
            setSubscriptions(prev => {
                const newSubs = { ...prev };
                delete newSubs[channelName];
                return newSubs;
            });
        };
    }, []);

    /**
     * Subscribe to specific record changes
     */
    const subscribeToRecord = useCallback((table, recordId, callback) => {
        return subscribe(table, callback, `id=eq.${recordId}`);
    }, [subscribe]);

    /**
     * Subscribe to user-specific changes
     */
    const subscribeToUser = useCallback((table, userId, callback) => {
        return subscribe(table, callback, `user_id=eq.${userId}`);
    }, [subscribe]);

    /**
     * Cleanup all subscriptions on unmount
     */
    useEffect(() => {
        return () => {
            Object.values(subscriptions).forEach(channel => {
                supabase.removeChannel(channel);
            });
        };
    }, []);

    const value = {
        isConnected,
        subscribe,
        subscribeToRecord,
        subscribeToUser,
    };

    return (
        <RealtimeContext.Provider value={value}>
            {children}
        </RealtimeContext.Provider>
    );
};

export default RealtimeContext;
