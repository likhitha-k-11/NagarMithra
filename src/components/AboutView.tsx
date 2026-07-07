import React from 'react';
import { motion } from 'motion/react';
import { Landmark, Compass, Target, ShieldCheck, Heart, Award, ArrowRight } from 'lucide-react';

export default function AboutView() {
  const pillars = [
    {
      title: 'Civic Transparency',
      description: 'Every reported issue is publicly registered, mapped with GPS accuracy, and assigned a transparent tracking number.',
      icon: Compass,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      title: 'Intelligent Triage',
      description: 'Automatically analyzes reports to determine severity levels and recommend action streams, keeping resolution swift.',
      icon: Target,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50'
    },
    {
      title: 'Ward Accountability',
      description: 'Connects citizen grievances directly to the specific ward engineers and supervisors, bypassing endless bureaucratic delays.',
      icon: ShieldCheck,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50'
    }
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Introduction */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-800 text-xs font-semibold">
            <Award className="w-3.5 h-3.5 text-blue-600" />
            <span>Empowering Smart Neighborhoods</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Nurturing a Digitally United, Active, & Clean Society
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            NagarMithra (meaning "City Friend") was conceived as a digital-first civic infrastructure tool. Our mission is to democratize city management by giving every citizen the power to act as an active custodian of their block, park, and roadway.
          </p>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            By combining modern web structures, responsive mobile access, and clean, automated category allocation, NagarMithra ensures that minor grievances like broken lamps or trash backlogs do not slip through administrative cracks.
          </p>
        </div>

        <div className="lg:col-span-5 bg-gradient-to-tr from-slate-50 to-blue-50/30 border border-slate-200/60 rounded-[32px] p-8 flex flex-col gap-6 justify-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md shadow-blue-100">
              1
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Observe & Snap</h4>
              <p className="text-xs text-slate-500">Notice a municipal defect and upload an image.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500 text-white flex items-center justify-center font-bold shadow-md shadow-blue-100">
              2
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Automated Triage</h4>
              <p className="text-xs text-slate-500">Platform classifies the priority and proper ward office.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-500 text-white flex items-center justify-center font-bold shadow-md shadow-green-100">
              3
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Resolve & Verify</h4>
              <p className="text-xs text-slate-500">Contractors execute the repair. Citizen confirms completion.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Our Core Pillars</h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Building trust through high operational standards, open communication data feeds, and local pride.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={i} 
                className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-md hover:border-slate-300/80 transition-all duration-300 space-y-4"
              >
                <div className={`w-12 h-12 rounded-xl ${pillar.bg} ${pillar.color} flex items-center justify-center shadow-inner`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-800">{pillar.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Partners / Administration */}
      <section className="bg-slate-50 border border-slate-200/60 rounded-[32px] p-8 sm:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Designed For Government Compatibility
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed max-w-xl">
              NagarMithra is engineered to conform directly with National e-Governance standards. The classification schema matches local municipal department layouts, making database export and software integration absolutely seamless.
            </p>
          </div>
          <div className="lg:col-span-4 flex items-center justify-center">
            <div className="w-full text-center py-6 px-4 bg-white border border-slate-200/60 rounded-2xl shadow-sm">
              <span className="block text-3xl font-extrabold text-blue-600 font-sans">e-Gov</span>
              <span className="text-xs text-slate-400 font-mono tracking-wider uppercase font-medium">Compliance Standard v2.4</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
