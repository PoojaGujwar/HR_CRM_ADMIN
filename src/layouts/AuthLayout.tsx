import React from 'react';
import { Outlet } from 'react-router-dom';
import { Briefcase } from 'lucide-react';

const AuthLayout: React.FC = () => {
  return (
    <div className="auth-layout">
      <div className="auth-card animate-fade-in">
        <div className="auth-logo">
          <Briefcase size={40} />
          <span>HR CRM Admin</span>
        </div>
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
