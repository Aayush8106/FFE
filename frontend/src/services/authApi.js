import axios from 'axios';

export const sendOtp = async (email) => {
    const response = await axios.post('/api/send-otp', {email});
    return response.data;
};

export const verifyOtp = async (signupData, otp) => {
    const response = await axios.post('/api/verify-otp',{...signupData , otp});
    return response.data;
};

export const loginUser = async (email , password) =>{
    const response = await axios.post('/api/login' , {email , password});
    return response.data;
}

export const getCurrentUser = async () => {
  const response = await axios.get('/api/me');

  return response.data;
};

export const logoutUser = async () => {
  const response = await axios.post('/api/logout');

  return response.data;
};