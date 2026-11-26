import { signupData } from '../../data/credentials/signupData';
import { X } from 'lucide-react';
import './css/Signup.css';

function Signup({ onClose }) {
  return (
    <div className="signup-modal-content">
      <button className="auth-close-btn" onClick={onClose}>
        <X size={20} />
      </button>

      <div className="signup-header">
        <h2>{signupData.title}</h2>
        <p>{signupData.description}</p>
      </div>

      <form className="signup-form">
        {signupData.fields.map((field) => (
          <div className="signup-field" key={field.id}>
            <label htmlFor={field.name}>{field.label}</label>
            <input
              type={field.type}
              name={field.name}
              id={field.name}
              placeholder={field.placeholder}
            />
          </div>
        ))}

        <button type="submit" className="signup-submit-btn">
          {signupData.submitButton}
        </button>
      </form>

      <div className="signup-footer">
        {signupData.footerText} <a href="#">{signupData.footerLink}</a>
      </div>
    </div>
  );
}

export default Signup;