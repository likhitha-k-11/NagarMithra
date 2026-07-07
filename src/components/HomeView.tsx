import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, ShieldCheck, Activity, Users, CheckCircle2, 
  Clock, MapPin, Sparkles, Brain, Languages, Mic 
} from 'lucide-react';

interface HomeViewProps {
  setCurrentPage: (page: string) => void;
  complaintsCount: number;
}

export default function HomeView({ setCurrentPage, complaintsCount }: HomeViewProps) {
  // Mock live metrics to show the administrative dashboard
  const metrics = [
    { label: 'Active Reports', value: complaintsCount, icon: Activity, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Issues Resolved', value: '1,420', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Resolution Rate', value: '94.2%', icon: ShieldCheck, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Avg Triage Time', value: '< 2 mins', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  const features = [
    {
      title: 'Multilingual Voice & Text',
      description: 'Report issues in your native tongue. Our framework auto-translates and extracts core parameters instantly.',
      icon: Languages,
      badge: 'Multilingual'
    },
    {
      title: 'Smart Image Classification',
      description: 'Ready to assess potholes, streetlights, or waste dumps via deep visual diagnostics powered by Gemini.',
      icon: Brain,
      badge: 'AI Vision'
    },
    {
      title: 'Automated Ward Dispatch',
      description: 'Automatically detects the precise geographic boundaries to direct requests to PWD, Sanitation, or Bescom.',
      icon: MapPin,
      badge: 'GIS Routing'
    }
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-800 text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
              <span>Transforming Municipal Governance</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              NagarMithra – Your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-500">
                AI Civic Companion
              </span>
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
              Helping citizens report civic issues quickly, accurately and intelligently. Powered by AI to ensure your voice reaches the right officials instantly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => setCurrentPage('report')}
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 active:scale-[0.95] text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-lg shadow-blue-200 transition-all cursor-pointer group"
                id="hero-cta-report"
              >
                Report an Issue Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setCurrentPage('about')}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-600 hover:text-blue-600 border border-slate-200 hover:border-slate-300 px-8 py-4 rounded-2xl text-base font-semibold transition-all cursor-pointer"
                id="hero-cta-about"
              >
                See how it works
              </button>
            </div>

            {/* Quick trust cues */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 max-w-lg">
              <div>
                <span className="block text-2xl font-bold text-slate-800">100%</span>
                <span className="text-xs text-slate-500 font-medium">Citizen Privacy</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-slate-800">Direct</span>
                <span className="text-xs text-slate-500 font-medium">To Municipal Ward</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-slate-800">Real-time</span>
                <span className="text-xs text-slate-500 font-medium">Status Tracking</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Right Graphic Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[440px] aspect-square rounded-3xl bg-slate-50 border border-slate-100 p-8 flex items-center justify-center overflow-hidden shadow-xl shadow-slate-100/50">
              
              {/* Back ambient circles */}
              <div className="absolute top-12 left-12 w-64 h-64 bg-blue-100/40 rounded-full filter blur-2xl -z-10" />
              <div className="absolute bottom-12 right-12 w-64 h-64 bg-emerald-100/40 rounded-full filter blur-2xl -z-10" />
              
              {/* Smart City Clean Infographic */}
              <div className="w-full h-full flex flex-col justify-between relative z-10">
                <div className="flex items-center justify-between border-b border-slate-200/60 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
                    <span className="font-mono text-xs font-bold text-slate-600 uppercase">Live Ward Feed</span>
                  </div>
                  <span className="text-[10px] font-mono bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full font-bold">
                    Ward #47
                  </span>
                </div>

                {/* Conceptual City Grid Graphic with Markers */}
                <div className="my-auto py-6 flex flex-col gap-4">
                  
                  {/* Mock Interactive Node 1 */}
                  <div className="bg-white/95 backdrop-blur-sm border border-slate-100 rounded-2xl p-3.5 shadow-sm flex items-center gap-3 hover:translate-x-1 transition-transform">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0">
                      <span className="text-lg">💡</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-800 truncate">Streetlight Repair</h4>
                        <span className="text-[9px] font-mono text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded font-bold uppercase">Medium</span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate">Assigned to: Electrical Board</p>
                    </div>
                  </div>

                  {/* Mock Interactive Node 2 */}
                  <div className="bg-white/95 backdrop-blur-sm border border-slate-100 rounded-2xl p-3.5 shadow-sm flex items-center gap-3 hover:translate-x-1 transition-transform ml-6">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                      <span className="text-lg">🕳️</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-800 truncate">Pothole Reported</h4>
                        <span className="text-[9px] font-mono text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded font-bold uppercase">High</span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate">Auto-dispatched via GIS Coordinates</p>
                    </div>
                  </div>

                  {/* Mock Interactive Node 3 */}
                  <div className="bg-white/95 backdrop-blur-sm border border-slate-100 rounded-2xl p-3.5 shadow-sm flex items-center gap-3 hover:translate-x-1 transition-transform">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                      <span className="text-lg">♻️</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-800 truncate">Garbage Cleaned</h4>
                        <span className="text-[9px] font-mono text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-bold uppercase">Resolved</span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate">Collected by Truck S-14</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200/60 pt-4 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="font-mono">AI Companion Online</span>
                  <span className="text-emerald-600 font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                    Operational
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Metrics Dashboard */}
      <section className="bg-white/80 backdrop-blur-md border border-slate-200/60 rounded-[32px] p-8 shadow-sm">
        <div className="mb-8">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Weekly Civic Activity</h2>
          <p className="text-slate-500 text-sm mt-1">Live administrative resolution metrics and citizen contributions</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, i) => {
            const Icon = metric.icon;
            return (
              <div key={i} className="bg-white/90 p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200/80 transition-all duration-300">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{metric.label}</span>
                  <div className={`p-2 rounded-xl ${metric.bg} ${metric.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
                  {metric.value}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works / Feature Highlights */}
      <section className="space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">How NagarMithra Works</h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            We leverage streamlined digital workflows to minimize paperwork and dispatch civic repairs directly to ward officers in record time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div 
                key={i} 
                className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-md hover:border-slate-300/80 transition-all duration-300 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded uppercase tracking-wider">
                    {feature.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-800">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reassurance Banner */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-[32px] p-8 sm:p-12 text-white relative overflow-hidden shadow-lg shadow-blue-100">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full filter blur-3xl -mr-16 -mt-16" />
        <div className="max-w-2xl relative z-10 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Ready to improve your neighborhood today?
          </h2>
          <p className="text-blue-50 text-sm sm:text-base leading-relaxed">
            Report broken pavements, non-functioning streetlights, unsafe open drains, or sanitation backlogs. Our Companion helps direct issues to official resolution streams in less than 3 minutes.
          </p>
          <button
            onClick={() => setCurrentPage('report')}
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 active:scale-95 text-blue-600 font-bold px-6 py-3.5 rounded-xl text-sm transition-all cursor-pointer shadow-md"
            id="banner-cta"
          >
            File a Live Complaint
            <ArrowRight className="w-4 h-4 text-blue-600" />
          </button>
        </div>
      </section>
    </div>
  );
}
