/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Home, 
  FileText, 
  MessageSquare, 
  BarChart3, 
  User, 
  AlertCircle, 
  Plus, 
  CheckCircle2, 
  Clock, 
  ChevronRight, 
  ThumbsUp, 
  Sparkles, 
  Send, 
  DollarSign, 
  Users, 
  Briefcase, 
  MapPin, 
  Info,
  Layers,
  ArrowRight
} from 'lucide-react';
import { 
  VillageNews, 
  VillageSurat, 
  VillageAduan, 
  APBDesBudget 
} from '../types';
import { 
  initialNews, 
  initialSurat, 
  initialAduan, 
  apbdesBudgets, 
  residentStatistics 
} from '../data/apiMockData';

interface PhoneSimulatorProps {
  onAddLog: (actionName: string, details: string, json: any) => void;
}

export const PhoneSimulator: React.FC<PhoneSimulatorProps> = ({ onAddLog }) => {
  // Simulator Navigation State
  const [activeTab, setActiveTab] = useState<'home' | 'layanan' | 'aduan' | 'informasi' | 'profil'>('home');
  
  // App Data States
  const [newsList] = useState<VillageNews[]>(initialNews);
  const [suratList, setSuratList] = useState<VillageSurat[]>(initialSurat);
  const [aduanList, setAduanList] = useState<VillageAduan[]>(initialAduan);

  // Sub-tab States for Information Screen
  const [infoSubTab, setInfoSubTab] = useState<'news' | 'budget' | 'demographics'>('news');

  // Input states for New Surat
  const [selectedSuratType, setSelectedSuratType] = useState('Surat Keterangan Domisili (SKD)');
  const [suratPurpose, setSuratPurpose] = useState('');
  const [showSuratForm, setShowSuratForm] = useState(false);
  const [suratFormSuccess, setSuratFormSuccess] = useState(false);

  // Input states for New Aduan
  const [aduanTitle, setAduanTitle] = useState('');
  const [aduanCategory, setAduanCategory] = useState<'Kesehatan' | 'Infrastruktur' | 'Keamanan' | 'Sosial' | 'Lainnya'>('Infrastruktur');
  const [aduanDesc, setAduanDesc] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [showAduanForm, setShowAduanForm] = useState(false);
  const [aduanFormSuccess, setAduanFormSuccess] = useState(false);

  // Hardcoded logged-in citizen data
  const citizen = {
    nik: '3201041508930002',
    name: 'Yanto Subagio',
    phone: '0812-3456-7890',
    email: 'yantosubagio@gmail.com',
    alamat: 'Dusun Sukamaju, RT 02 / RW 04, Desa Sukasari',
    ttl: 'Bogor, 15 Agustus 1993',
    pekerjaan: 'Wiraswasta (Toko Sembako)',
    blood: 'O',
    status: 'Kawin',
    religion: 'Islam',
    isVerified: true
  };

  // Responding to dynamic Surat actions
  const handleCreateSurat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!suratPurpose.trim()) return;

    const newSurat: VillageSurat = {
      id: `srt-${Math.floor(1000 + Math.random() * 9000)}`,
      nik: citizen.nik,
      name: citizen.name,
      type: selectedSuratType,
      purpose: suratPurpose,
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'Diajukan'
    };

    setSuratList([newSurat, ...suratList]);
    setSuratPurpose('');
    setSuratFormSuccess(true);
    
    // Log active simulation in API logger
    onAddLog(
      'POST /api/surat', 
      `Mengajukan ${newSurat.type} atas nama NIK ${citizen.nik}`, 
      {
        endpoint: '/api/surat',
        method: 'POST',
        request_body: {
          nik_pemohon: citizen.nik,
          jenis_surat: newSurat.type,
          keperluan: newSurat.purpose,
          data_tambahan: { platform: 'Android-Mobile-Simulator' }
        },
        response_body: {
          success: true,
          message: 'Permohonan surat berhasil dibuat dalam antrean.',
          data: newSurat
        }
      }
    );

    setTimeout(() => {
      setSuratFormSuccess(false);
      setShowSuratForm(false);
    }, 2500);
  };

  // Responding to dynamic complaints (Aduan)
  const handleCreateAduan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aduanTitle.trim() || !aduanDesc.trim()) return;

    const newAduan: VillageAduan = {
      id: `adn-${Math.floor(1000 + Math.random() * 9000)}`,
      title: aduanTitle,
      category: aduanCategory,
      description: aduanDesc,
      reporter: isAnonymous ? 'Warga Anonim' : citizen.name,
      date: new Date().toISOString().substring(0, 10),
      status: 'Diajukan',
      authorNIK: citizen.nik,
      upvotes: 1
    };

    setAduanList([newAduan, ...aduanList]);
    setAduanTitle('');
    setAduanDesc('');
    setAduanFormSuccess(true);

    onAddLog(
      'POST /api/aduan', 
      `Mengirim aduan "${newAduan.title}" oleh ${newAduan.reporter}`, 
      {
        endpoint: '/api/aduan',
        method: 'POST',
        request_body: {
          nik_pelapor: citizen.nik,
          judul: newAduan.title,
          kategori: newAduan.category,
          deskripsi: newAduan.description,
          is_anonymous: isAnonymous
        },
        response_body: {
          success: true,
          message: 'Aduan berhasil tercatat di sistem.',
          data: newAduan
        }
      }
    );

    // Simulate smart village response shortly
    setTimeout(() => {
      setAduanList(prevList => 
        prevList.map(item => 
          item.id === newAduan.id 
            ? { 
                ...item, 
                status: 'Diproses' as const,
                officialResponse: `Halo ${item.reporter}, terima kasih atas laporannya. Laporan mengenai "${item.title}" di kategori ${item.category} telah kami teruskan ke Kepala RT/Dusun terkait untuk diverifikasi di lapangan.` 
              } 
            : item
        )
      );
      
      onAddLog(
        'PUSH /api/aduan/update',
        `Sistem merespon otomatis aduan "${newAduan.title}"`,
        {
          notif_title: 'Sistem SID ForAndSeek',
          notif_message: `Aduan Anda mengenai ${newAduan.category} sedang diproses oleh operasional desa.`,
          aduan_id: newAduan.id,
          assigned_officier: 'Bapak Sugiono (Operator Dusun)'
        }
      );
    }, 4500);

    setTimeout(() => {
      setAduanFormSuccess(false);
      setShowAduanForm(false);
    }, 2500);
  };

  // Upvote complaint
  const handleUpvote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setAduanList(
      aduanList.map(a => a.id === id ? { ...a, upvotes: a.upvotes + 1 } : a)
    );
    
    onAddLog(
      'PUT /api/aduan/upvote/' + id, 
      `Warga menyukai/upvote aduan ID ${id}`, 
      {
        endpoint: `/api/aduan/upvote/${id}`,
        method: 'PUT',
        status: 'success',
        new_upvotes_count: (aduanList.find(a => a.id === id)?.upvotes || 0) + 1
      }
    );
  };

  return (
    <div className="relative group mx-auto max-w-[370px] w-full" id="phone-simulator-frame">
      {/* Outer Shell Wrapper (Refining Android Physical Phone Shape) */}
      <div className="relative p-3.5 bg-slate-900 rounded-[50px] border-4 border-slate-700 shadow-2xl transition-all duration-300 ring-1 ring-white/10 select-none">
        {/* Speaker & Sensor bar */}
        <div className="absolute top-2.5 left-1/2 transform -translate-x-1/2 h-5 w-32 bg-slate-900 rounded-b-2xl z-50 flex items-center justify-around px-4">
          <div className="w-10 h-1 bg-slate-700 rounded-full"></div>
          <div className="w-2.5 h-2.5 bg-slate-800 rounded-full border border-slate-700"></div>
        </div>

        {/* Dynamic Screen Area */}
        <div className="relative bg-slate-50 w-full rounded-[38px] overflow-hidden flex flex-col h-[650px] font-sans text-slate-800 antialiased shadow-inner">
          
          {/* Status Bar */}
          <div className="h-6 pt-1.5 px-6 bg-emerald-800 text-[10px] text-white flex justify-between items-center font-mono">
            <span>09:41</span>
            <div className="flex items-center space-x-1.5">
              <span className="text-[9px]">4G LTE</span>
              <div className="w-3.5 h-2 border border-white/60 rounded-xs flex items-center p-px">
                <div className="w-full h-full bg-white rounded-2xs"></div>
              </div>
            </div>
          </div>

          {/* Core App View Container */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden relative flex flex-col pb-16 scrollbar-none">
            
            {/* TAB: HOME / BERANDA */}
            {activeTab === 'home' && (
              <div className="flex flex-col space-y-4">
                {/* Header Banner */}
                <div className="bg-gradient-to-b from-emerald-800 to-emerald-700 text-white p-5 pt-4 pb-6 rounded-b-[24px] shadow-md relative overflow-hidden">
                  <div className="absolute -right-10 -bottom-10 w-28 h-28 bg-emerald-600/30 rounded-full blur-xl"></div>
                  <div className="absolute -left-10 top-0 w-24 h-24 bg-emerald-500/20 rounded-full blur-xl"></div>
                  
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-white/15 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 font-bold text-sm text-emerald-100">
                      4&6
                    </div>
                    <div>
                      <h4 className="text-xs text-emerald-200 uppercase tracking-widest font-semibold">ForAndSeek SID</h4>
                      <h2 className="text-base font-bold tracking-tight text-white">Desa Sukasari</h2>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-3 flex items-center justify-between shadow-sm">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                      <div>
                        <p className="text-[10px] text-emerald-200 leading-3">Warga Terdaftar</p>
                        <p className="text-xs font-bold text-white">{citizen.name}</p>
                      </div>
                    </div>
                    <div className="bg-emerald-900/40 text-[9px] px-2 py-0.5 rounded-full border border-emerald-400/30 text-emerald-200">
                      NIK Terverifikasi
                    </div>
                  </div>
                </div>

                {/* Emergency Alert Button */}
                <div className="px-4">
                  <button 
                    onClick={() => onAddLog('TRIGGER /api/darurat', 'Mengirimkan sinyal darurat SOS warga', { status: 'SOS_SENT', coords: '-6.2088, 106.8456', user: citizen.name })}
                    className="w-full bg-red-600 hover:bg-red-700 text-white p-3 rounded-xl flex items-center justify-center space-x-2.5 shadow-md active:scale-98 transition-all"
                  >
                    <AlertCircle className="w-5 h-5 animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider">Tombol Darurat (SOS)</span>
                  </button>
                </div>

                {/* Grid Fitur Layanan */}
                <div className="px-4">
                  <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2.5 px-1">Layanan Utama Desa</h3>
                  <div className="grid grid-cols-4 gap-2">
                    <button 
                      onClick={() => { setActiveTab('layanan'); setShowSuratForm(true); }}
                      className="bg-white p-2.5 rounded-xl border border-slate-200/80 flex flex-col items-center justify-center space-y-1.5 shadow-xs hover:border-emerald-500 group active:scale-95 transition-all text-center"
                    >
                      <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                        <FileText className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-700 leading-3">Layanan Surat</span>
                    </button>

                    <button 
                      onClick={() => { setActiveTab('aduan'); setShowAduanForm(true); }}
                      className="bg-white p-2.5 rounded-xl border border-slate-200/80 flex flex-col items-center justify-center space-y-1.5 shadow-xs hover:border-emerald-500 group active:scale-95 transition-all text-center"
                    >
                      <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                        <MessageSquare className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-700 leading-3">E-Aduan</span>
                    </button>

                    <button 
                      onClick={() => { setActiveTab('informasi'); setInfoSubTab('budget'); }}
                      className="bg-white p-2.5 rounded-xl border border-slate-200/80 flex flex-col items-center justify-center space-y-1.5 shadow-xs hover:border-emerald-500 group active:scale-95 transition-all text-center"
                    >
                      <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                        <DollarSign className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-700 leading-3">Aparatur APBDes</span>
                    </button>

                    <button 
                      onClick={() => { setActiveTab('informasi'); setInfoSubTab('demographics'); }}
                      className="bg-white p-2.5 rounded-xl border border-slate-200/80 flex flex-col items-center justify-center space-y-1.5 shadow-xs hover:border-emerald-500 group active:scale-95 transition-all text-center"
                    >
                      <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                        <Users className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-700 leading-3">Statistik Penduduk</span>
                    </button>
                  </div>
                </div>

                {/* Surat Pending Mini Status */}
                <div className="px-4">
                  <div className="bg-amber-50 border border-amber-200/85 rounded-xl p-3 flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <Clock className="w-4 h-4 text-amber-600 animate-spin" />
                      <div>
                        <p className="text-[9px] text-amber-700 font-medium leading-none">Pengajuan Surat Terakhir</p>
                        <p className="text-xs font-bold text-slate-800 mt-1">1 Surat sedang diproses desa</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setActiveTab('layanan')} 
                      className="bg-amber-600 hover:bg-amber-700 text-white p-1 px-2.5 rounded-lg text-[9px] font-bold leading-none align-middle"
                    >
                      Pantau
                    </button>
                  </div>
                </div>

                {/* Recent News Widget */}
                <div className="px-4 space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Kabar Berita Desa</h3>
                    <button 
                      onClick={() => { setActiveTab('informasi'); setInfoSubTab('news'); }}
                      className="text-[10px] text-emerald-800 font-bold hover:underline inline-flex items-center"
                    >
                      Semua Berita <ArrowRight className="w-2.5 h-2.5 ml-0.5" />
                    </button>
                  </div>
                  
                  {newsList.slice(0, 2).map(news => (
                    <div 
                      key={news.id} 
                      onClick={() => { setActiveTab('informasi'); setInfoSubTab('news'); }}
                      className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-3xs cursor-pointer hover:border-emerald-300 transition-colors flex flex-col space-y-1.5"
                    >
                      <div className="flex justify-between items-center">
                        <span className="bg-emerald-100 text-emerald-800 text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                          {news.category}
                        </span>
                        <span className="text-[8px] text-slate-400 font-mono">{news.date}</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-800 line-clamp-1">{news.title}</h4>
                      <p className="text-[10px] text-slate-500 line-clamp-2 leading-3">{news.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: LAYANAN SURAT */}
            {activeTab === 'layanan' && (
              <div className="p-4 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-200 pb-2.5">
                  <div>
                    <h2 className="text-sm font-extrabold text-slate-900">Pelayanan Surat SID</h2>
                    <p className="text-[10px] text-slate-500 leading-none">Pengajuan & riwayat surat digital</p>
                  </div>
                  {!showSuratForm && (
                     <button 
                       onClick={() => setShowSuratForm(true)}
                       className="bg-emerald-800 text-white p-1.5 px-3 rounded-lg text-[10px] font-bold flex items-center space-x-1 shadow-xs hover:bg-emerald-700"
                     >
                       <Plus className="w-3.5 h-3.5" />
                       <span>Buat Pengajuan</span>
                     </button>
                  )}
                </div>

                {/* Surat Form Show */}
                {showSuratForm ? (
                  <form onSubmit={handleCreateSurat} className="bg-white p-3.5 rounded-xl border-2 border-emerald-100 space-y-3 shadow-xs">
                    <h3 className="text-xs font-bold text-emerald-800 border-b border-emerald-50 pb-1 flex items-center space-x-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Formulir Permohonan Baru</span>
                    </h3>

                    {suratFormSuccess ? (
                      <div className="bg-emerald-50 border border-emerald-300 p-3 rounded-lg text-center space-y-1">
                        <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto animate-bounce" />
                        <p className="text-xs font-bold text-emerald-800">Permohonan Terkirim!</p>
                        <p className="text-[9px] text-emerald-600 leading-3">Sistem mendaftarkan berkas Anda ke antrean server.</p>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-1">
                          <label className="text-[9px] text-slate-400 font-extrabold uppercase">Pilih Jenis Surat</label>
                          <select 
                            value={selectedSuratType}
                            onChange={(e) => setSelectedSuratType(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-medium focus:border-emerald-500 outline-none"
                          >
                            <option>Surat Keterangan Domisili (SKD)</option>
                            <option>Surat Keterangan Usaha (SKU)</option>
                            <option>Surat Keterangan Tidak Mampu (SKTM)</option>
                            <option>Surat Kuasa / Kematian</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] text-slate-400 font-extrabold uppercase">Keperluan Pengajuan</label>
                          <textarea 
                            value={suratPurpose}
                            onChange={(e) => setSuratPurpose(e.target.value)}
                            required
                            placeholder="Tuliskan alasan pengajuan surat secara detail..."
                            rows={3}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:border-emerald-500 outline-none placeholder:text-[10px]"
                          ></textarea>
                        </div>

                        <div className="bg-slate-100 p-2.5 rounded-lg border border-slate-200 space-y-1">
                          <p className="text-[8px] text-slate-500 leading-none font-bold">DOKUMEN PERSYARATAN</p>
                          <p className="text-[8px] text-slate-400 leading-tight">Foto KTP & Kartu Keluarga pengunggah akan diambil otomatis dari basis data kependudukan desa.</p>
                        </div>

                        <div className="flex space-x-2 pt-1">
                          <button 
                            type="button"
                            onClick={() => setShowSuratForm(false)}
                            className="flex-1 border border-slate-300 text-slate-500 p-1.5 rounded-lg text-[10px] font-bold text-center"
                          >
                            Batal
                          </button>
                          <button 
                            type="submit"
                            className="flex-1 bg-emerald-800 text-white p-1.5 rounded-lg text-[10px] font-bold text-center hover:bg-emerald-700"
                          >
                            Kirim Berkas
                          </button>
                        </div>
                      </>
                    )}
                  </form>
                ) : (
                  <div className="space-y-2.5">
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Status Pengajuan Anda ({suratList.length})</h3>
                    {suratList.map(surat => (
                      <div key={surat.id} className="bg-white p-3 rounded-xl border border-slate-200 flex flex-col space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[10px] font-bold text-slate-800 block leading-tight">{surat.type}</span>
                            <span className="text-[8px] text-slate-400 font-mono block mt-0.5">{surat.submittedAt}</span>
                          </div>
                          <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded leading-none ${
                            surat.status === 'Siap Diambil' 
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                              : surat.status === 'Diproses' 
                              ? 'bg-amber-100 text-amber-800 border border-amber-200'
                              : 'bg-slate-100 text-slate-700'
                          }`}>
                            {surat.status}
                          </span>
                        </div>
                        
                        <div className="bg-slate-50 p-2 rounded text-[10px] text-slate-600 leading-tight border border-slate-150">
                          <span className="font-bold text-[8px] text-slate-400 block uppercase">Keperluan:</span>
                          {surat.purpose}
                        </div>

                        {surat.noSurat && (
                          <div className="border-t border-slate-100 pt-2 flex items-center justify-between text-[8px] text-slate-500">
                            <span>No: <code className="bg-slate-100 p-0.5 rounded text-[8px] text-emerald-800 font-mono font-bold">{surat.noSurat}</code></span>
                            <span className="text-emerald-700 font-bold">Tandatangan Elektronik (TTE) Aktif</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: E-ADUAN ASPIASI */}
            {activeTab === 'aduan' && (
              <div className="p-4 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-200 pb-2.5">
                  <div>
                    <h2 className="text-sm font-extrabold text-slate-900">E-Aduan Rakyat</h2>
                    <p className="text-[10px] text-slate-500 leading-none">Saluran pengaduan warga desa</p>
                  </div>
                  {!showAduanForm && (
                     <button 
                       onClick={() => setShowAduanForm(true)}
                       className="bg-emerald-800 text-white p-1.5 px-3 rounded-lg text-[10px] font-bold flex items-center space-x-1 shadow-xs hover:bg-emerald-700"
                     >
                       <Plus className="w-3.5 h-3.5" />
                       <span>Buat Laporan</span>
                     </button>
                  )}
                </div>

                {showAduanForm ? (
                  <form onSubmit={handleCreateAduan} className="bg-white p-3.5 rounded-xl border-2 border-emerald-100 space-y-3 shadow-xs">
                    <h3 className="text-xs font-bold text-emerald-800 border-b border-emerald-50 pb-1 flex items-center space-x-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Form Aduan / Aspirasi</span>
                    </h3>

                    {aduanFormSuccess ? (
                      <div className="bg-emerald-50 border border-emerald-300 p-3 rounded-lg text-center space-y-1">
                        <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto animate-bounce" />
                        <p className="text-xs font-bold text-emerald-800">Aduan Tervalidasi!</p>
                        <p className="text-[9px] text-emerald-600 leading-3">Sistem berhasil mempublish aduan publik Anda.</p>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-1">
                          <label className="text-[9px] text-slate-400 font-extrabold uppercase">Judul Pengaduan</label>
                          <input 
                            type="text" 
                            value={aduanTitle}
                            onChange={(e) => setAduanTitle(e.target.value)}
                            required
                            placeholder="Contoh: Lampu Jalan Padam di RW 02"
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:border-emerald-500 outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] text-slate-400 font-extrabold uppercase">Kategori Masalah</label>
                          <select 
                            value={aduanCategory}
                            onChange={(e) => setAduanCategory(e.target.value as any)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-medium focus:border-emerald-500 outline-none"
                          >
                            <option value="Infrastruktur">Infrastruktur (Jalan, Jembatan, Selokan)</option>
                            <option value="Keamanan">Keamanan (Ronda, Pencurian, Kamtibmas)</option>
                            <option value="Kesehatan">Kesehatan (Posyandu, Bantuan Gizi, Sanitasi)</option>
                            <option value="Sosial">Sosial / Bansos (Pembagian Beras, Salah Sasaran)</option>
                            <option value="Lainnya">Lainnya</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] text-slate-400 font-extrabold uppercase">Deskripsi Kejadian Kronologis</label>
                          <textarea 
                            value={aduanDesc}
                            onChange={(e) => setAduanDesc(e.target.value)}
                            required
                            placeholder="Uraikan lokasi, kronologis, dan besarnya dampak masalah..."
                            rows={3}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:border-emerald-500 outline-none placeholder:text-[10px]"
                          ></textarea>
                        </div>

                        <div className="flex items-center space-x-2 pt-1">
                          <input 
                            type="checkbox" 
                            id="anon" 
                            checked={isAnonymous} 
                            onChange={(e) => setIsAnonymous(e.target.checked)}
                            className="w-4 h-4 rounded text-emerald-700 accent-emerald-800"
                          />
                          <label htmlFor="anon" className="text-[10px] text-slate-600 cursor-pointer font-medium select-none">
                            Laporkan sebagai Anonim (Sembunyikan nama asli)
                          </label>
                        </div>

                        <div className="flex space-x-2 pt-1">
                          <button 
                            type="button"
                            onClick={() => setShowAduanForm(false)}
                            className="flex-1 border border-slate-300 text-slate-500 p-1.5 rounded-lg text-[10px] font-bold text-center"
                          >
                            Batal
                          </button>
                          <button 
                            type="submit"
                            className="flex-1 bg-emerald-800 text-white p-1.5 rounded-lg text-[10px] font-bold text-center hover:bg-emerald-700"
                          >
                            Kirim Aduan
                          </button>
                        </div>
                      </>
                    )}
                  </form>
                ) : (
                  <div className="space-y-3">
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Laporan Aktif Warga ({aduanList.length})</h3>
                    {aduanList.map(aduan => (
                      <div key={aduan.id} className="bg-white p-3 rounded-xl border border-slate-200 flex flex-col space-y-2 hover:border-slate-300 transition-colors">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center space-x-1.5">
                            <span className="bg-slate-100 text-slate-700 text-[8px] font-bold px-1.5 py-0.5 rounded">
                              {aduan.category}
                            </span>
                            <span className="text-[9px] font-bold text-slate-700">{aduan.reporter}</span>
                          </div>
                          
                          <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded leading-none ${
                            aduan.status === 'Selesai' 
                              ? 'bg-emerald-100 text-emerald-800' 
                              : aduan.status === 'Diproses' 
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {aduan.status}
                          </span>
                        </div>

                        <h4 className="text-xs font-bold text-slate-800 mt-1 leading-snug">{aduan.title}</h4>
                        <p className="text-[10px] text-slate-600 leading-tight">{aduan.description}</p>

                        <div className="flex items-center justify-between pt-1 border-t border-slate-100 mt-1">
                          <span className="text-[8px] text-slate-400 font-mono">{aduan.date}</span>
                          <button 
                            onClick={(e) => handleUpvote(aduan.id, e)}
                            className="flex items-center space-x-1 text-emerald-800 hover:text-emerald-700 text-[10px] font-bold bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100 active:scale-95 transition-all"
                          >
                            <ThumbsUp className="w-3 h-3" />
                            <span>{aduan.upvotes} Dukungan</span>
                          </button>
                        </div>

                        {aduan.officialResponse && (
                          <div className="bg-emerald-50/70 border-l-[3px] border-emerald-700 p-2 rounded-r-lg text-[9px] text-emerald-900 leading-tight space-y-1">
                            <span className="font-bold text-[8px] text-emerald-850 block flex items-center space-x-1">
                              <Sparkles className="w-2.5 h-2.5 mr-0.5 text-emerald-700" />
                              <span>TANGGAPAN KEPALA DESA / OPERATOR SID:</span>
                            </span>
                            <p className="italic">"{aduan.officialResponse}"</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: INFORMASI PUBLIK (NEWS, APBDES, DEMO) */}
            {activeTab === 'informasi' && (
              <div className="p-4 space-y-4">
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900">Sistem Informasi Publik</h2>
                  <p className="text-[10px] text-slate-500 leading-none">Mengacu UU Desa No. 6/2014 & KIP</p>
                </div>

                {/* Sub Tab Buttons */}
                <div className="flex border-b border-slate-200">
                  <button 
                    onClick={() => setInfoSubTab('news')}
                    className={`flex-1 text-center py-1.5 text-[10px] font-extrabold border-b-2 transition-colors ${
                      infoSubTab === 'news' 
                        ? 'border-emerald-800 text-emerald-800' 
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Kabar Berita
                  </button>
                  <button 
                    onClick={() => setInfoSubTab('budget')}
                    className={`flex-1 text-center py-1.5 text-[10px] font-extrabold border-b-2 transition-colors ${
                      infoSubTab === 'budget' 
                        ? 'border-emerald-800 text-emerald-800' 
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    APBDes Keuangan
                  </button>
                  <button 
                    onClick={() => setInfoSubTab('demographics')}
                    className={`flex-1 text-center py-1.5 text-[10px] font-extrabold border-b-2 transition-colors ${
                      infoSubTab === 'demographics' 
                        ? 'border-emerald-800 text-emerald-800' 
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Kependudukan
                  </button>
                </div>

                {/* SUBTAB: NEWS */}
                {infoSubTab === 'news' && (
                  <div className="space-y-3">
                    {newsList.map(item => (
                      <div key={item.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col shadow-3xs">
                        <div className="p-3 space-y-2">
                          <div className="flex justify-between items-center text-[8px]">
                            <span className="bg-emerald-100 text-emerald-800 font-extrabold px-1.5 py-0.5 rounded">
                              {item.category}
                            </span>
                            <span className="text-slate-400 font-mono">{item.date}</span>
                          </div>
                          
                          <h3 className="text-xs font-bold text-slate-800 leading-tight">{item.title}</h3>
                          <p className="text-[10px] text-slate-500 leading-snug">{item.content}</p>
                          
                          <div className="flex justify-between items-center pt-2 border-t border-slate-100 text-[8px] text-slate-400">
                            <span>Oleh: {item.author}</span>
                            <span>Dilihat: {item.views}x</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* SUBTAB: TRANSAPARANSI KEUANGAN */}
                {infoSubTab === 'budget' && (
                  <div className="space-y-3">
                    <div className="bg-emerald-800 text-white p-3 rounded-xl space-y-1.5">
                      <p className="text-[8px] text-emerald-200 font-extrabold uppercase leading-none">Laporan Realisasi APBDes Desa Sukasari</p>
                      <h4 className="text-sm font-bold leading-tight">Serapan Dana Desa (TA 2026)</h4>
                      <div className="w-full h-1.5 bg-emerald-950 rounded-full overflow-hidden flex">
                        <div className="bg-emerald-400 h-full w-[82%]"></div>
                      </div>
                      <div className="flex justify-between text-[8px] text-emerald-100 font-mono">
                        <span>Pagu: Rp 1.250.000.000</span>
                        <span>Realisasi: 82%</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider px-1">Alokasi Rincian Program</h4>
                      {apbdesBudgets.map((prog, index) => (
                        <div key={index} className="bg-white p-2.5 rounded-xl border border-slate-200 space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="text-[9px] font-bold text-slate-700 line-clamp-1">{prog.category}</span>
                            <span className="text-[8px] font-serif font-extrabold text-emerald-800 ml-2">
                              {prog.percentage.toFixed(0)}%
                            </span>
                          </div>
                          
                          <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                            <div className="bg-emerald-600 h-full" style={{ width: `${prog.percentage}%` }}></div>
                          </div>

                          <div className="flex justify-between items-center text-[7px] text-slate-500 font-mono mt-0.5">
                            <span>Anggaran: Rp {(prog.allocated / 1000000).toFixed(0)}Jt</span>
                            <span>Realisasi: Rp {(prog.realized / 1000000).toFixed(0)}Jt</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* SUBTAB: DEMOGRAPHICS / KEPENDUDUKAN */}
                {infoSubTab === 'demographics' && (
                  <div className="space-y-3">
                    <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-3">
                      <h4 className="text-[10px] font-bold text-slate-700 p-0 text-center leading-none uppercase border-b border-slate-100 pb-2">
                        Statistik Gender Penduduk Desa
                      </h4>
                      <div className="flex items-center justify-between text-center">
                        <div className="flex-1 bg-blue-50 border border-blue-150 p-2.5 rounded-xl space-y-1">
                          <p className="text-[8px] text-blue-500 font-bold uppercase leading-none">Laki-laki</p>
                          <p className="text-xs font-bold text-slate-800">{residentStatistics.male} Jiwa</p>
                        </div>
                        <div className="w-5 text-center text-[9px] font-bold text-slate-400">vs</div>
                        <div className="flex-1 bg-purple-50 border border-purple-150 p-2.5 rounded-xl space-y-1">
                          <p className="text-[8px] text-purple-500 font-bold uppercase leading-none">Perempuan</p>
                          <p className="text-xs font-bold text-slate-800">{residentStatistics.female} Jiwa</p>
                        </div>
                      </div>
                      <p className="text-[8px] text-slate-400 text-center leading-tight">Total Penduduk Desa: <strong>{residentStatistics.total}</strong> Jiwa</p>
                    </div>

                    <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
                      <h4 className="text-[10px] font-bold text-slate-700 leading-none uppercase">Kelompok Umur</h4>
                      {residentStatistics.ageGroups.map((grp, index) => (
                        <div key={index} className="flex justify-between items-center text-[10px]">
                          <span className="text-slate-500 font-medium">{grp.range}</span>
                          <span className="font-bold text-slate-700 font-mono">{grp.count} Jiwa</span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
                      <h4 className="text-[10px] font-bold text-slate-700 leading-none uppercase">Profil Pekerjaan Utama</h4>
                      <div className="space-y-1.5">
                        {residentStatistics.occupations.map((occ, index) => (
                          <div key={index} className="space-y-0.5">
                            <div className="flex justify-between text-[9px] text-slate-600">
                              <span>{occ.field}</span>
                              <span className="font-bold text-slate-800 font-mono">{occ.count}</span>
                            </div>
                            <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                              <div className="bg-slate-400 h-full" style={{ width: `${(occ.count / residentStatistics.total) * 100 * 3}%` }}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB: PROFIL WARGA (KTP DIGITAL MOCK) */}
            {activeTab === 'profil' && (
              <div className="p-4 space-y-4">
                <div className="border-b border-slate-200 pb-2.5">
                  <h2 className="text-sm font-extrabold text-slate-900">Kartu Identitas Saya</h2>
                  <p className="text-[10px] text-slate-500 leading-none">Kartu Tanda Penduduk Digital Terenkripsi</p>
                </div>

                {/* Indonesian KTP Card Sim */}
                <div className="bg-slate-800 text-white p-3.5 rounded-xl border border-cyan-400 relative overflow-hidden font-mono text-[8px] flex flex-col space-y-2.5 shadow-md">
                  <div className="absolute right-2 top-2 w-8 h-8 rounded-sm bg-cyan-500/20 flex items-center justify-center border border-cyan-400/40 opacity-70 text-[6px] text-cyan-200 text-center">
                    RFID CHIP
                  </div>
                  
                  <div>
                    <h3 className="text-center font-bold text-cyan-200 text-[10px] tracking-wide leading-3">REPUBLIK INDONESIA</h3>
                    <h4 className="text-center font-bold text-white leading-none">PROVINSI JAWA BARAT</h4>
                  </div>

                  <div className="space-y-1 font-mono pt-1">
                    <div>
                      <span className="block text-[6px] text-cyan-400">NIK (Nomor Induk Kependudukan)</span>
                      <span className="font-bold text-[11px] text-cyan-200">{citizen.nik}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-1 mt-1 font-sans text-slate-100 leading-2 text-[7px]">
                      <div className="col-span-2 space-y-0.5">
                        <p>Nama: <strong>{citizen.name}</strong></p>
                        <p>Lahir: {citizen.ttl}</p>
                        <p>Gol. Darah: {citizen.blood}</p>
                        <p>Pekerjaan: {citizen.pekerjaan}</p>
                        <p>Agama: {citizen.religion}</p>
                        <p>Status: {citizen.status}</p>
                      </div>
                      <div className="col-span-1 border border-cyan-400/20 bg-emerald-950/40 p-1 flex items-center justify-center text-center rounded-sm">
                        <User className="w-5 h-5 text-cyan-400" />
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-cyan-400/25 pt-1.5 flex justify-between items-center text-[6px] text-cyan-400 leading-none">
                    <span>STATUS: WARGA SUKASARI</span>
                    <span className="text-emerald-400 select-none">TERKONEKSI DENGAN PUSDATIN</span>
                  </div>
                </div>

                {/* Profile detail details */}
                <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2">
                  <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Informasi Akun</h4>
                  <div className="space-y-1.5 text-xs text-slate-700">
                    <p className="flex justify-between text-[11px]"><span className="text-slate-400">No HP:</span> <strong className="font-mono">{citizen.phone}</strong></p>
                    <p className="flex justify-between text-[11px]"><span className="text-slate-400">Email:</span> <strong className="font-mono">{citizen.email}</strong></p>
                    <p className="flex justify-between text-[11px]"><span className="text-slate-400">Alamat:</span> <strong className="text-right inline-block max-w-[150px] leading-tight">{citizen.alamat}</strong></p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Android Sticky Bottom Tab Navigation Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-14 bg-white border-t border-slate-200 flex items-center justify-around px-2 z-40 shadow-lg">
            <button 
              onClick={() => setActiveTab('home')}
              className={`flex-1 flex flex-col items-center justify-center space-y-0.5 transition-colors ${
                activeTab === 'home' ? 'text-emerald-800' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Home className="w-4 h-4" />
              <span className="text-[8px] font-bold leading-none">Beranda</span>
            </button>

            <button 
              onClick={() => { setActiveTab('layanan'); setShowSuratForm(false); }}
              className={`flex-1 flex flex-col items-center justify-center space-y-0.5 transition-colors ${
                activeTab === 'layanan' ? 'text-emerald-800' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span className="text-[8px] font-bold leading-none">Surat</span>
            </button>

            <button 
              onClick={() => { setActiveTab('aduan'); setShowAduanForm(false); }}
              className={`flex-1 flex flex-col items-center justify-center space-y-0.5 transition-colors ${
                activeTab === 'aduan' ? 'text-emerald-800' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span className="text-[8px] font-bold leading-none">E-Aduan</span>
            </button>

            <button 
              onClick={() => { setActiveTab('informasi'); setInfoSubTab('news'); }}
              className={`flex-1 flex flex-col items-center justify-center space-y-0.5 transition-colors ${
                activeTab === 'informasi' ? 'text-emerald-800' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span className="text-[8px] font-bold leading-none">Informasi</span>
            </button>

            <button 
              onClick={() => setActiveTab('profil')}
              className={`flex-1 flex flex-col items-center justify-center space-y-0.5 transition-colors ${
                activeTab === 'profil' ? 'text-emerald-800' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <User className="w-4 h-4" />
              <span className="text-[8px] font-bold leading-none">Saya</span>
            </button>
          </div>

          {/* Software Home indicator bar */}
          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-slate-300 rounded-full z-50"></div>
        </div>
      </div>
    </div>
  );
};
