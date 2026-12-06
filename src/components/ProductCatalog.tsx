import { ArrowUpRight, Check, Plus, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Product,
  PRODUCTS,
  THERAPEUTIC_DIVISIONS,
  TherapeuticDivision,
} from '../data/products';

interface ProductCatalogProps {
  onSelectProduct: (product: Product) => void;
  shortlistIds: string[];
  onToggleShortlist: (productId: string) => void;
}

type DosageFilter = 'All' | 'Tablets' | 'Capsules' | 'Mouth-Dissolving' | 'Syrup / Injection';

const DOSAGE_FILTERS: DosageFilter[] = [
  'All',
  'Tablets',
  'Capsules',
  'Mouth-Dissolving',
  'Syrup / Injection',
];

export function ProductCatalog({
  onSelectProduct,
  shortlistIds,
  onToggleShortlist,
}: ProductCatalogProps) {
  const [selectedDivision, setSelectedDivision] = useState<'All' | TherapeuticDivision>('All');
  const [dosageFilter, setDosageFilter] = useState<DosageFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const matchesDosage = (product: Product, filter: DosageFilter): boolean => {
    if (filter === 'All') return true;
    const form = product.dosageForm.toLowerCase();
    const pack = product.packInfo.toLowerCase();
    const extForms = (product.extensions ?? []).map((e) => e.form.toLowerCase()).join(' ');

    if (filter === 'Tablets') return form === 'tablets' || form.includes('tablets &');
    if (filter === 'Capsules') return form.includes('capsules');
    if (filter === 'Mouth-Dissolving') return form.includes('mouth-dissolving');
    if (filter === 'Syrup / Injection') {
      return (
        form.includes('syrup') ||
        form.includes('injection') ||
        pack.includes('syrup') ||
        pack.includes('injection') ||
        extForms.includes('syrup') ||
        extForms.includes('dispo')
      );
    }
    return true;
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesDivision =
        selectedDivision === 'All' || product.division === selectedDivision;
      if (!matchesDivision) return false;
      if (!matchesDosage(product, dosageFilter)) return false;
      if (!q) return true;

      const haystack = [
        product.brandName,
        product.code,
        product.genericSummary,
        product.division,
        product.dosageForm,
        product.tagline,
        ...product.ingredients.map((i) => i.name),
        ...product.indications,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [selectedDivision, dosageFilter, searchQuery]);

  const divisionCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PRODUCTS.length };
    for (const div of THERAPEUTIC_DIVISIONS) {
      counts[div] = PRODUCTS.filter((p) => p.division === div).length;
    }
    return counts;
  }, []);

  return (
    <section
      id="formulations"
      className="border-b border-slate-200/90 bg-[#F4F7F6] py-16 dark:border-teal-900/50 dark:bg-[#0A1B1E] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#0F4C5C] dark:text-teal-300">
              Therapeutic Product Portfolio
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              18 Precision Formulations Across Six Clinical Divisions
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-300">
              Filter by therapeutic division or dosage form, or search by brand name, active
              molecule, product code, or indication.
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="product-search" className="sr-only">
              Search formulations by brand, molecule, or indication
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="product-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brand, molecule, code..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C5C] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/20 dark:border-teal-800/80 dark:bg-[#0D2226] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-teal-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-4 border-b border-slate-200 pb-6 dark:border-teal-900/50">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter formulations by therapeutic division"
          >
            {(['All', ...THERAPEUTIC_DIVISIONS] as const).map((division) => {
              const isActive = selectedDivision === division;
              return (
                <button
                  key={division}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedDivision(division)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0F4C5C] text-white dark:bg-[#196E7E]'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 dark:border-teal-900/60 dark:bg-[#0D2226] dark:text-slate-300 dark:hover:border-teal-700 dark:hover:text-white'
                  }`}
                >
                  {division === 'All' ? 'All Formulations' : division} ({divisionCounts[division]})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              Dosage Form:
            </span>
            {DOSAGE_FILTERS.map((form) => {
              const active = dosageFilter === form;
              return (
                <button
                  key={form}
                  type="button"
                  onClick={() => setDosageFilter(form)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#C2410C] text-white'
                      : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-teal-950/60 dark:hover:text-white'
                  }`}
                >
                  {form === 'All' ? 'All Forms' : form}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <p className="font-mono tabular-nums">
            Showing {filteredProducts.length} of {PRODUCTS.length} core formulations
          </p>
          {shortlistIds.length > 0 && (
            <p className="font-medium text-[#0F4C5C] dark:text-teal-300 tabular-nums">
              {shortlistIds.length} {shortlistIds.length === 1 ? 'product' : 'products'} shortlisted
              for inquiry
            </p>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-12 text-center dark:border-teal-900/60 dark:bg-[#0D2226]">
            <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              No matching formulations found
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Try searching by generic molecule (for example Escitalopram, Flunarizine,
              Rabeprazole, or Methylcobalamin) or reset the active filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedDivision('All');
                setDosageFilter('All');
                setSearchQuery('');
              }}
              className="mt-5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-teal-800 dark:bg-[#081517] dark:text-slate-100 dark:hover:bg-[#122D32] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const isShortlisted = shortlistIds.includes(product.id);
              return (
                <article
                  key={product.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 dark:border-teal-900/60 dark:bg-[#0D2226] dark:hover:border-teal-700"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="truncate">
                        <span className="font-mono font-medium text-slate-700 dark:text-teal-300">
                          {product.code}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{product.division}</span>
                      </span>
                      <span className="font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                        {product.rxRequired ? 'Rx' : 'OTC / Rx'}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {product.brandName}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#0F4C5C] dark:text-teal-300">
                      {product.genericSummary}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {product.tagline}
                    </p>

                    <div className="mt-4 border-t border-slate-100 pt-3 dark:border-teal-900/40">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Key Indications
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                        {product.indications.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4 dark:border-teal-900/40">
                    <p className="truncate font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {product.dosageForm} · {product.packInfo}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 transition-colors hover:text-[#C2410C] dark:text-white dark:hover:text-orange-300 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>View Monograph</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleShortlist(product.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isShortlisted
                            ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-200'
                            : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-teal-800/80 dark:bg-[#081517] dark:text-slate-200 dark:hover:border-teal-700 dark:hover:bg-[#122D32]'
                        }`}
                      >
                        {isShortlisted ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Shortlisted</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            <span>Add to Inquiry</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
