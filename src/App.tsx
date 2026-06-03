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
import ProtectedRoute from './pages/ProtectedRoute';
import EmployeeLayout from './layouts/EmployeeLayout';
import ResumeScanner from './pages/EMP/ResumeScanner';
import Candidate from './pages/EMP/Candidate';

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
        <Route path="/" element={
          <ProtectedRoute>
                 <DashboardLayout />
         </ProtectedRoute>
        }
         >
          <Route index element={<Navigate to="/login" replace />} />
          <Route path="profile" element={<Profile />} />
          <Route path="employees" element={<Employees />} />
          <Route path="clients" element={<Clients />} />
          <Route path="job-descriptions" element={<JobDescriptions />} />
          <Route path="candidates" element={<Candidates />} />
          <Route path="reports" element={<Reports />} />
           <Route path='empCandidate' element={<Candidate/>}/>
           <Route path="/scanner"  element={<ResumeScanner/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
