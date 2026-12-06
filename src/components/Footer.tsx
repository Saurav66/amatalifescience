import { COMPANY_INFO } from '../data/products';

interface FooterProps {
  onOpenVisualAid: () => void;
}

export function Footer({ onOpenVisualAid }: FooterProps) {
  return (
    <footer className="border-t border-slate-200/90 bg-[#F4F7F6] py-12 dark:border-teal-900/50 dark:bg-[#0A1B1E]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {COMPANY_INFO.name}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {COMPANY_INFO.philosophy}
            </p>
            <p className="mt-3 font-mono text-xs text-slate-500 dark:text-teal-300/80">
              {COMPANY_INFO.address}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600 dark:text-slate-300">
            <a
              href="#formulations"
              className="transition-colors hover:text-slate-900 dark:hover:text-white"
            >
              Formulations
            </a>
            <a
              href="#capabilities"
              className="transition-colors hover:text-slate-900 dark:hover:text-white"
            >
              Capabilities
            </a>
            <a
              href="#evidence"
              className="transition-colors hover:text-slate-900 dark:hover:text-white"
            >
              Clinical Evidence
            </a>
            <button
              type="button"
              onClick={onOpenVisualAid}
              className="transition-colors hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              Visual Aid PDF
            </button>
            <a
              href="#inquiry"
              className="transition-colors hover:text-slate-900 dark:hover:text-white"
            >
              Trade Inquiry
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-teal-900/50 dark:text-slate-400 sm:flex-row sm:items-center">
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
