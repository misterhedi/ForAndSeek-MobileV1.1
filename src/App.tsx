/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { PhoneSimulator } from './components/PhoneSimulator';
import { DeveloperHub } from './components/DeveloperHub';
import { Sparkles, Terminal, ShieldCheck, Cpu } from 'lucide-react';

interface ApiLog {
  id: string;
  timestamp: string;
  action: string;
  details: string;
  jsonPayload: any;
}

export default function App() {
  const [apiLogs, setApiLogs] = useState<ApiLog[]>([]);

  // Callback to append live events on phone interaction
  const handleAddLog = (actionName: string, details: string, json: any) => {
    const newLog: ApiLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('id-ID'),
      action: actionName,
      details: details,
      jsonPayload: json
    };
    setApiLogs(prev => [newLog, ...prev]);
  };

  const handleClearLogs = () => {
    setApiLogs([]);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans" id="applet-main-container">
      
      {/* Top Professional Header Bar */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 md:px-12 flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Branding & Sub-tagline */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-800 to-emerald-605 flex items-center justify-center shadow-sm">
            <Cpu className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-950 flex items-center space-x-2">
              <span>ForAndSeek-Mobile</span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-250 font-extrabold px-2 py-0.5 rounded-full select-none">
                SID Mobile Blueprint
              </span>
            </h1>
            <p className="text-xs text-slate-500 font-medium">Sistem Informasi Desa Berkelayakan Regulasi bagi 4&6 Platform</p>
          </div>
        </div>

        {/* Quality and Compliance Indicators */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <div className="text-[10px] text-slate-600 font-medium leading-none">
              <span className="font-bold text-slate-800 block">Kualifikasi ISO 25010</span>
              Efisiensi, Kompatibilitas, Keandalan
            </div>
          </div>

          <div className="bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-emerald-600 animate-pulse" />
            <div className="text-[10px] text-slate-600 font-medium leading-none">
              <span className="font-bold text-slate-800 block">Rest API Playground</span>
              Kanal Berlangsung Otomatis
            </div>
          </div>
        </div>
      </header>

      {/* Main Dual-Pane Content Body */}
      <main className="flex-1 max-w-[1550px] w-full mx-auto px-4 md:px-8 py-8 grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* Column 1: Interactive Android Phone Simulator (xl:col-span-4) */}
        <section className="xl:col-span-4 flex flex-col items-center space-y-4">
          <div className="text-center space-y-1 max-w-sm">
            <h2 className="text-xs font-black uppercase text-slate-500 tracking-widest flex items-center justify-center space-x-1.5">
              <Sparkles className="w-4.5 h-4.5 text-emerald-600 animate-bounce" />
              <span>Interactive Phone Preview</span>
            </h2>
            <p className="text-xs text-slate-600">Simulasikan pengajuan surat, pelaporan E-Aduan, upvote, dan grafik APBDes di bawah ini.</p>
          </div>

          <PhoneSimulator onAddLog={handleAddLog} />
        </section>

        {/* Column 2: Architecture, Database, Android boilerplate tabs (xl:col-span-8) */}
        <section className="xl:col-span-8 h-full flex flex-col">
          <DeveloperHub apiLogs={apiLogs} onClearLogs={handleClearLogs} />
        </section>
      </main>

      {/* Modern footer with compliance summary */}
      <footer className="bg-slate-900 text-slate-400 py-6 text-center text-[11px] border-t border-slate-800 mt-auto px-4 leading-relaxed font-sans">
        <p className="font-bold text-slate-300">© 2026 ForAndSeek-Mobile dikembangkan oleh 4&6 Platform.</p>
        <p className="mt-1">
          Aplikasi dijamin mematuhi norma regulasi UU No. 6 Tahun 2014 tentang Desa (Pasal 86), UU No. 23 Tahun 2014, Permendagri No. 2 Tahun 2017, serta Perpres Satu Data Indonesia No. 39 Tahun 2019.
        </p>
      </footer>
    </div>
  );
}
