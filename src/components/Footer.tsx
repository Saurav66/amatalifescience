import { COMPANY_INFO } from '../data/products';
import { PageView } from './Navbar';

interface FooterProps {
  onOpenVisualAid: () => void;
  onNavigatePage: (page: PageView, sectionId?: string) => void;
}

export function Footer({ onOpenVisualAid, onNavigatePage }: FooterProps) {
  return (
    <footer className="border-t border-teal-900/50 bg-[#0A1B1E] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <p className="font-display text-lg font-bold text-white">{COMPANY_INFO.name}</p>
            <p className="mt-1 text-sm text-slate-300">{COMPANY_INFO.philosophy}</p>
            <p className="mt-3 font-mono text-xs text-teal-300/80">{COMPANY_INFO.address}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300">
            <button
              type="button"
              onClick={() => onNavigatePage('home', 'formulations')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Formulations
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('founding-members')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Founding Members
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('mission-vision')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Mission & Vision
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('home', 'capabilities')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Capabilities
            </button>
            <button
              type="button"
              onClick={onOpenVisualAid}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Visual Aid PDF
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('home', 'inquiry')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Trade Inquiry
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-teal-900/50 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>
            Medical information is provided for registered healthcare professionals and licensed
            pharmaceutical trade partners.
          </p>
        </div>
      </div>
    </footer>
  );
}
