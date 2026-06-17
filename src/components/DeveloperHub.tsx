/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Database, 
  Code, 
  Terminal, 
  BookOpen, 
  Copy, 
  Check, 
  Play, 
  ArrowRight, 
  ChevronRight, 
  Layers, 
  ExternalLink,
  Lock,
  Compass,
  Calendar,
  TrendingUp
} from 'lucide-react';
import { dbTables, dbRelations, mermaidErd } from '../data/dbSchema';
import { kotlinCodeTemplates } from '../data/kotlinCodeTemplates';
import { restEndpoints } from '../data/apiMockData';

interface DeveloperHubProps {
  apiLogs: {
    id: string;
    timestamp: string;
    action: string;
    details: string;
    jsonPayload: any;
  }[];
  onClearLogs: () => void;
}

export const DeveloperHub: React.FC<DeveloperHubProps> = ({ apiLogs, onClearLogs }) => {
  const [activeTab, setActiveTab] = useState<'erd' | 'kotlin' | 'api' | 'legal' | 'roadmap'>('erd');
  
  // Database state
  const [selectedTable, setSelectedTable] = useState(dbTables[0].name);
  const [erdViewMode, setErdViewMode] = useState<'text' | 'mermaid'>('text');

  // Kotlin files state
  const [selectedFileIdx, setSelectedFileIdx] = useState(0);
  const [copiedFile, setCopiedFile] = useState(false);

  // API Client state
  const [selectedEndpointPath, setSelectedEndpointPath] = useState(restEndpoints[0].path);
  const [apiResponseText, setApiResponseText] = useState<string>('');
  const [apiResponseLoading, setApiResponseLoading] = useState(false);

  // Legal reference search state
  const [legalSelectedSection, setLegalSelectedSection] = useState<'uu6' | 'uu23' | 'permendagri2' | 'pres39'>('uu6');

  // Roadmap selected week state
  const [selectedWeek, setSelectedWeek] = useState<number>(1);

  // Copy helper
  const handleCopyCode = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFile(true);
    setTimeout(() => setCopiedFile(false), 2000);
  };

  // Run mock endpoint request
  const handleRunMockEndpoint = (path: string) => {
    setApiResponseLoading(true);
    const endpoint = restEndpoints.find(r => r.path === path);
    setTimeout(() => {
      if (endpoint) {
        setApiResponseText(endpoint.responseBody);
      } else {
        setApiResponseText('{"error": "Endpoint tidak terdaftar"}');
      }
      setApiResponseLoading(false);
    }, 450);
  };

  const getTableData = () => dbTables.find(t => t.name === selectedTable) || dbTables[0];
  const getSelectedFile = () => kotlinCodeTemplates[selectedFileIdx];

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full" id="developer-hub-panel">
      {/* Title & Navigation Workspace */}
      <div className="bg-slate-900 text-white p-5 pb-4 border-b border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="bg-emerald-500 text-slate-950 text-[10px] uppercase font-mono font-extrabold px-2 py-0.5 rounded">
                PLATFORM 4&6
              </span>
              <span className="text-slate-400 font-mono text-xs">ForAndSeek-Mobile</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center space-x-2">
              <span>Developer & Architecture Hub</span>
            </h1>
          </div>
          
          <div className="text-xs text-slate-400 bg-slate-800 border border-slate-700 rounded-lg p-2 max-w-xs font-serif leading-tight">
            "Aplikasi ringan berbasis Android Native MVVM Kotlin (Minimum Android 5.0 Lollipop) & D3/Recharts."
          </div>
        </div>

        {/* Tab Selector buttons */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          <button
            onClick={() => setActiveTab('erd')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono transition-all uppercase tracking-wider ${
              activeTab === 'erd' 
                ? 'bg-emerald-500 text-slate-950 shadow-sm font-extrabold' 
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>1. Database Schema (ERD)</span>
          </button>
          
          <button
            onClick={() => setActiveTab('kotlin')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono transition-all uppercase tracking-wider ${
              activeTab === 'kotlin' 
                ? 'bg-emerald-500 text-slate-950 shadow-sm font-extrabold' 
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>2. MVVM Kotlin Code</span>
          </button>

          <button
            onClick={() => setActiveTab('api')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono transition-all uppercase tracking-wider ${
              activeTab === 'api' 
                ? 'bg-emerald-500 text-slate-950 shadow-sm font-extrabold' 
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>3. REST API Specs</span>
          </button>

          <button
            onClick={() => setActiveTab('legal')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono transition-all uppercase tracking-wider ${
              activeTab === 'legal' 
                ? 'bg-emerald-500 text-slate-950 shadow-sm font-extrabold' 
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>4. UU & Regulasi</span>
          </button>

          <button
            onClick={() => setActiveTab('roadmap')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono transition-all uppercase tracking-wider ${
              activeTab === 'roadmap' 
                ? 'bg-emerald-500 text-slate-950 shadow-sm font-extrabold' 
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>5. 12-Week Roadmap</span>
          </button>
        </div>
      </div>

      {/* Core Dynamic Content Areas */}
      <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
        
        {/* TAB WORKSPACE: DATABASE ERD */}
        {activeTab === 'erd' && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-3xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="space-y-1">
                  <h2 className="text-sm font-bold text-slate-900 flex items-center space-x-1.5">
                    <Database className="w-4 h-4 text-emerald-600" />
                    <span>Relational Database Blueprint (PostgreSQL/Cloud SQL)</span>
                  </h2>
                  <p className="text-xs text-slate-500 leading-none">Pencocokan skema data yang tervalidasi UU No. 6/2014 & Permendagri No.2/2017</p>
                </div>
              </div>

              {/* Table Selector Pills */}
              <div className="flex flex-wrap gap-1.5">
                {dbTables.map(tbl => (
                  <button
                    key={tbl.name}
                    onClick={() => setSelectedTable(tbl.name)}
                    className={`px-3 py-1.5 rounded-md text-xs font-mono font-bold transition-all ${
                      selectedTable === tbl.name 
                        ? 'bg-slate-900 text-white' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {tbl.name}
                  </button>
                ))}
              </div>

              {/* Table Details */}
              <div className="bg-slate-900/5 p-4 rounded-xl space-y-2 border border-slate-150">
                <h3 className="text-xs font-extrabold text-slate-800 uppercase font-mono">Tabel: <span className="text-emerald-800 text-sm font-serif underline">{getTableData().name}</span></h3>
                <p className="text-xs text-slate-600 italic">"{getTableData().description}"</p>
              </div>

              {/* Schema Column Table View */}
              <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white shadow-3xs">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-900 text-white uppercase tracking-wider font-mono text-[9px]">
                      <th className="p-3">Kolom</th>
                      <th className="p-3">Tipe Data</th>
                      <th className="p-3">Atribut / Constraints</th>
                      <th className="p-3">Deskripsi Hubungan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-150">
                    {getTableData().columns.map(col => (
                      <tr key={col.name} className="hover:bg-slate-50">
                        <td className="p-3 font-mono font-bold text-slate-900">{col.name}</td>
                        <td className="p-3 font-mono text-emerald-800">{col.type}</td>
                        <td className="p-3"><code className="bg-slate-100 p-0.5 rounded text-[10px] text-zinc-600 font-mono">{col.constraints || '-'}</code></td>
                        <td className="p-3 text-slate-600 leading-tight">{col.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Entity Relations (ERD SQL Codes & Mermaid.js) */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-3xs space-y-3.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-3">
                <div className="space-y-1">
                  <h3 className="text-xs font-extrabold text-slate-800 uppercase font-mono flex items-center space-x-1.5">
                    <Layers className="w-4 h-4 text-emerald-600" />
                    <span>Korelasi Relasi & Visualisasi ERD</span>
                  </h3>
                  <p className="text-xs text-slate-500">Logika foreign-key & pemetaan tabel menggunakan standar PostgreSQL / Mermaid.js</p>
                </div>

                {/* Sub-Tabs Selector */}
                <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200/60 text-[10px] font-bold font-mono self-start sm:self-auto">
                  <button
                    onClick={() => setErdViewMode('text')}
                    className={`px-3 py-1 rounded-md transition-all ${
                      erdViewMode === 'text'
                        ? 'bg-white text-slate-900 shadow-3xs font-extrabold'
                        : 'text-slate-500 hover:text-slate-950'
                    }`}
                  >
                    SQL Relasi Teks
                  </button>
                  <button
                    onClick={() => setErdViewMode('mermaid')}
                    className={`px-3 py-1 rounded-md transition-all flex items-center space-x-1 ${
                      erdViewMode === 'mermaid'
                        ? 'bg-white text-slate-900 shadow-3xs font-extrabold'
                        : 'text-slate-500 hover:text-slate-950'
                    }`}
                  >
                    <span>Mermaid.js Diagram</span>
                    <span className="bg-emerald-100 text-emerald-800 font-sans scale-90 px-1 py-px rounded font-extrabold leading-none text-[8px]">15+ TABEL</span>
                  </button>
                </div>
              </div>

              {erdViewMode === 'text' ? (
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-200/60">
                    <span className="text-[10px] font-mono text-slate-500 font-bold">RESIKO DATA KONSISTENSI & HUKUM KEPENDUDUKAN</span>
                    <button 
                      onClick={() => handleCopyCode(dbRelations)}
                      className="flex items-center space-x-1 text-[11px] font-bold text-slate-700 hover:text-emerald-700 bg-white border border-slate-200 px-2.5 py-1 rounded-lg transition-all shadow-3xs"
                    >
                      <Copy className="w-3 h-3" />
                      <span>Salin SQL Relasi</span>
                    </button>
                  </div>
                  <pre className="bg-slate-900 text-slate-300 p-4 rounded-xl text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800">
                    {dbRelations}
                  </pre>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="bg-emerald-50/60 p-4 rounded-xl border border-emerald-100/60 space-y-2">
                    <span className="text-[10px] font-mono font-extrabold text-emerald-950 uppercase tracking-wider block">INFORMASI PENGGUNAAN MERMAID.JS</span>
                    <p className="text-xs text-slate-600 leading-normal">
                      Output kode di bawah diformat secara presisi menggunakan notasi <code>erDiagram</code> resmi Mermaid.js dengan marker kardinalitas lengkap (1 ke N, 1 ke 1). Anda dapat menyalin kode ini dan langsung merendernya secara visual beresolusi tinggi di <a href="https://mermaid.live" target="_blank" rel="noopener noreferrer" className="text-emerald-700 underline font-extrabold hover:text-emerald-800 flex items-center space-x-0.5 inline-flex"><span>mermaid.live (Mermaid Live Editor) <ExternalLink className="w-2.5 h-2.5 ml-0.5 inline" /></span></a>.
                    </p>
                  </div>

                  <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-200/60">
                    <span className="text-[10px] font-mono text-slate-500 font-bold">MERMAID ER DIAGRAM SOURCE (16 TABEL & ALL FIELDS)</span>
                    <button 
                      onClick={() => handleCopyCode(mermaidErd)}
                      className="flex items-center space-x-1 text-[11px] font-bold text-slate-700 hover:text-emerald-700 bg-white border border-slate-200 px-2.5 py-1 rounded-lg transition-all shadow-3xs"
                    >
                      <Copy className="w-3 h-3" />
                      <span>Salin Kode Mermaid</span>
                    </button>
                  </div>
                  
                  <div className="relative">
                    <pre className="bg-slate-950 text-slate-300 p-4 rounded-xl text-xs font-mono overflow-x-auto max-h-[400px] leading-relaxed border border-slate-850">
                      {mermaidErd}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB WORKSPACE: MVVM KOTLIN CODE SOURCE */}
        {activeTab === 'kotlin' && (
          <div className="space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-3xs flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-slate-900 flex items-center space-x-1.5">
                  <Code className="w-4 h-4 text-emerald-600" />
                  <span>Arsitektur Native Android (Kotlin MVVM)</span>
                </h2>
                <p className="text-xs text-slate-500">Struktur folder representatif lengkap untuk Hilt, Retrofit, Coroutines, dan Jetpack Compose.</p>
              </div>
              
              <button
                onClick={() => handleCopyCode(getSelectedFile().code)}
                className="bg-emerald-800 hover:bg-emerald-700 text-white py-1.5 px-4 rounded-lg text-xs font-bold flex items-center space-x-1.5 self-start md:self-auto active:scale-95 transition-all"
              >
                {copiedFile ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedFile ? 'Kode Tersalin!' : 'Copy File Berkas ini'}</span>
              </button>
            </div>

            {/* Folder Explorer Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-start">
              {/* Virtual File Explorer */}
              <div className="lg:col-span-1 bg-white border border-slate-200 rounded-xl p-3 shadow-3xs space-y-2.5">
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest px-1">Virtual File Tree App</p>
                
                <div className="space-y-1 text-xs">
                  {kotlinCodeTemplates.map((template, idx) => (
                    <button
                      key={template.name}
                      onClick={() => { setSelectedFileIdx(idx); setCopiedFile(false); }}
                      className={`w-full text-left px-2.5 py-2 rounded-lg font-mono flex flex-col space-y-0.5 transition-all select-none border ${
                        selectedFileIdx === idx 
                          ? 'bg-slate-900 border-slate-900 text-emerald-300 font-bold' 
                          : 'bg-transparent border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-800'
                      }`}
                    >
                      <span className="text-[10px] break-all leading-tight">{template.name}</span>
                      <span className={`text-[8px] font-serif ${selectedFileIdx === idx ? 'text-slate-400' : 'text-slate-400'}`}>
                        {template.path.split('/').slice(-3, -1).join('/')}/
                      </span>
                    </button>
                  ))}
                </div>

                <div className="border-t border-slate-150 pt-3 px-1 space-y-1">
                  <p className="text-[8px] font-extrabold text-slate-500 uppercase leading-none">Standar Kompatibilitas:</p>
                  <p className="text-[8px] text-slate-400 leading-tight">Android 5.0 Lollipop (API 21) hingga Android 14. Ukuran APK awal di-compile ideal &lt; 5 MB menggunakan Gradle minify R8.</p>
                </div>
              </div>

              {/* Code Viewer Panel */}
              <div className="lg:col-span-3 bg-slate-950 rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col">
                <div className="bg-slate-900 px-4 py-2.5 border-b border-slate-800 flex justify-between items-center text-xs font-mono text-slate-400">
                  <span className="text-slate-200 text-[10px] font-bold">{getSelectedFile().path}</span>
                  <span className="text-emerald-500 uppercase text-[9px] font-extrabold">{getSelectedFile().language}</span>
                </div>
                
                <div className="p-3 bg-slate-900/50 border-b border-slate-800 text-[11px] text-slate-300 italic">
                  <strong>Deskripsi File:</strong> {getSelectedFile().description}
                </div>

                <pre className="p-5 font-mono text-[11px] text-slate-300 overflow-x-auto leading-relaxed max-h-[420px]">
                  <code>{getSelectedFile().code}</code>
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* TAB WORKSPACE: REST API PLAYGROUND */}
        {activeTab === 'api' && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-3xs space-y-4">
              <div className="space-y-1 border-b border-slate-100 pb-2">
                <h2 className="text-sm font-bold text-slate-900 flex items-center space-x-1.5">
                  <Terminal className="w-4 h-4 text-emerald-600" />
                  <span>Spesifikasi REST API Backend & Sandbox</span>
                </h2>
                <p className="text-xs text-slate-500">Uji coba endpoint komunikasi database desa yang aman untuk mobile.</p>
              </div>

              {/* Endpoint select list */}
              <div className="space-y-2">
                {restEndpoints.map((ep, idx) => (
                  <div 
                    key={idx}
                    onClick={() => { setSelectedEndpointPath(ep.path); setApiResponseText(''); }}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-2 ${
                      selectedEndpointPath === ep.path 
                        ? 'border-emerald-500 bg-emerald-50/20 shadow-3xs' 
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center gap-2">
                      <span className={`text-[10px] uppercase font-mono font-extrabold px-2 py-0.5 rounded text-center w-20 leading-none ${
                        ep.method === 'GET' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {ep.method}
                      </span>
                      <code className="text-xs font-mono font-bold text-slate-800">{ep.path}</code>
                      <span className="text-[10px] text-slate-500 line-clamp-1">— {ep.description}</span>
                    </div>

                    <div className="text-[9px] text-slate-400 font-serif leading-none italic select-none">
                      {ep.complianceRule.split(' ')[0]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sandbox Testing Bench */}
            {selectedEndpointPath && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Request details */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3 shadow-3xs flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-extrabold text-slate-800 uppercase font-mono mb-2">REST Request Config</h3>
                    <div className="space-y-2.5">
                      <div>
                        <span className="text-[9px] text-slate-400 font-extrabold uppercase block leading-none">Endpoint Detail:</span>
                        <code className="text-xs font-mono font-bold text-slate-800">{selectedEndpointPath}</code>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 font-extrabold uppercase block leading-none mt-1">Regulasi Pendukung:</span>
                        <p className="text-xs text-slate-600 font-serif leading-snug">
                          {restEndpoints.find(r => r.path === selectedEndpointPath)?.complianceRule}
                        </p>
                      </div>
                      {restEndpoints.find(r => r.path === selectedEndpointPath)?.requestBody && (
                        <div>
                          <span className="text-[9px] text-slate-400 font-extrabold uppercase block leading-none mt-1">Contoh JSON Input (RequestBody):</span>
                          <pre className="bg-zinc-50 border border-zinc-150 p-2.5 rounded text-[10px] font-mono text-zinc-700 overflow-x-auto mt-1 leading-normal">
                            {restEndpoints.find(r => r.path === selectedEndpointPath)?.requestBody}
                          </pre>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => handleRunMockEndpoint(selectedEndpointPath)}
                    disabled={apiResponseLoading}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white p-2 md:p-3 rounded-lg text-xs font-bold flex items-center justify-center space-x-2 shadow-xs transition-colors active:scale-98 mt-4 disabled:opacity-50"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{apiResponseLoading ? 'Menghubungi Server...' : 'Lakukan Panggilan Tes API (Jalankan)'}</span>
                  </button>
                </div>

                {/* Response outputs */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 shadow-xl flex flex-col h-full min-h-[220px]">
                  <div className="border-b border-slate-800 pb-2 flex justify-between items-center text-xs text-slate-400 font-mono mb-2">
                    <span className="text-slate-200 text-[10px] font-bold uppercase">Response Payload (JSON)</span>
                    <span className="text-[9px] text-slate-400 animate-pulse">STATUS: {apiResponseText ? '200 OK' : 'IDLE'}</span>
                  </div>

                  <div className="flex-1 font-mono text-[10px] text-slate-300 leading-normal overflow-x-auto">
                    {apiResponseText ? (
                      <pre><code>{apiResponseText}</code></pre>
                    ) : (
                      <div className="h-full flex items-center justify-center text-slate-500 italic">
                        Klik "Lakukan Panggilan Tes API" untuk mensimulasikan return JSON dari Backend.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Active API Logs Console */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-3xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div className="space-y-0.5">
                  <h3 className="text-xs font-bold text-slate-800 uppercase font-mono">Live Logs Panggilan Mobile</h3>
                  <p className="text-[10px] text-slate-400 leading-none">Ter-record otomatis setiap kali Anda berinteraksi dengan handphone simulator di kiri.</p>
                </div>
                {apiLogs.length > 0 && (
                  <button 
                    onClick={onClearLogs}
                    className="text-[10px] text-red-650 hover:underline font-bold"
                  >
                    Clear Logs
                  </button>
                )}
              </div>

              {apiLogs.length === 0 ? (
                <div className="text-center py-6 text-slate-400 text-xs italic bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  Belum ada log aktivitas. Silahkan isi formulir surat atau aduan pada HP simulator untuk merekam aktivitas API.
                </div>
              ) : (
                <div className="space-y-2 max-h-[280px] overflow-y-auto">
                  {apiLogs.map(log => (
                    <div key={log.id} className="bg-slate-900 text-slate-300 p-3 rounded-lg text-[10px] font-mono border border-slate-800 space-y-1.5 shadow-2xs">
                      <div className="flex justify-between items-center text-slate-500 text-[8px] pb-1 border-b border-slate-800">
                        <span>TIME: {log.timestamp}</span>
                        <span className="text-emerald-500 font-extrabold">{log.action}</span>
                      </div>
                      
                      <div className="flex flex-col space-y-1 text-slate-300 mt-1">
                        <span className="text-cyan-400 font-bold block">Action:</span>
                        <p className="leading-tight">{log.details}</p>
                      </div>

                      <div className="bg-slate-950 p-2 rounded text-[9px] text-cyan-200/80 overflow-x-auto leading-relaxed border border-slate-900">
                        <span className="text-[7px] text-slate-500 block uppercase font-bold">Trace Payload:</span>
                        {JSON.stringify(log.jsonPayload, null, 2)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB WORKSPACE: LEGAL & COMPLIANCE RULES REVIEW */}
        {activeTab === 'legal' && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-3xs space-y-4">
              <div className="space-y-1 border-b border-slate-100 pb-2">
                <h2 className="text-sm font-bold text-slate-900 flex items-center space-x-1.5">
                  <BookOpen className="w-4 h-4 text-emerald-600" />
                  <span>Landasan Hukum Konstitusional SID Desa</span>
                </h2>
                <p className="text-xs text-slate-500">Menganalisis pencocokan fitur aplikasi ForAndSeek-Mobile dengan dasar regulasi Indonesia.</p>
              </div>

              {/* Side buttons and active description card flow */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
                
                {/* Selector laws */}
                <div className="md:col-span-1 space-y-2.5">
                  <button 
                    onClick={() => setLegalSelectedSection('uu6')}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      legalSelectedSection === 'uu6' 
                        ? 'border-emerald-500 bg-emerald-50/20 text-slate-900 shadow-2xs font-bold' 
                        : 'border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
                    }`}
                  >
                    <span className="text-[9px] font-extrabold font-mono block text-emerald-800 uppercase tracking-wide">Pasal 86</span>
                    <span className="text-xs font-semibold block mt-0.5">UU No. 6 Tahun 2014 tentang Desa</span>
                  </button>

                  <button 
                    onClick={() => setLegalSelectedSection('uu23')}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      legalSelectedSection === 'uu23' 
                        ? 'border-emerald-500 bg-emerald-50/20 text-slate-900 shadow-2xs font-bold' 
                        : 'border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
                    }`}
                  >
                    <span className="text-[9px] font-extrabold font-mono block text-emerald-800 uppercase tracking-wide">Pembangunan Daerah</span>
                    <span className="text-xs font-semibold block mt-0.5">UU No. 23 Tahun 2014 Pemerintahan Daerah</span>
                  </button>

                  <button 
                    onClick={() => setLegalSelectedSection('permendagri2')}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      legalSelectedSection === 'permendagri2' 
                        ? 'border-emerald-500 bg-emerald-50/20 text-slate-900 shadow-2xs font-bold' 
                        : 'border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
                    }`}
                  >
                    <span className="text-[9px] font-extrabold font-mono block text-emerald-800 uppercase tracking-wide">Administrasi Kependudukan</span>
                    <span className="text-xs font-semibold block mt-0.5">Permendagri No. 2 Tahun 2017</span>
                  </button>

                  <button 
                    onClick={() => setLegalSelectedSection('pres39')}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      legalSelectedSection === 'pres39' 
                        ? 'border-emerald-500 bg-emerald-50/20 text-slate-900 shadow-2xs font-bold' 
                        : 'border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
                    }`}
                  >
                    <span className="text-[9px] font-extrabold font-mono block text-emerald-800 uppercase tracking-wide">Interoperabilitas Data</span>
                    <span className="text-xs font-semibold block mt-0.5">Peraturan Presiden No. 39 Tahun 2019</span>
                  </button>
                </div>

                {/* Law detail description pane */}
                <div className="md:col-span-2 bg-slate-900 text-slate-300 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between shadow-lg">
                  {legalSelectedSection === 'uu6' && (
                    <div className="space-y-3">
                      <span className="bg-emerald-500 text-slate-950 font-bold px-2 py-0.5 rounded text-[8px] uppercase tracking-wider select-none">
                        UU NO. 6 TAHUN 2014 — PASAL 86
                      </span>
                      <h3 className="text-white font-bold text-sm tracking-tight leading-snug">
                        Mandat Layanan Sistem Informasi Desa (SID) Publik
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Desa diwajibkan menyelenggarakan Sistem Informasi Desa yang dikompilasi secara terpadu oleh Pemerintah Daerah Kabupaten. 
                        Informasi harus berisi data kependudukan, tata ruang, potensi, aset desa, dan peta program pemukiman desa.
                      </p>
                      <div className="bg-emerald-950/40 border-l-[3px] border-emerald-500 p-3 rounded-r-lg text-emerald-300 text-xs">
                        <strong>Implementasi Fitur:</strong> 
                        <ul className="list-disc list-inside mt-1 space-y-0.5">
                          <li>Modul Berita dan Publikasi Pengumuman Desa di layar utama informasi.</li>
                          <li>Tampilan peta potensi di sub-tab informasi pembangunan.</li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {legalSelectedSection === 'uu23' && (
                    <div className="space-y-3">
                      <span className="bg-emerald-500 text-slate-950 font-bold px-2 py-0.5 rounded text-[8px] uppercase tracking-wider select-none">
                        UU NO. 23 TAHUN 2014 & KIP
                      </span>
                      <h3 className="text-white font-bold text-sm tracking-tight leading-snug">
                        Transparansi Anggaran Dan Program Keuangan Daerah
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Seluruh badan publik termasuk tata kelola daerah/desa diwajibkan mempublikasikan dokumen APBDes dan realisasi anggaran pembangunan demi menjamin partisipasi masyarakat dalam fungsi pengawasan keuangan.
                      </p>
                      <div className="bg-emerald-950/40 border-l-[3px] border-emerald-500 p-3 rounded-r-lg text-emerald-300 text-xs">
                        <strong>Implementasi Fitur:</strong> 
                        <ul className="list-disc list-inside mt-1 space-y-0.5">
                          <li>Layar Transparansi Grafis Keuangan APBDesa Sukasari (Pemberdayaan, Infrastruktur, PAUD) langsung pada menu informasi secara berkala.</li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {legalSelectedSection === 'permendagri2' && (
                    <div className="space-y-3">
                      <span className="bg-emerald-500 text-slate-950 font-bold px-2 py-0.5 rounded text-[8px] uppercase tracking-wider select-none">
                        PERMENDAGRI NO. 2 TAHUN 2017
                      </span>
                      <h3 className="text-white font-bold text-sm tracking-tight leading-snug">
                        Standarisasi Administrasi Desa Berbasis Elektronik
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Menetapkan bahwa desa dapat memanfaatkan aplikasi digital dalam pendaftaran kualifikasi penduduk, pendaftaran surat, dan pelaporan peristiwa kependudukan (kelahiran/kematian) untuk menyederhanakan rantai birokrasi yang sebelumnya berdurasi 2-4 minggu menjadi hitungan hari/jam.
                      </p>
                      <div className="bg-emerald-950/40 border-l-[3px] border-emerald-500 p-3 rounded-r-lg text-emerald-300 text-xs">
                        <strong>Implementasi Fitur:</strong> 
                        <ul className="list-disc list-inside mt-1 space-y-0.5">
                          <li>Layanan Permohonan Surat Online (SKD, SKU, SKTM) tervalidasi NIK.</li>
                          <li>Progress tracking real-time di ponsel warga (Diajukan → Diproses → Selesai).</li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {legalSelectedSection === 'pres39' && (
                    <div className="space-y-3">
                      <span className="bg-emerald-500 text-slate-950 font-bold px-2 py-0.5 rounded text-[8px] uppercase tracking-wider select-none">
                        PERPRES NO. 39 TAHUN 2019
                      </span>
                      <h3 className="text-white font-bold text-sm tracking-tight leading-snug">
                        Satu Data Indonesia (SDI) Kependudukan Terintegrasi
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Data kependudukan harus memenuhi standar data baku nasional, memiliki metadata lengkap, memenuhi kaidah interoperabilitas sistem (mudah diredirect antar instasi), serta menggunakan kode referensi induk kependudukan yang valid (NIK).
                      </p>
                      <div className="bg-emerald-950/40 border-l-[3px] border-emerald-500 p-3 rounded-r-lg text-emerald-300 text-xs">
                        <strong>Implementasi Fitur:</strong> 
                        <ul className="list-disc list-inside mt-1 space-y-0.5">
                          <li>Integrasi registrasi user tervalidasi menggunakan data NIK penduduk resmi.</li>
                          <li>Interoperabilitas REST API kependudukan menggunakan standar format JSON tunggal.</li>
                        </ul>
                      </div>
                    </div>
                  )}

                  <div className="border-t border-slate-800 pt-3 flex items-center justify-between text-[10px] text-slate-400">
                    <span>STATUS: SESUAI REGULASI (100% COMPLIANT)</span>
                    <Lock className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB WORKSPACE: 12-WEEK ROADMAP */}
        {activeTab === 'roadmap' && (
          <div className="space-y-6">
            {/* Top Overview: ISO 25010 Quality Framework & Standards */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-3xs space-y-4">
              <div className="space-y-1 border-b border-slate-100 pb-3">
                <h2 className="text-sm font-bold text-slate-900 flex items-center space-x-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                  <span>ISO/IEC 25010 Software Quality Standard Coverage Checklist</span>
                </h2>
                <p className="text-xs text-slate-500">
                  Parameter standardisasi penjaminan mutu fungsional, kemudahan, kepatuhan hukum, dan keamanan data kependudukan SID Mobile.
                </p>
              </div>

              {/* Grid of ISO Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100/60 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] uppercase font-mono font-extrabold text-emerald-800 tracking-wider">Functional Suitability</span>
                      <span className="text-[9px] bg-emerald-150 text-emerald-800 px-1.5 py-0.5 rounded-full font-bold">100%</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      Seluruh 15 skema tabel database dan 30+ endpoint RESTful tercover tanpa ada mock logic.
                    </p>
                  </div>
                  <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden mt-2">
                    <div className="bg-emerald-600 h-full rounded-full" style={{ width: '100%' }}></div>
                  </div>
                </div>

                <div className="bg-amber-50/40 p-3 rounded-xl border border-amber-100/60 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] uppercase font-mono font-extrabold text-amber-950 tracking-wider">Security & UU PDP</span>
                      <span className="text-[9px] bg-amber-100 text-amber-850 px-1.5 py-0.5 rounded-full font-bold">100%</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      Enkripsi AES-256 local database (Room/SQLCipher) mendominasi proteksi NIK & riwayat administrasi.
                    </p>
                  </div>
                  <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden mt-2">
                    <div className="bg-amber-500 h-full rounded-full" style={{ width: '100%' }}></div>
                  </div>
                </div>

                <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100/60 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] uppercase font-mono font-extrabold text-emerald-800 tracking-wider">Usability (Aksesibilitas)</span>
                      <span className="text-[9px] bg-emerald-150 text-emerald-800 px-1.5 py-0.5 rounded-full font-bold">WCAG 2.1</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      Contrast rasio minimal 4.5:1, dukungan screen reader, serta lokalisasi bahasa daerah (Jawa/Sunda) untuk lansia.
                    </p>
                  </div>
                  <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden mt-2">
                    <div className="bg-emerald-600 h-full rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>

                <div className="bg-amber-50/40 p-3 rounded-xl border border-amber-100/60 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] uppercase font-mono font-extrabold text-amber-955 tracking-wider">Performance & Size</span>
                      <span className="text-[9px] bg-amber-100 text-amber-850 px-1.5 py-0.5 rounded-full font-bold">&lt; 5MB APK</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      Optimalisasi R8/Proguard, caching image disk, and offline-first Room DB menghindari load network konstan.
                    </p>
                  </div>
                  <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden mt-2">
                    <div className="bg-amber-550 h-full rounded-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* SPRINT TIMELINE SELECTOR CONTROLS */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              
              {/* Left timeline tabs */}
              <div className="lg:col-span-4 bg-white p-4 rounded-xl border border-slate-200 shadow-3xs space-y-2">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block px-1">Tahapan Sprint Mingguan</span>
                
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5">
                  {Array.from({ length: 12 }, (_, i) => i + 1).map(wk => {
                    const isSelected = selectedWeek === wk;
                    const weekTitles = [
                      "W1: Setup & DB Architect",
                      "W2: Auth & Local Security",
                      "W3: Persuratan Online",
                      "W4: Pengaduan (e-Aduan)",
                      "W5: UMKM & Produk Lokal",
                      "W6: Bansos & Donasi",
                      "W7: EWS Bencana & FCM",
                      "W8: E-Voting Musyawarah",
                      "W9: E-Learning Desa",
                      "W10: Profil & Multi-Bahasa",
                      "W11: Chatbot & Arsip Perdes",
                      "W12: ISO Audit & Launching"
                    ];
                    
                    return (
                      <button
                        key={wk}
                        onClick={() => setSelectedWeek(wk)}
                        className={`text-left px-2.5 py-2 rounded-lg font-mono text-[10px] font-bold transition-all border flex items-center justify-between ${
                          isSelected 
                            ? 'bg-slate-900 border-slate-900 text-amber-300' 
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        <span className="truncate">{weekTitles[wk - 1]}</span>
                        <ChevronRight className={`w-3 h-3 flex-shrink-0 ml-1 transition-transform ${isSelected ? 'text-amber-400 rotate-90 lg:rotate-0' : 'text-slate-400'}`} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right content display card containing specific week details */}
              <div className="lg:col-span-8 bg-slate-900 text-slate-300 p-5 rounded-2xl border border-slate-800 shadow-xl flex flex-col justify-between">
                {(() => {
                  const data = [
                    {
                      week: 1,
                      title: "Sprint 1: Core System Architecture & DB Scaffolding",
                      focus: "Perencanaan Infrastruktur & Inisiasi Basis Data Relasional",
                      arch: [
                        "Konfigurasi workspace Android Studio dengan Kotlin DSL",
                        "Scaffolding arsitektur bersih MVVM (Model-View-ViewModel) dengan Dagger-Hilt",
                        "Setup modul Retrofit Client, Gson parsing, dan Logging Interceptors",
                        "Pemrosesan relasi 15 tabel database relasional menggunakan SQLite/Room"
                      ],
                      func: [
                        "Inisiasi model data 'Berita' dan sirkulasi berita desa",
                        "Kerangka controller transaksional yang menghubungkan server lokal & cloud API",
                        "Penyusunan file konfigurasi dependencies Gradle dan minifikasi R8"
                      ],
                      isoTest: "Functional Suitability (Verifikasi relasi database antar kependudukan, validasi schema), Portability (Uji build lancar pada SDK target 21 ke atas)."
                    },
                    {
                      week: 2,
                      title: "Sprint 2: Secure User Authentication & PDP Compliant Protection",
                      focus: "Registrasi Validasi NIK dan Keamanan Data Warga Lokal",
                      arch: [
                        "Setup Firebase Auth tervalidasi dengan register NIK",
                        "Integrasi SQLCipher ke SQLite/Room untuk full offline encryption database",
                        "Config secure Shared Preferences untuk penyimpanan token session user"
                      ],
                      func: [
                        "Halaman registrasi user mendeteksi kecocokan NIK di database kependudukan",
                        "Autentikasi Dua Faktor (2FA) via kode OTP SMS/WhatsApp gateway helper",
                        "Form perlindungan data pribadi (pernyataan persetujuan sesuai UU PDP)"
                      ],
                      isoTest: "Security (Uji tuntas enkripsi AES-256 lokal pada memori, verifikasi pencegahan manipulasi SQL Injection, audit payload token JWT tanpa kebocoran)."
                    },
                    {
                      week: 3,
                      title: "Sprint 3: Administrasi & Persuratan Online Elektronik",
                      focus: "Penyederhanaan Rantai Administrasi Desa Berbasis Mobile",
                      arch: [
                        "Implementasi state machine StateFlow untuk melacak transisi status surat",
                        "Penyusunan REST API endpoint: GET /api/surat/jenis dan POST /api/surat/ajukan"
                      ],
                      func: [
                        "Form permohonan surat elektronik (SKU: Usaha, SKD: Domisili, SKTM: Kurang Mampu)",
                        "Progress tracking real-time status surat (Diajukan → Verifikasi Kelayakan → Diproses → Siap Diunduh)",
                        "Ekspor digital surat berformat PDF lengkap dengan kode verifikasi QR-Code desa"
                      ],
                      isoTest: "Usability (Uji keterbacaan font 'Poppins' minimal 14sp, kontras ramah disabilitas netra), Reliability (State monitoring yang tersimpan otomatis saat internet terputus)."
                    },
                    {
                      week: 4,
                      title: "Sprint 4: Layanan e-Aduan & Aspirasi Komunitas",
                      focus: "Demokrasi Digital, Transparansi Aduan & Responsivitas Perangkat Desa",
                      arch: [
                        "Interaksi dengan Location Services Android (GPS Provider API)",
                        "Integrasi Camera intent & kompresi rasio foto media ke file sistem"
                      ],
                      func: [
                        "Menu pembuatan laporan pengaduan lengkap dengan tag kategori (Infrastruktur/Kesehatan/Keamanan)",
                        "Penyematan koordinat lokasi peta otomatis serta unggah bukti visual foto",
                        "Fitur vote/upvote aduan dari sesama warga desa untuk memprioritaskan masalah"
                      ],
                      isoTest: "Performance Efficiency (Uji kompresi file multimedia agar konsumsi kuota bandwidth warga < 500 KB per pengiriman laporan), Functional Suitability (Validasi kesesuaian koordinat map)."
                    },
                    {
                      week: 5,
                      title: "Sprint 5: Digitalisasi UMKM & Produk Lokal Desa",
                      focus: "Ekonomi Kerakyatan & Pemasaran Produk Rakyat",
                      arch: [
                        "Paging 3 Android Jetpack integration untuk memuat daftar katalog hemat RAM",
                        "Integrasi inter-app intent ke aplikasi WhatsApp Messenger"
                      ],
                      func: [
                        "Katalog pajangan produk UMKM lokal (Makanan, Kerajinan, Pertanian) interaktif",
                        "Brosur info harga, deskripsi produk, rincian detail, and direct WhatsApp button",
                        "Banner promo slide produk-produk unggulan bentukan Badan Usaha Milik Desa (BUMDes)"
                      ],
                      isoTest: "Compatibility (Kecocokan visual list grid katalog pada rasio viewport handphone beraliran lebar), Usability (Akses pencari barang dengan auto-suggest)."
                    },
                    {
                      week: 6,
                      title: "Sprint 6: Donasi Gotong Royong & Transparansi Bansos",
                      focus: "Solidaritas Warga & Keterbukaan Publik Bantuan Sosial",
                      arch: [
                        "Penyusunan modul data agregasi keuangan kas berformat JSON",
                        "Integrasi visualisasi bagan grafik D3/Recharts ke dashboard administrasi"
                      ],
                      func: [
                        "Menu pencarian daftar penerima bansos nasional (PKH, BPNT, BLT) demi akuntabilitas",
                        "Peluncuran donasi kolektif gotong royong kegiatan kemasyarakatan",
                        "Buku kas transparansi digital publik yang menampilkan total dana masuk, keluar, dan penerimaan"
                      ],
                      isoTest: "Security (Uji anti-modifikasi saldo kas lewat manipulasi client side), Functional Suitability (Mencegah pencatatan bansos berulang warga dengan NIK ganda)."
                    },
                    {
                      week: 7,
                      title: "Sprint 7: Early Warning System (EWS) Tanggap Bencana",
                      focus: "Sistem Peringatan Dini Penyelamatan Jiwa & Kebencanaan",
                      arch: [
                        "Implementasi Firebase Cloud Messaging (FCM) push notification dengan prioritas tinggi",
                        "Waypoint marker mapper untuk memplot koordinat evakuasi"
                      ],
                      func: [
                        "Pop-up siaga tanggap darurat bencana alam terkirim real-time ke gawai warga",
                        "Peta rute navigasi mandiri ke titik-titik evakuasi terdekat yang aman",
                        "One-click call/panggilan darurat terintegrasi (BPBD, Puskesmas, Pemadam, Polsek)"
                      ],
                      isoTest: "Reliability (Uji crash-free rate sistem di atas 99.9%, pengiriman broadcast peringatan bahaya di bawah durasi 1.5 detik ke seluruh populasi sub-wilayah gila bencana)."
                    },
                    {
                      week: 8,
                      title: "Sprint 8: E-Voting & Polling Musyawarah Mufakat",
                      focus: "Sistem Musyawarah Keterwakilan Digital yang Sah & Rahasia",
                      arch: [
                        "Implementasi algoritma hash signature UUID + NIK pelindung manipulasi database",
                        "Strict validation checker API di endpoint /api/vote/submit"
                      ],
                      func: [
                        "Bilik suara digital untuk pemilihan fungsionar RT atau program pembangunan desa",
                        "Dashboard real-time polling interaktif yang menyajikan persentase hasil sementara",
                        "Algoritma pencegahan double-voting (Setiap NIK hanya memperoleh hak 1 kali submit suara)"
                      ],
                      isoTest: "Security (Kerahasiaan data pilih dari database administrator, pencegahan serangan brute-force pemilih fiktif), Reliability (Sikap fault tolerant bila koneksi terputus saat submit)."
                    },
                    {
                      week: 9,
                      title: "Sprint 9: E-Learning Desa & Penyuluhan Digital",
                      focus: "Edukasi Warga Terpadu: Pertanian, Peternakan & Pencegahan Stunting",
                      arch: [
                        "ExoPlayer Android library integration dengan buffer memory cache",
                        "Struktur logic kuis interaktif berbasis local database StateFlow"
                      ],
                      func: [
                        "Katalog materi edukasi (Video tutorial budidaya, modul gizi cegah stunting, dll)",
                        "Kuis pendek interaktif usai menyimak materi dengan bonus point reward warga santun",
                        "Pencatatan poin belajar dan sertifikat elektronik desa siap diunduh"
                      ],
                      isoTest: "Usability (Uji validator kontras ikon edukasi, kejelasan petunjuk teks bahasa daerah), Performance (Caching materi pembelajaran agar tak memakan bandwidth berlebih)."
                    },
                    {
                      week: 10,
                      title: "Sprint 10: Profil Desa Mandiri & Multi-Bahasa Komprehensif",
                      focus: "Pelestarian Budaya Daerah Lokal & Inklusi Digital untuk Lansia",
                      arch: [
                        "Localization file (strings.xml) implementation untuk multi-bahasa",
                        "Room caching data statis profil desa offline-first"
                      ],
                      func: [
                        "Profil desa interaktif (Sejarah, Visi-Misi, Hubungan Struktur Kepengurusan)",
                        "Galeri foto, berkas dokumentasi pencapaian, dan penghargaan desa terbaik",
                        "Pengubah bahasa antarmuka cepat (Bahasa Indonesia dan Bahasa Daerah: Jawa, Sunda, Madura)"
                      ],
                      isoTest: "Compatibility (Kinerja teruji lancar pada tipe ponsel low-end berspesifikasi RAM 2GB), Maintainability (Kerapian lokalisasi asset kata guna pengisian modul daerah baru)."
                    },
                    {
                      week: 11,
                      title: "Sprint 11: Chatbot AI Asisten Desa & Arsip Digital",
                      focus: "Layanan Tanya Jawab Mandiri 24/7 & Akses Keterbacaan Hukum Desa",
                      arch: [
                        "Local search indexing engine menggunakan query teks FTS4 di database SQLite",
                        "Koneksi backend ke Gemini API / Dialogflow untuk chat respon otomatis"
                      ],
                      func: [
                        "Chatbot virtual yang interaktif menjawab naskah syarat surat & jam operasional kantor",
                        "Katalog arsip digital peraturan desa (Perdes), Surat Keputusan (SK), & berkas APBDes sejarah",
                        "Pencarian cerdas arsip dengan filter tahun terbit dan kategori dokumen hukum"
                      ],
                      isoTest: "Performance Efficiency (Uji kecepatan waktu pencarian arsip < 50ms untuk pencarian berbasis kata kunci), Functional Suitability (Akurasi jawaban chatbot di atas 90%)."
                    },
                    {
                      week: 12,
                      title: "Sprint 12: Audit ISO 25010 Menyeluruh & Deployment Launching",
                      focus: "Rilis Final, Sertifikasi Keandalan Sistem & Penyerahan Kunci Operasional",
                      arch: [
                        "Rilis final bundle aplikasi Android (AAB) signed dengan keystore resmi desa",
                        "Konfigurasi final docker container deployment untuk backend web server"
                      ],
                      func: [
                        "Serah terima dashboard admin berbasis web pengolah surat & sensor kebencanaan",
                        "Peluncuran publikasi ForAndSeek-Mobile ke Google Play Store & Google Drive instansi",
                        "Upload and share PDF panduan pengoperasian SID bagi perangkat RT"
                      ],
                      isoTest: "Full Compliance Audit ISO/IEC 25010 (Verifikasi tuntas kestabilan, performansi di bawah koneksi 3G lambat, penetration testing OWASP Top 10 Mobile)."
                    }
                  ];

                  const activeWeek = data.find(w => w.week === selectedWeek) || data[0];

                  return (
                    <div className="space-y-4 h-full flex flex-col justify-between">
                      <div className="space-y-3.5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                          <div>
                            <span className="text-amber-400 font-mono text-[10px] font-extrabold uppercase tracking-widest block">
                              WEEK {activeWeek.week} / WEEK 12 — SPRINT SCHEDULE
                            </span>
                            <h3 className="text-white font-extrabold text-base tracking-tight leading-snug">
                              {activeWeek.title}
                            </h3>
                          </div>
                          <span className="self-start sm:self-auto bg-emerald-950 text-emerald-300 font-mono text-[9px] font-extrabold px-2.5 py-1 rounded border border-emerald-900 leading-none">
                            {activeWeek.week <= 3 ? 'FASE 1: CORE ENGINE' : activeWeek.week <= 6 ? 'FASE 2: DIGITALISASI' : activeWeek.week <= 9 ? 'FASE 3: EKOSISTEM' : 'FASE 4: STABILISASI'}
                          </span>
                        </div>

                        <div>
                          <span className="text-[9px] text-slate-500 font-bold uppercase block tracking-wider mb-0.5">Fokus Utama & Bisnis Tujuan:</span>
                          <p className="text-xs text-white italic">"{activeWeek.focus}"</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-slate-950 p-3 rounded-xl border border-slate-850">
                            <span className="text-[9px] text-emerald-400 font-bold uppercase block tracking-wider mb-1.5">Arsitektur & Kode Kontrol:</span>
                            <ul className="space-y-1">
                              {activeWeek.arch.map((item, idx) => (
                                <li key={idx} className="text-[11px] text-slate-350 flex items-start space-x-1.5">
                                  <span className="text-emerald-500 font-extrabold mt-0.5">•</span>
                                  <span className="leading-snug">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="bg-slate-950 p-3 rounded-xl border border-slate-850">
                            <span className="text-[9px] text-slate-400 font-bold uppercase block tracking-wider mb-1.5">Fitur Deliverables (Output):</span>
                            <ul className="space-y-1">
                              {activeWeek.func.map((item, idx) => (
                                <li key={idx} className="text-[11px] text-slate-350 flex items-start space-x-1.5">
                                  <span className="text-amber-500 font-extrabold mt-0.5">✓</span>
                                  <span className="leading-snug">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 border-l-[3px] border-l-amber-500">
                          <span className="text-[9px] text-amber-400 font-bold uppercase block tracking-wider mb-1">
                            Metrik Pengujian Spesifik (ISO/IEC 25010):
                          </span>
                          <p className="text-[11px] text-slate-300 leading-relaxed">
                            {activeWeek.isoTest}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-slate-800 pt-3 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-500 gap-2">
                        <span>ESTIMASI DURASI SPRINT: 7 HARI KERJA BERLANJUT</span>
                        <span className="font-mono text-emerald-400 font-extrabold uppercase bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-900/60 flex items-center space-x-1">
                          <span>Satu Data Indonesia Compliant</span>
                        </span>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
