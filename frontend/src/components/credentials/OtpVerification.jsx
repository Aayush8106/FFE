import { useEffect, useRef, useState } from 'react';
import './css/OtpVerification.css';

const OTP_LENGTH = 4;
const RESEND_SECONDS = 60;

function OtpVerification({ onSubmit, onResend , setAuthModal}) {
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationError, setVerificationError] = useState('');
  const inputRefs = useRef([]);

  useEffect(() => {
    if (secondsLeft === 0) return undefined;

    const timerId = setInterval(() => {
      setSecondsLeft((currentSeconds) => currentSeconds - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [secondsLeft]);

  const updateDigit = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const updatedOtp = [...otp];

    updatedOtp[index] = digit;
    setOtp(updatedOtp);

    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();

    const pastedOtp = event.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, OTP_LENGTH);

    if (!pastedOtp) return;

    const updatedOtp = Array(OTP_LENGTH).fill('');
    pastedOtp.split('').forEach((digit, index) => {
      updatedOtp[index] = digit;
    });

    setOtp(updatedOtp);
    inputRefs.current[Math.min(pastedOtp.length, OTP_LENGTH) - 1]?.focus();
  };

  const handleSubmit = async(event) => {
    event.preventDefault();
    setVerificationError('');

    const enteredOtp = otp.join('');
    if (enteredOtp.length !== OTP_LENGTH) return;

    setIsVerifying(true);
    try{
        await onSubmit?.(enteredOtp);
      }catch(error){
        setVerificationError(
          error.response?.data?.message || 'OTP verification failed'
        );
      }finally{
        setIsVerifying(false);
      } 
    
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;

    setOtp(Array(OTP_LENGTH).fill(''));
    setSecondsLeft(RESEND_SECONDS);
    inputRefs.current[0]?.focus();
    onResend?.();
  };

  const isOtpComplete = otp.every(Boolean);

  return (
    <div className="otp-modal-content">
      <div className="otp-header">
        <h2>Verify OTP</h2>
        <p>Enter the 4-digit OTP sent to your email address.</p>
      </div>

      <form className="otp-form" onSubmit={handleSubmit}>
        <div className="otp-inputs" onPaste={handlePaste}>
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(element) => {
                inputRefs.current[index] = element;
              }}
              type="text"
              inputMode="numeric"
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              maxLength={1}
              value={digit}
              onChange={(event) => updateDigit(index, event.target.value)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              aria-label={`OTP digit ${index + 1}`}
            />
          ))}
        </div>

        {verificationError && <p className='otp-error-message'>{verificationError}</p>}
        
        <button
          type="submit"
          className="otp-submit-btn"
          disabled={!isOtpComplete || isVerifying}
        >
          { isVerifying ? <span className="otp-spinner"></span> : 'Verify OTP'}
        </button>

        <button type="button" className="otp-back-btn" onClick={()=>setAuthModal('Signup')}>
          Back
        </button>
      </form>

      <div className="otp-resend">
        <span>Didn't receive OTP?</span>
        <button
          type="button"
          onClick={handleResend}
          disabled={secondsLeft > 0}
        >
          {secondsLeft > 0
            ? `Resend OTP in ${secondsLeft}s`
            : 'Resend OTP'}
        </button>
      </div>
    </div>
  );
}

export default OtpVerification;