import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Feedback',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const subjects = [
    'General Feedback',
    'Technical Support',
    'Ward Partnership Proposal',
    'Report Administrative Delay'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: 'General Feedback', message: '' });
      } else {
        const data = await response.json();
        setSubmitStatus('error');
        setErrorMessage(data.error || 'Failed to submit contact request.');
      }
    } catch (err) {
      setSubmitStatus('error');
      setErrorMessage('Network error. Please make sure the server is online.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-12 py-8">
      {/* Header */}
      <div className="max-w-xl space-y-3">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Contact support</h1>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
          Need custom integration? Want to pitch NagarMithra to your local municipal board? Our engineering and governance teams are here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact Info Sidebar */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-slate-50 border border-slate-200/60 rounded-[32px] p-6 sm:p-8 space-y-6">
            <h3 className="font-bold text-slate-800 text-lg">Platform Hub</h3>
            
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-700">Municipal Innovation Wing</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                    Room 402, 4th Floor, City Administration Plaza, Sector 4
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-700">Digital Governance Email</h4>
                  <p className="text-xs text-slate-500 mt-0.5">support@nagarmithra.gov.in</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-700">Citizen Helpline</h4>
                  <p className="text-xs text-slate-500 mt-0.5">+91 (80) 2470-3000 (9 AM - 6 PM)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-slate-100 rounded-2xl p-5 text-xs text-slate-400 leading-relaxed">
            Please note: NagarMithra is an administrative triage helper. For instant physical emergencies (electrical fire, road sinkholes, flooding water bursts), please call the respective department disaster line directly in addition to reporting.
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <div className="bg-white border border-slate-200/60 rounded-[32px] p-6 sm:p-8 shadow-sm">
            
            {submitStatus === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 mb-2">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Inquiry Received Successfully</h3>
                <p className="text-slate-500 text-sm max-w-sm mx-auto">
                  Thank you for reaching out. A platform supervisor has been assigned to review your inquiry and will contact you back via email within 24 business hours.
                </p>
                <button
                  onClick={() => setSubmitStatus('idle')}
                  className="mt-6 text-sm font-semibold text-blue-600 hover:text-blue-500 cursor-pointer inline-flex items-center gap-1"
                >
                  <RefreshCw className="w-4 h-4" /> Submit another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Your Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full bg-slate-50/50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none rounded-xl px-4 py-3 text-sm text-slate-800 transition-all placeholder:text-slate-400"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Your Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. ramesh@example.com"
                      className="w-full bg-slate-50/50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none rounded-xl px-4 py-3 text-sm text-slate-800 transition-all placeholder:text-slate-400"
                    />
                  </div>
                </div>

                {/* Subject Selection */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Inquiry Subject
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-slate-50/50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none rounded-xl px-4 py-3 text-sm text-slate-800 transition-all"
                  >
                    {subjects.map((sub, idx) => (
                      <option key={idx} value={sub}>{sub}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Message Body <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your inquiry or partnership idea in detail..."
                    className="w-full bg-slate-50/50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none rounded-xl p-4 text-sm text-slate-800 transition-all placeholder:text-slate-400 resize-none"
                  />
                </div>

                {/* Status messages */}
                {submitStatus === 'error' && (
                  <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-800 text-xs flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 disabled:from-blue-400 disabled:to-blue-400 active:scale-[0.95] text-white py-3.5 px-6 rounded-xl text-sm font-bold shadow-md shadow-blue-100 transition-all cursor-pointer"
                  id="contact-submit"
                >
                  {isSubmitting ? 'Sending...' : 'Send Inquiry Message'}
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
