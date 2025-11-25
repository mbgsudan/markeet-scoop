/**
 * useLogger Hook
 * React hook for easy logging throughout the application
 */

import { useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import logger from '@/lib/logger';

export const useLogger = () => {
    const { user } = useAuth();

    /**
     * Log with automatic user context
     */
    const logWithContext = useCallback((logFn, ...args) => {
        return logFn(...args);
    }, [user]);

    return {
        // Auth
        logLogin: useCallback((metadata) => logWithContext(logger.auth.login, metadata), [logWithContext]),
        logLogout: useCallback((metadata) => logWithContext(logger.auth.logout, metadata), [logWithContext]),
        logSignup: useCallback((metadata) => logWithContext(logger.auth.signup, metadata), [logWithContext]),

        // Navigation
        logPageView: useCallback((path, metadata) => logWithContext(logger.navigation.pageView, path, metadata), [logWithContext]),
        logRouteChange: useCallback((from, to, metadata) => logWithContext(logger.navigation.routeChange, from, to, metadata), [logWithContext]),

        // Dashboard
        logModuleView: useCallback((moduleName, metadata) => logWithContext(logger.dashboard.moduleView, moduleName, metadata), [logWithContext]),
        logDataExport: useCallback((dataType, metadata) => logWithContext(logger.dashboard.dataExport, dataType, metadata), [logWithContext]),
        logFilterApplied: useCallback((filters, metadata) => logWithContext(logger.dashboard.filterApplied, filters, metadata), [logWithContext]),
        logSearchPerformed: useCallback((query, metadata) => logWithContext(logger.dashboard.searchPerformed, query, metadata), [logWithContext]),

        // Admin
        logUserUpdated: useCallback((userId, changes, metadata) => logWithContext(logger.admin.userUpdated, userId, changes, metadata), [logWithContext]),
        logUserDeleted: useCallback((userId, metadata) => logWithContext(logger.admin.userDeleted, userId, metadata), [logWithContext]),
        logContentApproved: useCallback((contentId, contentType, metadata) => logWithContext(logger.admin.contentApproved, contentId, contentType, metadata), [logWithContext]),
        logContentRejected: useCallback((contentId, reason, metadata) => logWithContext(logger.admin.contentRejected, contentId, reason, metadata), [logWithContext]),

        // Product
        logProductViewed: useCallback((productId, productType, metadata) => logWithContext(logger.product.viewed, productId, productType, metadata), [logWithContext]),
        logAdViewed: useCallback((adId, metadata) => logWithContext(logger.product.adViewed, adId, metadata), [logWithContext]),
        logInfluencerViewed: useCallback((influencerId, metadata) => logWithContext(logger.product.influencerViewed, influencerId, metadata), [logWithContext]),

        // System
        logError: useCallback((error, context) => logWithContext(logger.system.error, error, context), [logWithContext]),
        logWarning: useCallback((message, metadata) => logWithContext(logger.system.warning, message, metadata), [logWithContext]),
        logInfo: useCallback((message, metadata) => logWithContext(logger.system.info, message, metadata), [logWithContext]),

        // Direct access to logger
        logger,
    };
};

export default useLogger;
