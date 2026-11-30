'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar({ onOpenDemo }) {
  const [activeMenu, setActiveMenu] = useState('product');

  const navItems = [
    { id: 'product', label: 'Sistem', href: '#workflow' },
    { id: 'dashboard', label: 'Board Tugas', href: '/dashboard' },
    { id: 'metrics', label: 'Metrik Proyek', href: '#metrics' },
  ];

  return (
    <header className="w-full pt-5 px-4 sm:px-6 lg:px-8 sticky top-0 z-40">
      <div className="max-w-5xl mx-auto bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-full px-5 py-2.5 shadow-[0_8px_30px_rgb(15,23,42,0.05)] flex items-center justify-between gap-4">
        {/* Logo PT HAERANG AUTOMATION */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <img
            src="/logo-haerang.png"
            alt="PT Haerang Automation"
            className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="hidden sm:flex flex-col text-left leading-tight">
            <span className="font-extrabold text-xs tracking-wider text-slate-900">
              PT HAERANG
            </span>
            <span className="font-semibold text-[10px] tracking-widest text-orange-600">
              AUTOMATION
            </span>
          </div>
        </Link>

        {/* Navigasi Tengah */}
        <nav className="hidden md:flex items-center gap-2 bg-slate-100/80 p-1 rounded-full">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setActiveMenu(item.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeMenu === item.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Tombol Kanan */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href="/dashboard"
            className="px-4 py-2 rounded-full border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition"
          >
            Buka Workspace
          </Link>
          <button
            type="button"
            onClick={onOpenDemo}
            className="px-4 py-2 rounded-full bg-slate-950 text-white text-xs font-semibold hover:bg-orange-600 transition-colors shadow-sm cursor-pointer"
          >
            Request Demo
          </button>
        </div>
      </div>
    </header>
  );
}