import { Download, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { COMPANY_INFO, Product, PRODUCTS } from '../data/products';

interface VisualAidModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function VisualAidModal({ open, onClose, onSelectProduct }: VisualAidModalProps) {
  const [activePage, setActivePage] = useState<number>(1);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="visual-aid-title"
      onClick={onClose}
    >
      <div
        className="flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-teal-900/60 dark:bg-[#0A1B1E]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-teal-900/50">
          <div>
            <h2
              id="visual-aid-title"
              className="font-display text-lg font-bold text-slate-900 dark:text-white"
            >
              Amata Lifescience — Official Product Visual Aid
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              20-Page Clinical Formulary Brochure · {COMPANY_INFO.address}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={COMPANY_INFO.visualAidPdfPath}
              download="Amata_Lifescience_Visual_Aid.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F4C5C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B3945] dark:bg-[#196E7E] dark:hover:bg-[#135663] whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Visual Aid viewer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-teal-900/60 dark:text-slate-300 dark:hover:bg-teal-950/60 dark:hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          <aside className="hidden w-72 shrink-0 flex-col border-r border-slate-200 bg-slate-50 dark:border-teal-900/50 dark:bg-[#0D2226] lg:flex">
            <div className="border-b border-slate-200 px-4 py-3 dark:border-teal-900/50">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Brochure Page Index
              </p>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              <button
                type="button"
                onClick={() => setActivePage(1)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                  activePage <= 2
                    ? 'bg-[#0F4C5C] text-white'
                    : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-teal-950/60'
                }`}
              >
                <span className="font-medium">Cover & Physician Tribute</span>
                <span className="font-mono text-[11px] opacity-80">p. 1–2</span>
              </button>

              {PRODUCTS.map((item) => {
                const active = activePage === item.pageNumber;
                return (
                  <div key={item.id} className="group flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setActivePage(item.pageNumber)}
                      className={`flex flex-1 items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0F4C5C] text-white'
                          : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-teal-950/60'
                      }`}
                    >
                      <span className="truncate font-medium">{item.brandName}</span>
                      <span className="ml-2 font-mono text-[11px] opacity-80 shrink-0">
                        p. {item.pageNumber}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(item);
                      }}
                      className="rounded px-1.5 py-1 text-[11px] font-medium text-[#C2410C] hover:bg-orange-50 dark:text-orange-300 dark:hover:bg-orange-950/40 cursor-pointer shrink-0"
                      title={`Open ${item.brandName} monograph`}
                    >
                      Specs
                    </button>
                  </div>
                );
              })}
            </div>
          </aside>

          <div className="flex-1 bg-slate-100 dark:bg-[#081517]">
            <iframe
              key={activePage}
              title="Amata Lifescience Visual Aid PDF"
              src={`${COMPANY_INFO.visualAidPdfPath}#page=${activePage}`}
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
