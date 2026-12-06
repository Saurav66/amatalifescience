export type TherapeuticDivision =
  | 'CNS & Psychiatry'
  | 'Neurology & Migraine'
  | 'Gastroenterology'
  | 'Respiratory & Allergy'
  | 'Anti-Infectives'
  | 'Pain & Orthopaedics';

export interface ActiveIngredient {
  name: string;
  strength: string;
  role?: string;
}

export interface LineExtension {
  name: string;
  composition: string;
  form: string;
}

export interface Product {
  id: string;
  code: string;
  brandName: string;
  genericSummary: string;
  dosageForm: string;
  division: TherapeuticDivision;
  rxRequired: boolean;
  packInfo: string;
  tagline: string;
  summary: string;
  ingredients: ActiveIngredient[];
  clinicalHighlights: string[];
  indications: string[];
  dosage?: string;
  extensions?: LineExtension[];
  references?: string[];
  pageNumber: number;
}

export const COMPANY_INFO = {
  name: 'Amata Lifescience Pvt. Ltd.',
  shortBrand: 'Amata Lifescience',
  emblemTag: 'Amata Enhancing Life',
  philosophy: 'The quality of life is more important than life itself.',
  tribute: 'Dedicated to physicians and clinical excellence.',
  address: 'Pune - 411013, Maharashtra, India',
  visualAidPdfPath: './assets/aistudio/Amata_Visual_Aid_5e1c6a4d.pdf',
};

export const THERAPEUTIC_DIVISIONS: TherapeuticDivision[] = [
  'CNS & Psychiatry',
  'Neurology & Migraine',
  'Gastroenterology',
  'Respiratory & Allergy',
  'Anti-Infectives',
  'Pain & Orthopaedics',
];

export const PRODUCTS: Product[] = [
  {
    id: 'amprolac',
    code: 'AMPL',
    brandName: 'AMPROLAC',
    genericSummary: 'Multi-Strain Probiotic, Prebiotic & Immunobiotic Complex',
    dosageForm: 'Capsules',
    division: 'Gastroenterology',
    rxRequired: true,
    packInfo: '1 × 10 Capsules · Alu-Alu Pack · Mono Carton',
    tagline: 'Enriches and restores intestinal flora in gastroenteritis, IBS, and infectious diarrhoea.',
    summary:
      'Five-strain probiotic and immunobiotic capsule engineered to inhibit MAP kinase enzyme, suppress IL-8 secretion, neutralise bacterial toxins, and accelerate mucosal microflora recovery.',
    ingredients: [
      {
        name: 'Bacillus mesentericus',
        strength: '1 Million',
        role: 'Inhibits growth of pathogenic bacteria',
      },
      {
        name: 'Clostridium butyricum',
        strength: '2 Million',
        role: 'Supports digestion and regularizes bowel movements',
      },
      {
        name: 'Streptococcus faecalis',
        strength: '30 Million',
        role: 'Stimulates enteric immunity and balances gut flora',
      },
      {
        name: 'Lactobacillus sporogenes',
        strength: '50 Million',
        role: 'Restores physiological intestinal flora',
      },
      {
        name: 'Saccharomyces boulardii',
        strength: '50 Million',
        role: 'Inhibits inflammatory cytokines, neutralises bacterial toxins, and enhances SCFA synthesis',
      },
    ],
    clinicalHighlights: [
      'Inhibits MAP kinase enzyme signaling in enteric mucosa',
      'Inhibits secretion of IL-8 and treats infectious diarrhoea',
      'Improves clinical symptoms in Irritable Bowel Syndrome (IBS)',
      'Normalises balanced microflora and boosts short-chain fatty acid (SCFA) synthesis',
    ],
    indications: [
      'Acute & Infectious Diarrhoea',
      'Gastroenteritis',
      'Irritable Bowel Syndrome (IBS)',
      'Antibiotic-Associated Dysbiosis',
    ],
    references: [
      'MMW Fortschr Med. 2014 Apr 17; 156 Suppl 1: 18-22',
      'Arq Gastroenterol. 2013; Vol 50 No. 4',
      'Rev Esp Enferm Dig. 2009; 101(8): 553-564',
    ],
    pageNumber: 3,
  },
  {
    id: 'acitalo',
    code: 'ACTL',
    brandName: 'Acitalo 5/10',
    genericSummary: 'Escitalopram 5 mg / 10 mg',
    dosageForm: 'Tablets',
    division: 'CNS & Psychiatry',
    rxRequired: true,
    packInfo: '5 mg & 10 mg Oral Tablets',
    tagline: 'Sooner and better relief in anxiety and depression.',
    summary:
      'Selective serotonin reuptake inhibitor (SSRI) delivering potent antidepressant efficacy with a non-sedative profile, supporting long-term relapse prevention and somatization relief.',
    ingredients: [
      {
        name: 'Escitalopram',
        strength: '5 mg / 10 mg',
        role: 'Potent selective antidepressant with non-sedative profile',
      },
    ],
    clinicalHighlights: [
      'Potent antidepressant with non-sedative day-time tolerability',
      'Effectively treats somatization linked with mood disorders',
      'Helps prevent relapse of depressive episodes during maintenance therapy',
    ],
    indications: [
      'Anxiety Disorder',
      'Major Depressive Disorder & Relapse Prevention',
      'Insomnia associated with anxiety',
      'Adjunctive care in Myoclonic Epilepsy',
    ],
    pageNumber: 4,
  },
  {
    id: 'acitalo-plus',
    code: 'ACTP',
    brandName: 'Acitalo Plus',
    genericSummary: 'Escitalopram 10 mg + Clonazepam 0.5 mg',
    dosageForm: 'Tablets',
    division: 'CNS & Psychiatry',
    rxRequired: true,
    packInfo: 'Fixed-Dose Oral Tablets',
    tagline: 'Dual-action relief when anxiety and depression co-exist.',
    summary:
      'Combines the sustained serotonergic antidepressant action of Escitalopram with the rapid anxiolytic stabilization of Clonazepam for panic, generalized anxiety, and comorbid depressive states.',
    ingredients: [
      {
        name: 'Escitalopram',
        strength: '10 mg',
        role: 'Potent yet safe SSRI for GAD, panic, social anxiety, and MDD',
      },
      {
        name: 'Clonazepam',
        strength: '0.5 mg',
        role: 'Rapid-acting benzodiazepine anxiolytic and anticonvulsant stabilizer',
      },
    ],
    clinicalHighlights: [
      'Effective across Generalized Anxiety Disorder (GAD), panic disorders, and social anxiety disorders',
      'Decreases frequency, amplitude, duration, and spread of discharge in myoclonic seizures',
      'Suppresses spike-and-wave discharge in absence seizures',
      'Effective in panic disorder with or without agoraphobia',
    ],
    indications: [
      'Major Depressive Disorder with Comorbid Anxiety',
      'Panic Anxiety (with or without agoraphobia)',
      'Long-Term Maintenance of GAD',
      'Myoclonic & Absence Seizures',
    ],
    pageNumber: 5,
  },
  {
    id: 'atizam',
    code: 'ATZM',
    brandName: 'Atizam 0.25/0.5',
    genericSummary: 'Etizolam 0.25 mg / 0.5 mg',
    dosageForm: 'Tablets',
    division: 'CNS & Psychiatry',
    rxRequired: true,
    packInfo: '0.25 mg & 0.5 mg Oral Tablets',
    tagline: 'Combined anxiolytic and antidepressant action with lower dependence potential.',
    summary:
      'Thienodiazepine anxiolytic offering superior symptom control over conventional benzodiazepines with reduced risk of dependence for generalized anxiety and sleep architecture restoration.',
    ingredients: [
      {
        name: 'Etizolam',
        strength: '0.25 mg / 0.5 mg',
        role: 'Combined anxiolytic and antidepressant action',
      },
    ],
    clinicalHighlights: [
      'Combined anxiolytic and antidepressant therapeutic effect',
      'Superior clinical outcomes compared with conventional anxiolytics',
      'Lesser chances of drug dependence during physician-guided regimens',
    ],
    indications: ['Generalized Anxiety Disorders', 'Insomnia'],
    dosage: 'Up to 3 mg daily in divided doses or as a single dose at night.',
    pageNumber: 6,
  },
  {
    id: 'atline',
    code: 'ATLN',
    brandName: 'Atline',
    genericSummary: 'Amitriptyline HCl 10 mg',
    dosageForm: 'Tablets',
    division: 'CNS & Psychiatry',
    rxRequired: true,
    packInfo: '10 mg Film-Coated Tablets',
    tagline: 'Restoring mood balance, sleep continuity, and neuropathic comfort.',
    summary:
      'Low-dose tricyclic antidepressant (TCA) calibrated to correct neurotransmitter imbalance regulating mood, normalize disturbed sleep patterns early in therapy, and relieve nerve pain.',
    ingredients: [
      {
        name: 'Amitriptyline Hydrochloride',
        strength: '10 mg',
        role: 'Tricyclic antidepressant correcting central monoamine imbalance',
      },
    ],
    clinicalHighlights: [
      'Corrects imbalance of central neurotransmitters involved in mood regulation',
      'Particularly effective for depression accompanied by sleep disturbance',
      'Improvement of sleep patterns is frequently the earliest clinical benefit',
      'Provides reliable relief from chronic neuropathic pain',
    ],
    indications: [
      'Depression with Sleep Disturbance',
      'Neuropathic & Nerve Pain',
      'Mood Stabilization',
    ],
    pageNumber: 7,
  },
  {
    id: 'atixide',
    code: 'ATXD',
    brandName: 'ATIXIDE',
    genericSummary: 'Amitriptyline 25 mg + Chlordiazepoxide 10 mg',
    dosageForm: 'Tablets',
    division: 'CNS & Psychiatry',
    rxRequired: true,
    packInfo: 'Standard Strength & ATIXIDE-H Half-Strength',
    tagline: 'The rapid-action anti-anxiety and mood restoration formula.',
    summary:
      'Synergistic dual formulation pairing Chlordiazepoxide for immediate relief of agitation and nervous tension with Amitriptyline for sustained antidepressant stabilization.',
    ingredients: [
      {
        name: 'Amitriptyline',
        strength: '25 mg',
        role: 'Effective tricyclic antidepressant',
      },
      {
        name: 'Chlordiazepoxide',
        strength: '10 mg',
        role: 'Effective rapid-action anxiolytic',
      },
    ],
    clinicalHighlights: [
      'Relieves feelings of guilt and worthlessness',
      'Reduces acute agitation, anxiety, and panic states',
      'Relieves anorexia, insomnia, and tension headache',
      'Helps mitigate suicidal ideation and improves overall mood & behavior',
    ],
    indications: [
      'Anxiety & Depression',
      'Bipolar Disorders (adjunctive)',
      'Hysterical & Panic States',
      'Alcohol Withdrawal Symptoms',
    ],
    extensions: [
      {
        name: 'ATIXIDE-H Tab.',
        composition: 'Amitriptyline 12.5 mg + Chlordiazepoxide 5 mg',
        form: 'Tablets',
      },
    ],
    pageNumber: 8,
  },
  {
    id: 'cinpas',
    code: 'CINP',
    brandName: 'Cinpas 25',
    genericSummary: 'Cinnarizine 25 mg',
    dosageForm: 'Tablets',
    division: 'Neurology & Migraine',
    rxRequired: false,
    packInfo: '25 mg Oral Tablets',
    tagline: 'Fast, targeted relief in vertigo, Ménière’s disease, and motion sickness.',
    summary:
      'Selective vestibular labyrinth suppressant and calcium-channel modulator that stabilizes inner-ear balance disturbances, tinnitus, and nausea associated with travel sickness.',
    ingredients: [
      {
        name: 'Cinnarizine',
        strength: '25 mg',
        role: 'Vestibular sedative & labyrinthine microcirculation enhancer',
      },
    ],
    clinicalHighlights: [
      'Provides fast relief from spinning, rocking, and vertigo symptoms',
      'Effectively controls clinical episodes of Ménière’s disease',
      'Prevents nausea and vomiting in motion and travel sickness',
    ],
    indications: [
      'Vertigo & Dizziness',
      'Tinnitus',
      'Ménière’s Disease',
      'Travel & Motion Sickness',
    ],
    dosage:
      '1 tablet 2 to 3 times daily. For travel sickness: 25 mg one hour before journey, repeated every 6 hours.',
    pageNumber: 9,
  },
  {
    id: 'tzepam',
    code: 'TXPM',
    brandName: 'Tzepam',
    genericSummary: 'Clonazepam 0.25 mg Mouth Dissolving',
    dosageForm: 'Mouth-Dissolving Tablets',
    division: 'Neurology & Migraine',
    rxRequired: true,
    packInfo: '0.25 mg Mouth-Dissolving Tablets',
    tagline: 'Fast mouth-dissolving Clonazepam for calming neural excitability.',
    summary:
      'Orally disintegrating Clonazepam 0.25 mg formulation designed for rapid patient acceptance without water, calming central nerve impulse transmission in panic, seizures, and movement disorders.',
    ingredients: [
      {
        name: 'Clonazepam (Mouth Dissolving)',
        strength: '0.25 mg',
        role: 'Central GABAergic modulator reducing neuronal hyperexcitability',
      },
    ],
    clinicalHighlights: [
      'Mouth-dissolving matrix enables rapid onset and effortless administration',
      'Calms central nervous system excitation to relieve tension and seizures',
      'Supports adjunctive management of tremor, restless legs, and neuropathic tension',
    ],
    indications: [
      'Epilepsy & Seizure Disorders',
      'Panic Disorder & Anxiety Disorders',
      'Mania',
      'Restless Legs Syndrome',
      'Parkinsonian tremor & pain management support',
    ],
    dosage:
      'Seizure Disorder: 0.5 mg three times daily (titrated up to 20 mg/day if needed). Anxiety Disorders: initiate with 0.25 mg twice daily (max 4 mg/day).',
    pageNumber: 10,
  },
  {
    id: 'migpas',
    code: 'MGPS',
    brandName: 'Migpas',
    genericSummary: 'Flunarizine 10 mg',
    dosageForm: 'Tablets',
    division: 'Neurology & Migraine',
    rxRequired: true,
    packInfo: '10 mg Oral Tablets',
    tagline: 'Prophylactic protection against chronic migraine and migraine with vertigo.',
    summary:
      'Selective calcium-entry blocker tailored for migraine prophylaxis, demonstrating strong efficacy in patients experiencing concurrent vestibular symptoms and chronic migraine.',
    ingredients: [
      {
        name: 'Flunarizine',
        strength: '10 mg',
        role: 'Selective calcium channel blocker for neurovascular stabilization',
      },
    ],
    clinicalHighlights: [
      'Effective in migraine patients presenting with prominent vestibular vertigo',
      'Demonstrates efficacy comparable or superior to topiramate in chronic migraine',
      'Delivers favourable long-term tolerability in migraine prophylaxis',
      'Offers distinct clinical advantages over beta-blockers in migraine prevention',
    ],
    indications: ['Chronic Migraine Prophylaxis', 'Migraine with Vertigo'],
    dosage: '1 to 2 tablets at bedtime.',
    pageNumber: 11,
  },
  {
    id: 'mg-beta-plus',
    code: 'MGB+',
    brandName: 'MG-Beta+',
    genericSummary: 'Propranolol (SR) 40 mg + Flunarizine 10 mg',
    dosageForm: 'Tablets',
    division: 'Neurology & Migraine',
    rxRequired: true,
    packInfo: 'SR Dual-Action Tablets · Also in MG-Beta 20 & MG-Beta-TR 40',
    tagline: 'Synergistic vascular and neuro-vestibular blockade against migraine.',
    summary:
      'Sustained-release Propranolol combined with Flunarizine delivers complementary cranial vasodilatory control and calcium-channel stabilization to reduce both frequency and intensity of migraine attacks.',
    ingredients: [
      {
        name: 'Propranolol (Sustained Release)',
        strength: '40 mg',
        role: 'Beta-adrenergic blockade stabilizing cranial vasculature',
      },
      {
        name: 'Flunarizine',
        strength: '10 mg',
        role: 'Synergistic vestibular and neuronal calcium-influx inhibitor',
      },
    ],
    clinicalHighlights: [
      'Reduces both frequency and severity of recurrent migraine episodes',
      'Synergistic dual action of Flunarizine and Propranolol',
      'Provides sustained vascular stabilization for migraine-associated vertigo',
    ],
    indications: ['Migraine-Associated Vertigo', 'Prophylaxis of Severe Migraine Headaches'],
    dosage: '1 tablet twice daily or as directed by the physician.',
    extensions: [
      {
        name: 'MG-Beta 20',
        composition: 'Propranolol 20 mg',
        form: 'Tablets',
      },
      {
        name: 'MG-Beta-TR 40',
        composition: 'Propranolol Time-Release 40 mg',
        form: 'Capsules',
      },
    ],
    pageNumber: 12,
  },
  {
    id: 'olpass',
    code: 'OLPS',
    brandName: 'Olpass-5/10',
    genericSummary: 'Olanzapine 5 mg / 10 mg Mouth Dissolving',
    dosageForm: 'Mouth-Dissolving Tablets',
    division: 'CNS & Psychiatry',
    rxRequired: true,
    packInfo: '5 mg & 10 mg Melt-in-Mouth Tablets',
    tagline: 'Melt-in-mouth Olanzapine supporting long-term adherence in schizophrenia.',
    summary:
      'Atypical antipsychotic formulated as a mouth-dissolving tablet to ensure reliable dosing compliance, robust antipsychotic efficacy, and reduced extrapyramidal side-effect burden.',
    ingredients: [
      {
        name: 'Olanzapine (Mouth Dissolving)',
        strength: '5 mg / 10 mg',
        role: 'Atypical antipsychotic with balanced D2/5-HT2A receptor modulation',
      },
    ],
    clinicalHighlights: [
      'Strong antipsychotic efficacy with fewer extrapyramidal side effects',
      'Established first-line atypical option for long-term schizophrenia maintenance',
      'Convenient once-daily dosing for both acute control and maintenance',
    ],
    indications: [
      'Schizophrenia',
      'Acute Mixed or Manic Episodes in Bipolar Disorder',
    ],
    dosage: 'Adult: 5–10 mg daily; 10 or 15 mg daily as monotherapy per clinical response.',
    pageNumber: 13,
  },
  {
    id: 'floracef-o',
    code: 'FLCO',
    brandName: 'Floracef-O',
    genericSummary: 'Cefixime 200 mg + Ofloxacin 200 mg',
    dosageForm: 'Tablets',
    division: 'Anti-Infectives',
    rxRequired: true,
    packInfo: 'Dual-Antibiotic Oral Tablets',
    tagline: 'Rational bactericidal combination for typhoid fever, PUO, and MDR infections.',
    summary:
      'Dual-mechanism antibacterial pairing a third-generation oral cephalosporin with a fluoroquinolone to ensure rapid fever defervescence and coverage against multidrug-resistant pathogens.',
    ingredients: [
      {
        name: 'Cefixime',
        strength: '200 mg',
        role: 'Active against MDR Salmonella typhi resistant to Ofloxacin',
      },
      {
        name: 'Ofloxacin',
        strength: '200 mg',
        role: 'Active against ESBL-producing Salmonella spp. and mixed pathogens',
      },
    ],
    clinicalHighlights: [
      'Synergistic bactericidal action ensures faster fever defervescence',
      'Covers both Ofloxacin-resistant MDR S. typhi and ESBL-producing Salmonella spp.',
      'Complete oral therapeutic solution for mixed bacterial infections and PUO',
    ],
    indications: [
      'Enteric / Typhoid Fever',
      'Pyrexia of Unknown Origin (PUO)',
      'MDR Mixed Bacterial Infections',
    ],
    pageNumber: 14,
  },
  {
    id: 'leamont',
    code: 'LEAT',
    brandName: 'Leamont',
    genericSummary: 'Levocetirizine 5 mg + Montelukast Sodium 10 mg',
    dosageForm: 'Tablets & Syrup',
    division: 'Respiratory & Allergy',
    rxRequired: true,
    packInfo: '10 × 10 Alu-Alu Tablets · Also 60 ml Syrup',
    tagline: 'Dual antihistamine and leukotriene blockade for allergic rhinitis with asthma.',
    summary:
      'Combines rapid-onset H1 receptor antagonism with anti-leukotriene bronchodilation to control upper and lower airway inflammation in allergic rhinitis, urticaria, and bronchial asthma.',
    ingredients: [
      {
        name: 'Levocetirizine Hydrochloride',
        strength: '5 mg',
        role: 'Rapid onset and sustained 24-hour antihistaminic relief',
      },
      {
        name: 'Montelukast Sodium',
        strength: '10 mg',
        role: 'Reduces leukotriene-mediated bronchoconstriction and airway oedema',
      },
    ],
    clinicalHighlights: [
      'Rapid onset with long duration of anti-allergic activity',
      'Targets both early-phase histamine symptoms and late-phase bronchoconstriction',
      'Protected in moisture-resistant Alu-Alu blister packaging',
    ],
    indications: [
      'Seasonal & Perennial Allergic Rhinitis',
      'Bronchial Asthma',
      'Chronic Idiopathic Urticaria',
    ],
    extensions: [
      {
        name: 'Leamont Syrup (60 ml)',
        composition: 'Levocetirizine 2.5 mg + Montelukast Sodium 4 mg',
        form: 'Pediatric Syrup',
      },
    ],
    pageNumber: 15,
  },
  {
    id: 'rezobal-dsr',
    code: 'RDSR',
    brandName: 'Rezobal-DSR',
    genericSummary: 'Rabeprazole 20 mg + Domperidone 30 mg SR',
    dosageForm: 'Capsules',
    division: 'Gastroenterology',
    rxRequired: true,
    packInfo: 'Sustained-Release Capsules',
    tagline: 'Rapid acid suppression with prokinetic relief for severe GERD and ulcers.',
    summary:
      'Pairs the fast proton-pump inhibition of Rabeprazole with sustained-release Domperidone to eliminate both daytime and nocturnal heartburn while preventing acid reflux.',
    ingredients: [
      {
        name: 'Rabeprazole Sodium',
        strength: '20 mg',
        role: 'Potent PPI producing faster gastric acid inhibition than omeprazole',
      },
      {
        name: 'Domperidone (Sustained Release)',
        strength: '30 mg',
        role: 'Prokinetic normalizing gastroesophageal motility and inhibiting reflux',
      },
    ],
    clinicalHighlights: [
      'Produces faster gastric acid inhibition compared with omeprazole',
      'Relieves both daytime and nighttime heartburn episodes',
      'Inhibits rising reflux and promotes mucosal ulcer healing',
    ],
    indications: [
      'Gastroesophageal Reflux Disease (G.E.R.D.)',
      'Heartburn & Acid Regurgitation',
      'Gastric & Duodenal Ulcers',
      'Functional Dyspepsia',
    ],
    references: [
      'Ther Clin Risk Manag. 2007 Jun; 3(3): 363-379',
      'Alimentary Pharmacol & Therap. 2004; Vol 20 (8): 899',
    ],
    pageNumber: 16,
  },
  {
    id: 'hexyflu',
    code: 'HXFL',
    brandName: 'HEXYFLU',
    genericSummary: 'Trifluoperazine 5 mg + Trihexyphenidyl HCl 2 mg',
    dosageForm: 'Tablets',
    division: 'CNS & Psychiatry',
    rxRequired: true,
    packInfo: '20 × 10 Tablets',
    tagline: 'Trusted gold-standard control for positive symptoms of psychosis with EPR protection.',
    summary:
      'Classic high-potency phenothiazine antipsychotic paired with an inbuilt central anticholinergic agent to control acute psychotic agitation while proactively preventing extrapyramidal symptoms.',
    ingredients: [
      {
        name: 'Trifluoperazine',
        strength: '5 mg',
        role: 'High-potency antipsychotic controlling positive psychotic symptoms',
      },
      {
        name: 'Trihexyphenidyl Hydrochloride',
        strength: '2 mg',
        role: 'Inbuilt anticholinergic protection against extrapyramidal response (EPR)',
      },
    ],
    clinicalHighlights: [
      'Calms acute aggression and psychomotor agitation in schizophrenia',
      'Effectively controls positive symptoms such as hallucinations and delusions',
      'Inbuilt Trihexyphenidyl minimizes extrapyramidal response (EPR)',
    ],
    indications: [
      'Positive Symptoms of Psychosis',
      'Acute & Chronic Schizophrenia',
      'Agitated Psychotic States',
    ],
    pageNumber: 17,
  },
  {
    id: 'amtronerve',
    code: 'ATNV',
    brandName: 'AMTRONERVE',
    genericSummary: 'Methylcobalamin 1500 mcg + ALA 100 mg + Folic Acid + B-Complex',
    dosageForm: 'Capsules & Injection',
    division: 'Neurology & Migraine',
    rxRequired: true,
    packInfo: '1 × 10 Alu-Alu Capsules · Also 1 × 2 ml Injection Dispo Pack',
    tagline: 'Comprehensive neurotrophic regeneration for diabetic and peripheral neuropathies.',
    summary:
      'High-potency active Methylcobalamin fortified with Alpha Lipoic Acid, Folic Acid, Vitamin B1, and Vitamin B6 to regenerate damaged myelin sheaths and restore motor and sensory nerve conduction.',
    ingredients: [
      {
        name: 'Methylcobalamin',
        strength: '1500 mcg',
        role: 'Active coenzyme B12 promoting neuronal regeneration and myelin synthesis',
      },
      {
        name: 'Folic Acid',
        strength: '1.5 mg',
        role: 'Supports nucleic acid synthesis and homocysteine regulation',
      },
      {
        name: 'Alpha Lipoic Acid',
        strength: '100 mg',
        role: 'Potent lipid- and water-soluble neuroprotective antioxidant',
      },
      {
        name: 'Vitamin B1 (Thiamine)',
        strength: '10 mg',
        role: 'Supports peripheral nerve energy metabolism',
      },
      {
        name: 'Vitamin B6 (Pyridoxine)',
        strength: '3 mg',
        role: 'Essential cofactor in neurotransmitter biosynthesis',
      },
    ],
    clinicalHighlights: [
      'Mecobalamin is the most bioavailable neurotrophic form of Vitamin B12',
      'Helps regenerate damaged neurons and nerve fibers',
      'Improves both motor and sensory nerve functions',
    ],
    indications: [
      'Diabetic Peripheral Neuropathy',
      'Peripheral Neuropathy',
      'Chronic Fatigue Syndrome',
      'Stroke & Parkinson’s Disease (supportive)',
      'Cardiovascular Disorders',
    ],
    dosage: '1–2 Capsules daily.',
    extensions: [
      {
        name: 'AMTRONERVE Injection (1 × 2 ml Ampoule)',
        composition: 'Methylcobalamin 1500 mcg + Vitamin B6 100 mg + Niacinamide 100 mg',
        form: 'IM / IV Dispo Pack',
      },
    ],
    pageNumber: 18,
  },
  {
    id: 'asetalin',
    code: 'ASET',
    brandName: 'ASETALIN',
    genericSummary: 'Sertraline 25 mg / 50 mg',
    dosageForm: 'Tablets',
    division: 'CNS & Psychiatry',
    rxRequired: true,
    packInfo: '25 mg & 50 mg Oral Tablets',
    tagline: 'Well-tolerated SSRI tailored for primary depression, panic, and medically comorbid patients.',
    summary:
      'Versatile selective serotonin reuptake inhibitor offering a clean cardiovascular and drug-interaction tolerability profile across primary depression, elderly dementia agitation, and pediatric mood disorders.',
    ingredients: [
      {
        name: 'Sertraline',
        strength: '25 mg / 50 mg',
        role: 'Well-tolerated SSRI with minimal anticholinergic and cardiac impact',
      },
    ],
    clinicalHighlights: [
      'Effective and well tolerated in the management of panic disorder',
      'Favourable tolerability profile suitable for comorbid medical conditions',
      'Reduces symptoms of agitation and psychosis in patients with dementia',
    ],
    indications: [
      'Primary Depression',
      'Depression in Parkinson’s Disease',
      'Depression in Children & Adolescents',
      'Dementia-Associated Agitation',
      'Dysthymic Disorder',
      'Alcohol Dependence Support',
    ],
    pageNumber: 19,
  },
  {
    id: 'acfenamol-sp',
    code: 'AMSP',
    brandName: 'ACFENAMOL-SP',
    genericSummary: 'Aceclofenac 100 mg + Paracetamol 325 mg + Serratiopeptidase 15 mg',
    dosageForm: 'Tablets',
    division: 'Pain & Orthopaedics',
    rxRequired: true,
    packInfo: 'Triple-Action Analgesic Tablets',
    tagline: 'Triple-action anti-inflammatory, analgesic, and anti-oedemic relief.',
    summary:
      'Combines selective COX-2-preferential Aceclofenac and fast-acting Paracetamol with proteolytic Serratiopeptidase to resolve acute pain, tissue swelling, and inflammatory exudates.',
    ingredients: [
      {
        name: 'Aceclofenac',
        strength: '100 mg',
        role: 'Strong, selective anti-inflammatory action in acute inflammation',
      },
      {
        name: 'Paracetamol',
        strength: '325 mg',
        role: 'Ensures rapid analgesia and synergistic pain relief with Aceclofenac',
      },
      {
        name: 'Serratiopeptidase',
        strength: '15 mg',
        role: 'Anti-inflammatory, anti-oedemic & fibrinolytic activity improving microcirculation',
      },
    ],
    clinicalHighlights: [
      'Selective anti-inflammatory action delivers rapid relief in acute musculoskeletal flares',
      'Serratiopeptidase reduces localized oedema and improves tissue microcirculation',
      'Synergistic analgesic profile across orthopaedic and trauma indications',
    ],
    indications: [
      'Low Back Pain',
      'Spondylitis',
      'Sports Injuries',
      'Post-Traumatic Oedema & Inflammation',
    ],
    pageNumber: 20,
  },
];
