import { loginData } from '../../data/credentials/loginData.js';
import { X } from 'lucide-react';
import './css/Login.css';

function Login({ onClose , setIsLoggedIn , setAuthModal}) {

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
            <input
              type={field.type}
              name={field.name}
              id={field.name}
              placeholder={field.placeholder}
            />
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
        {loginData.footerText} <a href="#">{loginData.footerLink}</a>
      </div>
    </div>
  );
}

export default Login;