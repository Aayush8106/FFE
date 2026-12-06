import { ok } from 'assert/strict';
import { generateOtp , saveOtp , verifyStoredOtp , deleteStoredOtp } from '../services/otp.service.js';
import type { Request, Response } from 'express';
import { userExistsByEmail } from '../models/user.model.js';
import { randomUUID } from 'node:crypto';
import { hashPassword } from '../services/auth.service.js';
import { createUser , deleteUserById} from '../models/user.model.js';
import { createUserStorage , deleteUserStorage } from '../services/storage.service.js';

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
        deleteStoredOtp(email);

        return res.status(201).json({
            success: true,
            message: 'Account created successfully'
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