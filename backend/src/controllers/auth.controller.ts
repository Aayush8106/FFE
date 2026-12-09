import { ok } from 'assert/strict';
import { generateOtp , saveOtp , verifyStoredOtp , deleteStoredOtp } from '../services/otp.service.js';
import type { Request, Response } from 'express';
import { userExistsByEmail } from '../models/user.model.js';
import { randomUUID } from 'node:crypto';
import { hashPassword , comparePassword } from '../services/auth.service.js';
import { createUser , deleteUserById , findUserByEmail , findUserById } from '../models/user.model.js';
import { createUserStorage , deleteUserStorage } from '../services/storage.service.js';
import { createSession , getSessionUserId , deleteSession } from '../services/session.service.js';

const setSessionCookie = (res: Response, token: string): void => {
  res.cookie('ffc_session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/'
  });
};

export const homeController = (req: Request, res: Response): void => {
    res.send('<h1>Welcome to the TypeScript MVC Backend!</h1>');
};

export const sendOtp = async (req: Request, res: Response) => {

    const mailServiceKey = process.env.MAIL_SERVICE_KEY;
    const {email} = req.body;

    if(userExistsByEmail(email)){
        return res.status(409).send({success: false, message: 'Email already exists'});
    }

    const otp = generateOtp();
    saveOtp(email,otp);

    if (!mailServiceKey) {
        res.status(500).json({ message: 'MAIL_SERVICE_KEY is missing' });
        return;
    }

    const response = await fetch("https://otp-sender-reuseable.vercel.app/ffc/register" , {
        method : "POST",
        headers :{
        "Content-Type": "application/json",
        "x-api-key" : mailServiceKey
        },
        body : JSON.stringify({ email , otp})
    });

    const data = await response.json();

    return res.status(response.status).json(data);
}

export const verifyOtp = async (req : Request , res : Response) => {

    const { email, otp , password , name } = req.body;
    if(!email || !otp || !password || !name){
        return res.status(400).send({success: false, message: '"Name, email, password and OTP are required"'});
    }

    const isValid = verifyStoredOtp(email,otp);
    if(!isValid){
        return res.status(400).send({success: false, message: 'OTP is invalid or expired'});
    }

    const userId = randomUUID();

    try{

        const passwordHash = await hashPassword(password);
        createUser({id : userId , name , email , passwordHash});
        createUserStorage(userId , name);
        const session = createSession(userId);
        const createdUser = findUserById(userId);
        if(!createdUser) {
            throw new Error('Created user could not be loaded :(');
        }
        deleteStoredOtp(email);

        setSessionCookie(res, session.token);

        return res.status(201).json({
            success: true,
            message: 'Account created successfully :)',
            user: {
                id: createdUser.id,
                name: createdUser.name,
                email: createdUser.email,
                createdAt: createdUser.created_at
            }
        });

    }catch(error){
        
        deleteUserStorage(userId, name);
        deleteUserById(userId);

        console.error('ACCOUNT CREATION ERROR:', error);

    return res.status(500).json({
            success: false,
            message: 'Account could not be created :('
        });
    }
}

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const user = findUserByEmail(email);
    if (!user) {
        return res.status(401).json({
            success: false,
            message: 'Invalid email or password :('
        });
    }

    const isPasswordValid = await comparePassword(password , user.password_hash);
    if (!isPasswordValid) {
        return res.status(401).json({
            success: false,
            message: 'Invalid email or password :('
        });
    }

    const session = createSession(user.id);
    setSessionCookie(res, session.token);

    return res.status(200).json({
        success: true,
        message: 'Login successful',
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.created_at
        }
    });
};

export const getCurrentUser = (req: Request, res: Response) => {
    const token = req.cookies?.ffc_session;
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Not authenticated'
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

    const user = findUserById(userId);
    if (!user) {
        res.clearCookie('ffc_session', { path: '/' });

        return res.status(401).json({
            success: false,
            message: 'User no longer exists'
        });
    }

    return res.status(200).json({
        success: true,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.created_at
        }
    });

};

export const logout = (req: Request, res: Response) => {
    const token = req.cookies?.ffc_session;

    if (token) {
    deleteSession(token);
    }

    res.clearCookie('ffc_session', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/'
    });

    return res.status(200).json({
        success: true,
        message: 'Logout successful'
    });
};