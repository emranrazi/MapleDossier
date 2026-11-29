import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CircleDashed,
  Clock,
  FileText,
  Search,
  X,
} from 'lucide-react';
import {
  ChecklistFilter,
  DocumentCategory,
  DocumentProgress,
  DocumentRequirement,
  DocumentStatus,
  ProfileScope,
  ProgressMap,
} from '../types/dossier';
import {
  ReadinessMetrics,
  getDefaultProgress,
  getDocStatus,
} from '../utils/checklistEngine';

interface ChecklistWorkspaceProps {
  scope: ProfileScope;
  onUpdateScope: (patch: Partial<ProfileScope>) => void;
  applicableDocs: DocumentRequirement[];
  filteredDocs: DocumentRequirement[];
  progressMap: ProgressMap;
  metrics: ReadinessMetrics;
  selectedDocId: string;
  onSelectDoc: (id: string) => void;
  filter: ChecklistFilter;
  onFilterChange: (filter: ChecklistFilter) => void;
  categoryFilter: DocumentCategory | 'All';
  onCategoryChange: (category: DocumentCategory | 'All') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onStatusChange: (docId: string, status: DocumentStatus) => void;
  onToggleCriterion: (doc: DocumentRequirement, criterionId: string) => void;
  onNotesChange: (docId: string, notes: string) => void;
  isMobileDrawerOpen: boolean;
  onCloseMobileDrawer: () => void;
}

const CATEGORIES: Array<DocumentCategory | 'All'> = [
  'All',
  'Identity & Status',
  'Work Experience',
  'Language & Education',
  'Police & Medical',
  'Financial & Explanations',
  'Family & Ties',
];

const SCOPE_TOGGLES: Array<{
  key: keyof Omit<ProfileScope, 'crsScore'>;
  label: string;
  hint: string;
}> = [
  { key: 'hasForeignEducation', label: 'Foreign Education (ECA)', hint: 'Degree outside Canada' },
  { key: 'hasForeignWork', label: 'Foreign Work Claimed', hint: 'Non-Canadian CRS work' },
  { key: 'hasSpouse', label: 'Spouse / Partner', hint: 'Married or common-law' },
  { key: 'hasCanadianSibling', label: 'Canadian Sibling', hint: '+15 CRS points' },
  { key: 'hasNameVariation', label: 'Name Variations', hint: 'Spelling / middle name' },
  { key: 'hasNonEnglishDocs', label: 'Non-EN/FR Docs', hint: 'Needs translation' },
];

const FILTER_TABS: Array<{ id: ChecklistFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'critical', label: 'Critical Lead-Time' },
  { id: 'not_started', label: 'Not Started' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'ready', label: 'Ready' },
];

function StatusLabel({ status }: { status: DocumentStatus }) {
  if (status === 'ready') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 whitespace-nowrap">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Ready</span>
      </span>
    );
  }
  if (status === 'in_progress') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 whitespace-nowrap">
        <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>In Progress</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 whitespace-nowrap">
      <CircleDashed className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>Not Started</span>
    </span>
  );
}

export const ChecklistWorkspace: React.FC<ChecklistWorkspaceProps> = ({
  scope,
  onUpdateScope,
  applicableDocs,
  filteredDocs,
  progressMap,
  metrics,
  selectedDocId,
  onSelectDoc,
  filter,
  onFilterChange,
  categoryFilter,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onStatusChange,
  onToggleCriterion,
  onNotesChange,
  isMobileDrawerOpen,
  onCloseMobileDrawer,
}) => {
  const activeDoc =
    applicableDocs.find((d) => d.id === selectedDocId) ?? applicableDocs[0] ?? null;

  const activeProgress: DocumentProgress | null = activeDoc
    ? progressMap[activeDoc.id] ?? getDefaultProgress(activeDoc)
    : null;

  const renderInspector = (doc: DocumentRequirement, progress: DocumentProgress) => (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="p-5 border-b border-slate-200 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-1.5">
            <span>{doc.category}</span>
            <span aria-hidden="true">·</span>
            <span>{doc.timing}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{doc.leadTimeLabel}</span>
          </div>
          <h2 className="text-lg font-semibold text-slate-900 leading-snug">{doc.title}</h2>
        </div>
        {isMobileDrawerOpen && (
          <button
            type="button"
            onClick={onCloseMobileDrawer}
            aria-label="Close document details"
            className="lg:hidden p-2 text-slate-500 hover:text-slate-900 rounded-md border border-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="p-5 space-y-5 overflow-y-auto flex-1">
        <div>
          <span className="block text-xs font-medium text-slate-600 mb-2">
            Preparation Status
          </span>
          <div
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg"
            role="group"
            aria-label={`Status for ${doc.title}`}
          >
            {(
              [
                { value: 'not_started', label: 'Not Started' },
                { value: 'in_progress', label: 'In Progress' },
                { value: 'ready', label: 'Ready' },
              ] as const
            ).map((opt) => {
              const active = progress.status === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onStatusChange(doc.id, opt.value)}
                  aria-pressed={active}
                  className={`px-2.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <p>{doc.summary}</p>
          <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 space-y-1">
            <div>
              <span className="font-medium text-slate-800">IRCC Portal Slot: </span>
              <span>{doc.portalSlotName}</span>
            </div>
            <div>
              <span className="font-medium text-slate-800">File Specification: </span>
              <span className="font-mono">{doc.fileSpec}</span>
            </div>
            <div>
              <span className="font-medium text-slate-800">Validity Rule: </span>
              <span>{doc.validityNote}</span>
            </div>
          </div>
        </div>

        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
          <div className="text-xs font-semibold text-slate-900">CEC Guidance</div>
          <p className="text-xs text-slate-700 leading-relaxed">{doc.cecSpecificNote}</p>
        </div>

        <div className="p-3.5 bg-rose-50/70 border border-rose-200 rounded-lg space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-900">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Common Refusal Trigger</span>
          </div>
          <p className="text-xs text-rose-900/90 leading-relaxed">{doc.rejectionRisk}</p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-semibold text-slate-900">
              IRCC Verification Criteria
            </span>
            <span className="text-xs font-mono tabular-nums text-slate-500">
              {progress.checkedCriteriaIds.length}/{doc.criteria.length} verified
            </span>
          </div>
          <div className="space-y-2">
            {doc.criteria.map((criterion) => {
              const checked = progress.checkedCriteriaIds.includes(criterion.id);
              const inputId = `criterion-${doc.id}-${criterion.id}`;
              return (
                <label
                  key={criterion.id}
                  htmlFor={inputId}
                  className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors ${
                    checked
                      ? 'bg-emerald-50/50 border-emerald-200 text-slate-900'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <input
                    id={inputId}
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleCriterion(doc, criterion.id)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-rose-700 focus:ring-rose-600"
                  />
                  <span className="text-xs leading-relaxed">{criterion.label}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor={`notes-${doc.id}`}
            className="block text-xs font-semibold text-slate-900 mb-1.5"
          >
            Personal Notes & Reference Tracking
          </label>
          <textarea
            id={`notes-${doc.id}`}
            rows={3}
            value={progress.notes}
            onChange={(e) => onNotesChange(doc.id, e.target.value)}
            placeholder="e.g., Requested HR letter on Nov 28, PCC tracking #..."
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Readiness Overview Strip */}
      <section
        aria-label="CEC Profile Readiness Overview"
        className="bg-white border border-slate-200 rounded-xl p-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
              <span>CEC</span>
              <span aria-hidden="true">·</span>
              <span>Express Entry Pool</span>
              <span aria-hidden="true">·</span>
              <span>60-Day Post-ITA Window</span>
            </div>
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight text-balance">
              Pre-ITA Document Readiness Dossier
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Prepare your slow-turnaround documents now while waiting in the pool so you can
              submit a complete, R10-compliant e-APR within weeks of receiving your invitation.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-8 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-200 lg:pl-8 shrink-0">
            <div>
              <label htmlFor="crs-score-input" className="block text-xs text-slate-500 mb-1">
                CRS Score
              </label>
              <input
                id="crs-score-input"
                type="number"
                min={0}
                max={1200}
                value={scope.crsScore}
                onFocus={(e) => e.target.select()}
                onChange={(e) => {
                  const val = Math.max(0, Math.min(1200, Number(e.target.value) || 0));
                  onUpdateScope({ crsScore: val });
                }}
                className="w-20 font-mono text-2xl font-semibold tabular-nums text-slate-900 bg-transparent border-b border-slate-200 focus:border-rose-700 focus:outline-none pb-0.5"
              />
            </div>

            <div>
              <div className="text-xs text-slate-500 mb-1">Documents Ready</div>
              <div
                data-testid="readiness-count"
                className="font-mono text-2xl font-semibold tabular-nums text-slate-900"
              >
                {metrics.ready}/{metrics.total}
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500 mb-1">Slow Lead-Time Left</div>
              <div className="font-mono text-2xl font-semibold tabular-nums text-amber-700">
                {metrics.criticalPending}
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500 mb-1">Criteria Checked</div>
              <div className="font-mono text-2xl font-semibold tabular-nums text-slate-900">
                {metrics.criteriaChecked}/{metrics.criteriaTotal}
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar (compositor scaleX) */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-medium text-slate-700">Overall e-APR Assembly Progress</span>
            <span className="font-mono tabular-nums font-medium text-slate-900">
              {metrics.readinessPct}% complete
            </span>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full w-full bg-rose-700 origin-left transition-transform duration-200 ease-out"
              style={{ transform: `scaleX(${metrics.readinessPct / 100})` }}
            />
          </div>
        </div>
      </section>

      {/* Profile Scope Configuration */}
      <section
        aria-label="Tailor Checklist to Your Profile"
        className="bg-white border border-slate-200 rounded-xl p-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3.5">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Tailor Checklist to Your Profile
            </h2>
            <p className="text-xs text-slate-500">
              Toggle the factors included in your Express Entry profile to add or remove
              conditional IRCC documents.
            </p>
          </div>
          <span className="text-xs font-mono tabular-nums text-slate-500">
            {applicableDocs.length} applicable document groups
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2.5">
          {SCOPE_TOGGLES.map((item) => {
            const active = scope[item.key];
            const id = `scope-${item.key}`;
            return (
              <label
                key={item.key}
                htmlFor={id}
                className={`flex items-start gap-2.5 p-3 rounded-lg border cursor-pointer transition-colors ${
                  active
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300'
                }`}
              >
                <input
                  id={id}
                  type="checkbox"
                  checked={active}
                  onChange={(e) => onUpdateScope({ [item.key]: e.target.checked })}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-rose-700 focus:ring-rose-600"
                />
                <span className="min-w-0">
                  <span className="block text-xs font-medium leading-tight">{item.label}</span>
                  <span
                    className={`block text-[11px] mt-0.5 ${
                      active ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {item.hint}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </section>

      {/* Filter Toolbar + Master-Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_430px] gap-6 items-start">
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          {/* Controls Bar */}
          <div className="p-4 border-b border-slate-200 space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <label htmlFor="doc-search" className="sr-only">
                  Search documents
                </label>
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="doc-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search documents, NOC, PCC, ECA, medical..."
                  className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-slate-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="category-filter" className="sr-only">
                  Filter by category
                </label>
                <select
                  id="category-filter"
                  value={categoryFilter}
                  onChange={(e) =>
                    onCategoryChange(e.target.value as DocumentCategory | 'All')
                  }
                  className="w-full sm:w-48 px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:bg-white focus:border-slate-400 focus:outline-none"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === 'All' ? 'All Categories' : cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onFilterChange(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Checklist Table */}
          {filteredDocs.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <FileText className="w-8 h-8 text-slate-300 mx-auto" aria-hidden="true" />
              <div className="text-sm font-medium text-slate-900">
                No documents match the current filter
              </div>
              <p className="text-xs text-slate-500">
                Clear the search query or switch back to All documents.
              </p>
              <button
                type="button"
                onClick={() => {
                  onFilterChange('all');
                  onCategoryChange('All');
                  onSearchChange('');
                }}
                className="px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-medium text-slate-500">
                    <th className="py-2.5 pl-4 pr-3">Document Requirement</th>
                    <th className="py-2.5 px-3 hidden sm:table-cell">Timing & Lead Time</th>
                    <th className="py-2.5 px-3 text-right">Checks</th>
                    <th className="py-2.5 pl-3 pr-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredDocs.map((doc) => {
                    const status = getDocStatus(progressMap, doc.id);
                    const checkedCount = progressMap[doc.id]?.checkedCriteriaIds.length ?? 0;
                    const isSelected = activeDoc?.id === doc.id;

                    return (
                      <tr
                        key={doc.id}
                        className={`transition-colors ${
                          isSelected ? 'bg-rose-50/50' : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="py-3 pl-4 pr-3 align-top">
                          <button
                            type="button"
                            onClick={() => onSelectDoc(doc.id)}
                            aria-current={isSelected ? 'true' : undefined}
                            className="text-left group focus:outline-none focus-visible:underline"
                          >
                            <div className="text-sm font-medium text-slate-900 group-hover:text-rose-800">
                              {doc.title}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              <span>{doc.category}</span>
                              {doc.isCriticalLeadTime && (
                                <>
                                  <span aria-hidden="true"> · </span>
                                  <span className="text-amber-700 font-medium">
                                    Slow lead time
                                  </span>
                                </>
                              )}
                              {doc.conditionKey && (
                                <>
                                  <span aria-hidden="true"> · </span>
                                  <span>Profile-conditional</span>
                                </>
                              )}
                            </div>
                          </button>
                        </td>

                        <td className="py-3 px-3 align-top hidden sm:table-cell">
                          <div className="text-xs font-medium text-slate-700">{doc.timing}</div>
                          <div className="text-xs font-mono text-slate-500 mt-0.5">
                            {doc.leadTimeLabel}
                          </div>
                        </td>

                        <td className="py-3 px-3 align-top text-right font-mono text-xs tabular-nums text-slate-600">
                          {checkedCount}/{doc.criteria.length}
                        </td>

                        <td className="py-3 pl-3 pr-4 align-top text-right">
                          <StatusLabel status={status} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Desktop Detail Inspector */}
        <aside
          aria-label="Document Verification Inspector"
          className="hidden lg:flex lg:flex-col bg-white border border-slate-200 rounded-xl sticky top-20 max-h-[calc(100vh-6.5rem)] overflow-hidden"
        >
          {activeDoc && activeProgress ? (
            renderInspector(activeDoc, activeProgress)
          ) : (
            <div className="p-8 text-center text-sm text-slate-500">
              Select a document row to inspect IRCC completeness rules.
            </div>
          )}
        </aside>
      </div>

      {/* Mobile Detail Drawer */}
      {isMobileDrawerOpen && activeDoc && activeProgress && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-slate-900/40 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={activeDoc.title}
        >
          <div className="w-full max-w-md bg-white h-full overflow-y-auto shadow-xl">
            {renderInspector(activeDoc, activeProgress)}
          </div>
        </div>
      )}
    </div>
  );
};
