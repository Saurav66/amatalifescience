import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  shortlistCount: number;
  onNavigateInquiry: () => void;
}

export function Navbar({ shortlistCount, onNavigateInquiry }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Formulations', href: '#formulations' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Clinical Evidence', href: '#evidence' },
    { label: 'Contact', href: '#inquiry' },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm dark:border-teal-900/50 dark:bg-[#081517]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700"
        >
          Amata Lifescience
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-150 hover:border-orange-700 hover:text-slate-900 dark:hover:border-orange-400 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onNavigateInquiry}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0F4C5C] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0B3945] dark:bg-[#196E7E] dark:hover:bg-[#135663] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {shortlistCount > 0 ? `Trade Inquiry (${shortlistCount})` : 'Trade Inquiry'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 dark:border-teal-900/60 dark:text-slate-200 dark:hover:bg-teal-950/60 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-teal-900/50 dark:bg-[#0B1E21] md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-teal-950/60 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateInquiry();
              }}
              className="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-[#0F4C5C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B3945] dark:bg-[#196E7E] dark:hover:bg-[#135663] cursor-pointer"
            >
              {shortlistCount > 0 ? `Trade Inquiry (${shortlistCount})` : 'Trade Inquiry'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
