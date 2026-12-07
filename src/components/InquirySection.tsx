import { AlertCircle, Check, CheckCircle2, Copy, Loader2, Plus, Send, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { COMPANY_INFO, PRODUCTS } from '../data/products';

const RAW_FORMSUBMIT_TARGET = import.meta.env.VITE_FORMSUBMIT_TARGET?.trim() || '';
const FORMSUBMIT_ENDPOINT = RAW_FORMSUBMIT_TARGET
  ? RAW_FORMSUBMIT_TARGET.startsWith('http')
    ? RAW_FORMSUBMIT_TARGET
    : `https://formsubmit.co/ajax/${RAW_FORMSUBMIT_TARGET}`
  : '';

interface InquirySectionProps {
  shortlistIds: string[];
  onToggleShortlist: (productId: string) => void;
  onClearShortlist: () => void;
}

type InquiryType =
  | 'Physician Sample Request'
  | 'Wholesale & Stockist Distribution'
  | 'Hospital / Institutional Supply'
  | 'Medical Information';

interface FormErrors {
  fullName?: string;
  organization?: string;
  email?: string;
  phone?: string;
  city?: string;
}

export function InquirySection({
  shortlistIds,
  onToggleShortlist,
  onClearShortlist,
}: InquirySectionProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>('Physician Sample Request');
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [quickAddId, setQuickAddId] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{
    referenceId: string;
    fullName: string;
    organization: string;
    city: string;
    inquiryType: InquiryType;
    productNames: string[];
  } | null>(null);

  const shortlistedProducts = PRODUCTS.filter((p) => shortlistIds.includes(p.id));
  const availableToAdd = PRODUCTS.filter((p) => !shortlistIds.includes(p.id));

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!organization.trim()) {
      nextErrors.organization = 'Clinic, hospital, or firm name is required.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{8,18}$/.test(phone.trim())) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!city.trim()) {
      nextErrors.city = 'City and state are required for regional routing.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    if (!FORMSUBMIT_ENDPOINT) {
      setSubmitError(
        'Inquiry delivery is not configured yet. Add VITE_FORMSUBMIT_TARGET to your environment or GitHub Repository Secrets.',
      );
      return;
    }

    const referenceId = `AMT-${Math.floor(100000 + Math.random() * 900000)}`;
    const productNames = shortlistedProducts.map((p) => `${p.brandName} (${p.code})`);

    setIsSubmitting(true);
    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[Amata Lifescience] ${inquiryType} — ${fullName.trim()} (${referenceId})`,
          _replyto: email.trim(),
          _template: 'table',
          _honey: '',
          'Reference ID': referenceId,
          'Inquiry Category': inquiryType,
          name: fullName.trim(),
          Organization: organization.trim(),
          email: email.trim(),
          Phone: phone.trim(),
          'City & State': city.trim(),
          'Formulations Included':
            productNames.length > 0 ? productNames.join(', ') : 'General Portfolio Inquiry',
          message: notes.trim() || 'No additional notes provided.',
        }),
      });

      const data = (await response.json()) as {
        success?: boolean | string;
        message?: string;
      };

      const isSuccess = data.success === true || data.success === 'true';
      if (!response.ok || !isSuccess) {
        throw new Error(data.message || 'Unable to send inquiry right now. Please try again.');
      }

      setSubmittedSummary({
        referenceId,
        fullName: fullName.trim(),
        organization: organization.trim(),
        city: city.trim(),
        inquiryType,
        productNames,
      });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Network error while sending inquiry. Please try again.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    const summaryText = [
      `Amata Lifescience Pvt. Ltd. — Inquiry Reference ${submittedSummary.referenceId}`,
      `Category: ${submittedSummary.inquiryType}`,
      `Contact: ${submittedSummary.fullName} | ${submittedSummary.organization} (${submittedSummary.city})`,
      `Formulations: ${
        submittedSummary.productNames.length > 0
          ? submittedSummary.productNames.join(', ')
          : 'General Portfolio Inquiry'
      }`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleReset = () => {
    setSubmittedSummary(null);
    setSubmitError(null);
    setCopiedSummary(false);
    setFullName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setCity('');
    setNotes('');
    setErrors({});
    onClearShortlist();
  };

  return (
    <section id="inquiry" className="bg-white py-16 dark:bg-[#081517] sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#0F4C5C] dark:text-teal-300">
              Medical & Distribution Desk
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Request Physician Samples or Trade Distribution
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Connect with {COMPANY_INFO.name} for clinical literature, physician sample packs,
              hospital rate contracts, or stockist distribution across India.
            </p>

            <dl className="mt-8 space-y-5 border-t border-slate-200 pt-6 text-sm dark:border-teal-900/50">
              <div>
                <dt className="font-semibold text-slate-900 dark:text-white">
                  Physician Samples & Monographs
                </dt>
                <dd className="mt-1 text-slate-600 dark:text-slate-300">
                  Request starter sample packs and clinical prescribing references for registered
                  medical practitioners.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900 dark:text-white">
                  Wholesale & Stockist Supply
                </dt>
                <dd className="mt-1 text-slate-600 dark:text-slate-300">
                  Regional distribution partnerships and institutional pricing across all six
                  therapeutic divisions.
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            {submittedSummary ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-8 dark:border-emerald-800/70 dark:bg-emerald-950/30">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      Inquiry Prepared for Dispatch
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      Thank you, <span className="font-semibold">{submittedSummary.fullName}</span>.
                      Your <span className="font-semibold">{submittedSummary.inquiryType}</span>{' '}
                      submission has been logged with reference{' '}
                      <span className="font-mono font-semibold text-emerald-800 dark:text-emerald-300">
                        {submittedSummary.referenceId}
                      </span>
                      {submittedSummary.productNames.length > 0
                        ? ` covering ${submittedSummary.productNames.join(', ')}.`
                        : '.'}
                    </p>
                    <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">
                      Our regional medical and trade desk responds to clinical and distributor
                      inquiries within one business day.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-teal-800 dark:bg-[#0D2226] dark:text-slate-100 dark:hover:bg-[#122D32] cursor-pointer"
                      >
                        {copiedSummary ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span>Reference Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Reference Summary</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-lg bg-[#0F4C5C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B3945] dark:bg-[#196E7E] dark:hover:bg-[#135663] cursor-pointer"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-slate-200 bg-[#F5F8F7] p-6 dark:border-teal-900/60 dark:bg-[#0D2226] sm:p-8"
              >
                <div>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Inquiry Category
                  </span>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {(
                      [
                        'Physician Sample Request',
                        'Wholesale & Stockist Distribution',
                        'Hospital / Institutional Supply',
                        'Medical Information',
                      ] as InquiryType[]
                    ).map((type) => {
                      const active = inquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setInquiryType(type)}
                          className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border-[#0F4C5C] bg-[#0F4C5C] text-white dark:border-[#196E7E] dark:bg-[#196E7E]'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-teal-900/60 dark:bg-[#081517] dark:text-slate-200 dark:hover:border-teal-700'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 border-y border-slate-200/80 py-5 dark:border-teal-900/50">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      Formulations Included in Inquiry ({shortlistedProducts.length})
                    </span>
                    {shortlistedProducts.length > 0 && (
                      <button
                        type="button"
                        onClick={onClearShortlist}
                        className="text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white cursor-pointer"
                      >
                        Clear All
                      </button>
                    )}
                  </div>

                  {shortlistedProducts.length > 0 ? (
                    <ul className="mt-3 divide-y divide-slate-200/80 rounded-lg border border-slate-200 bg-white dark:divide-teal-900/50 dark:border-teal-900/60 dark:bg-[#081517]">
                      {shortlistedProducts.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-slate-900 dark:text-white">
                              {item.brandName}
                            </p>
                            <p className="truncate text-slate-500 dark:text-slate-400">
                              {item.genericSummary}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onToggleShortlist(item.id)}
                            aria-label={`Remove ${item.brandName} from inquiry`}
                            className="rounded p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-teal-950 dark:hover:text-white cursor-pointer shrink-0"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                      Optional — add brands from the catalog above or attach one below.
                    </p>
                  )}

                  {availableToAdd.length > 0 && (
                    <div className="mt-3 flex items-center gap-2">
                      <label htmlFor="quick-add-product" className="sr-only">
                        Add a formulation to your inquiry
                      </label>
                      <select
                        id="quick-add-product"
                        value={quickAddId}
                        onChange={(e) => setQuickAddId(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0F4C5C] focus:outline-none dark:border-teal-800/80 dark:bg-[#081517] dark:text-slate-100"
                      >
                        <option value="">Attach a formulation (optional)...</option>
                        {availableToAdd.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.brandName} ({p.code}) — {p.division}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        disabled={!quickAddId}
                        onClick={() => {
                          if (quickAddId) {
                            onToggleShortlist(quickAddId);
                            setQuickAddId('');
                          }
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-teal-800 dark:bg-[#081517] dark:text-slate-100 dark:hover:bg-[#122D32] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="full-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Full Name / Dr. Name
                    </label>
                    <input
                      id="full-name"
                      type="text"
                      value={fullName}
                      aria-invalid={Boolean(errors.fullName)}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Dr. Rajesh Kulkarni"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C5C] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/20 dark:border-teal-800/80 dark:bg-[#081517] dark:text-white dark:placeholder:text-slate-500"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-700 dark:text-rose-400">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="organization"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Clinic / Hospital / Pharmacy Name
                    </label>
                    <input
                      id="organization"
                      type="text"
                      value={organization}
                      aria-invalid={Boolean(errors.organization)}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Sahyadri Specialty Clinic"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C5C] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/20 dark:border-teal-800/80 dark:bg-[#081517] dark:text-white dark:placeholder:text-slate-500"
                    />
                    {errors.organization && (
                      <p className="mt-1 text-xs text-rose-700 dark:text-rose-400">
                        {errors.organization}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      aria-invalid={Boolean(errors.email)}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="doctor@clinic.in"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C5C] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/20 dark:border-teal-800/80 dark:bg-[#081517] dark:text-white dark:placeholder:text-slate-500"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-700 dark:text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      aria-invalid={Boolean(errors.phone)}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98230 00000"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C5C] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/20 dark:border-teal-800/80 dark:bg-[#081517] dark:text-white dark:placeholder:text-slate-500"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-rose-700 dark:text-rose-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="city"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    City & State
                  </label>
                  <input
                    id="city"
                    type="text"
                    value={city}
                    aria-invalid={Boolean(errors.city)}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Pune, Maharashtra"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C5C] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/20 dark:border-teal-800/80 dark:bg-[#081517] dark:text-white dark:placeholder:text-slate-500"
                  />
                  {errors.city && (
                    <p className="mt-1 text-xs text-rose-700 dark:text-rose-400">{errors.city}</p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="notes"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Additional Notes or Quantity Details (Optional)
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Specify therapeutic specialty, required pack quantities, or clinical documentation needed."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C5C] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/20 dark:border-teal-800/80 dark:bg-[#081517] dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="mt-5 flex items-start gap-2.5 rounded-lg border border-rose-800/70 bg-rose-950/40 px-4 py-3 text-xs text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-teal-900/50">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Prescription products supplied strictly against valid medical/drug licenses.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#9A3412] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>Submit Inquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
