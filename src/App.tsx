import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Pages
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import Profile from './pages/Profile';
import Employees from './pages/Employees';
import Clients from './pages/Clients';
import JobDescriptions from './pages/JobDescriptions';
import Candidates from './pages/Candidates';
import Reports from './pages/Reports';
import Register from './pages/Register';
import ResetPassword from './pages/ResetPassword';
import EmployeeDashboard from './pages/EMP/EmployeeDashboard';
import Dashboard from './pages/EMP/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/register" element={<Register/>}/>
          <Route path="/reset-password" element={<ResetPassword/>}/>
        </Route>

        {/* Dashboard Routes */}
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/employees" replace />} />
          <Route path="profile" element={<Profile />} />
          <Route path="employees" element={<Employees />} />
          <Route path="clients" element={<Clients />} />
          <Route path="job-descriptions" element={<JobDescriptions />} />
          <Route path="candidates" element={<Candidates />} />
          <Route path="reports" element={<Reports />} />
        </Route>
       
        <Route path="/emp" element={<Dashboard/>}>
           <Route path='dashboard' element={<EmployeeDashboard/>}/>
        </Route>
        {/* Fallback */}
        {/* <Route path="*" element={<Navigate to="/login" replace />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
