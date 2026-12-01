import { signupData } from '../../data/credentials/signupData';
import { X } from 'lucide-react';
import './css/Signup.css';
import { useState } from 'react';

async function getOtp(email) {
  const response = await fetch("/api/getOtp",{method : "POST" ,  "Content-Type": "application/json" , body : JSON.stringify({ email })})
  return response;
}

function Signup({ onClose , setAuthModal }) {

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const[errors , setErrors] = useState({});
  const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  const phoneRegex = /^[6-9]\d{9}$/;
  const validateForm = (data)=>{
    const newErrors = {};

    if(!data.name.trim()){
      newErrors.name = "Name is Required.";
    }

     if (!emailRegex.test(data.email)) {
      newErrors.email = "Only Gmail addresses are allowed";
    }

    if (data.password.length < 8) {
      newErrors.password = "Minimum 8 characters required";
    }

    if (data.password !== data.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

      setErrors(newErrors);

    if(Object.keys(newErrors).length===0){
      async function waitForOtp() {
        await getOtp(data.email);
        return true; 
      }
      waitForOtp();
    }else{
      return false;
    }
  }

  const handleSubmit = (e)=>{

    e.preventDefault();
    const formdata = new FormData(e.target);
    const data = Object.fromEntries(formdata.entries());
    const isValid = validateForm(data);
    console.log(isValid);
    if(isValid){
      setAuthModal('OTP');
    }

  }

  return (
    <div className="signup-modal-content">
      <button className="auth-close-btn" onClick={onClose}>
        <X size={20} />
      </button>

      <div className="signup-header">
        <h2>{signupData.title}</h2>
        <p>{signupData.description}</p>
      </div>

      <form className="signup-form" onSubmit={handleSubmit}>

        {signupData.fields.map((field) => (
          <div className="signup-field" key={field.id}>
            <label htmlFor={field.name}>{field.label}</label>

            <div className="password-input-wrapper">
              <input
                type={
                  field.name === "password"
                    ? (showPassword ? "text" : "password")
                    : field.name === "confirmPassword"
                      ? (showConfirmPassword ? "text" : "password")
                      : field.type
                }
                name={field.name}
                id={field.name}
                placeholder={field.placeholder}
                maxLength={field.maxLength}
                inputMode={field.inputMode}
              />

              {field.showToggle && (
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => {
                    if (field.name === "password") {
                      setShowPassword(!showPassword);
                    } else {
                      setShowConfirmPassword(!showConfirmPassword);
                    }
                  }}
                >
                  {field.name === "password"
                    ? (showPassword ? "Hide" : "Show")
                    : (showConfirmPassword ? "Hide" : "Show")}
                </button>
              )}
            </div>

            {errors[field.name] && (
              <p className="error-message">
                {errors[field.name]}
              </p>
            )}
          </div>
        ))}

        <button type="submit" className="signup-submit-btn">
          {signupData.submitButton}
        </button>
      </form>

      <div className="signup-footer">
        {signupData.footerText} <a href="#" onClick={()=>setAuthModal('Login')}>{signupData.footerLink}</a>
      </div>
    </div>
  );
}

export default Signup;