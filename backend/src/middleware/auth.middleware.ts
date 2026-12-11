import type { Request, Response, NextFunction } from 'express';
import { getSessionUserId } from '../services/session.service.js';

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
    const token = req.cookies?.ffc_session;
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required'
        });
    }

    const userId = getSessionUserId(token);
    if (!userId) {
        res.clearCookie('ffc_session', { path: '/' });

        return res.status(401).json({
            success: false,
            message: 'Session is invalid or expired'
        });
    }

    res.locals.userId = userId;
    next();
};