import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, ChevronRight, Play, CheckCircle2, Terminal, Code2, 
  Cpu, BookOpen, Layers, ShieldCheck, Bug, Award, RefreshCw, 
  Copy, Check, Eye, Maximize, Minimize, ListOrdered, FileText, 
  Sparkles, ArrowRight, HelpCircle, User, Calendar, GraduationCap
} from 'lucide-react';

interface Slide {
  id: number;
  title: string;
  category: string;
  notes: string;
}

const slides: Slide[] = [
  { id: 1, title: "Cover / Judul", category: "Pengantar", notes: "Pembukaan laporan mingguan Gamelab Academy Python Basic 1 & 2 oleh Fattah dari Jurusan TJKT." },
  { id: 2, title: "Ringkasan Progres & Penguasaan", category: "Overview", notes: "Menjelaskan 3 tingkat penguasaan materi dari dasar hingga tingkat lanjut." },
  { id: 3, title: "Python Basic 1: Fondasi & Percabangan", category: "Materi 1-4", notes: "Membahas eksekusi kode, tipe data, operator, dan percabangan if-elif-else serta nested if." },
  { id: 4, title: "Python Basic 1: Perulangan / Loop", category: "Materi 5", notes: "Perbandingan for loop vs while loop beserta kontrol break dan continue." },
  { id: 5, title: "Python Basic 2: Pengolahan String", category: "Materi 6", notes: "Konsep indexing, slicing, dan string methods penting untuk pembersihan data." },
  { id: 6, title: "Python Basic 2: Struktur Data", category: "Materi 7", notes: "Perbandingan List, Tuple, Set, dan Dictionary dengan studi kasus counter huruf vokal." },
  { id: 7, title: "Python Basic 2: Fungsi & Exception", category: "Materi 8-9", notes: "Modularisasi kode dengan def, parameter, return, serta try/except error handling." },
  { id: 8, title: "Debugging & Tugas Akhir", category: "Materi 10", notes: "Analisis jenis error dan showcase integrasi 8 fitur tugas akhir." },
  { id: 9, title: "Kesimpulan & Rencana Lanjutan", category: "Penutup", notes: "Ringkasan pencapaian dan rencana pengembangan proyek TJKT berikutnya." },
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(false);
  const [showOverview, setShowOverview] = useState<boolean>(false);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  
  // Interactive state for python code simulators
  const [demoInputGrade, setDemoInputGrade] = useState<string>("85");
  const [demoInputAttendance, setDemoInputAttendance] = useState<string>("90");
  const [demoGradeResult, setDemoGradeResult] = useState<string>("");

  const containerRef = useRef<HTMLDivElement>(null);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        setCurrentSlide(prev => Math.min(slides.length, prev + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        setCurrentSlide(prev => Math.max(1, prev - 1));
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      } else if (e.key === 'n' || e.key === 'N') {
        setShowNotes(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  const calculateGradeDemo = () => {
    const n = parseFloat(demoInputGrade);
    const h = parseInt(demoInputAttendance);
    if (isNaN(n) || isNaN(h)) {
      setDemoGradeResult("Masukkan angka yang valid!");
      return;
    }
    if (h < 75) {
      setDemoGradeResult("Tidak Lulus (Kehadiran < 75%)");
      return;
    }
    if (n >= 85) setDemoGradeResult("A (Sangat Baik)");
    else if (n >= 75) setDemoGradeResult("B (Baik)");
    else if (n >= 60) setDemoGradeResult("C (Cukup)");
    else setDemoGradeResult("D (Remedial)");
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#0b0f19] text-gray-100 flex flex-col justify-between select-none overflow-x-hidden font-sans">
      
      {/* TOP HEADER NAVIGATION */}
      <header className="bg-[#111827]/90 backdrop-blur border-b border-gray-800 px-6 py-3 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-blue-600/20 text-blue-400 px-3 py-1.5 rounded-lg border border-blue-500/30 font-mono text-xs font-semibold">
            <Cpu className="w-4 h-4 text-blue-400 animate-pulse" />
            <span>GAMELAB ACADEMY</span>
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-wide flex items-center gap-2">
              <span>Python Basic 1 & 2</span>
              <span className="bg-amber-500/20 text-amber-300 text-[10px] px-2 py-0.5 rounded border border-amber-500/30">TJKT</span>
            </h1>
            <p className="text-xs text-gray-400">Laporan Mingguan • Oleh Fattah</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setShowOverview(true)}
            className="flex items-center space-x-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-lg text-xs font-medium transition border border-gray-700"
            title="Daftar Slide (Overview)"
          >
            <ListOrdered className="w-4 h-4 text-blue-400" />
            <span className="hidden sm:inline">Daftar Slide</span>
          </button>

          <button 
            onClick={() => setShowNotes(!showNotes)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition border ${showNotes ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-gray-800 hover:bg-gray-700 text-gray-300 border-gray-700'}`}
            title="Catatan Presenter (N)"
          >
            <FileText className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">Presenter Notes</span>
          </button>

          <button 
            onClick={toggleFullscreen}
            className="flex items-center space-x-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-lg text-xs font-medium transition border border-gray-700"
            title="Mode Layar Penuh (F)"
          >
            {isFullscreen ? <Minimize className="w-4 h-4 text-purple-400" /> : <Maximize className="w-4 h-4 text-purple-400" />}
            <span className="hidden sm:inline">{isFullscreen ? 'Normal' : 'Fullscreen'}</span>
          </button>
        </div>
      </header>

      {/* MAIN PRESENTATION SLIDE CONTAINER (16:9 Aspect Ratio Focus) */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-6xl aspect-[16/9] max-h-[80vh] bg-[#0f172a] border border-gray-800 rounded-2xl shadow-2xl flex flex-col justify-between overflow-hidden relative group">
          
          {/* Slide Background Gradient Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

          {/* SLIDE CONTENT AREA */}
          <div className="flex-1 p-6 sm:p-12 overflow-y-auto relative z-10 flex flex-col justify-center">
            
            {/* ==================== SLIDE 1 ==================== */}
            {currentSlide === 1 && (
              <div className="text-center space-y-6 animate-fadeIn">
                <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/10 to-amber-500/10 border border-blue-500/30 px-4 py-2 rounded-full text-blue-400 text-xs sm:text-sm font-mono">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Gamelab Academy Internship Program</span>
                </div>
                
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  Laporan Mingguan Pembelajaran <br />
                  <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-amber-400 bg-clip-text text-transparent">
                    Python Basic 1 & 2
                  </span>
                </h2>

                <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto font-light">
                  Rekap Materi, Implementasi Kode, & Tugas Praktik #1–#10
                </p>

                <div className="pt-6 flex flex-wrap justify-center gap-4 text-xs sm:text-sm">
                  <div className="bg-gray-800/80 border border-gray-700/80 px-4 py-2.5 rounded-xl flex items-center space-x-2 text-gray-200">
                    <User className="w-4 h-4 text-blue-400" />
                    <span>Disusun oleh: <strong className="text-white">Fattah</strong></span>
                  </div>
                  <div className="bg-gray-800/80 border border-gray-700/80 px-4 py-2.5 rounded-xl flex items-center space-x-2 text-gray-200">
                    <GraduationCap className="w-4 h-4 text-amber-400" />
                    <span>Jurusan: <strong className="text-white">TJKT</strong></span>
                  </div>
                  <div className="bg-gray-800/80 border border-gray-700/80 px-4 py-2.5 rounded-xl flex items-center space-x-2 text-gray-200">
                    <Calendar className="w-4 h-4 text-purple-400" />
                    <span>Periode: <strong className="text-white">1–8 Desember 2026</strong></span>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== SLIDE 2 ==================== */}
            {currentSlide === 2 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-gray-800 pb-3">
                  <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">Status Kompetensi</span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">Ringkasan Progres & Status Penguasaan</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Card 1 */}
                  <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="bg-emerald-500/20 text-emerald-300 text-xs px-2.5 py-1 rounded-md font-mono">Tingkat 1</span>
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      </div>
                      <h4 className="text-lg font-bold text-white mb-2">Sudah Dikuasai & Diterapkan</h4>
                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                        Pengenalan Python, Variabel & Operator, Input/Output, serta Percabangan (<code className="text-emerald-300 bg-emerald-900/40 px-1 rounded">if-elif-else</code> & Nested If).
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-emerald-500/20 text-xs text-emerald-400 font-mono flex items-center gap-1">
                      <span>✓ 100% Selesai & Diuji</span>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-blue-950/20 border border-blue-500/30 rounded-xl p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="bg-blue-500/20 text-blue-300 text-xs px-2.5 py-1 rounded-md font-mono">Tingkat 2</span>
                        <Award className="w-5 h-5 text-blue-400" />
                      </div>
                      <h4 className="text-lg font-bold text-white mb-2">Pernah Diterapkan dalam Proyek</h4>
                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                        Penerapan Function (<code className="text-blue-300 bg-blue-900/40 px-1 rounded">def</code>), Exception Handling (<code className="text-blue-300 bg-blue-900/40 px-1 rounded">try/except</code>), dan Teknik Debugging Mandiri.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-blue-500/20 text-xs text-blue-400 font-mono flex items-center gap-1">
                      <span>✓ Digabungkan di Tugas Akhir</span>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-amber-950/20 border border-amber-500/30 rounded-xl p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="bg-amber-500/20 text-amber-300 text-xs px-2.5 py-1 rounded-md font-mono">Tingkat 3</span>
                        <Cpu className="w-5 h-5 text-amber-400" />
                      </div>
                      <h4 className="text-lg font-bold text-white mb-2">Fokus Pendalaman Lanjutan</h4>
                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                        Perulangan (<code className="text-amber-300 bg-amber-900/40 px-1 rounded">for</code>/<code className="text-amber-300 bg-amber-900/40 px-1 rounded">while</code>), Manipulasi String tingkat lanjut, dan Struktur Data kompleks (List, Tuple, Set, Dictionary).
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-amber-500/20 text-xs text-amber-400 font-mono flex items-center gap-1">
                      <span>⚡ Eksplorasi Aktif TJKT</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== SLIDE 3 ==================== */}
            {currentSlide === 3 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="border-b border-gray-800 pb-2">
                  <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">Python Basic 1 (Materi 1–4)</span>
                  <h3 className="text-2xl font-bold text-white">Fondasi, Tipe Data, & Percabangan</h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 space-y-3 text-xs sm:text-sm text-gray-300">
                    <div className="bg-gray-800/50 p-3.5 rounded-lg border border-gray-700">
                      <h5 className="font-bold text-white mb-1 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                        Eksekusi & Indentasi
                      </h5>
                      <p className="text-gray-400">Python sangat ketat pada spasi/indentasi sebagai blok kode pengganti kurung kurawal.</p>
                    </div>

                    <div className="bg-gray-800/50 p-3.5 rounded-lg border border-gray-700">
                      <h5 className="font-bold text-white mb-1 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                        Operator & Input Casting
                      </h5>
                      <p className="text-gray-400">Perbedaan operator assignment (<code className="text-amber-300">=</code>) vs perbandingan (<code className="text-amber-300">==</code>). Fungsi <code className="text-amber-300">input()</code> menghasilkan string sehingga wajib di-casting dengan <code className="text-amber-300">int()</code> atau <code className="text-amber-300">float()</code>.</p>
                    </div>

                    <div className="bg-gray-800/50 p-3.5 rounded-lg border border-gray-700">
                      <h5 className="font-bold text-white mb-1 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                        f-string & Nested If
                      </h5>
                      <p className="text-gray-400">Penyisipan variabel praktis menggunakan <code className="text-purple-300">f"Nilai: &#123;var&#125;"</code> serta percabangan berlapis.</p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-[#090d16] border border-gray-800 rounded-xl overflow-hidden shadow-lg">
                    <div className="bg-gray-900 px-4 py-2 border-b border-gray-800 flex items-center justify-between">
                      <span className="text-xs font-mono text-gray-400 flex items-center gap-1.5">
                        <Code2 className="w-3.5 h-3.5 text-blue-400" />
                        percabangan_nilai.py
                      </span>
                      <button 
                        onClick={() => copyToClipboard(`# Contoh Percabangan Nilai & Nested If\nnilai = float(input("Masukkan nilai: "))\nkehadiran = int(input("Kehadiran (%): "))\n\nif kehadiran >= 75:\n    if nilai >= 85:\n        grade = "A (Sangat Baik)"\n    elif nilai >= 75:\n        grade = "B (Baik)"\n    else:\n        grade = "C (Cukup)"\n    print(f"Lulus dengan grade {grade}")\nelse:\n    print("Tidak Lulus karena kehadiran di bawah 75%.")`, 'code3')}
                        className="text-xs text-gray-400 hover:text-white flex items-center gap-1 bg-gray-800 px-2.5 py-1 rounded transition"
                      >
                        {copiedCodeId === 'code3' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedCodeId === 'code3' ? 'Tersalin' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="p-4 text-xs font-mono text-gray-300 overflow-x-auto leading-relaxed">
                      <span className="text-gray-500"># Contoh Percabangan Nilai & Nested If</span>{'\n'}
                      <span className="text-purple-400">nilai</span> = <span className="text-blue-400">float</span>(<span className="text-amber-300">input</span>(<span className="text-emerald-300">"Masukkan nilai: "</span>)){'\n'}
                      <span className="text-purple-400">kehadiran</span> = <span className="text-blue-400">int</span>(<span className="text-amber-300">input</span>(<span className="text-emerald-300">"Kehadiran (%): "</span>)){'\n'}{'\n'}
                      <span className="text-pink-400">if</span> kehadiran &gt;= <span className="text-orange-400">75</span>:{'\n'}
                      {'    '}<span className="text-pink-400">if</span> nilai &gt;= <span className="text-orange-400">85</span>:{'\n'}
                      {'        '}grade = <span className="text-emerald-300">"A (Sangat Baik)"</span>{'\n'}
                      {'    '}<span className="text-pink-400">elif</span> nilai &gt;= <span className="text-orange-400">75</span>:{'\n'}
                      {'        '}grade = <span className="text-emerald-300">"B (Baik)"</span>{'\n'}
                      {'    '}<span className="text-pink-400">else</span>:{'\n'}
                      {'        '}grade = <span className="text-emerald-300">"C (Cukup)"</span>{'\n'}
                      {'    '}<span className="text-amber-300">print</span>(f<span className="text-emerald-300">"Lulus dengan grade &#123;grade&#125;"</span>){'\n'}
                      <span className="text-pink-400">else</span>:{'\n'}
                      {'    '}<span className="text-amber-300">print</span>(<span className="text-emerald-300">"Tidak Lulus karena kehadiran di bawah 75%."</span>)
                    </pre>

                    {/* Interactive Tester Box */}
                    <div className="p-3 bg-gray-900/90 border-t border-gray-800 flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">Nilai:</span>
                        <input type="number" value={demoInputGrade} onChange={e => setDemoInputGrade(e.target.value)} className="w-16 bg-gray-800 text-white text-xs px-2 py-1 rounded border border-gray-700" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">Kehadiran %:</span>
                        <input type="number" value={demoInputAttendance} onChange={e => setDemoInputAttendance(e.target.value)} className="w-16 bg-gray-800 text-white text-xs px-2 py-1 rounded border border-gray-700" />
                      </div>
                      <button onClick={calculateGradeDemo} className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-3 py-1 rounded font-medium transition">
                        Run Simulasi
                      </button>
                      {demoGradeResult && (
                        <span className="text-xs font-mono text-emerald-400 bg-emerald-950/40 px-2 py-1 rounded border border-emerald-500/30">
                          Output: {demoGradeResult}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== SLIDE 4 ==================== */}
            {currentSlide === 4 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="border-b border-gray-800 pb-2">
                  <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">Python Basic 1 (Materi 5)</span>
                  <h3 className="text-2xl font-bold text-white">Perulangan / Loop & Kontrol Alur</h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 space-y-3 text-xs sm:text-sm text-gray-300">
                    <div className="bg-gray-800/50 p-3.5 rounded-lg border border-gray-700">
                      <h5 className="font-bold text-white mb-1 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                        For Loop vs While Loop
                      </h5>
                      <p className="text-gray-400"><code className="text-blue-300">for</code> digunakan untuk iterasi pasti (sering dikombinasikan dengan <code className="text-blue-300">range()</code>), sedangkan <code className="text-blue-300">while</code> berulang dinamis selama kondisi bernilai <code className="text-blue-300">True</code>.</p>
                    </div>

                    <div className="bg-gray-800/50 p-3.5 rounded-lg border border-gray-700">
                      <h5 className="font-bold text-white mb-1 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                        Break & Continue
                      </h5>
                      <p className="text-gray-400"><code className="text-amber-300">break</code> menghentikan loop seketika, sementara <code className="text-amber-300">continue</code> melewati iterasi saat ini dan lanjut ke iterasi berikutnya.</p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-[#090d16] border border-gray-800 rounded-xl overflow-hidden shadow-lg">
                    <div className="bg-gray-900 px-4 py-2 border-b border-gray-800 flex items-center justify-between">
                      <span className="text-xs font-mono text-gray-400 flex items-center gap-1.5">
                        <Code2 className="w-3.5 h-3.5 text-blue-400" />
                        simulasi_loop.py
                      </span>
                      <button 
                        onClick={() => copyToClipboard(`# Simulasi Scan Jaringan TJKT\nprint("Scan Jaringan:")\nfor ip in range(1, 6):\n    if ip == 3:\n        print(f"IP 192.168.1.{ip}: Dibatasi (Continue)")\n        continue\n    if ip == 5:\n        print(f"IP 192.168.1.{ip}: Kritis (Break)")\n        break\n    print(f"IP 192.168.1.{ip}: Normal")`, 'code4')}
                        className="text-xs text-gray-400 hover:text-white flex items-center gap-1 bg-gray-800 px-2.5 py-1 rounded transition"
                      >
                        {copiedCodeId === 'code4' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedCodeId === 'code4' ? 'Tersalin' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="p-4 text-xs font-mono text-gray-300 overflow-x-auto leading-relaxed">
                      <span className="text-gray-500"># Simulasi Scan Jaringan TJKT dengan For Loop</span>{'\n'}
                      <span className="text-amber-300">print</span>(<span className="text-emerald-300">"Memulai Scan IP Jaringan..."</span>){'\n'}
                      <span className="text-pink-400">for</span> ip <span className="text-pink-400">in</span> <span className="text-blue-400">range</span>(<span className="text-orange-400">1</span>, <span className="text-orange-400">6</span>):{'\n'}
                      {'    '}<span className="text-pink-400">if</span> ip == <span className="text-orange-400">3</span>:{'\n'}
                      {'        '}<span className="text-amber-300">print</span>(f<span className="text-emerald-300">"IP 192.168.1.&#123;ip&#125;: Dibatasi (Continue)"</span>){'\n'}
                      {'        '}<span className="text-pink-400">continue</span>{'\n'}
                      {'    '}<span className="text-pink-400">if</span> ip == <span className="text-orange-400">5</span>:{'\n'}
                      {'        '}<span className="text-amber-300">print</span>(f<span className="text-emerald-300">"IP 192.168.1.&#123;ip&#125;: Kritis / Timeout (Break)"</span>){'\n'}
                      {'        '}<span className="text-pink-400">break</span>{'\n'}
                      {'    '}<span className="text-amber-300">print</span>(f<span className="text-emerald-300">"IP 192.168.1.&#123;ip&#125;: Aktif dan Normal"</span>)
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== SLIDE 5 ==================== */}
            {currentSlide === 5 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="border-b border-gray-800 pb-2">
                  <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">Python Basic 2 (Materi 6)</span>
                  <h3 className="text-2xl font-bold text-white">Pengolahan String & Method Text</h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 space-y-3 text-xs sm:text-sm text-gray-300">
                    <div className="bg-gray-800/50 p-3.5 rounded-lg border border-gray-700">
                      <h5 className="font-bold text-white mb-1 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                        Indexing & Slicing
                      </h5>
                      <p className="text-gray-400">Indexing dimulai dari <code className="text-blue-300">0</code> (depan) dan <code className="text-blue-300">-1</code> (belakang). Slicing <code className="text-blue-300">kata[0:3]</code> mengambil karakter indeks 0 sampai sebelum 3.</p>
                    </div>

                    <div className="bg-gray-800/50 p-3.5 rounded-lg border border-gray-700">
                      <h5 className="font-bold text-white mb-1 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                        Built-in Methods
                      </h5>
                      <p className="text-gray-400">Metode penting seperti <code className="text-amber-300">.strip()</code>, <code className="text-amber-300">.upper()</code>, <code className="text-amber-300">.lower()</code>, <code className="text-amber-300">.replace()</code>, <code className="text-amber-300">.split()</code>, dan <code className="text-amber-300">.isalpha()</code>.</p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-[#090d16] border border-gray-800 rounded-xl overflow-hidden shadow-lg">
                    <div className="bg-gray-900 px-4 py-2 border-b border-gray-800 flex items-center justify-between">
                      <span className="text-xs font-mono text-gray-400 flex items-center gap-1.5">
                        <Code2 className="w-3.5 h-3.5 text-blue-400" />
                        string_processing.py
                      </span>
                      <button 
                        onClick={() => copyToClipboard(`# Pembersihan & Validasi Input Teks\nusername = "   admin_tjkt_01   "\ncleaned_name = username.strip().upper()\nprint(f"Original: '{username}'")\nprint(f"Cleaned : '{cleaned_name}'")\n\ndomain = "gamelab.academy.id"\nprint(f"Slicing domain (0-7): {domain[0:7]}")`, 'code5')}
                        className="text-xs text-gray-400 hover:text-white flex items-center gap-1 bg-gray-800 px-2.5 py-1 rounded transition"
                      >
                        {copiedCodeId === 'code5' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedCodeId === 'code5' ? 'Tersalin' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="p-4 text-xs font-mono text-gray-300 overflow-x-auto leading-relaxed">
                      <span className="text-gray-500"># Pembersihan & Validasi Input Teks</span>{'\n'}
                      username = <span className="text-emerald-300">"   admin_tjkt_01   "</span>{'\n'}
                      cleaned_name = username.<span className="text-blue-400">strip</span>().<span className="text-blue-400">upper</span>(){'\n'}
                      <span className="text-amber-300">print</span>(f<span className="text-emerald-300">"Original: '&#123;username&#125;'"</span>){'\n'}
                      <span className="text-amber-300">print</span>(f<span className="text-emerald-300">"Cleaned : '&#123;cleaned_name&#125;'"</span>){'\n'}{'\n'}
                      domain = <span className="text-emerald-300">"gamelab.academy.id"</span>{'\n'}
                      <span className="text-amber-300">print</span>(f<span className="text-emerald-300">"Slicing domain (0-7): &#123;domain[0:7]&#125;"</span>) {'\n'}
                      words = domain.<span className="text-blue-400">split</span>(<span className="text-emerald-300">"."</span>){'\n'}
                      <span className="text-amber-300">print</span>(f<span className="text-emerald-300">"Split parts: &#123;words&#125;"</span>)
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== SLIDE 6 ==================== */}
            {currentSlide === 6 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="border-b border-gray-800 pb-2">
                  <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">Python Basic 2 (Materi 7)</span>
                  <h3 className="text-2xl font-bold text-white">Struktur Data (List, Tuple, Set, Dict)</h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 space-y-2 text-xs text-gray-300">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse border border-gray-800 rounded-lg">
                        <thead>
                          <tr className="bg-gray-800/80 text-white font-mono text-[11px]">
                            <th className="p-2 border border-gray-700">Tipe</th>
                            <th className="p-2 border border-gray-700">Sifat</th>
                            <th className="p-2 border border-gray-700">Duplikat?</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="p-2 border border-gray-800 font-mono text-blue-400">List []</td>
                            <td className="p-2 border border-gray-800">Mutable (Ubah)</td>
                            <td className="p-2 border border-gray-800 text-emerald-400">Boleh</td>
                          </tr>
                          <tr className="bg-gray-800/20">
                            <td className="p-2 border border-gray-800 font-mono text-amber-400">Tuple ()</td>
                            <td className="p-2 border border-gray-800">Immutable</td>
                            <td className="p-2 border border-gray-800 text-emerald-400">Boleh</td>
                          </tr>
                          <tr>
                            <td className="p-2 border border-gray-800 font-mono text-purple-400">Set &#123;&#125;</td>
                            <td className="p-2 border border-gray-800">Unordered</td>
                            <td className="p-2 border border-gray-800 text-red-400">Tidak</td>
                          </tr>
                          <tr className="bg-gray-800/20">
                            <td className="p-2 border border-gray-800 font-mono text-emerald-400">Dict &#123;k:v&#125;</td>
                            <td className="p-2 border border-gray-800">Key-Value</td>
                            <td className="p-2 border border-gray-800">Key Unik</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-[#090d16] border border-gray-800 rounded-xl overflow-hidden shadow-lg">
                    <div className="bg-gray-900 px-4 py-2 border-b border-gray-800 flex items-center justify-between">
                      <span className="text-xs font-mono text-gray-400 flex items-center gap-1.5">
                        <Code2 className="w-3.5 h-3.5 text-blue-400" />
                        vokal_counter.py
                      </span>
                      <button 
                        onClick={() => copyToClipboard(`# Menghitung Huruf Vokal dengan Dictionary\nteks = "Gamelab Academy Python".lower()\nvokal_count = {"a": 0, "i": 0, "u": 0, "e": 0, "o": 0}\n\nfor char in teks:\n    if char in vokal_count:\n        vokal_count[char] += 1\n\nprint("Statistik Vokal:", vokal_count)`, 'code6')}
                        className="text-xs text-gray-400 hover:text-white flex items-center gap-1 bg-gray-800 px-2.5 py-1 rounded transition"
                      >
                        {copiedCodeId === 'code6' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedCodeId === 'code6' ? 'Tersalin' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="p-4 text-xs font-mono text-gray-300 overflow-x-auto leading-relaxed">
                      <span className="text-gray-500"># Menghitung Huruf Vokal dengan Dictionary</span>{'\n'}
                      teks = <span className="text-emerald-300">"Gamelab Academy Python"</span>.<span className="text-blue-400">lower</span>(){'\n'}
                      vokal_count = &#123;<span className="text-emerald-300">"a"</span>: <span className="text-orange-400">0</span>, <span className="text-emerald-300">"i"</span>: <span className="text-orange-400">0</span>, <span className="text-emerald-300">"u"</span>: <span className="text-orange-400">0</span>, <span className="text-emerald-300">"e"</span>: <span className="text-orange-400">0</span>, <span className="text-emerald-300">"o"</span>: <span className="text-orange-400">0</span>&#125;{'\n'}{'\n'}
                      <span className="text-pink-400">for</span> char <span className="text-pink-400">in</span> teks:{'\n'}
                      {'    '}<span className="text-pink-400">if</span> char <span className="text-pink-400">in</span> vokal_count:{'\n'}
                      {'        '}vokal_count[char] += <span className="text-orange-400">1</span>{'\n'}{'\n'}
                      <span className="text-amber-300">print</span>(<span className="text-emerald-300">"Statistik Vokal:"</span>, vokal_count)
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== SLIDE 7 ==================== */}
            {currentSlide === 7 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="border-b border-gray-800 pb-2">
                  <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">Python Basic 2 (Materi 8–9)</span>
                  <h3 className="text-2xl font-bold text-white">Fungsi (<code className="text-blue-400">def</code>) & Exception Handling</h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 space-y-3 text-xs sm:text-sm text-gray-300">
                    <div className="bg-gray-800/50 p-3.5 rounded-lg border border-gray-700">
                      <h5 className="font-bold text-white mb-1 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                        Modularisasi dengan Fungsi
                      </h5>
                      <p className="text-gray-400">Penggunaan <code className="text-blue-300">def nama_fungsi(param):</code> dan <code className="text-blue-300">return</code> untuk memecah logika program menjadi bagian kecil yang reusable.</p>
                    </div>

                    <div className="bg-gray-800/50 p-3.5 rounded-lg border border-gray-700">
                      <h5 className="font-bold text-white mb-1 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                        Robust Try / Except
                      </h5>
                      <p className="text-gray-400">Mencegah program crash menggunakan <code className="text-amber-300">try</code>, <code className="text-amber-300">except ValueError</code>, <code className="text-amber-300">else</code>, dan <code className="text-amber-300">finally</code>.</p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-[#090d16] border border-gray-800 rounded-xl overflow-hidden shadow-lg">
                    <div className="bg-gray-900 px-4 py-2 border-b border-gray-800 flex items-center justify-between">
                      <span className="text-xs font-mono text-gray-400 flex items-center gap-1.5">
                        <Code2 className="w-3.5 h-3.5 text-blue-400" />
                        exception_handling.py
                      </span>
                      <button 
                        onClick={() => copyToClipboard(`# Fungsi dengan Exception Handling\ndef hitung_bagi(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return "Error: Pembagian dengan nol!"\n    finally:\n        print("Kalkulasi selesai")\n\nprint(hitung_bagi(10, 2))\nprint(hitung_bagi(5, 0))`, 'code7')}
                        className="text-xs text-gray-400 hover:text-white flex items-center gap-1 bg-gray-800 px-2.5 py-1 rounded transition"
                      >
                        {copiedCodeId === 'code7' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedCodeId === 'code7' ? 'Tersalin' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="p-4 text-xs font-mono text-gray-300 overflow-x-auto leading-relaxed">
                      <span className="text-pink-400">def</span> <span className="text-blue-400">hitung_bagi</span>(a, b):{'\n'}
                      {'    '}<span className="text-pink-400">try</span>:{'\n'}
                      {'        '}hasil = a / b{'\n'}
                      {'    '}<span className="text-pink-400">except</span> ZeroDivisionError:{'\n'}
                      {'        '}<span className="text-pink-400">return</span> <span className="text-emerald-350 text-emerald-300">"Error: Pembagian dengan nol!"</span>{'\n'}
                      {'    '}<span className="text-pink-400">else</span>:{'\n'}
                      {'        '}<span className="text-pink-400">return</span> f<span className="text-emerald-300">"Hasil: &#123;hasil:.2f&#125;"</span>{'\n'}
                      {'    '}<span className="text-pink-400">finally</span>:{'\n'}
                      {'        '}<span className="text-amber-300">print</span>(<span className="text-emerald-300">"[Log] Eksekusi selesai."</span>){'\n'}{'\n'}
                      <span className="text-amber-300">print</span>(hitung_bagi(<span className="text-orange-400">10</span>, <span className="text-orange-400">3</span>)){'\n'}
                      <span className="text-amber-300">print</span>(hitung_bagi(<span className="text-orange-400">5</span>, <span className="text-orange-400">0</span>))
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== SLIDE 8 ==================== */}
            {currentSlide === 8 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="border-b border-gray-800 pb-2">
                  <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">Python Basic 2 (Materi 10)</span>
                  <h3 className="text-2xl font-bold text-white">Debugging & Implementasi Tugas Akhir</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-800/40 border border-gray-700/80 rounded-xl p-4">
                    <h5 className="font-bold text-white text-sm mb-2 flex items-center gap-2">
                      <Bug className="w-4 h-4 text-red-400" />
                      Tiga Jenis Error dalam Python
                    </h5>
                    <ul className="space-y-2 text-xs text-gray-300">
                      <li className="flex items-start gap-2">
                        <span className="text-red-400 font-mono font-bold">1.</span>
                        <span><strong>Syntax Error:</strong> Kesalahan penulisan kode (misal kurang titik dua atau tanda kutip).</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-amber-400 font-mono font-bold">2.</span>
                        <span><strong>Runtime Error:</strong> Error saat program berjalan (misal <code className="text-amber-300">ZeroDivisionError</code>).</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-400 font-mono font-bold">3.</span>
                        <span><strong>Logic Error:</strong> Kode berjalan normal tapi hasil salah perhitungan.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-gray-800/40 border border-gray-700/80 rounded-xl p-4">
                    <h5 className="font-bold text-white text-sm mb-2 flex items-center gap-2">
                      <Award className="w-4 h-4 text-amber-400" />
                      Showcase Tugas Akhir (#1–#10 Integrated)
                    </h5>
                    <p className="text-xs text-gray-300 mb-2">Program konsol interaktif menggabungkan 8 fitur utama:</p>
                    <div className="grid grid-cols-2 gap-1.5 text-[11px] text-gray-300 font-mono">
                      <div className="bg-gray-900/60 p-1.5 rounded border border-gray-800">1. Luas & Keliling Persegi</div>
                      <div className="bg-gray-900/60 p-1.5 rounded border border-gray-800">2. Rata-rata Nilai Ujian</div>
                      <div className="bg-gray-900/60 p-1.5 rounded border border-gray-800">3. Cek Ganjil / Genap</div>
                      <div className="bg-gray-900/60 p-1.5 rounded border border-gray-800">4. Hitung Huruf Vokal</div>
                      <div className="bg-gray-900/60 p-1.5 rounded border border-gray-800">5. Nilai Tertinggi/Terendah</div>
                      <div className="bg-gray-900/60 p-1.5 rounded border border-gray-800">6. Menu Berulang (While)</div>
                      <div className="bg-gray-900/60 p-1.5 rounded border border-gray-800">7. Validasi Try/Except</div>
                      <div className="bg-gray-900/60 p-1.5 rounded border border-gray-800">8. Laporan f-string</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== SLIDE 9 ==================== */}
            {currentSlide === 9 && (
              <div className="text-center space-y-6 animate-fadeIn py-4">
                <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 rounded-full text-emerald-400 text-xs font-mono">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Laporan Mingguan Selesai & Terverifikasi</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Kesimpulan & Rencana Belajar Berikutnya
                </h3>

                <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                  Berhasil menyelesaikan seluruh rangkaian materi dan Tugas Praktik <strong className="text-white">#1 hingga #10</strong> di Gamelab Academy dengan penguasaan logika Python dasar yang solid.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto text-left">
                  <div className="bg-gray-800/50 border border-gray-700/80 p-4 rounded-xl">
                    <h5 className="font-bold text-white text-xs uppercase tracking-wider text-blue-400 mb-2">Pencapaian Utama</h5>
                    <ul className="text-xs text-gray-300 space-y-1.5">
                      <li>• Pemahaman syntax dan indentasi Python.</li>
                      <li>• Mahir mengimplementasikan loop & percabangan.</li>
                      <li>• Menguasai pengolahan string dan struktur data.</li>
                      <li>• Kemampuan debugging & exception handling.</li>
                    </ul>
                  </div>

                  <div className="bg-gray-800/50 border border-gray-700/80 p-4 rounded-xl">
                    <h5 className="font-bold text-white text-xs uppercase tracking-wider text-amber-400 mb-2">Target Berikutnya (TJKT)</h5>
                    <ul className="text-xs text-gray-300 space-y-1.5">
                      <li>• Otomatisasi jaringan komputer dengan Python.</li>
                      <li>• Pemrograman API & integrasi perangkat IoT.</li>
                      <li>• Pengembangan skrip maintenance sistem.</li>
                      <li>• Kolaborasi proyek berbasis Git & GitHub.</li>
                    </ul>
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={() => setCurrentSlide(1)}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium px-6 py-2.5 rounded-xl text-xs sm:text-sm shadow-lg transition flex items-center gap-2 mx-auto"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Kembali ke Slide Awal</span>
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* SLIDE FOOTER BAR INSIDE 16:9 CARD */}
          <div className="bg-gray-900/80 border-t border-gray-800 px-6 py-3 flex items-center justify-between text-xs text-gray-400 relative z-20">
            <div className="flex items-center space-x-3">
              <span className="font-mono text-gray-300">{slides[currentSlide - 1].category}</span>
              <span className="text-gray-600">•</span>
              <span className="text-gray-400 hidden sm:inline">{slides[currentSlide - 1].title}</span>
            </div>

            <div className="flex items-center space-x-2 font-mono">
              <span className="text-blue-400 font-bold">{currentSlide}</span>
              <span className="text-gray-600">/</span>
              <span>{slides.length}</span>
            </div>
          </div>

        </div>
      </main>

      {/* PRESENTER NOTES DRAWER */}
      {showNotes && (
        <div className="bg-gray-900 border-t border-gray-800 px-6 py-4 max-w-6xl mx-auto w-full rounded-t-xl shadow-2xl animate-slideUp">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-amber-400 flex items-center gap-1.5 uppercase tracking-wider">
              <FileText className="w-4 h-4" />
              Catatan Presenter (Slide {currentSlide})
            </span>
            <button onClick={() => setShowNotes(false)} className="text-xs text-gray-400 hover:text-white">Tutup</button>
          </div>
          <p className="text-sm text-gray-300 font-light">
            {slides[currentSlide - 1].notes}
          </p>
        </div>
      )}

      {/* BOTTOM NAVIGATION CONTROLS */}
      <footer className="bg-[#111827]/90 border-t border-gray-800 px-6 py-3 flex items-center justify-between z-30">
        <button
          onClick={() => setCurrentSlide(prev => Math.max(1, prev - 1))}
          disabled={currentSlide === 1}
          className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${currentSlide === 1 ? 'opacity-40 cursor-not-allowed bg-gray-800 text-gray-500' : 'bg-gray-800 hover:bg-gray-700 text-white border border-gray-700'}`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Sebelumnya</span>
        </button>

        {/* Quick slide progress dots */}
        <div className="hidden md:flex items-center space-x-1.5">
          {slides.map((s) => (
            <button
              key={s.id}
              onClick={() => setCurrentSlide(s.id)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${currentSlide === s.id ? 'bg-blue-500 w-6' : 'bg-gray-700 hover:bg-gray-600'}`}
              title={`Slide ${s.id}: ${s.title}`}
            />
          ))}
        </div>

        <button
          onClick={() => setCurrentSlide(prev => Math.min(slides.length, prev + 1))}
          disabled={currentSlide === slides.length}
          className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${currentSlide === slides.length ? 'opacity-40 cursor-not-allowed bg-gray-800 text-gray-500' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20'}`}
        >
          <span>Berikutnya</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </footer>

      {/* OVERVIEW GRID MODAL */}
      {showOverview && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111827] border border-gray-800 w-full max-w-4xl rounded-2xl p-6 shadow-2xl space-y-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-800 pb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <ListOrdered className="w-5 h-5 text-blue-400" />
                <span>Daftar Seluruh Slide Presentasi</span>
              </h3>
              <button 
                onClick={() => setShowOverview(false)}
                className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-lg border border-gray-700 transition"
              >
                Tutup (Esc)
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {slides.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setCurrentSlide(s.id);
                    setShowOverview(false);
                  }}
                  className={`text-left p-4 rounded-xl border transition flex flex-col justify-between ${currentSlide === s.id ? 'bg-blue-600/20 border-blue-500 text-white' : 'bg-gray-800/50 border-gray-700/60 text-gray-300 hover:bg-gray-800'}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs text-blue-400 font-bold">Slide {s.id}</span>
                    <span className="text-[10px] bg-gray-900 px-2 py-0.5 rounded text-gray-400">{s.category}</span>
                  </div>
                  <h4 className="text-sm font-semibold">{s.title}</h4>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
