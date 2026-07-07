import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, Mic, MicOff, MapPin, Languages, Send, FileText, CheckCircle2, 
  AlertCircle, ShieldCheck, RefreshCw, Sparkles, Brain, Search, Filter, ArrowDown,
  ShieldAlert, Users, Leaf, Accessibility, Activity, Globe, Download
} from 'lucide-react';
import { Complaint } from '../types';

const ComplaintSkeleton = () => (
  <div className="bg-white border border-slate-200/50 rounded-2xl p-5 space-y-4 animate-pulse">
    <div className="flex items-center justify-between">
      <div className="h-4 bg-slate-250 rounded-full w-24" />
      <div className="h-4 bg-slate-150 rounded-full w-12" />
    </div>
    <div className="space-y-2">
      <div className="h-5 bg-slate-250 rounded-full w-3/4" />
      <div className="h-3 bg-slate-150 rounded-full w-5/6" />
      <div className="h-3 bg-slate-150 rounded-full w-2/3" />
    </div>
    <div className="flex gap-2">
      <div className="h-8 bg-slate-200 rounded-xl w-24 animate-pulse" />
      <div className="h-8 bg-slate-200 rounded-xl w-32 animate-pulse" />
    </div>
  </div>
);

interface ComplaintViewProps {
  onComplaintSubmitted: () => void;
  complaints: Complaint[];
  setComplaints: React.Dispatch<React.SetStateAction<Complaint[]>>;
  isLoading?: boolean;
}

const CivicPriorityDetails = ({ aiClassification }: { aiClassification: any }) => {
  if (!aiClassification || typeof aiClassification.priorityIndex === 'undefined') return null;

  const score = aiClassification.priorityIndex;
  const safety = aiClassification.safetyRisk ?? 50;
  const publicImpact = aiClassification.publicImpact ?? 50;
  const accessibility = aiClassification.accessibilityImpact ?? 50;
  const environmental = aiClassification.environmentalImpact ?? 50;
  const urgency = aiClassification.urgencyScore ?? 50;
  const explanation = aiClassification.priorityExplanation ?? '';

  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="mt-3 bg-gradient-to-br from-slate-50 to-slate-100/50 border border-slate-200/50 rounded-2xl p-4 space-y-4">
      <div className="flex items-center gap-2">
        <Activity className="w-4 h-4 text-blue-600 animate-pulse" />
        <span className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider">
          Civic Priority Index Metrics
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6 bg-white border border-slate-200/40 rounded-xl p-4 shadow-sm">
        {/* Circular Score Card */}
        <div className="relative flex items-center justify-center shrink-0">
          <svg className="w-20 h-20 transform -rotate-90">
            {/* Background Circle */}
            <circle
              cx="40"
              cy="40"
              r={radius}
              className="stroke-slate-100"
              strokeWidth="6"
              fill="transparent"
            />
            {/* Foreground Circle */}
            <motion.circle
              cx="40"
              cy="40"
              r={radius}
              className={`transition-all duration-1000 ease-out ${
                score >= 75 ? 'stroke-red-500' : score >= 50 ? 'stroke-amber-500' : 'stroke-green-500'
              }`}
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: strokeDashoffset }}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-extrabold text-slate-950 tracking-tight">{score}</span>
            <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Index</span>
          </div>
        </div>

        {/* Detailed Metrics Progress Bars */}
        <div className="w-full space-y-2.5 text-[10px]">
          {/* Safety Risk */}
          <div className="space-y-1">
            <div className="flex justify-between font-semibold text-slate-600">
              <span className="flex items-center gap-1"><ShieldAlert className="w-3 h-3 text-red-500" /> Safety Risk</span>
              <span className="font-bold text-slate-900">{safety}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${safety}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-red-500 rounded-full"
              />
            </div>
          </div>

          {/* Public Impact */}
          <div className="space-y-1">
            <div className="flex justify-between font-semibold text-slate-600">
              <span className="flex items-center gap-1"><Users className="w-3 h-3 text-blue-500" /> Public Impact</span>
              <span className="font-bold text-slate-900">{publicImpact}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${publicImpact}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-blue-500 rounded-full"
              />
            </div>
          </div>

          {/* Accessibility Impact */}
          <div className="space-y-1">
            <div className="flex justify-between font-semibold text-slate-600">
              <span className="flex items-center gap-1"><Accessibility className="w-3 h-3 text-indigo-500" /> Accessibility Impact</span>
              <span className="font-bold text-slate-900">{accessibility}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${accessibility}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-indigo-500 rounded-full"
              />
            </div>
          </div>

          {/* Environmental Impact */}
          <div className="space-y-1">
            <div className="flex justify-between font-semibold text-slate-600">
              <span className="flex items-center gap-1"><Leaf className="w-3 h-3 text-emerald-500" /> Environmental Impact</span>
              <span className="font-bold text-slate-900">{environmental}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${environmental}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-emerald-500 rounded-full"
              />
            </div>
          </div>

          {/* Urgency */}
          <div className="space-y-1">
            <div className="flex justify-between font-semibold text-slate-600">
              <span className="flex items-center gap-1"><AlertCircle className="w-3 h-3 text-amber-500" /> Urgency Score</span>
              <span className="font-bold text-slate-900">{urgency}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${urgency}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-amber-500 rounded-full"
              />
            </div>
          </div>
        </div>
      </div>

      {explanation && (
        <p className="text-[11px] text-slate-500 leading-relaxed font-medium pl-1">
          💡 <span className="font-bold text-slate-600">Assessment:</span> {explanation}
        </p>
      )}
    </div>
  );
};

const ProfessionalComplaintTranslator = ({ 
  originalText, 
  defaultLanguage = 'English' 
}: { 
  originalText: string; 
  defaultLanguage?: string; 
}) => {
  const [targetLang, setTargetLang] = useState(defaultLanguage);
  const [translatedText, setTranslatedText] = useState<string>('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // When originalText changes, reset translated state
  useEffect(() => {
    setTranslatedText('');
    setTargetLang(defaultLanguage);
    setError(null);
  }, [originalText, defaultLanguage]);

  const handleTranslate = async (lang: string) => {
    setTargetLang(lang);
    if (lang === 'English') {
      setTranslatedText('');
      setError(null);
      return;
    }

    setIsTranslating(true);
    setError(null);

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: originalText,
          targetLanguage: lang
        })
      });

      if (response.ok) {
        const data = await response.json();
        setTranslatedText(data.translatedText);
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to translate complaint.');
      }
    } catch (err) {
      setError('Connection failure during translation.');
    } finally {
      setIsTranslating(false);
    }
  };

  const translationOptions = [
    { code: 'English', label: 'English' },
    { code: 'Hindi', label: 'हिन्दी (Hindi)' },
    { code: 'Telugu', label: 'తెలుగు (Telugu)' },
    { code: 'Kannada', label: 'ಕನ್ನಡ (Kannada)' }
  ];

  const displayText = targetLang === 'English' || !translatedText ? originalText : translatedText;

  return (
    <div className="space-y-3">
      {/* Translation tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-100/80 border border-slate-200/50 rounded-2xl p-2">
        <span className="flex items-center gap-1.5 text-[10px] font-extrabold text-slate-600 uppercase tracking-wider pl-1">
          <Globe className="w-3.5 h-3.5 text-blue-600 animate-pulse" /> Translate Formal Draft:
        </span>
        <div className="flex items-center gap-1">
          {translationOptions.map((opt) => (
            <button
              key={opt.code}
              type="button"
              onClick={() => handleTranslate(opt.code)}
              disabled={isTranslating}
              className={`px-2.5 py-1.5 rounded-xl text-[10px] font-extrabold transition-all cursor-pointer border ${
                targetLang === opt.code
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              } disabled:opacity-50`}
            >
              {opt.code}
            </button>
          ))}
        </div>
      </div>

      {/* Complaint card itself */}
      <div className="bg-gradient-to-br from-blue-50/50 to-blue-50/10 border border-blue-200/60 rounded-2xl p-4 shadow-md shadow-blue-950/5 relative overflow-hidden transition-all duration-300">
        <div className="absolute top-0 left-0 w-1 h-full bg-blue-600" />
        <div className="flex items-center justify-between mb-2">
          <span className="text-[9px] font-extrabold text-blue-600 uppercase tracking-wider flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-blue-600" />
            {targetLang === 'English' ? 'Professional Complaint' : `${targetLang} Translation`}
          </span>
          <span className="text-[8px] font-mono font-bold text-blue-500 bg-blue-100/60 px-2 py-0.5 rounded-full uppercase tracking-wider">
            {targetLang === 'English' ? 'Official Draft' : `Translated`}
          </span>
        </div>

        {isTranslating ? (
          <div className="flex flex-col items-center justify-center py-6 space-y-2">
            <RefreshCw className="w-5 h-5 text-blue-600 animate-spin" />
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Translating official copy...</span>
          </div>
        ) : error ? (
          <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 font-semibold">
            ❌ {error}
          </div>
        ) : (
          <p className="text-xs text-slate-800 font-medium leading-relaxed whitespace-pre-wrap">
            {displayText}
          </p>
        )}
      </div>
    </div>
  );
};

const DepartmentCopiesDisplay = ({ 
  copies, 
  complaintId 
}: { 
  copies?: { departmentName: string; reasonForAssignment: string; generatedComplaint: string; }[];
  complaintId: string;
}) => {
  if (!copies || copies.length === 0) return null;

  const downloadCopy = (deptName: string, reason: string, complaintText: string) => {
    const content = `DEPARTMENT: ${deptName}
REASON FOR JURISDICTIONAL ASSIGNMENT: ${reason}
COMPLAINT ID: ${complaintId}
DATE: ${new Date().toLocaleDateString()}
======================================================================
OFFICIAL GRIEVANCE SUBMISSION COPY
======================================================================

${complaintText}

======================================================================
Generated by CivicCare AI Smart Neighborhood Dashboard
`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `complaint_${complaintId}_${deptName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <div className="mt-4 space-y-3.5 border-t border-dashed border-slate-200 pt-4">
      <div className="flex items-center justify-between pl-1">
        <div className="flex items-center gap-1.5">
          <Brain className="w-4 h-4 text-purple-600 animate-pulse" />
          <span className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider">
            Jurisdictional Split & Routing ({copies.length} Departments)
          </span>
        </div>
        <span className="text-[9px] bg-purple-100 text-purple-700 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
          AI Auto-Routed
        </span>
      </div>

      <p className="text-[10.5px] text-slate-500 leading-relaxed font-medium pl-1">
        This complaint has been analyzed and routed to multiple departments. Each department gets a tailored official copy.
      </p>

      <div className="grid grid-cols-1 gap-3.5">
        {copies.map((copy, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-white border border-slate-200/60 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden"
          >
            {/* Left border accent */}
            <div className="absolute top-0 left-0 w-1 h-full bg-purple-600" />
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3">
              <div className="flex-1">
                <span className="text-[9px] font-extrabold text-purple-600 uppercase tracking-wider block mb-0.5">Department Concern</span>
                <h4 className="text-[13px] font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-purple-600 rounded-full shrink-0" />
                  {copy.departmentName}
                </h4>
              </div>
              
              <button
                type="button"
                onClick={() => downloadCopy(copy.departmentName, copy.reasonForAssignment, copy.generatedComplaint)}
                className="inline-flex items-center justify-center gap-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 hover:text-purple-800 text-[10px] font-extrabold px-3 py-1.5 rounded-xl cursor-pointer transition-all border border-purple-200/40 hover:border-purple-300/60 hover:shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                Download Copy (.txt)
              </button>
            </div>

            {/* Reason for Assignment */}
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 mb-3.5">
              <span className="text-[8px] font-extrabold text-slate-400 uppercase tracking-wider block mb-0.5">Reason for Assignment</span>
              <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                {copy.reasonForAssignment}
              </p>
            </div>

            {/* Expandable Generated Complaint */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="w-full flex items-center justify-between text-[10px] font-extrabold text-slate-600 uppercase tracking-wider py-1.5 px-3 hover:text-slate-900 transition-colors cursor-pointer bg-slate-50/40 hover:bg-slate-50 border border-slate-150 rounded-lg"
              >
                <span>View Tailored Official Copy</span>
                <span className="text-purple-600 font-bold">
                  {expandedIndex === index ? 'Collapse ▲' : 'Expand ▼'}
                </span>
              </button>

              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-gradient-to-br from-purple-50/40 to-white border border-purple-100 rounded-xl p-3.5 mt-2.5 shadow-inner">
                      <p className="text-[11.5px] text-slate-700 font-mono leading-relaxed whitespace-pre-wrap">
                        {copy.generatedComplaint}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default function ComplaintView({ 
  onComplaintSubmitted, 
  complaints, 
  setComplaints,
  isLoading = false
}: ComplaintViewProps) {
  // Form state
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Roads & Footpaths');
  const [language, setLanguage] = useState('English');
  const [location, setLocation] = useState('');
  const [imageFile, setImageFile] = useState<string | null>(null);
  
  // Interface state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [lastAnalyzedComplaint, setLastAnalyzedComplaint] = useState<Complaint | null>(null);
  
  // Real voice speech recognition states
  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  // Clean up recognition instance on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  // Voice recording simulation state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(5);

  // Filter/Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [expandedRewrites, setExpandedRewrites] = useState<Record<string, boolean>>({});

  const toggleRewrite = (id: string) => {
    setExpandedRewrites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // List of pre-defined categories
  const categories = [
    'Roads & Footpaths',
    'Streetlighting',
    'Solid Waste Management',
    'Water Supply & Sewerage',
    'Trees & Public Parks',
    'Other Civic Issues'
  ];

  // List of pre-defined languages
  const languages = [
    { code: 'English', label: 'English' },
    { code: 'Hindi', label: 'हिन्दी (Hindi)' },
    { code: 'Telugu', label: 'తెలుగు (Telugu)' },
    { code: 'Kannada', label: 'ಕನ್ನಡ (Kannada)' }
  ];

  const startRealSpeechToText = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechError("Speech recognition not supported in this browser. Running mock simulation instead.");
      simulateVoiceInput();
      return;
    }

    try {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;

      let langCode = 'en-US';
      if (language === 'Hindi') langCode = 'hi-IN';
      else if (language === 'Telugu') langCode = 'te-IN';
      else if (language === 'Kannada') langCode = 'kn-IN';
      rec.lang = langCode;

      rec.onstart = () => {
        setIsListening(true);
        setSpeechError(null);
      };

      rec.onerror = (e: any) => {
        console.error("Speech error", e);
        if (e.error === 'not-allowed') {
          setSpeechError("Microphone permission denied. (Try opening in a new tab if in iframe)");
        } else {
          setSpeechError(`Speech error: ${e.error}`);
        }
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      rec.onresult = (e: any) => {
        const resultText = e.results[0][0].transcript;
        if (resultText) {
          setDescription(prev => prev ? prev + " " + resultText : resultText);
        }
      };

      recognitionRef.current = rec;
      rec.start();
    } catch (err) {
      console.error("Speech initialization err", err);
      setSpeechError("Failed to initialize microphone.");
      simulateVoiceInput();
    }
  };

  const stopRealSpeechToText = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  // Auto-fill coordinates for delightful location simulation
  const handleAutoLocation = () => {
    setLocation('Sector 4, Main Ward Office Grid (Lat: 12.9716, Lng: 77.5946)');
  };

  // Convert uploaded image to base64 for submission
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageFile(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Simulation of voice transcription
  const simulateVoiceInput = () => {
    setIsRecording(true);
    setRecordingSeconds(5);
    
    const interval = setInterval(() => {
      setRecordingSeconds(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsRecording(false);
          
          // Random mock civic transcription to delight the user
          const mockTranscriptions = [
            "There is a deep pothole right outside the central market gate causing massive traffic bottlenecks.",
            "Water leakage reported from the main pipeline on Park Street, flooding the entire footpath.",
            "The garbage container is overflowing for four days near block B, heavy bad smell.",
            "Four streetlights are completely dark near Sector 4 corner since Monday night."
          ];
          const randomText = mockTranscriptions[Math.floor(Math.random() * mockTranscriptions.length)];
          setDescription(prevDesc => prevDesc ? prevDesc + " " + randomText : randomText);
          return 5;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Handle complaint submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description) {
      setSubmitStatus('error');
      setErrorMessage('Please describe the civic issue in detail.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description,
          category,
          language,
          location: location || 'GPS Coordinates Assigned (Sector 4)',
          imageUrl: imageFile
        })
      });

      if (response.ok) {
        const data = await response.json();
        setLastAnalyzedComplaint(data);
        setSubmitStatus('success');
        setDescription('');
        setImageFile(null);
        setLocation('');
        onComplaintSubmitted(); // Fetch the newly refreshed list from main component
      } else {
        const data = await response.json();
        setSubmitStatus('error');
        setErrorMessage(data.error || 'Failed to submit complaint.');
      }
    } catch (err) {
      setSubmitStatus('error');
      setErrorMessage('Failed to connect to the backend server. Please verify connections.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter complaints based on Search and Category selection
  const filteredComplaints = complaints.filter(comp => {
    const matchesSearch = comp.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          comp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          comp.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = filterCategory === 'All' || comp.category === filterCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-16 py-8">
      {/* Page Title */}
      <div className="max-w-xl space-y-3">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Report a grievance</h1>
        <p className="text-slate-500 text-sm leading-relaxed">
          Submit your neighborhood complaint. Our automated backend triages issues, categorizes their urgency, and directs them directly to ward officers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Form Container */}
        <div className="lg:col-span-6 bg-white border border-slate-200/80 rounded-[40px] p-6 sm:p-8 shadow-2xl shadow-blue-950/5 relative space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
            <Sparkles className="w-5 h-5 text-blue-600 animate-pulse" />
            <h2 className="font-bold text-slate-900 text-lg">Intelligent Civic Form</h2>
          </div>

          {submitStatus === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="py-4 text-left space-y-6"
            >
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-blue-600 shadow-sm shadow-blue-100">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-extrabold text-slate-950 font-sans tracking-tight">Grievance Registered</h3>
                <p className="text-slate-500 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                  Thank you. Your report is now live and has been analyzed in real-time by our Gemini model.
                </p>
              </div>

              {/* Gemini Live Analysis Card */}
              {lastAnalyzedComplaint?.aiClassification && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1, duration: 0.3 }}
                  className="bg-slate-50/70 border border-slate-200/60 rounded-3xl p-5 sm:p-6 space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-blue-600 uppercase tracking-widest">
                      <Sparkles className="w-4 h-4 text-blue-500 animate-pulse" />
                      Gemini Live Analysis
                    </div>
                    <span className="text-[10px] font-mono font-medium text-slate-400 bg-white border border-slate-200/80 px-2.5 py-1 rounded-full shadow-sm">
                      Model: gemini-3.5-flash
                    </span>
                  </div>

                  <div className="space-y-4">
                    {/* Issue Detected */}
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Issue Detected</span>
                      <p className="text-base font-extrabold text-slate-900 leading-tight">
                        {lastAnalyzedComplaint.aiClassification.issueDetected || lastAnalyzedComplaint.title}
                      </p>
                    </div>

                    {/* Short Description */}
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Short Description</span>
                      <p className="text-sm font-medium text-slate-600 leading-relaxed">
                        {lastAnalyzedComplaint.aiClassification.shortDescription || lastAnalyzedComplaint.description}
                      </p>
                    </div>

                    {/* Department & Severity Row */}
                    <div className="grid grid-cols-2 gap-4 pt-1">
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Department</span>
                        <span className="inline-flex items-center text-xs font-bold text-slate-700 bg-white border border-slate-200/60 rounded-xl px-3 py-1.5 shadow-sm">
                          {lastAnalyzedComplaint.aiClassification.responsibleDepartment || lastAnalyzedComplaint.aiClassification.department}
                        </span>
                      </div>
                      
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Severity Level</span>
                        <span className={`inline-flex items-center text-xs font-extrabold rounded-xl px-3 py-1.5 shadow-sm ${
                          (lastAnalyzedComplaint.aiClassification.severity || lastAnalyzedComplaint.aiClassification.urgency) === 'High'
                            ? 'bg-red-50 text-red-600 border border-red-100'
                            : (lastAnalyzedComplaint.aiClassification.severity || lastAnalyzedComplaint.aiClassification.urgency) === 'Medium'
                            ? 'bg-amber-50 text-amber-600 border border-amber-100'
                            : 'bg-green-50 text-green-600 border border-green-100'
                        }`}>
                          {(lastAnalyzedComplaint.aiClassification.severity || lastAnalyzedComplaint.aiClassification.urgency)}
                        </span>
                      </div>
                    </div>

                    {/* Confidence Meter */}
                    {typeof lastAnalyzedComplaint.aiClassification.confidencePercentage === 'number' && (
                      <div className="space-y-2 pt-1">
                        <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          <span>AI Classification Confidence</span>
                          <span className="text-blue-600">{lastAnalyzedComplaint.aiClassification.confidencePercentage}%</span>
                        </div>
                        <div className="h-2 w-full bg-slate-200/60 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${lastAnalyzedComplaint.aiClassification.confidencePercentage}%` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                          />
                        </div>
                      </div>
                    )}

                    {/* Civic Priority Index details */}
                    <CivicPriorityDetails aiClassification={lastAnalyzedComplaint.aiClassification} />
                  </div>
                </motion.div>
              )}

              {/* Animated Comparison Cards: Original vs Professional Rewrite */}
              {lastAnalyzedComplaint?.aiClassification?.professionalComplaint && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="space-y-4 pt-1"
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-blue-600 uppercase tracking-widest">
                    <FileText className="w-4 h-4 text-blue-500" />
                    Formal Complaint Transformation
                  </div>

                  <div className="flex flex-col gap-3 relative">
                    {/* Original Complaint Card */}
                    <motion.div 
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.3 }}
                      className="bg-white border border-slate-200/60 rounded-2xl p-4 shadow-sm relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-1 h-full bg-slate-400" />
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Original Complaint</span>
                      <p className="text-xs text-slate-600 italic">
                        "{lastAnalyzedComplaint.description}"
                      </p>
                    </motion.div>

                    {/* Connection Indicator Arrow */}
                    <div className="flex justify-center -my-1.5 z-10">
                      <motion.div 
                        animate={{ y: [0, 3, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                        className="bg-blue-600 text-white rounded-full p-1.5 shadow-md shadow-blue-100 flex items-center justify-center"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </motion.div>
                    </div>

                    {/* Live Professional Complaint Translator & Display */}
                    <motion.div
                      initial={{ x: 10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.5 }}
                    >
                      <ProfessionalComplaintTranslator 
                        originalText={lastAnalyzedComplaint.aiClassification.professionalComplaint} 
                        defaultLanguage={lastAnalyzedComplaint.language || 'English'}
                      />
                    </motion.div>

                    {/* Department-Specific Split Copies in Success Panel */}
                    <DepartmentCopiesDisplay 
                      copies={lastAnalyzedComplaint.aiClassification.departmentCopies}
                      complaintId={lastAnalyzedComplaint.id}
                    />
                  </div>
                </motion.div>
              )}

              <button
                onClick={() => {
                  setLastAnalyzedComplaint(null);
                  setSubmitStatus('idle');
                }}
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-blue-100/50 transition-all cursor-pointer text-sm"
              >
                <RefreshCw className="w-4 h-4" /> File Another Grievance
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Category Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Select Issue Category
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((cat, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-2.5 rounded-xl text-left text-xs font-medium transition-all cursor-pointer border ${
                        category === cat
                          ? 'bg-blue-50/80 text-blue-700 border-blue-200/80 shadow-sm font-semibold'
                          : 'bg-slate-50/50 text-slate-600 border-slate-100 hover:bg-slate-50 hover:border-slate-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Language Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Languages className="w-4 h-4 text-slate-400" />
                  Select Preferred Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full bg-slate-50/50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none rounded-xl px-4 py-3 text-sm text-slate-800 transition-all"
                >
                  {languages.map((lang, idx) => (
                    <option key={idx} value={lang.code}>{lang.label}</option>
                  ))}
                </select>
              </div>

              {/* Description Input & Voice / Speech-to-Text */}
              <div className="space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Describe Issue <span className="text-rose-500">*</span>
                  </label>
                  
                  <div className="flex flex-wrap items-center gap-1.5">
                    {/* Real Speech-to-Text Button */}
                    <button
                      type="button"
                      onClick={isListening ? stopRealSpeechToText : startRealSpeechToText}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                        isListening 
                          ? 'bg-rose-600 text-white animate-pulse border-rose-600 hover:bg-rose-700'
                          : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-100 hover:border-blue-200'
                      }`}
                    >
                      {isListening ? (
                        <>
                          <MicOff className="w-3.5 h-3.5 animate-bounce" />
                          Stop Recording
                        </>
                      ) : (
                        <>
                          <Mic className="w-3.5 h-3.5" />
                          Speak to Text
                        </>
                      )}
                    </button>

                    {/* Simulation / Demo Voice Fallback Button */}
                    <button
                      type="button"
                      onClick={simulateVoiceInput}
                      disabled={isRecording || isListening}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                        isRecording 
                          ? 'bg-amber-50 text-amber-600 animate-pulse border-amber-100'
                          : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-slate-200/60'
                      } disabled:opacity-40`}
                    >
                      <Sparkles className="w-3 h-3 text-amber-500" />
                      {isRecording ? `Simulating (${recordingSeconds}s)...` : 'Demo Voice'}
                    </button>
                  </div>
                </div>

                {/* Speech Error Feedback */}
                {speechError && (
                  <motion.div 
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-700 font-semibold"
                  >
                    ⚠️ {speechError}
                  </motion.div>
                )}

                {/* Listening Active Glow / Waves */}
                {isListening && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-2 bg-rose-50/50 border border-rose-100/60 rounded-xl p-3 text-rose-700 text-xs font-semibold"
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                    </span>
                    <span>Microphone is active. Speak clearly in <span className="font-bold underline">{language}</span>...</span>
                  </motion.div>
                )}

                <div className="relative">
                  <textarea
                    required
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe what is wrong, exact landmarks, severity, and how long the issue has persisted..."
                    className="w-full bg-slate-50/50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none rounded-xl p-4 text-sm text-slate-800 transition-all placeholder:text-slate-400 resize-none"
                  />
                </div>
              </div>

              {/* Upload Image */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Attach Evidence Image
                </label>
                
                <div className="flex items-center gap-4">
                  <label className="flex-1 border border-dashed border-slate-200 hover:border-blue-400 bg-slate-50/50 hover:bg-white rounded-2xl p-4 transition-all flex flex-col items-center justify-center cursor-pointer gap-2 group">
                    <Camera className="w-6 h-6 text-slate-400 group-hover:text-blue-500 transition-colors" />
                    <span className="text-xs font-bold text-slate-600 group-hover:text-blue-600 transition-colors">
                      Upload Image File
                    </span>
                    <span className="text-[10px] text-slate-400">Drag & Drop or Click to browse</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>

                  {imageFile && (
                    <div className="w-24 h-24 rounded-2xl border border-slate-100 overflow-hidden relative shrink-0 shadow-inner">
                      <img src={imageFile} alt="Preview" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setImageFile(null)}
                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full text-[10px] shadow-md hover:bg-red-600 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Location pin simulation */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Incident Location / Coordinates
                  </label>
                  <button
                    type="button"
                    onClick={handleAutoLocation}
                    className="text-xs font-bold text-blue-600 hover:text-blue-500 flex items-center gap-1 cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5" /> Auto-detect GPS
                  </button>
                </div>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Near Ward Central Library, Pole #34, Sector 4"
                  className="w-full bg-slate-50/50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none rounded-xl px-4 py-3 text-sm text-slate-800 transition-all placeholder:text-slate-400"
                />
              </div>

              {/* Status and Errors */}
              {submitStatus === 'error' && (
                <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-800 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Submission Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 active:scale-[0.95] text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-100/50 transform transition-all cursor-pointer flex items-center justify-center gap-2 mt-2"
                id="complaint-submit-btn"
              >
                {isSubmitting ? 'Registering Grievance...' : 'Submit Grievance Report'}
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        {/* Live Ward Feed / Recent Complaints */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-slate-50/50 border border-slate-200/60 rounded-[32px] p-6 shadow-sm space-y-6">
            
            {/* Header & Filter options */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <h3 className="font-bold text-slate-800 text-base">Live Ward Feed</h3>
                </div>
                <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full uppercase">
                  {filteredComplaints.length} reports
                </span>
              </div>

              {/* Search & Category Filter */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search complaints..."
                    className="w-full bg-white border border-slate-200 focus:border-blue-400 focus:outline-none rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 transition-all placeholder:text-slate-400"
                  />
                </div>

                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="w-full bg-white border border-slate-200 focus:border-blue-400 focus:outline-none rounded-xl px-3 py-2.5 text-xs text-slate-700 transition-all"
                >
                  <option value="All">All Categories</option>
                  {categories.map((cat, idx) => (
                    <option key={idx} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* List */}
            <div className="space-y-4 max-h-[560px] overflow-y-auto pr-1">
              <AnimatePresence mode="popLayout">
                {isLoading ? (
                  <div className="space-y-4">
                    <ComplaintSkeleton />
                    <ComplaintSkeleton />
                    <ComplaintSkeleton />
                  </div>
                ) : filteredComplaints.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 text-xs">
                    No active reports matching your filter or query.
                  </div>
                ) : (
                  filteredComplaints.map((comp) => (
                    <motion.div
                      key={comp.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-white border border-slate-200/60 rounded-2xl p-5 space-y-4 hover:shadow-md hover:border-slate-300/80 transition-all duration-300"
                    >
                      {/* Top metadata row */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <span className="inline-block text-[9px] font-mono font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded uppercase tracking-wider">
                            {comp.category}
                          </span>
                          <h4 className="font-bold text-slate-800 text-sm tracking-tight leading-snug">
                            {comp.title}
                          </h4>
                        </div>

                        {/* Status tag */}
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                          comp.status === 'Resolved' 
                            ? 'bg-emerald-50 text-emerald-700' 
                            : comp.status === 'In Progress'
                            ? 'bg-amber-50 text-amber-700 animate-pulse'
                            : 'bg-slate-100 text-slate-600'
                        }`}>
                          {comp.status}
                        </span>
                      </div>

                      {/* Flex section containing description, and possibly preview image */}
                      <div className="flex gap-4 items-start">
                        <p className="text-xs text-slate-500 leading-relaxed flex-1">
                          {comp.description}
                        </p>
                        
                        {comp.imageUrl && (
                          <div className="w-16 h-16 rounded-xl border border-slate-100 overflow-hidden shrink-0 shadow-inner">
                            <img src={comp.imageUrl} alt="Complaint preview" className="w-full h-full object-cover" />
                          </div>
                        )}
                      </div>

                      {/* Detail metadata row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 font-medium pt-3 border-t border-slate-50">
                        <div className="flex items-center gap-1 text-slate-500">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate max-w-[200px]">{comp.location}</span>
                        </div>
                        <span>Filed: {comp.date}</span>
                      </div>

                      {/* AI Classification Insight */}
                      {comp.aiClassification && (
                        <div className={`mt-2 border rounded-xl p-3.5 space-y-2 transition-all ${
                          comp.aiClassification.isRealGemini 
                            ? 'bg-blue-50/30 border-blue-200/50' 
                            : 'bg-slate-50/50 border-slate-200/60'
                        }`}>
                          <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                            <span className={`flex items-center gap-1 font-bold ${
                              comp.aiClassification.isRealGemini ? 'text-blue-600' : 'text-indigo-600'
                            }`}>
                              {comp.aiClassification.isRealGemini ? (
                                <>
                                  <Sparkles className="w-3.5 h-3.5 text-blue-500 animate-pulse" /> Gemini AI Classification
                                </>
                              ) : (
                                <>
                                  <Brain className="w-3.5 h-3.5" /> Rule-Based AI Classification
                                </>
                              )}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {comp.aiClassification.isRealGemini && typeof comp.aiClassification.confidencePercentage === 'number' && (
                                <span className="bg-blue-50 text-blue-700 text-[9px] px-1.5 py-0.5 rounded-md border border-blue-100 font-bold">
                                  {comp.aiClassification.confidencePercentage}% Confidence
                                </span>
                              )}
                              <span className={`px-1.5 py-0.5 rounded font-extrabold uppercase ${
                                comp.aiClassification.urgency === 'High' 
                                  ? 'bg-red-50 text-red-600 border border-red-100/50' 
                                  : comp.aiClassification.urgency === 'Medium'
                                  ? 'bg-amber-50 text-amber-600 border border-amber-100/50'
                                  : 'bg-green-50 text-green-600 border border-green-100/50'
                              }`}>
                                {comp.aiClassification.urgency} Urgency
                              </span>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3 text-xs leading-normal">
                            <div>
                              <span className="block font-semibold text-slate-500 text-[10px] uppercase">Allocated Department</span>
                              <span className="font-bold text-slate-700">
                                {comp.aiClassification.isRealGemini && comp.aiClassification.responsibleDepartment 
                                  ? comp.aiClassification.responsibleDepartment 
                                  : comp.aiClassification.department}
                              </span>
                            </div>
                            <div>
                              <span className="block font-semibold text-slate-500 text-[10px] uppercase">Recommended Action / Insight</span>
                              <span className="text-slate-600 font-medium">
                                {comp.aiClassification.isRealGemini && comp.aiClassification.shortDescription 
                                  ? comp.aiClassification.shortDescription 
                                  : comp.aiClassification.suggestedAction}
                              </span>
                            </div>
                          </div>

                          {comp.aiClassification.professionalComplaint && (
                            <div className="pt-3 border-t border-slate-100/65 flex flex-col gap-3">
                              <button
                                onClick={() => toggleRewrite(comp.id)}
                                className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 self-start px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                                  expandedRewrites[comp.id]
                                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-100'
                                    : 'bg-white text-blue-600 border border-blue-200/60 hover:bg-blue-50/50'
                                }`}
                              >
                                <Sparkles className="w-3.5 h-3.5" />
                                {expandedRewrites[comp.id] ? 'Hide Formal Submission Draft' : 'View Formal Submission Draft'}
                              </button>

                              <AnimatePresence>
                                {expandedRewrites[comp.id] && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden space-y-3"
                                  >
                                    <div className="flex flex-col gap-2.5 relative pt-1">
                                      {/* Original Description */}
                                      <div className="bg-white border border-slate-200/50 rounded-xl p-3 relative overflow-hidden">
                                        <div className="absolute top-0 left-0 w-1 h-full bg-slate-300" />
                                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">Original Complaint</span>
                                        <p className="text-[11px] text-slate-500 italic">
                                          "{comp.description}"
                                        </p>
                                      </div>

                                      {/* Connection Arrow */}
                                      <div className="flex justify-center -my-1.5 z-10">
                                        <div className="bg-blue-600 text-white rounded-full p-1 shadow-sm flex items-center justify-center">
                                          <ArrowDown className="w-3 h-3" />
                                        </div>
                                      </div>

                                      {/* Professional Complaint Translator & Display */}
                                      <ProfessionalComplaintTranslator 
                                        originalText={comp.aiClassification.professionalComplaint} 
                                        defaultLanguage={comp.language || 'English'}
                                      />

                                      {/* Department-Specific Split Copies */}
                                      <DepartmentCopiesDisplay 
                                        copies={comp.aiClassification.departmentCopies}
                                        complaintId={comp.id}
                                      />
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          )}

                          {/* Civic Priority Index display for list items */}
                          <CivicPriorityDetails aiClassification={comp.aiClassification} />
                        </div>
                      )}

                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
