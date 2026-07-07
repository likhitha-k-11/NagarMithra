import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ComplaintView from './components/ComplaintView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import { Complaint } from './types';
import { AlertCircle } from 'lucide-react';
import TestingConsole from './components/TestingConsole';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  // Fetch all complaints from full-stack Express API
  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/complaints');
      if (response.ok) {
        const data = await response.json();
        setComplaints(data);
        setError('');
      } else {
        setError('Failed to fetch the live ward feed complaints list.');
      }
    } catch (err) {
      setError('Cannot reach full-stack server. Verify backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  // Custom route rendering helper
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomeView 
            setCurrentPage={setCurrentPage} 
            complaintsCount={complaints.length} 
          />
        );
      case 'report':
        return (
          <ComplaintView 
            onComplaintSubmitted={fetchComplaints} 
            complaints={complaints}
            setComplaints={setComplaints}
            isLoading={loading}
          />
        );
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      default:
        return (
          <HomeView 
            setCurrentPage={setCurrentPage} 
            complaintsCount={complaints.length} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900 antialiased text-slate-800">
      
      {/* Top Navbar */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Error alert if backend can't be reached */}
      {error && (
        <div className="bg-amber-50 border-b border-amber-100 px-4 py-3 text-amber-900 text-xs text-center flex items-center justify-center gap-1.5 font-medium">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>{error} Running in local state fallback mode.</span>
        </div>
      )}

      {/* Main Page Area with graceful fade and layout containment */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderPage()}
      </main>

      {/* Footer */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* Floating QA Testing & Seeding Console */}
      <TestingConsole onStateChanged={fetchComplaints} />
    </div>
  );
}
