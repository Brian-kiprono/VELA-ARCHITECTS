import React, { useCallback, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useRouter } from '../utils/router';
import { sanitizeTextInput } from '../utils/security';

const PROJECT_TYPES = [
  'Cultural & Civic',
  'Private Residence',
  'Interior Architecture',
  'Hospitality & Resort',
  'Commercial & Mixed-Use',
  'Urban Masterplanning',
  'Spatial Pavilion / Installation',
] as const;

const BUDGET_RANGES = [
  'Undisclosed',
  'Under $1M',
  '$1M – $5M',
  '$5M – $25M',
  '$25M – $100M',
  '$100M+',
] as const;

interface SubmissionSuccess {
  referenceId: string;
  receivedAt: string;
  projectType: string;
  location: string;
}

export const ContactPage: React.FC = () => {
  const { navigate } = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState<string>(BUDGET_RANGES[0]);
  const [description, setDescription] = useState('');
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [challengeToken, setChallengeToken] = useState<string | null>(null);
  const [backendAvailable, setBackendAvailable] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<SubmissionSuccess | null>(null);

  const fetchChallenge = useCallback(async () => {
    try {
      const res = await fetch('/api/enquiries/challenge', {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) {
        setBackendAvailable(false);
        return;
      }
      const data = await res.json();
      if (data?.ok && typeof data.token === 'string') {
        setChallengeToken(data.token);
        setBackendAvailable(true);
      } else {
        setBackendAvailable(false);
      }
    } catch {
      setBackendAvailable(false);
    }
  }, []);

  useEffect(() => {
    fetchChallenge();
  }, [fetchChallenge]);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Enquiry: ${projectType} (${location || 'TBD'})`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Company: ${company || 'Individual'}`,
        `Project Type: ${projectType}`,
        `Location: ${location}`,
        `Estimated Budget: ${budget}`,
        '',
        'Architectural Brief:',
        description,
        additionalDetails ? `\nAdditional Notes:\n${additionalDetails}` : '',
      ].join('\n')
    );
    return `mailto:${BRAND_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (location.trim().length < 2) {
      setErrorMsg('Please specify the site city or country.');
      return;
    }
    if (description.trim().length < 20) {
      setErrorMsg('Please provide a project overview of at least 20 characters.');
      return;
    }
    if (!consent) {
      setErrorMsg('Please confirm the privacy & submission acknowledgement.');
      return;
    }

    if (!backendAvailable || !challengeToken) {
      setErrorMsg(
        'Direct API submission is unavailable on this static host. Use the direct email brief button below to compose your enquiry.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          projectType,
          location: location.trim(),
          budget,
          description: description.trim(),
          additionalDetails: additionalDetails.trim(),
          consent,
          website_url: honeypot,
          challengeToken,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) {
        setErrorMsg(
          data?.error || 'Unable to verify and submit enquiry. Please refresh and try again.'
        );
        fetchChallenge();
        return;
      }

      setSuccessInfo({
        referenceId: data.referenceId,
        receivedAt: data.receivedAt,
        projectType: data.projectType,
        location: data.location,
      });
    } catch {
      setBackendAvailable(false);
      setErrorMsg(
        'Network submission could not reach the verification server. Use the email brief option below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setCompany('');
    setLocation('');
    setDescription('');
    setAdditionalDetails('');
    setConsent(false);
    setSuccessInfo(null);
    setErrorMsg(null);
    fetchChallenge();
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-14 lg:py-20">
      <header className="max-w-3xl space-y-4 pb-12 border-b border-[rgba(20,20,19,0.12)]">
        <p className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
          Commission Enquiries
        </p>
        <h1 className="font-display text-[clamp(2.4rem,5vw,4.25rem)] leading-[1.04] font-normal text-[#141413]">
          Initiate a Dialogue
        </h1>
        <p className="text-base text-[#5C5953] leading-relaxed">
          Share site context, typology, and project ambitions. Every submission is validated with
          single-use cryptographic anti-spam tokens and strict origin checks.
        </p>
      </header>

      <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Studio Contact Directory */}
        <aside className="lg:col-span-4 space-y-10">
          <div className="space-y-4">
            <h2 className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
              Direct Channels
            </h2>
            <div className="space-y-2 text-sm">
              <p>
                <span className="text-[#5C5953] block text-xs">General &amp; Commissions</span>
                <a href={`mailto:${BRAND_CONFIG.email}`} className="font-medium text-[#1C3D6E] hover:underline">
                  {BRAND_CONFIG.email}
                </a>
              </p>
              <p>
                <span className="text-[#5C5953] block text-xs">Press &amp; Exhibitions</span>
                <a href={`mailto:${BRAND_CONFIG.pressEmail}`} className="font-medium text-[#141413] hover:underline">
                  {BRAND_CONFIG.pressEmail}
                </a>
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <h2 className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
              Demonstration Studios
            </h2>
            <div className="space-y-6">
              {BRAND_CONFIG.locations.map((loc) => (
                <div
                  key={loc.city}
                  className="border-b border-[rgba(20,20,19,0.1)] pb-4 space-y-1"
                >
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-display text-2xl text-[#141413]">{loc.city}</h3>
                    <span className="font-mono-tech text-[11px] text-[#5C5953]">
                      {loc.coordinates}
                    </span>
                  </div>
                  <p className="text-xs text-[#5C5953]">{loc.address}</p>
                  <p className="font-mono-tech text-xs text-[#141413]">{loc.telephone}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#EAE6DD]/75 p-5 border border-[rgba(20,20,19,0.1)] space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#141413]">
              <ShieldCheck className="w-4 h-4 text-[#1C3D6E]" aria-hidden="true" />
              Verified Submission Security
            </div>
            <p className="text-xs text-[#5C5953] leading-relaxed">
              Protected by single-use HMAC challenge verification, strict schema sanitization, and
              zero third-party tracking scripts.{' '}
              <a
                href="/security-privacy"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/security-privacy');
                }}
                className="text-[#1C3D6E] underline"
              >
                Read security architecture
              </a>
              .
            </p>
          </div>
        </aside>

        {/* Project Enquiry Form */}
        <div className="lg:col-span-8">
          {successInfo ? (
            <div className="bg-[#FDFCF9] border border-[rgba(20,20,19,0.14)] p-8 sm:p-12 space-y-6">
              <div className="flex items-center gap-3 text-[#1C3D6E]">
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.14em] uppercase">
                  Enquiry Verified &amp; Logged
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-[#141413]">
                Thank you for your architectural brief.
              </h2>
              <p className="text-sm text-[#5C5953] leading-relaxed max-w-xl">
                Your submission passed server-side cryptographic validation and has been assigned a
                confidential reference identifier below.
              </p>
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-[rgba(20,20,19,0.12)] py-5 text-xs">
                <div>
                  <dt className="text-[#5C5953]">Reference ID</dt>
                  <dd className="font-mono-tech text-sm font-medium text-[#141413] mt-1">
                    {successInfo.referenceId}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#5C5953]">Typology</dt>
                  <dd className="text-sm font-medium text-[#141413] mt-1">
                    {successInfo.projectType}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#5C5953]">Site Location</dt>
                  <dd className="text-sm font-medium text-[#141413] mt-1">
                    {successInfo.location}
                  </dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-3 text-sm font-medium bg-[#141413] text-[#F6F4EF] hover:bg-[#1C3D6E] transition-colors"
              >
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#FDFCF9] border border-[rgba(20,20,19,0.14)] p-6 sm:p-10 space-y-6"
            >
              {/* Honeypot trap hidden from human users */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="website_url">Leave this field empty</label>
                <input
                  id="website_url"
                  name="website_url"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-4 bg-[#141413] text-[#F6F4EF] text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <span>{errorMsg}</span>
                  {!backendAvailable && (
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#D4C5A9] text-[#141413] shrink-0"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      Compose Email Brief
                    </a>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="enq-name" className="block text-xs font-medium text-[#141413] mb-2">
                    Full Name <span className="text-[#1C3D6E]">*</span>
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(sanitizeTextInput(e.target.value, 100))}
                    placeholder="Elena Rostova"
                    className="w-full h-11 px-3.5 bg-[#F6F4EF] border border-[rgba(20,20,19,0.18)] text-sm text-[#141413]"
                  />
                </div>

                <div>
                  <label htmlFor="enq-email" className="block text-xs font-medium text-[#141413] mb-2">
                    Email Address <span className="text-[#1C3D6E]">*</span>
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(sanitizeTextInput(e.target.value, 160))}
                    placeholder="name@organization.com"
                    className="w-full h-11 px-3.5 bg-[#F6F4EF] border border-[rgba(20,20,19,0.18)] text-sm text-[#141413]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="enq-company" className="block text-xs font-medium text-[#141413] mb-2">
                    Company / Institution
                  </label>
                  <input
                    id="enq-company"
                    type="text"
                    maxLength={120}
                    value={company}
                    onChange={(e) => setCompany(sanitizeTextInput(e.target.value, 120))}
                    placeholder="Optional organization name"
                    className="w-full h-11 px-3.5 bg-[#F6F4EF] border border-[rgba(20,20,19,0.18)] text-sm text-[#141413]"
                  />
                </div>

                <div>
                  <label htmlFor="enq-type" className="block text-xs font-medium text-[#141413] mb-2">
                    Project Typology <span className="text-[#1C3D6E]">*</span>
                  </label>
                  <select
                    id="enq-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#F6F4EF] border border-[rgba(20,20,19,0.18)] text-sm text-[#141413]"
                  >
                    {PROJECT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="enq-location" className="block text-xs font-medium text-[#141413] mb-2">
                    Site Location <span className="text-[#1C3D6E]">*</span>
                  </label>
                  <input
                    id="enq-location"
                    type="text"
                    required
                    maxLength={120}
                    value={location}
                    onChange={(e) => setLocation(sanitizeTextInput(e.target.value, 120))}
                    placeholder="City, Country"
                    className="w-full h-11 px-3.5 bg-[#F6F4EF] border border-[rgba(20,20,19,0.18)] text-sm text-[#141413]"
                  />
                </div>

                <div>
                  <label htmlFor="enq-budget" className="block text-xs font-medium text-[#141413] mb-2">
                    Estimated Construction Budget (Optional)
                  </label>
                  <select
                    id="enq-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#F6F4EF] border border-[rgba(20,20,19,0.18)] text-sm text-[#141413]"
                  >
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="enq-desc" className="block text-xs font-medium text-[#141413] mb-2">
                  Project Brief &amp; Spatial Objectives <span className="text-[#1C3D6E]">*</span>
                </label>
                <textarea
                  id="enq-desc"
                  rows={5}
                  required
                  maxLength={2000}
                  value={description}
                  onChange={(e) => setDescription(sanitizeTextInput(e.target.value, 2000))}
                  placeholder="Describe site dimensions, architectural ambitions, program requirements, and target schedule..."
                  className="w-full p-3.5 bg-[#F6F4EF] border border-[rgba(20,20,19,0.18)] text-sm text-[#141413]"
                />
                <span className="mt-1 block text-right font-mono-tech text-[11px] text-[#5C5953]">
                  {description.length} / 2000
                </span>
              </div>

              <div>
                <label htmlFor="enq-extra" className="block text-xs font-medium text-[#141413] mb-2">
                  Additional Details (Optional)
                </label>
                <textarea
                  id="enq-extra"
                  rows={3}
                  maxLength={1000}
                  value={additionalDetails}
                  onChange={(e) => setAdditionalDetails(sanitizeTextInput(e.target.value, 1000))}
                  placeholder="Consultants, heritage constraints, or sustainability certifications..."
                  className="w-full p-3.5 bg-[#F6F4EF] border border-[rgba(20,20,19,0.18)] text-sm text-[#141413]"
                />
              </div>

              <div className="flex items-start gap-3 pt-2">
                <input
                  id="enq-consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#1C3D6E]"
                />
                <label htmlFor="enq-consent" className="text-xs text-[#5C5953] leading-relaxed">
                  I acknowledge that this demonstration form transmits sanitized project parameters
                  solely for enquiry verification and stores no advertising or tracking cookies.
                </label>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#141413] text-[#F6F4EF] hover:bg-[#1C3D6E] disabled:opacity-60 transition-colors"
                >
                  {submitting ? 'Verifying & Submitting...' : 'Submit Commission Enquiry'}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={buildMailtoHref()}
                  className="text-xs font-medium text-[#5C5953] hover:text-[#141413] underline"
                >
                  Or open in default email client
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
