import { ArrowLeft, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/products';

interface FoundingMembersPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateMission: () => void;
}

interface FounderProfile {
  name: string;
  role: string;
  focusArea: string;
  summary: string;
  pillars: string[];
}

const FOUNDERS: FounderProfile[] = [
  {
    name: 'Santosh Kumar',
    role: 'Founding Member',
    focusArea: 'Clinical Portfolio & Physician Engagement',
    summary:
      'Co-founded Amata Lifescience Pvt. Ltd. with a commitment to building dependable prescription therapies that prioritize day-to-day patient recovery and long-term adherence.',
    pillars: [
      'Guides therapeutic expansion across CNS & Psychiatry, Neurology, Gastroenterology, and Respiratory care',
      'Champions transparent medical communication and literature-supported prescribing monographs for physicians',
      'Focuses on patient-centered dosage forms including mouth-dissolving and sustained-release therapies',
    ],
  },
  {
    name: 'Amit Kumar',
    role: 'Founding Member',
    focusArea: 'Formulation Quality & Trade Operations',
    summary:
      'Co-founded Amata Lifescience Pvt. Ltd. to establish rigorous manufacturing standards, protective packaging systems, and reliable hospital and pharmacy distribution networks.',
    pillars: [
      'Oversees formulation stability standards, including Alu-Alu moisture-barrier blister and mono-carton packaging',
      'Directs regional trade supply, institutional partnerships, and timely availability across clinical divisions',
      'Drives operational discipline to ensure consistent batch integrity and supply reliability',
    ],
  },
];

export function FoundingMembersPage({
  onNavigateHome,
  onNavigateMission,
}: FoundingMembersPageProps) {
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
              Leadership · {COMPANY_INFO.name}
            </p>
            <h1
              className="mt-3 font-display font-bold tracking-tight text-white"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.25rem)',
                lineHeight: 1.1,
                textWrap: 'balance',
              }}
            >
              Founding Members
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {COMPANY_INFO.name} was established by Santosh Kumar and Amit Kumar with a singular
              guiding conviction: “{COMPANY_INFO.philosophy}”
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FOUNDERS.map((founder) => (
              <article
                key={founder.name}
                className="flex flex-col justify-between rounded-xl border border-teal-800/60 bg-gradient-to-br from-[#0F2C31] via-[#0B2024] to-[#08171A] p-7 sm:p-8"
              >
                <div>
                  <div className="border-b border-teal-800/60 pb-6">
                    <p className="font-mono text-xs text-teal-300">
                      {founder.role}
                    </p>
                    <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white">
                      {founder.name}
                    </h2>
                  </div>

                  <p className="mt-5 text-xs font-semibold tracking-wide text-orange-300">
                    {founder.focusArea}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                    {founder.summary}
                  </p>

                  <div className="mt-6 border-t border-teal-800/50 pt-5">
                    <h3 className="text-xs font-semibold tracking-wide text-teal-200">
                      Key Stewardship Areas
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                      {founder.pillars.map((pillar) => (
                        <li key={pillar} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs font-semibold text-teal-300"
                          >
                            —
                          </span>
                          <span>{pillar}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 border-t border-teal-800/50 pt-4 text-xs text-slate-400">
                  <span>
                    {COMPANY_INFO.name} · Gaya, Bihar, India
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col justify-between gap-6 rounded-xl border border-teal-900/60 bg-[#0D2226] p-7 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-xl font-bold text-white">
                Guided by Clinical Purpose
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Explore the mission, vision, and quality standards that shape every formulation led
                by our founding team.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onNavigateMission}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#9A3412] whitespace-nowrap cursor-pointer"
              >
                <span>Mission & Vision</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateHome('formulations')}
                className="inline-flex items-center gap-2 rounded-lg border border-teal-800/80 bg-[#081517] px-4 py-2.5 text-xs font-semibold text-slate-100 transition-colors hover:border-teal-700 hover:bg-[#122D32] whitespace-nowrap cursor-pointer"
              >
                <span>Explore Formulations</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
