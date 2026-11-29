import React, { useState } from 'react';
import { AlertTriangle, Calendar, CheckCircle2, Clock } from 'lucide-react';
import { TIMELINE_PHASES } from '../data/cecDocuments';
import { evaluateDocumentValidity } from '../utils/checklistEngine';

interface TimelineValidityViewProps {
  crsScore: number;
}

export const TimelineValidityView: React.FC<TimelineValidityViewProps> = ({ crsScore }) => {
  const [targetSubmitDate, setTargetSubmitDate] = useState('2027-01-15');
  const [languageTestDate, setLanguageTestDate] = useState('2025-05-20');
  const [ecaIssueDate, setEcaIssueDate] = useState('2023-08-10');
  const [pccIssueDate, setPccIssueDate] = useState('2026-10-15');

  const langCheck = evaluateDocumentValidity(languageTestDate, 24, targetSubmitDate);
  const ecaCheck = evaluateDocumentValidity(ecaIssueDate, 60, targetSubmitDate);
  const pccCheck = evaluateDocumentValidity(pccIssueDate, 6, targetSubmitDate);

  const renderValidityBadge = (status: ReturnType<typeof evaluateDocumentValidity>['status']) => {
    if (status === 'valid') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Valid at Submit</span>
        </span>
      );
    }
    if (status === 'expiring_soon') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700">
          <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Tight Buffer (&le; 45 days)</span>
        </span>
      );
    }
    if (status === 'expired') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-700">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Expired Before Submit</span>
        </span>
      );
    }
    return <span className="text-xs text-slate-500">Enter dates</span>;
  };

  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="max-w-3xl space-y-2 mb-6">
          <div className="text-xs text-slate-500">
            <span>CEC Sequencing & Expiry Guardrails</span>
            <span aria-hidden="true"> · </span>
            <span className="font-mono tabular-nums">CRS {crsScore}</span>
          </div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight text-balance">
            Pre-ITA Lead-Time & Document Validity Planner
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Once your ITA arrives, IRCC gives you exactly 60 calendar days to submit your e-APR.
            Crucially, language tests, ECAs, and current-country police certificates must still be
            valid on the exact day you submit—not just the day you receive the ITA.
          </p>
        </div>

        {/* Interactive Validity Calculator */}
        <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/70 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-600" aria-hidden="true" />
                <span>Document Validity Guardrail Check</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Verify whether your existing test scores, ECA, and PCC will still be valid on your
                projected e-APR submission date.
              </p>
            </div>
            <div className="shrink-0">
              <label
                htmlFor="target-submit-date"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                Projected e-APR Submission Date
              </label>
              <input
                id="target-submit-date"
                type="date"
                value={targetSubmitDate}
                onChange={(e) => setTargetSubmitDate(e.target.value)}
                className="px-3 py-1.5 text-sm font-mono bg-white border border-slate-300 rounded-lg text-slate-900 focus:border-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Language Test */}
            <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <label
                    htmlFor="lang-issue-date"
                    className="block text-xs font-semibold text-slate-900"
                  >
                    Language Test Date
                  </label>
                  <span className="text-[11px] text-slate-500">Valid 24 months</span>
                </div>
                {renderValidityBadge(langCheck.status)}
              </div>
              <input
                id="lang-issue-date"
                type="date"
                value={languageTestDate}
                onChange={(e) => setLanguageTestDate(e.target.value)}
                className="w-full px-3 py-1.5 text-sm font-mono bg-slate-50 border border-slate-200 rounded-md text-slate-900 focus:bg-white focus:border-slate-400 focus:outline-none"
              />
              <p className="text-xs text-slate-600 leading-relaxed font-mono">
                {langCheck.message}
              </p>
            </div>

            {/* ECA */}
            <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <label
                    htmlFor="eca-issue-date"
                    className="block text-xs font-semibold text-slate-900"
                  >
                    ECA Report Issue Date
                  </label>
                  <span className="text-[11px] text-slate-500">Valid 5 years (60 months)</span>
                </div>
                {renderValidityBadge(ecaCheck.status)}
              </div>
              <input
                id="eca-issue-date"
                type="date"
                value={ecaIssueDate}
                onChange={(e) => setEcaIssueDate(e.target.value)}
                className="w-full px-3 py-1.5 text-sm font-mono bg-slate-50 border border-slate-200 rounded-md text-slate-900 focus:bg-white focus:border-slate-400 focus:outline-none"
              />
              <p className="text-xs text-slate-600 leading-relaxed font-mono">
                {ecaCheck.message}
              </p>
            </div>

            {/* Current Country PCC */}
            <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <label
                    htmlFor="pcc-issue-date"
                    className="block text-xs font-semibold text-slate-900"
                  >
                    Current-Country PCC Date
                  </label>
                  <span className="text-[11px] text-slate-500">
                    Valid 6 months (if outside Canada)
                  </span>
                </div>
                {renderValidityBadge(pccCheck.status)}
              </div>
              <input
                id="pcc-issue-date"
                type="date"
                value={pccIssueDate}
                onChange={(e) => setPccIssueDate(e.target.value)}
                className="w-full px-3 py-1.5 text-sm font-mono bg-slate-50 border border-slate-200 rounded-md text-slate-900 focus:bg-white focus:border-slate-400 focus:outline-none"
              />
              <p className="text-xs text-slate-600 leading-relaxed font-mono">
                {pccCheck.message}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Phase Roadmap */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {TIMELINE_PHASES.map((phase) => (
          <article
            key={phase.id}
            className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono text-slate-500">{phase.windowLabel}</span>
                <span
                  className={`font-medium ${
                    phase.urgency === 'Action Now'
                      ? 'text-rose-700'
                      : phase.urgency === 'Verify Early'
                        ? 'text-amber-700'
                        : 'text-slate-700'
                  }`}
                >
                  {phase.urgency}
                </span>
              </div>

              <h3 className="text-base font-semibold text-slate-900 leading-snug">
                {phase.phase}
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed">{phase.description}</p>

              <ul className="space-y-2.5 pt-2 border-t border-slate-100">
                {phase.actions.map((act, idx) => (
                  <li key={idx} className="text-xs text-slate-700 leading-relaxed flex gap-2">
                    <span className="font-mono text-slate-400 shrink-0">0{idx + 1}.</span>
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};
