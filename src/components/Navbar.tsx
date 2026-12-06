import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export type PageView = 'home' | 'founding-members' | 'mission-vision';

interface NavbarProps {
  activePage: PageView;
  shortlistCount: number;
  onNavigatePage: (page: PageView, sectionId?: string) => void;
  onNavigateInquiry: () => void;
}

export function Navbar({
  activePage,
  shortlistCount,
  onNavigatePage,
  onNavigateInquiry,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{
    label: string;
    page: PageView;
    sectionId?: string;
    isCurrent: boolean;
  }> = [
    {
      label: 'Formulations',
      page: 'home',
      sectionId: 'formulations',
      isCurrent: false,
    },
    {
      label: 'Founding Members',
      page: 'founding-members',
      isCurrent: activePage === 'founding-members',
    },
    {
      label: 'Mission & Vision',
      page: 'mission-vision',
      isCurrent: activePage === 'mission-vision',
    },
    {
      label: 'Capabilities',
      page: 'home',
      sectionId: 'capabilities',
      isCurrent: false,
    },
    {
      label: 'Contact',
      page: 'home',
      sectionId: 'inquiry',
      isCurrent: false,
    },
  ];

  const handleNavClick = (page: PageView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigatePage(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-teal-900/50 bg-[#081517]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700 cursor-pointer"
        >
          Amata Lifescience
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.page, item.sectionId)}
              aria-current={item.isCurrent ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 border-b py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700 cursor-pointer ${
                item.isCurrent
                  ? 'border-orange-400 text-white'
                  : 'border-transparent hover:border-orange-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onNavigateInquiry}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#196E7E] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#135663] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#196E7E] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {shortlistCount > 0 ? `Trade Inquiry (${shortlistCount})` : 'Trade Inquiry'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-teal-900/60 text-slate-200 transition-colors hover:bg-teal-950/60 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-teal-900/50 bg-[#0B1E21] px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.page, item.sectionId)}
                aria-current={item.isCurrent ? 'page' : undefined}
                className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                  item.isCurrent
                    ? 'bg-teal-950/80 text-white'
                    : 'text-slate-200 hover:bg-teal-950/60 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateInquiry();
              }}
              className="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-[#196E7E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#135663] cursor-pointer"
            >
              {shortlistCount > 0 ? `Trade Inquiry (${shortlistCount})` : 'Trade Inquiry'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
