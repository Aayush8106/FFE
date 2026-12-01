import { ok } from 'assert/strict';
import type { Request, Response } from 'express';

export const homeController = (req: Request, res: Response): void => {
    res.send('<h1>Welcome to the TypeScript MVC Backend!</h1>');
};

export const otpSenderAPI = async (req: Request, res: Response) =>{

    const mailServiceKey = process.env.MAIL_SERVICE_KEY;
    const {email} = req.body;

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
        body : JSON.stringify({ email })
    });

    const data = await response.json();

    if(!data.success == true){
        return false;
    }else{
        return true;
    }
}