import React, { useState } from 'react';
import { Menu, X, Landmark, Compass, FileText, Info, Mail } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'report', label: 'Report Complaint', icon: FileText },
    { id: 'about', label: 'About', icon: Info },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <button
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-2.5 group focus:outline-none"
              id="logo-button"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-emerald-500 p-0.5 shadow-md shadow-blue-200/50 group-hover:scale-105 transition-all duration-300 flex items-center justify-center">
                <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                  <Landmark className="w-5.5 h-5.5 text-blue-600 group-hover:text-indigo-600 transition-colors" />
                </div>
              </div>
              <div className="flex flex-col items-start leading-none">
                <span className="font-sans font-bold text-xl tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                  Nagar<span className="text-blue-600">Mithra</span>
                </span>
                <span className="text-[10px] font-mono tracking-wider text-slate-400 mt-0.5 uppercase font-medium">
                  Your AI Civic Companion
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsOpen(false);
                  }}
                  id={`nav-link-${item.id}`}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-500 hover:text-blue-600 hover:bg-slate-50/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
            
            {/* CTA in Navbar */}
            <div className="pl-4">
              <button
                onClick={() => setCurrentPage('report')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-xs font-semibold shadow-md shadow-blue-100 hover:shadow-blue-200/50 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex items-center gap-1.5"
                id="nav-cta-report"
              >
                <FileText className="w-3.5 h-3.5" />
                Report Issue
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-50 focus:outline-none transition-all duration-200"
              aria-expanded="false"
              id="mobile-menu-button"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 animate-in slide-in-from-top duration-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsOpen(false);
                  }}
                  id={`mobile-nav-link-${item.id}`}
                  className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-base font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 pb-2 px-4 border-t border-slate-100">
              <button
                onClick={() => {
                  setCurrentPage('report');
                  setIsOpen(false);
                }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-xl font-bold shadow-md shadow-blue-100 flex items-center justify-center gap-2 cursor-pointer"
                id="mobile-nav-cta"
              >
                <FileText className="w-5 h-5" />
                Report Issue
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
