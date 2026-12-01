import { loginData } from '../../data/credentials/loginData.js';
import { X } from 'lucide-react';
import './css/Login.css';
import { useState } from 'react';

function Login({ onClose , setIsLoggedIn , setAuthModal}) {

  const [showPassword, setShowPassword] = useState(false);
  const [errors , setErrors] = useState({});

  const getLogin = (e)=>{
    e.preventDefault();

    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');

    if(email === 'admin' && password === 'admin'){
      setIsLoggedIn(true);
      setAuthModal(null);
    }else{return};
  }

  const validateForm = (data)=>{
    const newErrors = {};

    if(!data.name.trim()){
      newErrors.name = "Name is Required.";
    }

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
          <label>
            <input type="checkbox" />
            {loginData.rememberMe}
          </label>
          <a href="#">{loginData.forgotPassword}</a>
        </div>

        <button type="submit" className="login-submit-btn">
          {loginData.submitButton}
        </button>
      </form>

      <div className="login-footer">
        {loginData.footerText} <a href="#" onClick={()=>setAuthModal('Signup')}>{loginData.footerLink}</a>
      </div>
    </div>
  );
}

export default Login;