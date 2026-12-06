import { ArrowRight, FileText } from 'lucide-react';
import { useState } from 'react';
import { Product, PRODUCTS } from '../data/products';

interface HeroSectionProps {
  onSelectProduct: (product: Product) => void;
  onOpenVisualAid: () => void;
}

const FEATURED_IDS = ['amprolac', 'amtronerve', 'acitalo-plus', 'leamont'];

export function HeroSection({
  onSelectProduct,
  onOpenVisualAid,
}: HeroSectionProps) {
  const featuredProducts = PRODUCTS.filter((p) => FEATURED_IDS.includes(p.id));
  const [activeFeaturedId, setActiveFeaturedId] = useState<string>(featuredProducts[0].id);

  const activeProduct =
    featuredProducts.find((p) => p.id === activeFeaturedId) ?? featuredProducts[0];

  const proofMetrics = [
    { value: '18', label: 'Core Formulations', detail: 'Across 6 specialty divisions' },
    { value: '22+', label: 'Dosage & Pack Variants', detail: 'Tablets, SR capsules, ODT & syrup' },
    { value: 'Alu-Alu', label: 'Barrier Protection', detail: 'Moisture-locked blister stability' },
    { value: 'Pune 411013', label: 'Corporate Hub', detail: 'Maharashtra pharmaceutical operations' },
  ];

  return (
    <section
      id="top"
      className="border-b border-slate-200/90 bg-white dark:border-teal-900/50 dark:bg-[#081517]"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h1
                className="max-w-2xl font-display font-bold tracking-tight text-slate-900 dark:text-white"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                }}
              >
                The quality of life is more important than life itself.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                Amata Lifescience manufactures evidence-backed prescription formulations across CNS
                & Psychiatry, Neurology, Gastroenterology, Respiratory Care, Anti-Infectives, and
                Pain Management — engineered for clinical predictability and patient adherence.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#formulations"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9A3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C] whitespace-nowrap shrink-0"
                >
                  <span>Explore Formulations</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={onOpenVisualAid}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 dark:border-teal-800/80 dark:bg-[#0D2226] dark:text-slate-100 dark:hover:border-teal-700 dark:hover:bg-[#122D32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-[#0F4C5C] dark:text-teal-300" />
                  <span>Open Visual Aid PDF</span>
                </button>
              </div>
            </div>

            <div className="mt-10 border-t border-slate-200 pt-6 dark:border-teal-900/50">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                <span className="font-semibold text-slate-900 dark:text-white">
                  Thank you, Doctor.
                </span>{' '}
                Every formulation in our portfolio is packaged for moisture stability, rapid
                bioavailability, and clear titration schedules.
              </p>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-xl border border-teal-800/60 bg-gradient-to-br from-[#0F2C31] via-[#0B2024] to-[#08171A] text-white">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-teal-800/60 px-6 py-4">
                  <div className="flex items-center gap-3">
                    <svg
                      viewBox="0 0 48 36"
                      className="h-7 w-9 shrink-0 text-orange-400"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 22C10 12 18 10 24 18C30 10 38 12 44 22"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M9 28C15 21 20 20 24 25C28 20 33 21 39 28"
                        stroke="#94D2BD"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <circle cx="24" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
                    </svg>
                    <span className="text-xs font-semibold tracking-wide text-teal-200">
                      Featured Formulations
                    </span>
                  </div>
                  <span className="font-mono text-xs text-teal-300/90 tabular-nums">
                    {activeProduct.code} · Page {activeProduct.pageNumber}
                  </span>
                </div>

                <div
                  className="grid grid-cols-4 border-b border-teal-800/60 px-4"
                  role="tablist"
                  aria-label="Featured formulations"
                >
                  {featuredProducts.map((item) => {
                    const selected = item.id === activeProduct.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveFeaturedId(item.id)}
                        className={`truncate border-b-2 px-2 py-3 text-center text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                          selected
                            ? 'border-orange-400 text-white'
                            : 'border-transparent text-teal-200/70 hover:text-white'
                        }`}
                      >
                        {item.brandName}
                      </button>
                    );
                  })}
                </div>

                <div className="px-6 pt-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                      {activeProduct.brandName}
                    </h2>
                    <span className="font-mono text-xs text-teal-300 whitespace-nowrap shrink-0">
                      {activeProduct.rxRequired ? 'Rx Only' : 'Clinician Guided'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium tracking-wide text-teal-300">
                    {activeProduct.division} · {activeProduct.dosageForm}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-200">
                    {activeProduct.tagline}
                  </p>
                </div>

                <div className="mt-6 px-6">
                  <div className="flex items-center justify-between pb-2 text-xs font-medium text-teal-200/90">
                    <span>Active Composition</span>
                    <span className="font-mono text-[11px] text-teal-300">
                      {activeProduct.ingredients.length}{' '}
                      {activeProduct.ingredients.length === 1 ? 'Active' : 'Actives'}
                    </span>
                  </div>

                  <dl className="divide-y divide-teal-800/50 border-y border-teal-800/50">
                    {activeProduct.ingredients.slice(0, 4).map((ing) => (
                      <div
                        key={ing.name}
                        className="flex items-baseline justify-between gap-4 py-2.5"
                      >
                        <dt className="min-w-0">
                          <p className="truncate text-xs font-medium text-white">{ing.name}</p>
                          {ing.role && (
                            <p className="mt-0.5 truncate text-[11px] text-slate-400">{ing.role}</p>
                          )}
                        </dt>
                        <dd className="font-mono text-xs font-semibold text-orange-300 tabular-nums whitespace-nowrap shrink-0">
                          {ing.strength}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {activeProduct.ingredients.length > 4 && (
                    <p className="mt-2.5 text-xs text-teal-300/90">
                      + {activeProduct.ingredients.length - 4} additional active constituent in full
                      monograph
                    </p>
                  )}

                  <p className="mt-4 text-xs leading-relaxed text-slate-300">
                    <span className="font-semibold text-teal-200">Indications:</span>{' '}
                    {activeProduct.indications.slice(0, 3).join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-teal-800/60 bg-[#071518]/60 px-6 py-4 rounded-b-xl">
                <span className="truncate font-mono text-xs text-teal-200">
                  {activeProduct.packInfo}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectProduct(activeProduct)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-orange-600/20 px-3 py-1.5 text-xs font-semibold text-orange-300 transition-colors hover:bg-orange-600/30 hover:text-orange-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Full Monograph</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 dark:border-teal-900/50 dark:bg-teal-900/50 sm:grid-cols-2 lg:grid-cols-4">
          {proofMetrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-[#F5F8F7] px-6 py-5 dark:bg-[#0D2226]"
            >
              <p className="font-mono text-2xl font-semibold tracking-tight text-slate-900 dark:text-white tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-100">
                {metric.label}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
