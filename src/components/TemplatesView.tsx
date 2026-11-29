import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  generateCecFundsLoeText,
  generateReferenceLetterText,
} from '../utils/checklistEngine';

interface TemplatesViewProps {
  crsScore: number;
}

export const TemplatesView: React.FC<TemplatesViewProps> = ({ crsScore }) => {
  const [activeTab, setActiveTab] = useState<'reference' | 'pof-loe'>('reference');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [refForm, setRefForm] = useState({
    applicantName: 'Applicant Full Name',
    jobTitle: 'Software Developer',
    nocCode: '21232',
    companyName: 'Maple Tech Corp.',
    startDate: '2024-06-01',
    endDate: 'Present',
    hoursPerWeek: '40',
    annualSalary: '$95,000 CAD',
    duties:
      'Design, build, and maintain production web applications and backend APIs\nCollaborate with product and QA engineers during sprint planning and code reviews\nWrite automated unit and integration tests and resolve production defects\nDocument system architecture and deployment procedures for engineering teams',
    signerName: 'Alex Rivera',
    signerTitle: 'Director of Engineering',
  });

  const [loeForm, setLoeForm] = useState({
    applicantName: 'Applicant Full Name',
    eeProfileNumber: 'E00XXXXXXX',
    currentEmployer: 'Maple Tech Corp.',
  });

  const refLetterText = generateReferenceLetterText(refForm);
  const loeText = generateCecFundsLoeText({ ...loeForm, crsScore });

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs text-slate-500">
              <span>IRCC-Ready Drafts</span>
              <span aria-hidden="true"> · </span>
              <span>Canadian Experience Class (CEC)</span>
            </div>
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
              Employment Reference Letter &amp; CEC LOE Builder
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Customize these templates before approaching your HR department or preparing your
              Proof of Funds exemption upload.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('reference')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                activeTab === 'reference'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Reference Letter
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('pof-loe')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                activeTab === 'pof-loe'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              CEC Funds Exemption LOE
            </button>
          </div>
        </div>
      </section>

      {activeTab === 'reference' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Employer Letter Parameters
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="ref-name" className="block text-xs font-medium text-slate-700 mb-1">
                  Applicant Full Name
                </label>
                <input
                  id="ref-name"
                  type="text"
                  value={refForm.applicantName}
                  onChange={(e) => setRefForm({ ...refForm, applicantName: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:border-slate-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ref-company" className="block text-xs font-medium text-slate-700 mb-1">
                  Company Name
                </label>
                <input
                  id="ref-company"
                  type="text"
                  value={refForm.companyName}
                  onChange={(e) => setRefForm({ ...refForm, companyName: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:border-slate-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ref-title" className="block text-xs font-medium text-slate-700 mb-1">
                  Job Title
                </label>
                <input
                  id="ref-title"
                  type="text"
                  value={refForm.jobTitle}
                  onChange={(e) => setRefForm({ ...refForm, jobTitle: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:border-slate-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ref-noc" className="block text-xs font-medium text-slate-700 mb-1">
                  NOC 2021 TEER Code
                </label>
                <input
                  id="ref-noc"
                  type="text"
                  value={refForm.nocCode}
                  onChange={(e) => setRefForm({ ...refForm, nocCode: e.target.value })}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:border-slate-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ref-start" className="block text-xs font-medium text-slate-700 mb-1">
                  Start Date
                </label>
                <input
                  id="ref-start"
                  type="text"
                  value={refForm.startDate}
                  onChange={(e) => setRefForm({ ...refForm, startDate: e.target.value })}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:border-slate-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ref-end" className="block text-xs font-medium text-slate-700 mb-1">
                  End Date (or Present)
                </label>
                <input
                  id="ref-end"
                  type="text"
                  value={refForm.endDate}
                  onChange={(e) => setRefForm({ ...refForm, endDate: e.target.value })}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:border-slate-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ref-hours" className="block text-xs font-medium text-slate-700 mb-1">
                  Hours per Week
                </label>
                <input
                  id="ref-hours"
                  type="text"
                  value={refForm.hoursPerWeek}
                  onChange={(e) => setRefForm({ ...refForm, hoursPerWeek: e.target.value })}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:border-slate-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ref-salary" className="block text-xs font-medium text-slate-700 mb-1">
                  Annual Salary
                </label>
                <input
                  id="ref-salary"
                  type="text"
                  value={refForm.annualSalary}
                  onChange={(e) => setRefForm({ ...refForm, annualSalary: e.target.value })}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:border-slate-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ref-signer" className="block text-xs font-medium text-slate-700 mb-1">
                  Signer Name
                </label>
                <input
                  id="ref-signer"
                  type="text"
                  value={refForm.signerName}
                  onChange={(e) => setRefForm({ ...refForm, signerName: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:border-slate-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ref-signer-title" className="block text-xs font-medium text-slate-700 mb-1">
                  Signer Title
                </label>
                <input
                  id="ref-signer-title"
                  type="text"
                  value={refForm.signerTitle}
                  onChange={(e) => setRefForm({ ...refForm, signerTitle: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:border-slate-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="ref-duties" className="block text-xs font-medium text-slate-700 mb-1">
                Main Duties (one per line, written in your own words)
              </label>
              <textarea
                id="ref-duties"
                rows={5}
                value={refForm.duties}
                onChange={(e) => setRefForm({ ...refForm, duties: e.target.value })}
                className="w-full px-3 py-2 text-xs leading-relaxed border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:border-slate-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-sm font-semibold text-slate-900">Letter Preview</h2>
              <button
                type="button"
                onClick={() => handleCopy(refLetterText, 'ref')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                {copiedId === 'ref' ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Letter</span>
                  </>
                )}
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-mono text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-4 leading-relaxed overflow-x-auto">
              {refLetterText}
            </pre>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h2 className="text-sm font-semibold text-slate-900">
              CEC Proof of Funds Exemption Parameters
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Upload this 1-page signed PDF into the mandatory &ldquo;Proof of Means of Financial
              Support&rdquo; slot in your post-ITA portal so IRCC clearly sees your CEC exemption.
            </p>

            <div className="space-y-3.5">
              <div>
                <label htmlFor="loe-name" className="block text-xs font-medium text-slate-700 mb-1">
                  Applicant Full Name
                </label>
                <input
                  id="loe-name"
                  type="text"
                  value={loeForm.applicantName}
                  onChange={(e) => setLoeForm({ ...loeForm, applicantName: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:border-slate-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="loe-profile" className="block text-xs font-medium text-slate-700 mb-1">
                  Express Entry Profile Number
                </label>
                <input
                  id="loe-profile"
                  type="text"
                  value={loeForm.eeProfileNumber}
                  onChange={(e) => setLoeForm({ ...loeForm, eeProfileNumber: e.target.value })}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:border-slate-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="loe-employer" className="block text-xs font-medium text-slate-700 mb-1">
                  Current Canadian Employer (optional)
                </label>
                <input
                  id="loe-employer"
                  type="text"
                  value={loeForm.currentEmployer}
                  onChange={(e) => setLoeForm({ ...loeForm, currentEmployer: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:border-slate-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-sm font-semibold text-slate-900">LOE Preview</h2>
              <button
                type="button"
                onClick={() => handleCopy(loeText, 'loe')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                {copiedId === 'loe' ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy LOE</span>
                  </>
                )}
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-mono text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-4 leading-relaxed overflow-x-auto">
              {loeText}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
