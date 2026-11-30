'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import rawPortofolioJson from '@/data/portofolio-haerang.json';

const portofolioJson =
  rawPortofolioJson && typeof rawPortofolioJson === 'object'
    ? rawPortofolioJson
    : { name: 'Portofolio Haerang Automation', nodes: [], connections: {} };

const HERO_HIGHLIGHTS = [
  { key: 'wbs', label: 'WBS & Scope', href: '#workflow', accent: 'text-amber-600' },
  { key: 'files', label: 'Dokumen & BAST', href: '#layanan-pt', accent: 'text-orange-600' },
  { key: 'workflow', label: 'Auto-Workflow', href: '#portofolio-automation', accent: 'text-rose-600' },
  { key: 'audit', label: 'Portal & Audit', href: '#client-reviews', accent: 'text-emerald-600' },
];

const ECOSYSTEM_STRIP = [
  { name: 'WAHA Engine', tag: 'WhatsApp API' },
  { name: 'Google Sheets', tag: 'Live Sync' },
  { name: 'AI Intent Agent', tag: 'Smart Routing' },
  { name: 'CPM Scheduler', tag: 'Critical Path' },
  { name: 'Client Portal', tag: 'Stage Approval' },
  { name: 'Audit Trail', tag: '100% Verified' },
];

const MODULES = [
  {
    id: 'wbs',
    label: 'WBS & Scope',
    code: 'MOD-01',
    progress: 92,
    status: 'Terverifikasi',
    color: 'from-amber-400 to-orange-500',
    ring: 'ring-amber-300',
    summary:
      'Struktur rincian kerja terbagi dalam 14 paket kerja dengan batas ruang lingkup terkunci.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h10m-10 6h16" />
      </svg>
    ),
  },
  {
    id: 'schedule',
    label: 'Timeline & CPM',
    code: 'MOD-02',
    progress: 78,
    status: 'On Track',
    color: 'from-sky-400 to-blue-600',
    ring: 'ring-sky-300',
    summary:
      'Jalur kritis (Critical Path) terpantau otomatis tanpa keterlambatan pada milestone utama.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: 'automation',
    label: 'Auto-Workflow',
    code: 'MOD-03',
    progress: 100,
    status: 'Aktif Otomatis',
    color: 'from-orange-500 to-red-500',
    ring: 'ring-orange-300',
    summary:
      'Sinkronisasi progres harian dan notifikasi bottleneck berjalan otomatis antar divisi.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: 'risk',
    label: 'Risk & Audit',
    code: 'MOD-04',
    progress: 85,
    status: 'Terkendali',
    color: 'from-emerald-400 to-teal-600',
    ring: 'ring-emerald-300',
    summary:
      'Mitigasi 6 risiko teknis dan evaluasi anggaran proyek terpantau dalam batas toleransi.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

const CLIENT_REVIEWS = [
  {
    id: 'nusantara',
    company: 'PT Nusantara Logistik',
    sector: 'Supply Chain & Fleet',
    initials: 'NL',
    budget: 'Rp 145.000.000',
    projectsCount: 3,
    updatesCount: 6,
    invoicesCount: 4,
    rating: '5.0',
    quote:
      'Transparansi WBS dan pelacakan milestone dari PT Haerang Automation memangkas waktu rapat koordinasi mingguan kami hingga 60%.',
    fullTestimonial:
      'Sejak menggunakan sistem manajemen proyek dan otomasi alur kerja dari PT Haerang Automation, setiap status pengiriman dan serah terima modul logistik terpantau jelas. Tim kami tidak perlu lagi menyusun laporan manual berjam-jam sebelum evaluasi mingguan.',
    clientReply:
      'Terima kasih tim Haerang! Integrasi modul otomatisnya sangat membantu operasional kami.',
    completedTask: 'UAT & Serah Terima Sistem Otomasi Gudang',
    impactMetric: '60% lebih cepat dalam koordinasi proyek',
  },
  {
    id: 'sentosa',
    company: 'CV Sentosa Manufaktur',
    sector: 'Industrial Automation',
    initials: 'SM',
    budget: 'Rp 98.500.000',
    projectsCount: 2,
    updatesCount: 9,
    invoicesCount: 3,
    rating: '4.9',
    quote:
      'Setiap perubahan scope dan persetujuan tahap (stage approval) tercatat rapi dalam satu portal sehingga tidak ada miskomunikasi jadwal.',
    fullTestimonial:
      'Pada proyek kalibrasi dan integrasi lini produksi kami, PT Haerang Automation membantu memecah pekerjaan teknis ke dalam paket kerja terukur. Persetujuan tiap tahap berjalan transparan dan terdokumentasi dengan baik.',
    clientReply:
      'Mantap, seluruh indikator KPI produksi langsung terbaca real-time di dashboard!',
    completedTask: 'Kalibrasi Sensor & Pelaporan Progres Fase 2',
    impactMetric: '100% jejak persetujuan tahap terdokumentasi',
  },
  {
    id: 'cakrawala',
    company: 'PT Cakrawala Energi',
    sector: 'Energy & Infrastructure',
    initials: 'CE',
    budget: 'Rp 210.000.000',
    projectsCount: 4,
    updatesCount: 12,
    invoicesCount: 5,
    rating: '5.0',
    quote:
      'Fitur deteksi jalur kritis (CPM) dan mitigasi risikonya membuat proyek infrastruktur kami selesai 5 hari lebih cepat dari tenggat.',
    fullTestimonial:
      'Kompleksitas jadwal lapangan dan kepatuhan audit proyek energi menuntut ketelitian tinggi. PT Haerang Automation memberikan visibilitas jalur kritis serta peringatan risiko dini sehingga target penyelesaian tercapai lebih awal dari jadwal baseline.',
    clientReply:
      'Sangat puas dengan ketepatan waktu dan dokumentasi teknis proyeknya.',
    completedTask: 'Audit Kepatuhan & Finalisasi Dokumen Proyek',
    impactMetric: 'Selesai 5 hari lebih cepat dari baseline',
  },
];

const BENTO_PROJECTS = [
  {
    title: 'Otomasi Lini Produksi',
    client: 'CV Sentosa',
    budget: 'Rp 98,5 Jt',
    tasks: 16,
    adminSaved: '40%',
    turnaround: '3× Lebih Cepat',
    alignment: '5×',
    alerts: [
      'Kalibrasi sensor lini 2 mencapai 94% — siap verifikasi UAT.',
      'Notifikasi otomatis terkirim ke tim CV Sentosa untuk review tahap 2.',
    ],
  },
  {
    title: 'Integrasi Gudang & WBS',
    client: 'PT Nusantara',
    budget: 'Rp 145 Jt',
    tasks: 9,
    adminSaved: '52%',
    turnaround: '4× Lebih Cepat',
    alignment: '6×',
    alerts: [
      'Paket kerja WBS-04 (Sinkronisasi Stok) telah disetujui supervisor.',
      'Update stok gudang tersinkronisasi otomatis ke dashboard proyek.',
    ],
  },
  {
    title: 'Audit Jalur Kritis CPM',
    client: 'PT Cakrawala',
    budget: 'Rp 210 Jt',
    tasks: 32,
    adminSaved: '47%',
    turnaround: '3.5× Lebih Cepat',
    alignment: '4.5×',
    alerts: [
      'Float jalur kritis aman (+5 hari) — tidak ada hambatan milestone.',
      'Laporan kesiapan audit tahap energi diperbarui otomatis.',
    ],
  },
];

const AUDIT_DOCS = {
  wbs: { label: 'WBS & RAB', file: 'WBS_Master_v2.4.xlsx', status: 'Disetujui' },
  bast: { label: 'Kontrak & BAST', file: 'BAST_Tahap_Final.pdf', status: 'Terverifikasi' },
  audit: { label: 'Log Audit', file: 'Audit_Trail_2026.log', status: 'Tersinkron' },
};

const LIVE_PILLS = [
  {
    key: 'cpm',
    label: '✓ Critical Path (CPM)',
    detail: 'Jalur kritis tervalidasi otomatis — 0 tugas terlambat pada lintasan utama.',
  },
  {
    key: 'kpi',
    label: '✓ Otomasi Laporan KPI',
    detail: 'Rekap SPI/CPI dan progres mingguan diperbarui otomatis tanpa input manual.',
  },
  {
    key: 'kanban',
    label: '✓ Sinkronisasi Kanban Board',
    detail: 'Perubahan status kartu tugas langsung menyegarkan ringkasan progres proyek.',
  },
];

const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'Bagaimana PT Haerang Automation mengintegrasikan alur kerja proyek dan otomasi?',
    answer:
      'Kami menghubungkan struktur WBS, pelacakan milestone/CPM, webhook notifikasi WhatsApp (WAHA), serta sinkronisasi data ke spreadsheet dan dashboard proyek agar status tim maupun klien selalu selaras secara real-time.',
  },
  {
    id: 'faq-2',
    question: 'Apakah tim dapat memantau banyak proyek dan divisi dari satu dashboard terpadu?',
    answer:
      'Ya. Setiap proyek memiliki rincian paket kerja (WBS), progres tahap, log persetujuan (stage approval), dan ringkasan KPI yang dapat dipantau terpusat tanpa menelusuri pesan yang terpisah-pisah.',
  },
  {
    id: 'faq-3',
    question: 'Bagaimana alur persetujuan tahap (stage approval) dan serah terima dokumen BAST?',
    answer:
      'Setiap deliverable dan tahapan proyek dicatat bersama dokumen pendukung (seperti WBS/RAB, kontrak, BAST, dan log audit) sehingga riwayat revisi maupun persetujuan klien terdokumentasi jelas.',
  },
  {
    id: 'faq-4',
    question: 'Bagaimana keamanan data dan kontrol akses diterapkan pada portal proyek?',
    answer:
      'Akses ruang kerja diatur berdasarkan peran pengguna, sementara berkas proyek dan catatan audit tersimpan terstruktur dengan jejak aktivitas yang dapat ditelusuri kapan saja.',
  },
];

function classifyNode(node) {
  const name = String(node?.name || '').toLowerCase();
  const type = String(node?.type || '').toLowerCase();
  if (name.includes('trigger') || type.includes('trigger')) {
    return {
      tag: 'TRIGGER',
      badge: 'bg-emerald-500/15 text-emerald-700 border-emerald-300',
      bar: 'from-emerald-500 to-teal-500',
    };
  }
  if (
    name.includes('ai') ||
    name.includes('agent') ||
    name.includes('model') ||
    name.includes('memory') ||
    name.includes('parser')
  ) {
    return {
      tag: 'AI & LOGIC',
      badge: 'bg-purple-500/15 text-purple-700 border-purple-300',
      bar: 'from-purple-500 to-indigo-500',
    };
  }
  if (name.includes('if') || name.includes('wait') || name.includes('code') || name.includes('edit')) {
    return {
      tag: 'FLOW / RULE',
      badge: 'bg-amber-500/15 text-amber-800 border-amber-300',
      bar: 'from-amber-400 to-orange-500',
    };
  }
  return {
    tag: 'ACTION / SYNC',
    badge: 'bg-orange-500/15 text-orange-700 border-orange-300',
    bar: 'from-orange-500 to-red-500',
  };
}

export default function HomePage() {
  const [scrollPct, setScrollPct] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  const [heroToggleOn, setHeroToggleOn] = useState(true);

  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginRole, setLoginRole] = useState('Project Manager');
  const [loginError, setLoginError] = useState('');

  const [selectedId, setSelectedId] = useState('automation');
  const [activeClientIndex, setActiveClientIndex] = useState(0);
  const [stageConfirmed, setStageConfirmed] = useState(false);
  const [testimonialModalClient, setTestimonialModalClient] = useState(null);

  const [activeDeviceCard, setActiveDeviceCard] = useState(0);
  const [alertStep, setAlertStep] = useState(0);
  const [selectedDocKey, setSelectedDocKey] = useState('wbs');
  const [activeLivePill, setActiveLivePill] = useState('cpm');

  const [nodeCategoryFilter, setNodeCategoryFilter] = useState('ALL');
  const [canvasZoom, setCanvasZoom] = useState(0.85);
  const [openFaqIds, setOpenFaqIds] = useState(() => new Set(['faq-1']));

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('login') === '1') {
      setLoginModalOpen(true);
      window.history.replaceState({}, '', '/');
    }
  }, []);

  const executionNodes = useMemo(() => {
    const rawNodes = Array.isArray(portofolioJson?.nodes) ? portofolioJson.nodes : [];
    return rawNodes
      .filter((n) => n && typeof n === 'object' && n.type !== 'n8n-nodes-base.stickyNote')
      .map((n, idx) => ({
        ...n,
        id: String(n.id || `node-${idx}`),
        name: String(n.name || `Node ${idx + 1}`),
        type: String(n.type || 'workflow.node'),
      }));
  }, []);

  const stickyNotes = useMemo(() => {
    const rawNodes = Array.isArray(portofolioJson?.nodes) ? portofolioJson.nodes : [];
    return rawNodes.filter((n) => n && n.type === 'n8n-nodes-base.stickyNote');
  }, []);

  const [selectedJsonNodeId, setSelectedJsonNodeId] = useState(
    executionNodes[0]?.id || ''
  );

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY || 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      const pct =
        maxScroll > 0 ? Math.min(100, Math.max(0, (currentY / maxScroll) * 100)) : 0;
      setScrollY(currentY);
      setScrollPct(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const flowEdges = useMemo(() => {
    const edges = [];
    const connObj =
      portofolioJson?.connections && typeof portofolioJson.connections === 'object'
        ? portofolioJson.connections
        : {};

    Object.entries(connObj).forEach(([sourceName, outputs]) => {
      const mainOutputs = Array.isArray(outputs?.main) ? outputs.main : [];
      mainOutputs.forEach((branchList, outIdx) => {
        if (!Array.isArray(branchList)) return;
        branchList.forEach((conn, cIdx) => {
          if (conn && typeof conn.node === 'string' && conn.node.trim()) {
            edges.push({
              id: `${sourceName}->${conn.node}#${outIdx}-${cIdx}`,
              sourceName,
              targetName: conn.node,
              branch: outIdx,
            });
          }
        });
      });
    });
    return edges;
  }, []);

  const nodeLayout = useMemo(() => {
    const NODE_W = 215;
    const NODE_H = 88;
    const PAD_X = 80;
    const PAD_Y = 70;

    if (!executionNodes.length) {
      return { items: [], width: 960, height: 360, nodeW: NODE_W, nodeH: NODE_H };
    }

    const xs = executionNodes.map((n, i) =>
      Array.isArray(n.position) && typeof n.position[0] === 'number' && Number.isFinite(n.position[0])
        ? n.position[0]
        : i * 260
    );
    const ys = executionNodes.map((n, i) =>
      Array.isArray(n.position) && typeof n.position[1] === 'number' && Number.isFinite(n.position[1])
        ? n.position[1]
        : (i % 3) * 120
    );

    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);

    const scaleX = 0.72;
    const scaleY = 0.85;

    const items = executionNodes.map((node, index) => {
      const x = Math.round(PAD_X + (xs[index] - minX) * scaleX);
      const y = Math.round(PAD_Y + (ys[index] - minY) * scaleY);
      return {
        ...node,
        order: index + 1,
        x,
        y,
        cx: x + NODE_W / 2,
        cy: y + NODE_H / 2,
        meta: classifyNode(node),
      };
    });

    const width = Math.max(960, Math.round(PAD_X * 2 + (maxX - minX) * scaleX + NODE_W));
    const height = Math.max(380, Math.round(PAD_Y * 2 + (maxY - minY) * scaleY + NODE_H));

    return { items, width, height, nodeW: NODE_W, nodeH: NODE_H };
  }, [executionNodes]);

  const filteredNodeItems = useMemo(() => {
    if (nodeCategoryFilter === 'ALL') return nodeLayout.items;
    return nodeLayout.items.filter((item) => item.meta.tag === nodeCategoryFilter);
  }, [nodeLayout.items, nodeCategoryFilter]);

  const activeJsonNode = useMemo(() => {
    const matchInFilter = filteredNodeItems.find((n) => n.id === selectedJsonNodeId);
    if (matchInFilter) return matchInFilter;
    return filteredNodeItems[0] || nodeLayout.items[0];
  }, [filteredNodeItems, nodeLayout.items, selectedJsonNodeId]);

  const connectedEdgesForSelected = useMemo(() => {
    if (!activeJsonNode) return { incoming: [], outgoing: [] };
    return {
      incoming: flowEdges.filter((e) => e.targetName === activeJsonNode.name),
      outgoing: flowEdges.filter((e) => e.sourceName === activeJsonNode.name),
    };
  }, [activeJsonNode, flowEdges]);

  const activeModule = MODULES.find((m) => m.id === selectedId) || MODULES[0];
  const activeClient = CLIENT_REVIEWS[activeClientIndex];
  const currentBentoProject = BENTO_PROJECTS[activeDeviceCard] || BENTO_PROJECTS[0];
  const currentAlertText =
    currentBentoProject.alerts[alertStep % currentBentoProject.alerts.length];
  const currentDoc = AUDIT_DOCS[selectedDocKey] || AUDIT_DOCS.wbs;
  const currentPill = LIVE_PILLS.find((p) => p.key === activeLivePill) || LIVE_PILLS[0];

  const handleToggleFaq = (id) => {
    setOpenFaqIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSwitchClient = (idx) => {
    setActiveClientIndex(idx);
    setStageConfirmed(false);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = loginEmail.trim();
    if (!trimmedEmail || !loginPassword.trim()) {
      setLoginError('Masukkan email kerja dan kata sandi terlebih dahulu.');
      return;
    }
    setLoginError('');
    setLoggedInUser({
      email: trimmedEmail,
      role: loginRole,
      workspace: 'PT Haerang Automation Hub',
    });
    setLoginModalOpen(false);
  };

  return (
    <div className="w-full overflow-x-clip bg-white">
      <div className="w-full h-1 bg-slate-100">
        <div
          className="h-full bg-gradient-to-r from-orange-500 via-red-500 to-amber-400 transition-all duration-150"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* ===================================================================== */}
      {/* 1. HERO (TOMBOL SWITCH ORANYE DI ATAS ONE PORTAL, 1 TOMBOL GET STARTED) */}
      {/* ===================================================================== */}
      <section className="relative overflow-hidden border-b border-slate-100">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-gradient-to-b from-sky-100/80 via-sky-50/45 to-white"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 left-1/4 w-80 h-44 rounded-full bg-white/85 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 right-1/4 w-96 h-48 rounded-full bg-white/90 blur-2xl"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setHeroToggleOn((v) => !v)}
                aria-label="Toggle Portal Switch"
                aria-pressed={heroToggleOn}
                className={`w-12 h-6 rounded-full p-0.5 transition cursor-pointer ${
                  heroToggleOn ? 'bg-orange-500' : 'bg-orange-300'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    heroToggleOn ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight text-slate-950 leading-[1.06]">
              One portal for every{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-500">
                project &amp; workflow
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
              Ruang kerja terpadu PT Haerang Automation yang menggantikan pesan berceceran, laporan manual, dan file tercecer dengan alur proyek serta otomasi yang rapi.
            </p>

            {loggedInUser && (
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
                <span>
                  Aktif: <strong>{loggedInUser.email}</strong> ({loggedInUser.role})
                </span>
                <button
                  type="button"
                  onClick={() => setLoggedInUser(null)}
                  className="underline font-bold cursor-pointer"
                >
                  Keluar
                </button>
              </div>
            )}

            <div className="flex items-center justify-center pt-1">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold shadow-md transition"
              >
                <span>Get started</span>
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 text-white flex items-center justify-center text-sm font-bold">
                  ↗
                </span>
              </Link>
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-700">
              {HERO_HIGHLIGHTS.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 hover:text-orange-600 transition"
                >
                  <span className={`font-extrabold ${item.accent}`}>■</span>
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200/70 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-slate-500">
            {ECOSYSTEM_STRIP.map((item) => (
              <div key={item.name} className="flex items-baseline gap-1.5">
                <span className="text-sm font-extrabold tracking-tight text-slate-700">
                  {item.name}
                </span>
                <span className="text-[10px] font-semibold text-orange-600">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. ARSITEKTUR MODUL, ULASAN KLIEN, & DETAIL JASA PERUSAHAAN          */}
      {/* ===================================================================== */}
      <div
        id="design-utama"
        style={{
          transform: `translateY(${Math.round((1 - Math.min(1, Math.max(0, (scrollY - 120) / 380))) * 24)}px)`,
        }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 transition-transform duration-150"
      >
        <section id="workflow" className="w-full max-w-4xl mx-auto py-4">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-6 md:gap-4">
            <div className="flex flex-row md:flex-col justify-center items-center md:items-end gap-4 md:gap-8">
              {MODULES.slice(0, 2).map((mod) => {
                const isSelected = mod.id === selectedId;
                return (
                  <div key={mod.id} className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedId(mod.id)}
                      className={`group flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border transition-all cursor-pointer text-left ${
                        isSelected
                          ? `border-slate-900 shadow-lg ring-4 ${mod.ring} scale-105`
                          : 'border-slate-200/90 shadow-sm hover:border-slate-300 hover:-translate-y-0.5'
                      }`}
                    >
                      <div
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${mod.color} text-white flex items-center justify-center shrink-0 shadow-2xs`}
                      >
                        {mod.icon}
                      </div>
                      <div>
                        <p className="text-[10px] font-bold tracking-wider text-slate-400">
                          {mod.code}
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-slate-800">
                          {mod.label}
                        </p>
                      </div>
                    </button>

                    <div className="hidden md:flex items-center w-14">
                      <div
                        className={`h-[2px] w-full transition-colors duration-300 ${
                          isSelected ? 'bg-orange-500' : 'bg-slate-200'
                        }`}
                      />
                      <span
                        className={`w-2.5 h-2.5 rounded-full -ml-1 transition-colors ${
                          isSelected ? 'bg-orange-500 scale-125' : 'bg-slate-300'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mx-auto z-10">
              <div className="w-56 sm:w-64 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-white p-6 shadow-[0_24px_48px_-12px_rgba(15,23,42,0.35)] border border-slate-700/80 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-full bg-white/10 text-[10px] font-bold tracking-wider text-orange-300">
                    {activeModule.code} • CORE ENGINE
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>

                <div className="text-left space-y-2">
                  <h2 className="text-lg font-extrabold tracking-tight">
                    {activeModule.label}
                  </h2>
                  <p className="text-xs text-slate-300 leading-relaxed min-h-[48px]">
                    {activeModule.summary}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-800">
                  <div className="flex justify-between text-[11px] font-semibold mb-1.5">
                    <span className="text-slate-400">{activeModule.status}</span>
                    <span className="text-orange-400">{activeModule.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${activeModule.color} transition-all duration-500`}
                      style={{ width: `${activeModule.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-row md:flex-col justify-center items-center md:items-start gap-4 md:gap-8">
              {MODULES.slice(2, 4).map((mod) => {
                const isSelected = mod.id === selectedId;
                return (
                  <div key={mod.id} className="flex items-center gap-3">
                    <div className="hidden md:flex items-center w-14">
                      <span
                        className={`w-2.5 h-2.5 rounded-full -mr-1 z-10 transition-colors ${
                          isSelected ? 'bg-orange-500 scale-125' : 'bg-slate-300'
                        }`}
                      />
                      <div
                        className={`h-[2px] w-full transition-colors duration-300 ${
                          isSelected ? 'bg-orange-500' : 'bg-slate-200'
                        }`}
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedId(mod.id)}
                      className={`group flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border transition-all cursor-pointer text-left ${
                        isSelected
                          ? `border-slate-900 shadow-lg ring-4 ${mod.ring} scale-105`
                          : 'border-slate-200/90 shadow-sm hover:border-slate-300 hover:-translate-y-0.5'
                      }`}
                    >
                      <div
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${mod.color} text-white flex items-center justify-center shrink-0 shadow-2xs`}
                      >
                        {mod.icon}
                      </div>
                      <div>
                        <p className="text-[10px] font-bold tracking-wider text-slate-400">
                          {mod.code}
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-slate-800">
                          {mod.label}
                        </p>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="max-w-2xl mx-auto mt-8 text-center space-y-5">
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.08]">
            Integrated Project
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-500">
              Automation Hub
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-500 max-w-lg mx-auto leading-relaxed">
            Platform kendali manajemen proyek terpadu milik{' '}
            <strong className="text-slate-800">PT Haerang Automation</strong> untuk memantau
            WBS, jadwal milestone, alokasi sumber daya, dan evaluasi performa tim secara real-time.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-semibold shadow-[0_12px_24px_-6px_rgba(249,115,22,0.45)] hover:brightness-105 transition"
            >
              <span>Eksplorasi Kanban Board</span>
              <span>→</span>
            </Link>

            <a
              href="#layanan-pt"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm font-semibold hover:bg-slate-50 transition"
            >
              Detail Jasa Perusahaan
            </a>
          </div>
        </section>

        <section id="metrics" className="max-w-4xl mx-auto mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Paket Kerja WBS', value: '14 Modul', targetId: 'wbs' },
            { label: 'Ketepatan Jadwal (SPI)', value: '1.04x', targetId: 'schedule' },
            { label: 'Otomasi Laporan', value: '100%', targetId: 'automation' },
            { label: 'Mitigasi Risiko', value: '6 / 6 Aman', targetId: 'risk' },
          ].map((stat) => (
            <button
              key={stat.label}
              type="button"
              onClick={() => setSelectedId(stat.targetId)}
              className={`p-4 rounded-2xl bg-white border text-left transition cursor-pointer ${
                selectedId === stat.targetId
                  ? 'border-orange-500 ring-2 ring-orange-200 shadow-md'
                  : 'border-slate-200/80 hover:border-slate-300'
              }`}
            >
              <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
              <p className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                {stat.value}
              </p>
            </button>
          ))}
        </section>

        <section id="client-reviews" className="mt-20 pt-12 border-t border-slate-200/80">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-bold tracking-wide">
              KEPERCAYAAN &amp; ULASAN KLIEN
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Kolaborasi Transparan di Setiap Tahap Proyek
            </h3>
            <p className="text-sm text-slate-500">
              Klik nama perusahaan mitra untuk melihat portal progresnya, atau tekan tombol testimoni klien untuk membaca ulasan lengkap.
            </p>

            <div className="pt-3 flex flex-wrap justify-center items-center gap-3">
              {CLIENT_REVIEWS.map((client, index) => {
                const isActive = activeClientIndex === index;
                return (
                  <div
                    key={client.id}
                    className={`inline-flex items-center rounded-full p-1 border transition ${
                      isActive
                        ? 'bg-slate-950 border-slate-950 shadow-2xs'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSwitchClient(index)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                        isActive ? 'text-white' : 'text-slate-700 hover:text-slate-950'
                      }`}
                    >
                      {client.company} ★ {client.rating}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        handleSwitchClient(index);
                        setTestimonialModalClient(client);
                      }}
                      className="px-3 py-1.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-[11px] font-bold transition cursor-pointer"
                    >
                      Testimoni Klien
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 pb-5 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-700 text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                      {activeClient.initials}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">
                        {activeClient.company}
                      </h4>
                      <p className="text-xs text-slate-400">{activeClient.sector}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-slate-400">Nilai Proyek</p>
                    <p className="font-extrabold text-sm text-slate-900">
                      {activeClient.budget}
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-slate-100 my-2">
                  {[
                    { label: 'Proyek Aktif', count: activeClient.projectsCount },
                    { label: 'Pembaruan Progres', count: activeClient.updatesCount },
                    { label: 'Termin & Invoice', count: activeClient.invoicesCount },
                  ].map((item) => (
                    <Link
                      key={item.label}
                      href="/dashboard"
                      className="py-3.5 flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center text-xs font-bold shadow-2xs">
                          ●
                        </span>
                        <span className="text-sm font-semibold text-slate-800 group-hover:text-orange-600 transition">
                          {item.label}{' '}
                          <span className="text-slate-400 font-normal">
                            ({item.count})
                          </span>
                        </span>
                      </div>
                      <span className="w-7 h-7 rounded-full bg-slate-950 text-white text-xs flex items-center justify-center group-hover:bg-orange-500 transition">
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100 mt-4">
                <h5 className="text-xl font-extrabold text-slate-950 tracking-tight">
                  Portal Klien Terpusat
                </h5>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  Seluruh dokumen kontrak, daftar paket kerja, dan tagihan termin tersusun rapi dalam satu ruang kerja terpadu.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="space-y-3">
                  {[
                    { text: 'Dokumen WBS & RAB diunggah', time: '1 jam lalu' },
                    { text: 'Standar otomasi sistem disetujui', time: '4 jam lalu' },
                    { text: 'Ulasan positif diterima dari mitra', time: '1 hari lalu' },
                    { text: 'Ruang lingkup proyek dikunci', time: '2 hari lalu' },
                  ].map((log, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-slate-50/80 border border-slate-100"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-slate-900 text-white text-xs flex items-center justify-center shrink-0">
                          ✓
                        </span>
                        <span className="text-xs font-semibold text-slate-700">
                          {log.text}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 shrink-0">
                        {log.time}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setStageConfirmed(!stageConfirmed)}
                    className={`inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full text-xs font-bold shadow-lg transition cursor-pointer ${
                      stageConfirmed
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-950 text-white hover:bg-slate-800'
                    }`}
                  >
                    <span>
                      {stageConfirmed
                        ? 'Tahap Proyek Disetujui'
                        : 'Konfirmasi Tahap Proyek'}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-white ${
                        stageConfirmed ? 'bg-emerald-800' : 'bg-orange-500'
                      }`}
                    >
                      ✓
                    </span>
                  </button>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100 mt-6">
                <h5 className="text-xl font-extrabold text-slate-950 tracking-tight">
                  Bagikan Setiap Progres Jelas
                </h5>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  Unggah progres deliverable, catat riwayat persetujuan tahap, dan validasi pencapaian tanpa hambatan birokrasi.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-2xs flex flex-col justify-between">
              <div className="space-y-3.5">
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold text-slate-800">
                      Ulasan • {activeClient.company}
                    </span>
                    <span className="text-[11px] font-bold text-amber-500">
                      ★★★★★
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    “{activeClient.quote}”
                  </p>

                  <button
                    type="button"
                    onClick={() => setTestimonialModalClient(activeClient)}
                    className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-orange-600 text-white text-[11px] font-bold transition cursor-pointer"
                  >
                    <span>Baca Testimoni {activeClient.company}</span>
                    <span>↗</span>
                  </button>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-1">
                    {activeClient.initials}
                  </div>
                  <div className="bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-2xl rounded-tl-sm p-3.5 shadow-2xs flex-1">
                    <p className="text-xs font-medium leading-relaxed">
                      {activeClient.clientReply}
                    </p>
                    <p className="text-[10px] text-orange-100 text-right mt-1">
                      Terverifikasi • 14:45 WIB
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 shadow-2xs">
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-bold text-emerald-600">
                      ✓ Deliverable Selesai
                    </span>
                    <span className="text-slate-400">16:53 WIB</span>
                  </div>
                  <p className="text-xs font-bold text-slate-900">
                    {activeClient.completedTask}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {activeClient.company}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100 mt-6">
                <h5 className="text-xl font-extrabold text-slate-950 tracking-tight">
                  Selaras di Setiap Langkah
                </h5>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  Klien selalu terinformasi mengenai progres, kepuasan layanan, dan target berikutnya tanpa perlu menanyakan status berulang kali.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="layanan-pt" className="mt-20 pt-14 border-t border-slate-200/80">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
            <span className="inline-block px-3 py-1 rounded-full bg-slate-900 text-orange-400 text-xs font-bold tracking-wide">
              LAYANAN &amp; KAPABILITAS PERUSAHAAN
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Detail Jasa PT Haerang Automation
            </h3>
            <p className="text-sm text-slate-500">
              Ekosistem layanan manajemen proyek dan otomasi industri terintegrasi untuk mempercepat eksekusi bisnis Anda.
            </p>
          </div>

          <div className="bg-slate-950 p-3 sm:p-4 rounded-[32px] shadow-2xl space-y-3 sm:space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 items-stretch">
              <div className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-3xl p-5 flex flex-col justify-between border border-slate-700/70">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold tracking-wider text-orange-400 uppercase">
                    JASA 01 • SISTEM PROYEK TERPADU
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] text-slate-300">
                    Klik Kartu
                  </span>
                </div>

                <div className="bg-white rounded-3xl p-3.5 shadow-xl border-4 border-slate-950 space-y-2.5">
                  <div className="w-16 h-1.5 bg-slate-200 rounded-full mx-auto mb-2" />

                  {BENTO_PROJECTS.map((card, i) => {
                    const isSelected = activeDeviceCard === i;
                    return (
                      <button
                        key={card.title}
                        type="button"
                        onClick={() => {
                          setActiveDeviceCard(i);
                          setAlertStep(0);
                        }}
                        className={`w-full text-left rounded-2xl p-3.5 transition cursor-pointer ${
                          isSelected
                            ? 'bg-gradient-to-r from-orange-500 to-orange-400 text-white shadow-md'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-200/70'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-extrabold text-sm leading-tight">
                            {card.title}
                          </p>
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                              isSelected
                                ? 'bg-white text-orange-600'
                                : 'bg-orange-500 text-white'
                            }`}
                          >
                            →
                          </span>
                        </div>
                        <div
                          className={`mt-2.5 pt-2 border-t flex justify-between text-[10px] font-semibold ${
                            isSelected
                              ? 'border-orange-300/50 text-orange-50'
                              : 'border-slate-200 text-slate-500'
                          }`}
                        >
                          <span>Klien: {card.client}</span>
                          <span>Nilai: {card.budget}</span>
                          <span>WBS: {card.tasks}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:gap-4">
                <div className="bg-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold text-orange-600 uppercase tracking-wider">
                      JASA 02 • KUSTOMISASI PORTAL
                    </span>
                    <h4 className="text-2xl font-extrabold text-slate-950 tracking-tight mt-1">
                      Portal Klien &amp; WBS Kustom
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      Kami merancang ruang kerja proyek khusus untuk{' '}
                      <strong className="text-slate-900">{currentBentoProject.client}</strong>—lengkap dengan struktur WBS, kurva-S, dan hak akses divisi.
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-orange-500 via-orange-500 to-red-500 rounded-3xl p-8 text-white flex flex-col items-center justify-center text-center flex-1 min-h-[210px] shadow-inner">
                  <p className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-none">
                    {currentBentoProject.adminSaved}
                  </p>
                  <p className="text-sm font-semibold text-orange-100 mt-2">
                    lebih hemat waktu administrasi proyek
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:gap-4">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl px-6 py-5 text-white text-center">
                  <p className="text-2xl font-extrabold leading-none">
                    {currentBentoProject.turnaround}
                  </p>
                  <p className="text-xs text-orange-100 mt-1 font-medium">
                    penyelesaian &amp; serah terima milestone proyek
                  </p>
                </div>

                <div className="bg-white rounded-3xl p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-2xs">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAlertStep((s) => s + 1)}
                        className="text-[11px] font-bold text-orange-600 hover:text-orange-700 cursor-pointer"
                      >
                        Tes Notifikasi ↻
                      </button>
                    </div>

                    <h4 className="text-2xl font-extrabold text-slate-950 tracking-tight">
                      Otomasi Notifikasi &amp; Workflow
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {currentAlertText}
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-3xl p-6 text-white text-center">
                  <p className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-none">
                    {currentBentoProject.alignment}
                  </p>
                  <p className="text-xs font-semibold text-orange-100 mt-1.5">
                    lebih selaras antara tim lapangan &amp; manajemen
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">
              <div className="bg-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-2 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-2xs shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(AUDIT_DOCS).map(([key, doc]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedDocKey(key)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition cursor-pointer ${
                          selectedDocKey === key
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {doc.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-2xl font-extrabold text-slate-950 tracking-tight">
                    Arsip Dokumen &amp; Audit Terkendali
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    Berkas aktif: <strong className="text-slate-900">{currentDoc.file}</strong> — Status{' '}
                    <span className="text-emerald-600 font-semibold">{currentDoc.status}</span> dengan kontrol akses berlapis.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-2xs">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {LIVE_PILLS.map((pill) => {
                      const isSelected = activeLivePill === pill.key;
                      return (
                        <button
                          key={pill.key}
                          type="button"
                          onClick={() => setActiveLivePill(pill.key)}
                          className={`px-3 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                            isSelected
                              ? 'bg-orange-500 text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {pill.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h4 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                    Pembaruan Proyek Real-Time &amp; Rekayasa Otomasi
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed max-w-2xl">
                    {currentPill.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ===================================================================== */}
      {/* 3. PORTOFOLIO AUTOMATION: KOTAK NODE + GARIS PENGHUBUNG SVG          */}
      {/* ===================================================================== */}
      <section
        id="portofolio-automation"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 border-t border-slate-200/80"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="space-y-1.5">
            <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-bold">
              PORTOFOLIO JSON • {portofolioJson.name || 'Portofolio Haerang Automation'}
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Alur Otomasi Terintegrasi (Node &amp; Garis)
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
            <span>{executionNodes.length} Node</span>
            <span>•</span>
            <span>{flowEdges.length} Garis Koneksi</span>
            <span>•</span>
            <span>{stickyNotes.length} Catatan</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap gap-1.5">
            {['ALL', 'TRIGGER', 'AI & LOGIC', 'FLOW / RULE', 'ACTION / SYNC'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setNodeCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  nodeCategoryFilter === cat
                    ? 'bg-slate-950 text-white border-slate-950'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat === 'ALL' ? 'Semua Node' : cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCanvasZoom((z) => Math.max(0.65, Number((z - 0.1).toFixed(2))))}
              className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-extrabold text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              −
            </button>
            <span className="text-xs font-bold text-slate-600 min-w-[48px] text-center">
              {Math.round(canvasZoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setCanvasZoom((z) => Math.min(1.2, Number((z + 0.1).toFixed(2))))}
              className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-extrabold text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              +
            </button>
          </div>
        </div>

        <div className="bg-slate-950 rounded-3xl border border-slate-800 p-4 sm:p-6 shadow-xl space-y-5">
          <div className="w-full overflow-x-auto rounded-2xl bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:20px_20px] bg-slate-900/90 border border-slate-800 p-4">
            <div
              style={{
                width: `${Math.round(nodeLayout.width * canvasZoom)}px`,
                height: `${Math.round(nodeLayout.height * canvasZoom)}px`,
              }}
              className="relative"
            >
              <div
                style={{
                  width: `${nodeLayout.width}px`,
                  height: `${nodeLayout.height}px`,
                  transform: `scale(${canvasZoom})`,
                  transformOrigin: 'top left',
                }}
                className="relative"
              >
                <svg
                  width={nodeLayout.width}
                  height={nodeLayout.height}
                  className="absolute inset-0 z-0 pointer-events-none"
                >
                  {flowEdges.map((edge) => {
                    const src = nodeLayout.items.find((n) => n.name === edge.sourceName);
                    const dst = nodeLayout.items.find((n) => n.name === edge.targetName);
                    if (!src || !dst) return null;

                    const x1 = src.x + nodeLayout.nodeW;
                    const y1 = src.cy;
                    const x2 = dst.x;
                    const y2 = dst.cy;
                    const midX = Math.round((x1 + x2) / 2);

                    const isHighlighted =
                      activeJsonNode &&
                      (edge.sourceName === activeJsonNode.name ||
                        edge.targetName === activeJsonNode.name);

                    return (
                      <g key={edge.id}>
                        <path
                          d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                          fill="none"
                          stroke={isHighlighted ? '#f97316' : '#64748b'}
                          strokeWidth={isHighlighted ? 3 : 1.75}
                          strokeDasharray={isHighlighted ? undefined : '5 4'}
                          opacity={isHighlighted ? 1 : 0.65}
                        />
                        <circle
                          cx={x2}
                          cy={y2}
                          r={isHighlighted ? 4.5 : 3}
                          fill={isHighlighted ? '#fb923c' : '#94a3b8'}
                        />
                      </g>
                    );
                  })}
                </svg>

                {filteredNodeItems.map((node) => {
                  const isSelected = activeJsonNode?.id === node.id;
                  const isConnected =
                    activeJsonNode &&
                    flowEdges.some(
                      (e) =>
                        (e.sourceName === activeJsonNode.name && e.targetName === node.name) ||
                        (e.targetName === activeJsonNode.name && e.sourceName === node.name)
                    );

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedJsonNodeId(node.id)}
                      style={{
                        left: `${node.x}px`,
                        top: `${node.y}px`,
                        width: `${nodeLayout.nodeW}px`,
                        height: `${nodeLayout.nodeH}px`,
                      }}
                      className={`absolute rounded-2xl border p-3 text-left transition-all cursor-pointer flex flex-col justify-between shadow-md ${
                        isSelected
                          ? 'bg-white border-orange-500 ring-4 ring-orange-500/30 z-30'
                          : isConnected
                          ? 'bg-slate-800 border-orange-400/80 text-white z-20 hover:z-30'
                          : 'bg-slate-900/95 border-slate-700 text-slate-100 z-10 hover:z-30 hover:border-slate-500'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span
                          className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border ${node.meta.badge}`}
                        >
                          #{node.order} • {node.meta.tag}
                        </span>
                        <span className="w-2 h-2 rounded-full bg-orange-400 shrink-0" />
                      </div>
                      <p
                        className={`text-xs font-extrabold truncate mt-1 ${
                          isSelected ? 'text-slate-950' : 'text-white'
                        }`}
                      >
                        {node.name}
                      </p>
                      <div
                        className={`w-full h-1 rounded-full bg-gradient-to-r ${node.meta.bar} opacity-80`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {activeJsonNode && (
            <div className="rounded-2xl bg-slate-900 border border-slate-800 text-white p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <p className="text-[11px] font-bold text-orange-400">
                  NODE AKTIF #{activeJsonNode.order} • {activeJsonNode.meta.tag}
                </p>
                <h4 className="text-lg font-extrabold">{activeJsonNode.name}</h4>
                <p className="text-xs text-slate-400 break-all">{activeJsonNode.type}</p>
              </div>

              <div className="space-y-1">
                <p className="text-[11px] font-bold text-slate-400">MASUK DARI (INCOMING)</p>
                <p className="text-xs text-slate-200 font-semibold">
                  {connectedEdgesForSelected.incoming.length
                    ? connectedEdgesForSelected.incoming.map((e) => e.sourceName).join(', ')
                    : 'Awal Alur (Trigger / Entry)'}
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-[11px] font-bold text-slate-400">MENGARAH KE (OUTGOING)</p>
                <p className="text-xs text-orange-300 font-semibold">
                  {connectedEdgesForSelected.outgoing.length
                    ? connectedEdgesForSelected.outgoing
                        .map((e) => `${e.targetName}${e.branch > 0 ? ` (Branch ${e.branch})` : ''}`)
                        .join(', ')
                    : 'Akhir Cabang Alur'}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3B. FREQUENTLY ASKED QUESTIONS (DI BAWAH PORTOFOLIO)                 */}
      {/* ===================================================================== */}
      <section
        id="faq"
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 border-t border-slate-200/80"
      >
        <h3 className="text-center text-3xl sm:text-5xl font-bold tracking-tight text-slate-950 leading-tight mb-10">
          Frequently Asked
          <br />
          Questions
        </h3>

        <div className="divide-y divide-slate-200/90 border-b border-slate-200/90">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqIds.has(item.id);
            return (
              <div key={item.id} className="py-1">
                <button
                  type="button"
                  onClick={() => handleToggleFaq(item.id)}
                  aria-expanded={isOpen}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-sm sm:text-base font-medium text-slate-900 group-hover:text-orange-600 transition">
                    {item.question}
                  </span>
                  <svg
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-orange-600' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isOpen && (
                  <div className="pb-4 pr-8 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. FOOTER TEMA PT HAERANG AUTOMATION                                  */}
      {/* ===================================================================== */}
      <footer className="bg-slate-950 text-white pt-14 pb-8 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10">
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src="/logo-haerang.png"
                  alt="Logo PT Haerang Automation"
                  className="w-9 h-9 rounded-lg object-contain bg-white p-1"
                />
                <span className="text-lg font-extrabold tracking-tight">
                  PT Haerang Automation
                </span>
              </div>
              <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                Solusi manajemen proyek terstruktur, otomasi alur kerja, dan integrasi sistem operasional untuk mendukung eksekusi proyek yang tepat waktu.
              </p>
            </div>

            <div className="space-y-2 text-xs">
              <p className="font-bold text-slate-200">Layanan</p>
              <ul className="space-y-1.5 text-slate-400">
                <li><a href="#layanan-pt" className="hover:text-orange-400">Portal Klien &amp; WBS</a></li>
                <li><a href="#layanan-pt" className="hover:text-orange-400">Otomasi Notifikasi</a></li>
                <li><a href="#portofolio-automation" className="hover:text-orange-400">Workflow &amp; AI Lead</a></li>
              </ul>
            </div>

            <div className="space-y-2 text-xs">
              <p className="font-bold text-slate-200">Perusahaan</p>
              <ul className="space-y-1.5 text-slate-400">
                <li><a href="#workflow" className="hover:text-orange-400">Arsitektur Modul</a></li>
                <li><a href="#client-reviews" className="hover:text-orange-400">Ulasan Klien</a></li>
                <li><a href="#faq" className="hover:text-orange-400">FAQ</a></li>
                <li><Link href="/dashboard" className="hover:text-orange-400">Kanban Dashboard</Link></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500 pt-6 border-t border-slate-900">
            <span>© 2026 PT Haerang Automation. Seluruh hak cipta dilindungi.</span>
            <span className="text-orange-400 font-semibold">
              Integrated Project &amp; Automation Hub
            </span>
          </div>
        </div>
      </footer>

      {/* ===================================================================== */}
      {/* 5. WHATSAPP BUBBLE (HANYA LOGO WA, TANPA NOMOR & TANPA TULISAN ADMIN) */}
      {/* ===================================================================== */}
      <a
        href="https://wa.me/6282138102393"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-[0_14px_28px_-6px_rgba(16,185,129,0.55)] flex items-center justify-center transition-all hover:-translate-y-0.5"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.52 3.48A11.82 11.82 0 0012.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.88 11.88 0 005.77 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.43zm-8.44 18.33h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 012.89 7c0 5.45-4.44 9.89-9.89 9.89zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
        </svg>
      </a>

      {loginModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold text-orange-600 uppercase tracking-wider">
                  Akses Ruang Kerja
                </span>
                <h4 className="text-xl font-extrabold text-slate-950 mt-0.5">
                  Login Dashboard PT Haerang
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLoginModalOpen(false)}
                className="text-slate-400 hover:text-slate-800 text-sm font-bold px-2.5 py-1 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Peran Akses
                </label>
                <select
                  value={loginRole}
                  onChange={(e) => setLoginRole(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 focus:outline-none focus:border-orange-500"
                >
                  <option value="Project Manager">Project Manager</option>
                  <option value="Automation Engineer">Automation Engineer</option>
                  <option value="Client Reviewer">Client Reviewer</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Email Kerja
                </label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="nama@haerang-automation.co.id"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Kata Sandi
                </label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-orange-500"
                />
              </div>

              {loginError && (
                <p className="text-xs font-semibold text-red-600">{loginError}</p>
              )}

              <div className="flex items-center justify-between gap-2 pt-1">
                <Link
                  href="/dashboard"
                  onClick={() => setLoginModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Masuk ke /dashboard
                </Link>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-extrabold shadow-2xs hover:brightness-105 cursor-pointer"
                >
                  Masuk Sekarang
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {testimonialModalClient && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                  {testimonialModalClient.initials}
                </div>
                <div>
                  <span className="text-[11px] font-bold text-orange-600 uppercase tracking-wider">
                    Testimoni Resmi Klien • ★ {testimonialModalClient.rating}
                  </span>
                  <h4 className="text-lg font-extrabold text-slate-950">
                    {testimonialModalClient.company}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {testimonialModalClient.sector}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setTestimonialModalClient(null)}
                className="text-slate-400 hover:text-slate-800 text-sm font-bold px-2.5 py-1 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 space-y-2">
              <p className="text-xs font-bold text-slate-800">
                Pernyataan Testimoni:
              </p>
              <p className="text-sm text-slate-700 leading-relaxed italic">
                “{testimonialModalClient.fullTestimonial}”
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              <div className="p-3.5 rounded-2xl bg-orange-50/70 border border-orange-200/70">
                <p className="text-[11px] font-bold text-orange-700">
                  Dampak Terukur
                </p>
                <p className="text-xs font-bold text-slate-900 mt-1">
                  {testimonialModalClient.impactMetric}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/70">
                <p className="text-[11px] font-bold text-emerald-700">
                  Deliverable Utama
                </p>
                <p className="text-xs font-bold text-slate-900 mt-1">
                  {testimonialModalClient.completedTask}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setTestimonialModalClient(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold transition cursor-pointer"
              >
                Tutup Testimoni
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}