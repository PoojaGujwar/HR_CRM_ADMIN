import React, { use } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  Users, 
  Building2, 
  FileText, 
  UserCheck, 
  BarChart3, 
  LogOut,
  Briefcase
} from 'lucide-react';

const DashboardLayout: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };
     const user = localStorage.getItem("user")
     console.log(user,"HERE")
  const navItems = [
    { path: '/employees', label: 'Employee', icon: <Users size={20} /> },
    { path: '/clients', label: 'Client', icon: <Building2 size={20} /> },
    { path: '/job-descriptions', label: 'Job Description', icon: <FileText size={20} /> },
    { path: '/candidates', label: 'Candidate', icon: <UserCheck size={20} /> },
    { path: '/reports', label: 'Report', icon: <BarChart3 size={20} /> },
  ];

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <Briefcase size={28} />
          <span>HR CRM Admin</span>
        </div>
        <nav className="sidebar-nav">
          
          {navItems.map((item) => (
            <NavLink 
              key={item.path}
              to={item.path} 
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              {item.icon}
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto">
          <button className="nav-item w-full" onClick={handleLogout} style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
            <LogOut size={20} />
            <span className="nav-label">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="header">
          <div className="header-user" onClick={() => navigate('/profile')}>
            <div className="avatar">A</div>
            <span>Admin User</span>
          </div>
        </header>
        <div className="page-content animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
