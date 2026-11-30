import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'haerang. — Integrated Project & Automation Hub',
  description: 'Platform kendali manajemen proyek dan otomasi alur kerja PT Haerang Automation.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="bg-white text-slate-950 antialiased">
        <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-100">
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <img
                src="/logo-haerang.png"
                alt="Logo haerang."
                className="w-8 h-8 rounded-lg object-contain border border-slate-200 p-0.5 bg-white"
              />
              <span className="text-lg font-black tracking-tight text-slate-950">
                haerang<span className="text-orange-500">.</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-6 px-6 py-2 rounded-full bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-600">
              <a href="/#workflow" className="hover:text-slate-950 transition">Modul WBS</a>
              <a href="/#layanan-pt" className="hover:text-slate-950 transition">Layanan</a>
              <a href="/#portofolio-automation" className="hover:text-slate-950 transition">Portofolio 3D</a>
              <a href="/#client-reviews" className="hover:text-slate-950 transition">Ulasan Klien</a>
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href="/?login=1"
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-800 hover:bg-slate-100 transition"
              >
                Log in
              </a>
              <Link
                href="/dashboard"
                className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold transition"
              >
                Buka Dashboard
              </Link>
            </div>
          </div>
        </header>

        <main>{children}</main>
      </body>
    </html>
  );
}