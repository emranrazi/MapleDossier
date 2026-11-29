import React from 'react';
import { AlertTriangle, FileCheck2 } from 'lucide-react';
import { R10_PITFALLS } from '../data/cecDocuments';

const UPLOAD_SPECS = [
  { label: 'Max File Size Per Slot', value: '4 MB (≤ 4,096 KB)', detail: 'One file per upload slot; merge multi-page bundles into a single PDF.' },
  { label: 'Accepted Formats', value: 'PDF, JPEG, PNG', detail: 'Use PDF for all multi-page bundles; JPEG/PNG for Digital PR Photo.' },
  { label: 'Digital PR Photo Size', value: 'Min 420 × 540 px', detail: '60 KB–4 MB, plain white background, taken within last 6 months.' },
  { label: 'PDF Encryption', value: 'Unlocked / Unencrypted', detail: 'Remove passwords from bank statements, pay stubs, or CRA PDFs before merging.' },
  { label: 'Scan Quality', value: 'Colour · ≥ 300 DPI', detail: 'Original stamps, seals, and MRZ lines must be legible without glare or cropping.' },
  { label: 'Fees Upfront', value: 'Pay Processing + RPRF', detail: 'Paying Right of Permanent Residence Fee upfront prevents mid-stage delays.' },
];

export const PitfallsView: React.FC = () => {
  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="max-w-3xl space-y-2">
          <div className="text-xs text-slate-500">
            <span>IRCC Section R10 Completeness Check</span>
            <span aria-hidden="true"> · </span>
            <span>A11.2 Score Verification</span>
          </div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight text-balance">
            Top CEC Refusal Triggers &amp; Portal Upload Specs
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            When an e-APR fails the initial R10 completeness check, IRCC cancels the entire
            application and refunds the fees—requiring you to re-enter the pool from scratch. Verify
            every item below before submitting.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {R10_PITFALLS.map((pitfall) => (
          <article
            key={pitfall.id}
            className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-sm font-semibold text-slate-900 leading-snug">
                {pitfall.title}
              </h2>
              <span
                className={`inline-flex items-center gap-1 text-xs font-medium shrink-0 ${
                  pitfall.severity === 'Critical' ? 'text-rose-700' : 'text-amber-700'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{pitfall.severity}</span>
              </span>
            </div>

            <div className="text-xs text-slate-600 leading-relaxed">
              <span className="font-semibold text-slate-800">What triggers rejection: </span>
              {pitfall.trigger}
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 leading-relaxed">
              <span className="font-semibold text-slate-900">How to prevent it: </span>
              {pitfall.prevention}
            </div>
          </article>
        ))}
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <FileCheck2 className="w-4 h-4 text-slate-700" aria-hidden="true" />
          <h2 className="text-base font-semibold text-slate-900">
            IRCC Portal Technical File Specifications
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {UPLOAD_SPECS.map((spec) => (
            <div key={spec.label} className="p-4 border border-slate-200 rounded-lg bg-slate-50/50">
              <div className="text-xs text-slate-500">{spec.label}</div>
              <div className="text-sm font-mono font-semibold text-slate-900 mt-1">
                {spec.value}
              </div>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{spec.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
