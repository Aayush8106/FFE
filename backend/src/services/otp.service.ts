import { randomInt , createHmac } from 'node:crypto';
import db from "../config/database.js";

export const generateOtp = (): string => {
    return randomInt(1000, 10000).toString();
};

export const hashOtp = (otp: string): string => {
    const secret = process.env.OTP_HASH_SECRET;

    if (!secret) {
        throw new Error('OTP_HASH_SECRET is missing');
    }

    return createHmac('sha256', secret)
        .update(otp)
        .digest('hex');
};

export const saveOtp = (email: string, otp: string): void => {
    const otpHash = hashOtp(otp);

    const expiresAt =
        Math.floor(Date.now() / 1000) + 5 * 60;

    const statement = db.prepare(`
        INSERT INTO email_otps (
            email,
            otp_hash,
            expires_at
        )
        VALUES (?, ?, ?)

        ON CONFLICT(email) DO UPDATE SET
            otp_hash = excluded.otp_hash,
            expires_at = excluded.expires_at,
            created_at = unixepoch()
    `);

    statement.run(
        email.trim().toLowerCase(),
        otpHash,
        expiresAt
    );
};

export const verifyStoredOtp = (email: string, otp: string): boolean =>{
    
    type storedOtp = {
          otp_hash: string;
          expires_at: number;
    };
    const storedOtp =  db.prepare(`SELECT otp_hash, expires_at FROM email_otps WHERE email = ?`).get(email) as storedOtp | undefined;
    if(!storedOtp){
        return false;
    }

    const currentTime = Math.floor(Date.now() / 1000);
    if(storedOtp.expires_at < currentTime){
        db.prepare(`DELETE FROM email_otps WHERE email = ?`).run(email);
        return false;
    }

    const enteredOtpHash = hashOtp(otp);
    if(enteredOtpHash !== storedOtp.otp_hash){
        return false;
    }

    return true;
};

export const deleteStoredOtp = (email: string): void => {
     db.prepare(`DELETE FROM email_otps WHERE email = ?`).run(email);
};