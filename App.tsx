import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import EnrollmentForm from './components/EnrollmentForm';
import AdminDashboard from './components/AdminDashboard';

const Layout = ({ children }: { children?: React.ReactNode }) => {
  const location = useLocation();
  const isAdmin = location.pathname.includes('admin');

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <nav className="bg-white shadow-sm border-b border-gray-200 no-print">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
               <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold mr-3">H</div>
               <span className="font-bold text-xl text-blue-900">Colegio La Herradura</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link to="/" className={`text-sm font-medium hover:text-blue-600 transition-colors ${!isAdmin ? 'text-blue-600' : 'text-gray-500'}`}>
                Formulario Apoderados
              </Link>
              <Link to="/admin" className={`text-sm font-medium hover:text-blue-600 transition-colors ${isAdmin ? 'text-blue-600' : 'text-gray-500'}`}>
                Administración
              </Link>
            </div>
          </div>
        </div>
      </nav>
      <main>
        {children}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<EnrollmentForm />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;