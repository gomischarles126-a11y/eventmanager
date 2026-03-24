import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import LandingPage   from './pages/LandingPage';
import Login         from './pages/Login';
import Register      from './pages/Register';
import ResetPassword from './pages/ResetPassword';
import Dashboard     from './pages/Dashboard';

const Private: React.FC<{ el: React.ReactElement }> = ({ el }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? el : <Navigate to="/login" replace />;
};

const App: React.FC = () => (
  <Routes>
    <Route path="/"               element={<LandingPage />} />
    <Route path="/login"          element={<Login />} />
    <Route path="/register"       element={<Register />} />
    <Route path="/reset-password" element={<ResetPassword />} />
    <Route path="/dashboard"      element={<Private el={<Dashboard />} />} />
    <Route path="*"               element={<Navigate to="/" replace />} />
  </Routes>
);

export default App;
