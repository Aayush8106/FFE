import { loginData } from '../../data/credentials/loginData.js';
import { X } from 'lucide-react';
import './css/Login.css';
import { useState } from 'react';
import { loginUser } from '../../services/authApi.js';

function Login({ onClose , setIsLoggedIn , setAuthModal , setCurrentUser }) {

  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [errors , setErrors] = useState({});

  const getLogin = async(e)=>{
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    const isValid = validateForm(data);
    if(!isValid) return;
    const {email , password} = data;
    setLoginError('');
    setIsLoggingIn(true);

    try{
      const result = await loginUser(email, password);

      if(result.success){
        setCurrentUser(result.user);
        setIsLoggedIn(true);
        setAuthModal(null);
      }
    }catch (error) {
      setLoginError(
        error.response?.data?.message || 'Login failed'
      );
      console.log(error.response?.data?.message || 'Login failed');
    }finally {
      setIsLoggingIn(false);
    }
  }

  const validateForm = (data)=>{
    const newErrors = {};

    if(!data.email.trim()){
      newErrors.email = "Email is Required.";
    }

    if(!data.password.trim()){
      newErrors.password = "Password is Required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length===0;
  }

  return (
    <div className="login-modal-content">
      <button className="auth-close-btn" onClick={onClose}>
        <X size={20} />
      </button>

      <div className="login-header">
        <h2>{loginData.title}</h2>
        <p>{loginData.description}</p>
      </div>

      <form className="login-form" onSubmit={getLogin}>
        {loginData.fields.map((field) => (
          <div className="login-field" key={field.id}>
            <label htmlFor={field.name}>{field.label}</label>
            <div className="password-input-wrapper">
            <input
              type={
                field.name === "password" ? showPassword ? "text" : "password" : field.type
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
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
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

        <div className="login-options">
          <a href="#">{loginData.forgotPassword}</a>
        </div>

        {loginError && <p className="login-api-error">{loginError}</p>}

        <button type="submit" className="login-submit-btn" disabled={isLoggingIn}>
          {isLoggingIn ? <span className="login-spinner"></span> : loginData.submitButton}
        </button>
      </form>

      <div className="login-footer">
        {loginData.footerText} <a href="#" onClick={()=>setAuthModal('Signup')}>{loginData.footerLink}</a>
      </div>
    </div>
  );
}

export default Login;