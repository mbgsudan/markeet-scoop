/**
 * Logging Utility for Markeet Scoop SaaS
 * Centralized logging system that writes to Supabase
 */

import { supabase } from './supabaseClient';

/**
 * Log categories
 */
export const LOG_CATEGORIES = {
    AUTH: 'auth',
    NAVIGATION: 'navigation',
    DASHBOARD: 'dashboard',
    ADMIN: 'admin',
    PRODUCT: 'product',
    SYSTEM: 'system',
};

/**
 * Log action types
 */
export const LOG_ACTIONS = {
    // Auth
    LOGIN: 'login',
    LOGOUT: 'logout',
    SIGNUP: 'signup',
    PASSWORD_RESET: 'password_reset',

    // Navigation
    PAGE_VIEW: 'page_view',
    ROUTE_CHANGE: 'route_change',

    // Dashboard
    MODULE_VIEW: 'module_view',
    DATA_EXPORT: 'data_export',
    FILTER_APPLIED: 'filter_applied',
    SEARCH_PERFORMED: 'search_performed',

    // Admin
    USER_UPDATED: 'user_updated',
    USER_DELETED: 'user_deleted',
    CONTENT_APPROVED: 'content_approved',
    CONTENT_REJECTED: 'content_rejected',
    SETTINGS_CHANGED: 'settings_changed',

    // Product
    PRODUCT_VIEWED: 'product_viewed',
    AD_VIEWED: 'ad_viewed',
    INFLUENCER_VIEWED: 'influencer_viewed',

    // System
    ERROR: 'error',
    WARNING: 'warning',
    INFO: 'info',
};

/**
 * Get client information
 */
const getClientInfo = () => {
    if (typeof window === 'undefined') return {};

    return {
        user_agent: navigator.userAgent,
        // Note: IP address will be handled server-side in production
    };
};

/**
 * Main logging function
 * @param {string} category - Log category
 * @param {string} actionType - Action type
 * @param {object} metadata - Additional data
 * @returns {Promise<boolean>} - Success status
 */
export const log = async (category, actionType, metadata = {}) => {
    try {
        // Get current user
        const { data: { user } } = await supabase.auth.getUser();

        // Get client info
        const clientInfo = getClientInfo();

        // Create log entry
        const logEntry = {
            category,
            action_type: actionType,
            user_id: user?.id || null,
            metadata: {
                ...metadata,
                timestamp_client: new Date().toISOString(),
            },
            user_agent: clientInfo.user_agent,
        };

        // Insert into Supabase
        const { error } = await supabase
            .from('logs')
            .insert([logEntry]);

        if (error) {
            console.error('Failed to write log:', error);
            return false;
        }

        return true;
    } catch (error) {
        console.error('Logging error:', error);
        return false;
    }
};

/**
 * Convenience methods for common log types
 */
export const logger = {
    // Auth logs
    auth: {
        login: (metadata = {}) => log(LOG_CATEGORIES.AUTH, LOG_ACTIONS.LOGIN, metadata),
        logout: (metadata = {}) => log(LOG_CATEGORIES.AUTH, LOG_ACTIONS.LOGOUT, metadata),
        signup: (metadata = {}) => log(LOG_CATEGORIES.AUTH, LOG_ACTIONS.SIGNUP, metadata),
    },

    // Navigation logs
    navigation: {
        pageView: (path, metadata = {}) =>
            log(LOG_CATEGORIES.NAVIGATION, LOG_ACTIONS.PAGE_VIEW, { path, ...metadata }),
        routeChange: (from, to, metadata = {}) =>
            log(LOG_CATEGORIES.NAVIGATION, LOG_ACTIONS.ROUTE_CHANGE, { from, to, ...metadata }),
    },

    // Dashboard logs
    dashboard: {
        moduleView: (moduleName, metadata = {}) =>
            log(LOG_CATEGORIES.DASHBOARD, LOG_ACTIONS.MODULE_VIEW, { module: moduleName, ...metadata }),
        dataExport: (dataType, metadata = {}) =>
            log(LOG_CATEGORIES.DASHBOARD, LOG_ACTIONS.DATA_EXPORT, { dataType, ...metadata }),
        filterApplied: (filters, metadata = {}) =>
            log(LOG_CATEGORIES.DASHBOARD, LOG_ACTIONS.FILTER_APPLIED, { filters, ...metadata }),
        searchPerformed: (query, metadata = {}) =>
            log(LOG_CATEGORIES.DASHBOARD, LOG_ACTIONS.SEARCH_PERFORMED, { query, ...metadata }),
    },

    // Admin logs
    admin: {
        userUpdated: (userId, changes, metadata = {}) =>
            log(LOG_CATEGORIES.ADMIN, LOG_ACTIONS.USER_UPDATED, { userId, changes, ...metadata }),
        userDeleted: (userId, metadata = {}) =>
            log(LOG_CATEGORIES.ADMIN, LOG_ACTIONS.USER_DELETED, { userId, ...metadata }),
        contentApproved: (contentId, contentType, metadata = {}) =>
            log(LOG_CATEGORIES.ADMIN, LOG_ACTIONS.CONTENT_APPROVED, { contentId, contentType, ...metadata }),
        contentRejected: (contentId, reason, metadata = {}) =>
            log(LOG_CATEGORIES.ADMIN, LOG_ACTIONS.CONTENT_REJECTED, { contentId, reason, ...metadata }),
    },

    // Product logs
    product: {
        viewed: (productId, productType, metadata = {}) =>
            log(LOG_CATEGORIES.PRODUCT, LOG_ACTIONS.PRODUCT_VIEWED, { productId, productType, ...metadata }),
        adViewed: (adId, metadata = {}) =>
            log(LOG_CATEGORIES.PRODUCT, LOG_ACTIONS.AD_VIEWED, { adId, ...metadata }),
        influencerViewed: (influencerId, metadata = {}) =>
            log(LOG_CATEGORIES.PRODUCT, LOG_ACTIONS.INFLUENCER_VIEWED, { influencerId, ...metadata }),
    },

    // System logs
    system: {
        error: (error, context = {}) =>
            log(LOG_CATEGORIES.SYSTEM, LOG_ACTIONS.ERROR, {
                error: error.message || error,
                stack: error.stack,
                ...context
            }),
        warning: (message, metadata = {}) =>
            log(LOG_CATEGORIES.SYSTEM, LOG_ACTIONS.WARNING, { message, ...metadata }),
        info: (message, metadata = {}) =>
            log(LOG_CATEGORIES.SYSTEM, LOG_ACTIONS.INFO, { message, ...metadata }),
    },
};

export default logger;
