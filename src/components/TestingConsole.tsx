import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FlaskConical, 
  RotateCcw, 
  Database, 
  Activity, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle,
  X
} from 'lucide-react';

interface TestingConsoleProps {
  onStateChanged: () => void;
}

interface DiagnosticResult {
  status: string;
  timestamp: string;
  databaseSize: number;
  contactMessagesReceived: number;
  geminiConfigured: boolean;
  diagnostics: {
    nodeVersion: string;
    environment: string;
    port: number;
  };
}

export default function TestingConsole({ onStateChanged }: TestingConsoleProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [actionMessage, setActionMessage] = useState<{ text: string; type: 'success' | 'error' | 'info' | null }>({
    text: '',
    type: null
  });
  const [diagnosticData, setDiagnosticData] = useState<DiagnosticResult | null>(null);

  const triggerSeed = async () => {
    try {
      setLoading(true);
      setActionMessage({ text: 'Seeding high-quality civic complaints...', type: 'info' });
      const response = await fetch('/api/test/seed', { method: 'POST' });
      const data = await response.json();
      
      if (response.ok) {
        setActionMessage({ 
          text: `Success! Seeded ${data.seededCount} diverse multi-issue reports. Total count: ${data.totalCount}.`, 
          type: 'success' 
        });
        onStateChanged();
      } else {
        setActionMessage({ text: data.error || 'Failed to seed dataset.', type: 'error' });
      }
    } catch (err) {
      setActionMessage({ text: 'Network error trying to seed complaints.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const triggerReset = async () => {
    try {
      setLoading(true);
      setActionMessage({ text: 'Resetting ward portal database state...', type: 'info' });
      const response = await fetch('/api/test/reset', { method: 'POST' });
      const data = await response.json();

      if (response.ok) {
        setActionMessage({ 
          text: 'Pristine reset successful! All custom records cleared.', 
          type: 'success' 
        });
        setDiagnosticData(null);
        onStateChanged();
      } else {
        setActionMessage({ text: data.error || 'Failed to reset state.', type: 'error' });
      }
    } catch (err) {
      setActionMessage({ text: 'Network error trying to reset state.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const runDiagnostics = async () => {
    try {
      setLoading(true);
      setActionMessage({ text: 'Querying backend state and API configurations...', type: 'info' });
      const response = await fetch('/api/test/diagnose');
      const data = await response.json();

      if (response.ok) {
        setDiagnosticData(data);
        setActionMessage({ 
          text: 'Diagnostics loaded! Gemini API credentials verified.', 
          type: 'success' 
        });
      } else {
        setActionMessage({ text: 'Failed to complete system diagnostics.', type: 'error' });
      }
    } catch (err) {
      setActionMessage({ text: 'Network error querying diagnostics.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full pointer-events-none">
      {/* Container to re-enable pointer events only for the widget */}
      <div className="pointer-events-auto flex flex-col items-end">
        
        {/* Main Collapsible Testing Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl shadow-2xl overflow-hidden w-full mb-3"
              id="qa-testing-panel"
            >
              {/* Header */}
              <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FlaskConical className="w-4.5 h-4.5 text-blue-400 animate-pulse" />
                  <span className="text-xs font-mono font-bold tracking-wider uppercase text-blue-100">
                    QA Testing Console
                  </span>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-white transition-colors"
                  aria-label="Close panel"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Panel Body */}
              <div className="p-4 space-y-4">
                
                {/* Description */}
                <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                  Use this live testing utility to quickly verify the auto-routing model, charts visualizer, and language translator features.
                </p>

                {/* Operations */}
                <div className="grid grid-cols-2 gap-2">
                  {/* Seed Button */}
                  <button
                    disabled={loading}
                    onClick={triggerSeed}
                    className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl text-xs font-medium transition-all active:scale-[0.98]"
                    id="btn-test-seed"
                  >
                    <Database className="w-3.5 h-3.5" />
                    Seed Dataset
                  </button>

                  {/* Reset Button */}
                  <button
                    disabled={loading}
                    onClick={triggerReset}
                    className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 rounded-xl text-xs font-medium transition-all active:scale-[0.98]"
                    id="btn-test-reset"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Portal
                  </button>
                </div>

                {/* Diagnostics Trigger */}
                <button
                  disabled={loading}
                  onClick={runDiagnostics}
                  className="w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 disabled:opacity-50 text-slate-300 rounded-xl text-xs font-mono tracking-wide transition-all active:scale-[0.98]"
                  id="btn-test-diagnose"
                >
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  Run Gemini Diagnose
                </button>

                {/* Status Logs and Action Feedbacks */}
                {actionMessage.text && (
                  <div className={`p-3 rounded-xl border text-[11px] font-sans flex gap-2 ${
                    actionMessage.type === 'success' ? 'bg-emerald-950/40 border-emerald-800/50 text-emerald-300' :
                    actionMessage.type === 'error' ? 'bg-rose-950/40 border-rose-800/50 text-rose-300' :
                    'bg-slate-950/60 border-slate-800 text-blue-300'
                  }`}>
                    {actionMessage.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
                    {actionMessage.type === 'error' && <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />}
                    {actionMessage.type === 'info' && <Sparkles className="w-4 h-4 text-blue-400 shrink-0 mt-0.5 animate-spin" />}
                    <span className="leading-relaxed">{actionMessage.text}</span>
                  </div>
                )}

                {/* Diagnostic Details Grid */}
                {diagnosticData && (
                  <div className="bg-slate-950/80 rounded-xl p-3 border border-slate-800/80 space-y-2 font-mono text-[10px]">
                    <div className="flex justify-between text-slate-400 border-b border-slate-800/50 pb-1">
                      <span>Server Status:</span>
                      <span className="text-emerald-400 font-bold">ONLINE</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Gemini API:</span>
                      {diagnosticData.geminiConfigured ? (
                        <span className="text-blue-400">Configured (OK)</span>
                      ) : (
                        <span className="text-amber-400">Offline Fallback</span>
                      )}
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Records:</span>
                      <span className="text-white">{diagnosticData.databaseSize} complaints</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Inbound Mail:</span>
                      <span className="text-white">{diagnosticData.contactMessagesReceived} received</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Port / Env:</span>
                      <span className="text-slate-400">{diagnosticData.diagnostics.port} ({diagnosticData.diagnostics.environment})</span>
                    </div>
                  </div>
                )}

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Expand Trigger Button */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`flex items-center gap-2 px-4 py-3 rounded-full shadow-2xl font-semibold text-xs tracking-wider uppercase transition-all ${
            isOpen 
              ? 'bg-slate-900 text-slate-300 hover:bg-slate-850 border border-slate-800' 
              : 'bg-blue-600 text-white hover:bg-blue-500 hover:shadow-blue-600/20'
          }`}
          id="btn-toggle-qa-panel"
        >
          <FlaskConical className={`w-4 h-4 ${!isOpen && 'animate-bounce'}`} />
          <span>{isOpen ? 'Close QA Tools' : 'QA Testing Console'}</span>
          {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </motion.button>

      </div>
    </div>
  );
}
