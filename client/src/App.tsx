import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { Layout } from '@/components/layout/Layout';
import { Dashboard } from '@/pages/Dashboard';
import { Incidents } from '@/pages/Incidents';
import { IncidentDetail } from '@/pages/IncidentDetail';
import { Login } from '@/pages/Login';
import { Register } from '@/pages/Register';
import { AnimatePresence } from 'framer-motion';

import { Landing } from '@/pages/Landing';
import { ReportIncident } from '@/pages/ReportIncident';
import { Tactics } from '@/pages/Tactics';
import { Intel } from '@/pages/Intel';
import { Documentation } from '@/pages/Documentation';
import { ProcessingIncursion } from '@/pages/ProcessingIncursion';
import { CompanySetup } from '@/pages/CompanySetup';

import { IncidentSelector } from '@/pages/IncidentSelector';
import { LiveBackground } from '@/components/layout/LiveBackground';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/landing" />;
  return <Layout>{children}</Layout>;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/landing" element={<Landing />} />
        <Route path="/tactics" element={<Tactics />} />
        <Route path="/intel" element={<Intel />} />
        <Route path="/docs" element={<Documentation />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/incidents" element={<ProtectedRoute><Incidents /></ProtectedRoute>} />
        <Route path="/incidents/:id" element={<ProtectedRoute><IncidentDetail /></ProtectedRoute>} />
        <Route path="/processing/:id" element={<ProtectedRoute><ProcessingIncursion /></ProtectedRoute>} />
        <Route path="/report/select" element={<ProtectedRoute><IncidentSelector /></ProtectedRoute>} />
        <Route path="/report" element={<ProtectedRoute><ReportIncident /></ProtectedRoute>} />

        {/* Placeholders */}
        <Route path="/analytics" element={<ProtectedRoute><div className="text-white p-8">Analytics Module (Coming Soon)</div></ProtectedRoute>} />
        <Route path="/infrastructure" element={<ProtectedRoute><div className="text-white p-8">Infrastructure Module (Coming Soon)</div></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><div className="text-white p-8">Settings Module (Coming Soon)</div></ProtectedRoute>} />
        <Route path="/setup" element={<ProtectedRoute><CompanySetup /></ProtectedRoute>} />
        <Route path="/kb" element={<ProtectedRoute><div className="text-white p-8">Knowledge Base (Coming Soon)</div></ProtectedRoute>} />
      </Routes>
    </AnimatePresence>
  );
}


import { BackToTop } from '@/components/ui/BackToTop';

import { ToastProvider } from '@/components/ui/ToastProvider';

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <LiveBackground />
        <BackToTop />
        <Router>
          <AnimatedRoutes />
        </Router>
      </ToastProvider>
    </AuthProvider>
  )
}


export default App
