import { ArrowLeft, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/products';

interface MissionVisionPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateFounders: () => void;
}

export function MissionVisionPage({
  onNavigateHome,
  onNavigateFounders,
}: MissionVisionPageProps) {
  const principles = [
    {
      index: '01.',
      title: 'Clinical Predictability',
      description:
        'Delivering evidence-backed molecules and rational fixed-dose combinations calibrated for dependable therapeutic response.',
    },
    {
      index: '02.',
      title: 'Formulation Integrity',
      description:
        'Safeguarding active potency through moisture-barrier Alu-Alu blisters, mono cartons, and sterile Dispo Pack ampoules.',
    },
    {
      index: '03.',
      title: 'Patient Adherence',
      description:
        'Designing mouth-dissolving tablets, sustained-release capsules, and palatable syrups that simplify daily dosing schedules.',
    },
    {
      index: '04.',
      title: 'Physician Partnership',
      description:
        'Supporting registered medical practitioners with transparent composition data, clinical citations, and responsive trade supply.',
    },
  ];

  return (
    <div className="bg-[#081517] text-slate-100">
      <section className="border-b border-teal-900/50 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="inline-flex items-center gap-2 text-xs font-medium text-teal-300 transition-colors hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-medium tracking-wide text-teal-300">
              Purpose & Direction · {COMPANY_INFO.name}
            </p>
            <h1
              className="mt-3 font-display font-bold tracking-tight text-white"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.25rem)',
                lineHeight: 1.1,
                textWrap: 'balance',
              }}
            >
              Mission & Vision
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Every formulation we manufacture is anchored by our founding philosophy:{' '}
              <span className="font-semibold text-white">“{COMPANY_INFO.philosophy}”</span>
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <article className="flex flex-col justify-between rounded-xl border border-teal-800/60 bg-gradient-to-br from-[#0F2C31] via-[#0B2024] to-[#08171A] p-7 sm:p-9">
              <div>
                <p className="font-mono text-xs font-semibold text-orange-300">01. Our Vision</p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Making Quality of Life the Benchmark of Modern Therapeutics
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                  To be a trusted specialty pharmaceutical partner recognized by clinicians and
                  patients across India for advancing everyday quality of life — not merely
                  treating symptoms, but restoring neurological calm, digestive balance, respiratory
                  freedom, and pain-free mobility.
                </p>
              </div>

              <p className="mt-8 border-t border-teal-800/50 pt-4 font-mono text-xs text-teal-300">
                Amata Enhancing Life · Patient-First Outcomes
              </p>
            </article>

            <article className="flex flex-col justify-between rounded-xl border border-teal-800/60 bg-[#0D2226] p-7 sm:p-9">
              <div>
                <p className="font-mono text-xs font-semibold text-orange-300">02. Our Mission</p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Precision Formulations Backed by Science and Packaging Integrity
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                  To manufacture and deliver reliable, high-bioavailability prescription medicines
                  across CNS & Psychiatry, Neurology & Migraine, Gastroenterology, Respiratory Care,
                  Anti-Infectives, and Orthopaedics — combining evidence-supported active
                  compositions with moisture-locked packaging and ethical medical outreach.
                </p>
              </div>

              <p className="mt-8 border-t border-teal-800/50 pt-4 font-mono text-xs text-teal-300">
                18 Core Formulations · 6 Specialty Divisions
              </p>
            </article>
          </div>

          <div className="mt-14">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white">
              Core Operating Principles
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {principles.map((item) => (
                <div
                  key={item.index}
                  className="rounded-xl border border-teal-900/60 bg-[#0D2226] p-6"
                >
                  <p className="font-mono text-xs font-semibold text-orange-400">{item.index}</p>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-6 rounded-xl border border-teal-900/60 bg-[#0A1B1E] p-7 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-xl font-bold text-white">
                Stewardship Led by Our Founding Team
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Meet Santosh Kumar and Amit Kumar, the founding members guiding Amata Lifescience’s
                clinical standards and trade partnerships.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onNavigateFounders}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#9A3412] whitespace-nowrap cursor-pointer"
              >
                <span>Founding Members</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateHome('inquiry')}
                className="inline-flex items-center gap-2 rounded-lg border border-teal-800/80 bg-[#081517] px-4 py-2.5 text-xs font-semibold text-slate-100 transition-colors hover:border-teal-700 hover:bg-[#122D32] whitespace-nowrap cursor-pointer"
              >
                <span>Trade Inquiry</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
