import React from 'react';
import { Landmark, ShieldAlert, Heart, HelpCircle } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  return (
    <footer className="bg-white text-slate-600 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and About */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-blue-500 p-0.5 flex items-center justify-center shadow-sm">
                <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                  <Landmark className="w-4.5 h-4.5 text-blue-600" />
                </div>
              </div>
              <span className="font-sans font-bold text-lg tracking-tight text-slate-900">
                Nagar<span className="text-blue-600">Mithra</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-4 max-w-sm">
              An advanced, high-efficiency digital bridge connecting smart citizens with municipal administrative departments for prompt resolution of local grievances.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
              <ShieldAlert className="w-3.5 h-3.5 text-blue-600" />
              <span>Official Citizen Initiative. Safe, secure, and authenticated.</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-slate-900 font-bold text-xs tracking-wider uppercase mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => setCurrentPage('home')}
                  className="text-slate-500 hover:text-blue-600 transition-colors cursor-pointer font-medium"
                >
                  Dashboard Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('report')}
                  className="text-slate-500 hover:text-blue-600 transition-colors cursor-pointer font-medium"
                >
                  File a Complaint
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('about')}
                  className="text-slate-500 hover:text-blue-600 transition-colors cursor-pointer font-medium"
                >
                  About the Platform
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('contact')}
                  className="text-slate-500 hover:text-blue-600 transition-colors cursor-pointer font-medium"
                >
                  Contact Support
                </button>
              </li>
            </ul>
          </div>

          {/* Guidelines & Services */}
          <div>
            <h3 className="text-slate-900 font-bold text-xs tracking-wider uppercase mb-4">Services Mode</h3>
            <ul className="space-y-2 text-xs text-slate-500 font-medium">
              <li className="flex items-start gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5"></span>
                <span>Automated Language Triage (English, Hindi, Kannada, etc.)</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5"></span>
                <span>Automatic Departmental Allocation</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5"></span>
                <span>GPS Location Pinpointing & Mapping</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5"></span>
                <span>Ready for Next-Gen Gemini Image & Audio diagnostics</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-medium">
          <p>© 2026 NagarMithra Civic Corp. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              <div className="w-7 h-7 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[9px] font-bold text-slate-700">JD</div>
              <div className="w-7 h-7 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-[9px] font-bold text-blue-600">MS</div>
              <div className="w-7 h-7 rounded-full border-2 border-white bg-green-100 flex items-center justify-center text-[9px] font-bold text-green-600">RK</div>
            </div>
            <span className="text-slate-500 text-xs font-semibold">+12k Citizens reporting right now</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
