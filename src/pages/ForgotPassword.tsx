import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <h2 className="text-center mb-6">Reset Password</h2>
      {submitted ? (
        <div className="text-center">
          <p className="mb-6">If an account exists for that email, we have sent a password reset link.</p>
          <button className="btn btn-primary w-full" onClick={() => navigate('/login')}>Back to Login</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <p className="mb-4 text-center">Enter your email and we'll send you a link to reset your password.</p>
          <div className="input-group">
            <label>Email Address</label>
            <input type="email" required className="input-field" placeholder="admin@hrcrm.com" />
          </div>
          <button type="submit" className="btn btn-primary w-full mb-4">Send Reset Link</button>
          <div className="text-center">
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/login'); }} style={{ fontSize: '0.875rem' }}>
              Back to Login
            </a>
          </div>
        </form>
      )}
    </div>
  );
};

export default ForgotPassword;
