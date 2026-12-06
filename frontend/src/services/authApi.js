import axios from 'axios';

export const sendOtp = async (email) => {
    const response = await axios.post('/api/send-otp', {email});
    return response.data;
};

export const verifyOtp = async (signupData, otp) => {
    const response = await axios.post('/api/verify-otp',{...signupData , otp});
    return response.data;
};