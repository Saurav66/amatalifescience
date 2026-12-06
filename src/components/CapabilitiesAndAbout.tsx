import { Download, FileText } from 'lucide-react';
import { COMPANY_INFO } from '../data/products';

interface CapabilitiesAndAboutProps {
  onOpenVisualAid: () => void;
}

export function CapabilitiesAndAbout({ onOpenVisualAid }: CapabilitiesAndAboutProps) {
  const capabilities = [
    {
      index: '01.',
      title: 'CNS & Neuro-Psychiatric Precision',
      span: 'lg:col-span-2',
      summary:
        'A comprehensive spectrum spanning SSRIs (Acitalo, Asetalin), fixed-dose anxiolytic combinations (Acitalo Plus, Atixide), thienodiazepines (Atizam), tricyclics (Atline), and atypical/classic antipsychotics (Olpass, Hexyflu) calibrated for daytime tolerability and long-term maintenance.',
      detail: '8 dedicated CNS & Psychiatric brands covering anxiety, MDD, panic, bipolar disorder, and schizophrenia.',
    },
    {
      index: '02.',
      title: 'Mouth-Dissolving & Sustained-Release Matrix',
      span: 'lg:col-span-1',
      summary:
        'Orally disintegrating formulations (Tzepam 0.25 mg MD, Olpass 5/10 MD) improve adherence in acute distress, while sustained-release capsules (Rezobal-DSR, MG-Beta-TR 40) maintain 24-hour therapeutic plasma levels.',
      detail: 'Rapid buccal dispersion & extended-release kinetics.',
    },
    {
      index: '03.',
      title: 'Moisture-Barrier Alu-Alu & Ampoule Packaging',
      span: 'lg:col-span-1',
      summary:
        'Sensitive probiotic strains in Amprolac, neurotrophic B-vitamins in Amtronerve, and respiratory combinations in Leamont are sealed in Alu-Alu blisters and mono cartons to safeguard potency across humid climates.',
      detail: 'Alu-Alu blister protection & 2 ml IM/IV Dispo Packs.',
    },
    {
      index: '04.',
      title: 'Synergistic Multi-Target Combinations',
      span: 'lg:col-span-2',
      summary:
        'Rational fixed-dose combinations unite complementary mechanisms — from Cefixime + Ofloxacin (Floracef-O) targeting MDR Salmonella typhi and ESBL pathogens, to Propranolol SR + Flunarizine (MG-Beta+) for migraine with vertigo, and Aceclofenac + Paracetamol + Serratiopeptidase (Acfenamol-SP) for acute inflammatory oedema.',
      detail: 'Targeted poly-pharmacology designed to simplify multi-drug regimens.',
    },
  ];

  const evidenceCitations = [
    {
      product: 'AMPROLAC Capsules',
      citation: 'MMW Fortschr Med. 2014 Apr 17; 156 Suppl 1: 18-22 · Arq Gastroenterol. 2013; 50(4)',
      finding:
        'Multi-strain probiotic & Saccharomyces boulardii synergy inhibits MAP kinase enzyme, suppresses IL-8 secretion, neutralises bacterial toxins, and elevates SCFA synthesis in IBS and infectious diarrhoea.',
    },
    {
      product: 'Rezobal-DSR Capsules',
      citation: 'Ther Clin Risk Manag. 2007 Jun; 3(3): 363-379 · Alimentary Pharmacol & Therap. 2004; 20(8): 899',
      finding:
        'Rabeprazole 20 mg achieves faster gastric acid inhibition than omeprazole while sustained-release Domperidone 30 mg prevents nocturnal and daytime reflux across G.E.R.D. and ulcer care.',
    },
    {
      product: 'Migpas & MG-Beta+',
      citation: 'Comparative Migraine Prophylaxis Evaluation',
      finding:
        'Flunarizine 10 mg provides prophylactic efficacy comparable or superior to topiramate in chronic migraine and addresses vestibular vertigo symptoms alongside Propranolol SR.',
    },
  ];

  return (
    <>
      <section
        id="capabilities"
        className="border-b border-slate-200/90 bg-white py-16 dark:border-teal-900/50 dark:bg-[#081517] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#0F4C5C] dark:text-teal-300">
              Formulation & Packaging Architecture
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Engineered for Bioavailability, Stability, and Clinical Adherence
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {capabilities.map((cap) => (
              <div
                key={cap.index}
                className={`flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F5F8F7] p-6 dark:border-teal-900/60 dark:bg-[#0D2226] sm:p-7 ${cap.span}`}
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-[#C2410C] dark:text-orange-400">
                    {cap.index}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {cap.summary}
                  </p>
                </div>

                <p className="mt-6 border-t border-slate-200/80 pt-3 font-mono text-xs text-slate-500 dark:border-teal-900/40 dark:text-teal-200/80">
                  {cap.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="evidence"
        className="border-b border-slate-200/90 bg-[#0B2F34] py-16 text-white dark:border-teal-900/50 dark:bg-[#051012] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wide text-teal-200">
                Clinical Evidence & Company Ethos
              </p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Thank You, Doctor — Partnering for Better Patient Outcomes
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-teal-100/90 sm:text-base">
                Headquartered in Pune (411013), {COMPANY_INFO.name} develops specialty
                prescription medicines guided by one conviction:{' '}
                <span className="font-medium text-white">“{COMPANY_INFO.philosophy}”</span>
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenVisualAid}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#9A3412] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="h-4 w-4" />
                  <span>Read Full 20-Page Visual Aid</span>
                </button>

                <a
                  href={COMPANY_INFO.visualAidPdfPath}
                  download="Amata_Lifescience_Visual_Aid.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Brochure (PDF)</span>
                </a>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {evidenceCitations.map((item) => (
                <div
                  key={item.product}
                  className="rounded-xl border border-white/15 bg-white/5 p-5 sm:p-6"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {item.product}
                    </h3>
                    <span className="font-mono text-xs text-orange-300">{item.citation}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-teal-100/90">{item.finding}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
