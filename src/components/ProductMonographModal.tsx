import { ArrowRight, Check, ChevronLeft, ChevronRight, Copy, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Product } from '../data/products';

interface ProductMonographModalProps {
  product: Product | null;
  allProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onClose: () => void;
  isShortlisted: boolean;
  onToggleShortlist: (productId: string) => void;
  onProceedToInquiry: () => void;
}

export function ProductMonographModal({
  product,
  allProducts,
  onSelectProduct,
  onClose,
  isShortlisted,
  onToggleShortlist,
  onProceedToInquiry,
}: ProductMonographModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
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
  }, [product, onClose]);

  if (!product) return null;

  const currentIndex = allProducts.findIndex((p) => p.id === product.id);
  const prevProduct = currentIndex > 0 ? allProducts[currentIndex - 1] : null;
  const nextProduct =
    currentIndex >= 0 && currentIndex < allProducts.length - 1
      ? allProducts[currentIndex + 1]
      : null;

  const handleCopyBrief = async () => {
    const lines = [
      `${product.brandName} (${product.code}) — ${product.genericSummary}`,
      `Division: ${product.division} | Form: ${product.dosageForm}`,
      `Composition: ${product.ingredients.map((i) => `${i.name} ${i.strength}`).join(' + ')}`,
      `Indications: ${product.indications.join(', ')}`,
      product.dosage ? `Dosage: ${product.dosage}` : '',
      `Packaging: ${product.packInfo}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="monograph-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl dark:border-l dark:border-teal-900/60 dark:bg-[#0A1B1E]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5 dark:border-teal-900/50">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="font-mono font-semibold text-[#0F4C5C] dark:text-teal-300">
                {product.code}
              </span>
              <span aria-hidden="true"> · </span>
              <span>{product.division}</span>
              <span aria-hidden="true"> · </span>
              <span>Visual Aid Page {product.pageNumber}</span>
            </p>
            <h2
              id="monograph-title"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              {product.brandName}
            </h2>
            <p className="mt-0.5 text-sm font-medium text-[#0F4C5C] dark:text-teal-300">
              {product.genericSummary}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyBrief}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-teal-900/60 dark:text-slate-200 dark:hover:bg-teal-950/60 cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Brief</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close prescribing monograph"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-teal-900/60 dark:text-slate-300 dark:hover:bg-teal-950/60 dark:hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6">
          <div>
            <p className="text-base font-medium text-slate-900 dark:text-white">
              {product.tagline}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {product.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-y border-slate-100 py-3 text-xs text-slate-600 dark:border-teal-900/40 dark:text-slate-300">
              <span>
                <strong className="font-semibold text-slate-900 dark:text-white">Form:</strong>{' '}
                {product.dosageForm}
              </span>
              <span>
                <strong className="font-semibold text-slate-900 dark:text-white">
                  Packaging:
                </strong>{' '}
                <span className="font-mono">{product.packInfo}</span>
              </span>
              <span>
                <strong className="font-semibold text-slate-900 dark:text-white">Schedule:</strong>{' '}
                {product.rxRequired ? 'Rx Prescription Only' : 'Clinician Guided'}
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-wide text-slate-900 dark:text-white">
              Active Composition
            </h3>
            <div className="mt-3 overflow-hidden rounded-lg border border-slate-200 dark:border-teal-900/60">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500 dark:border-teal-900/60 dark:bg-[#0E262A] dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-2.5 font-medium">Constituent</th>
                    <th className="px-4 py-2.5 text-right font-medium">Strength</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-teal-900/40">
                  {product.ingredients.map((ing) => (
                    <tr key={ing.name} className="bg-white dark:bg-[#0A1B1E]">
                      <td className="px-4 py-3 align-top">
                        <p className="font-medium text-slate-900 dark:text-white">{ing.name}</p>
                        {ing.role && (
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {ing.role}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right align-top font-mono text-xs font-semibold text-[#0F4C5C] dark:text-teal-300 tabular-nums whitespace-nowrap">
                        {ing.strength}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Clinical Highlights
              </h3>
              <ul className="mt-2.5 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                {product.clinicalHighlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs font-semibold text-[#0F4C5C] dark:text-teal-300"
                    >
                      —
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Therapeutic Indications
              </h3>
              <ul className="mt-2.5 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                {product.indications.map((indication) => (
                  <li key={indication} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs font-semibold text-[#C2410C] dark:text-orange-400"
                    >
                      —
                    </span>
                    <span>{indication}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {product.dosage && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-teal-900/60 dark:bg-[#0E262A]">
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Dosage & Administration
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {product.dosage}
              </p>
            </div>
          )}

          {product.extensions && product.extensions.length > 0 && (
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Also Available in Line Extensions
              </h3>
              <div className="mt-2.5 divide-y divide-slate-200 rounded-lg border border-slate-200 dark:divide-teal-900/50 dark:border-teal-900/60">
                {product.extensions.map((ext) => (
                  <div
                    key={ext.name}
                    className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {ext.name}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {ext.composition}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-slate-500 dark:text-teal-300 whitespace-nowrap shrink-0">
                      {ext.form}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {product.references && product.references.length > 0 && (
            <div className="border-t border-slate-200 pt-4 dark:border-teal-900/50">
              <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                Clinical Literature References
              </h3>
              <ol className="mt-2 space-y-1 font-mono text-xs text-slate-600 dark:text-slate-300">
                {product.references.map((ref, idx) => (
                  <li key={ref}>
                    {idx + 1}. {ref}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <div className="border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-teal-900/50 dark:bg-[#0D2226]">
          <div className="mb-3 flex items-center justify-between border-b border-slate-200/80 pb-3 dark:border-teal-900/40">
            <button
              type="button"
              disabled={!prevProduct}
              onClick={() => prevProduct && onSelectProduct(prevProduct)}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>{prevProduct ? prevProduct.brandName : 'Start of Catalog'}</span>
            </button>

            <span className="font-mono text-[11px] text-slate-400 tabular-nums">
              {currentIndex + 1} / {allProducts.length}
            </span>

            <button
              type="button"
              disabled={!nextProduct}
              onClick={() => nextProduct && onSelectProduct(nextProduct)}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:text-white cursor-pointer"
            >
              <span>{nextProduct ? nextProduct.brandName : 'End of Catalog'}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onToggleShortlist(product.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isShortlisted
                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-200'
                  : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-teal-800 dark:bg-[#0A1B1E] dark:text-slate-100 dark:hover:bg-[#122D32]'
              }`}
            >
              {isShortlisted ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Added to Inquiry List</span>
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  <span>Add to Inquiry List</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                if (!isShortlisted) onToggleShortlist(product.id);
                onClose();
                onProceedToInquiry();
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#9A3412] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Request Samples / Trade Quote</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
