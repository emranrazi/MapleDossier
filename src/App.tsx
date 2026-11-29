import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { CEC_DOCUMENTS, DEFAULT_PROFILE_SCOPE } from './data/cecDocuments';
import {
  ActiveNavSection,
  ChecklistFilter,
  DocumentCategory,
  DocumentRequirement,
  DocumentStatus,
  ProfileScope,
  ProgressMap,
} from './types/dossier';
import {
  buildReadinessBriefMarkdown,
  computeReadinessMetrics,
  filterDocuments,
  getApplicableDocuments,
  getDefaultProgress,
  toggleCriterionProgress,
} from './utils/checklistEngine';
import { ChecklistWorkspace } from './components/ChecklistWorkspace';
import { TimelineValidityView } from './components/TimelineValidityView';
import { TemplatesView } from './components/TemplatesView';
import { PitfallsView } from './components/PitfallsView';

const STORAGE_KEY_SCOPE = 'mapledossier_cec_scope_v2';
const STORAGE_KEY_PROGRESS = 'mapledossier_cec_progress_v1';

const NAV_ITEMS: Array<{ id: ActiveNavSection; label: string }> = [
  { id: 'checklist', label: 'Checklist' },
  { id: 'timeline', label: 'Lead-Time' },
  { id: 'templates', label: 'Templates' },
  { id: 'pitfalls', label: 'R10 Pitfalls' },
];

function loadInitialScope(): ProfileScope {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SCOPE);
    if (!raw) return DEFAULT_PROFILE_SCOPE;
    return { ...DEFAULT_PROFILE_SCOPE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROFILE_SCOPE;
  }
}

function loadInitialProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PROGRESS);
    if (!raw) return {};
    return JSON.parse(raw) as ProgressMap;
  } catch {
    return {};
  }
}

export default function App() {
  const [activeNav, setActiveNav] = useState<ActiveNavSection>('checklist');
  const [scope, setScope] = useState<ProfileScope>(loadInitialScope);
  const [progressMap, setProgressMap] = useState<ProgressMap>(loadInitialProgress);
  const [selectedDocId, setSelectedDocId] = useState<string>('canadian-work');
  const [filter, setFilter] = useState<ChecklistFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<DocumentCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SCOPE, JSON.stringify(scope));
    } catch {
      // Ignore storage quota errors
    }
  }, [scope]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(progressMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [progressMap]);

  const applicableDocs = useMemo(
    () => getApplicableDocuments(CEC_DOCUMENTS, scope),
    [scope]
  );

  const filteredDocs = useMemo(
    () => filterDocuments(applicableDocs, progressMap, filter, categoryFilter, searchQuery),
    [applicableDocs, progressMap, filter, categoryFilter, searchQuery]
  );

  const metrics = useMemo(
    () => computeReadinessMetrics(applicableDocs, progressMap),
    [applicableDocs, progressMap]
  );

  const readinessMarkdown = useMemo(
    () => buildReadinessBriefMarkdown(scope, applicableDocs, progressMap),
    [scope, applicableDocs, progressMap]
  );

  const handleUpdateScope = (patch: Partial<ProfileScope>) => {
    setScope((prev) => ({ ...prev, ...patch }));
  };

  const handleSelectDoc = (id: string) => {
    setSelectedDocId(id);
    setIsMobileDrawerOpen(true);
  };

  const handleStatusChange = (docId: string, status: DocumentStatus) => {
    const doc = CEC_DOCUMENTS.find((d) => d.id === docId);
    if (!doc) return;
    setProgressMap((prev) => {
      const current = prev[docId] ?? getDefaultProgress(doc);
      return {
        ...prev,
        [docId]: {
          ...current,
          status,
        },
      };
    });
  };

  const handleToggleCriterion = (doc: DocumentRequirement, criterionId: string) => {
    setProgressMap((prev) => ({
      ...prev,
      [doc.id]: toggleCriterionProgress(prev[doc.id], doc, criterionId),
    }));
  };

  const handleNotesChange = (docId: string, notes: string) => {
    const doc = CEC_DOCUMENTS.find((d) => d.id === docId);
    if (!doc) return;
    setProgressMap((prev) => {
      const current = prev[docId] ?? getDefaultProgress(doc);
      return {
        ...prev,
        [docId]: {
          ...current,
          notes,
        },
      };
    });
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(readinessMarkdown);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleDownloadBrief = () => {
    const blob = new Blob([readinessMarkdown], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cec-crs-${scope.crsScore}-readiness-brief.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleResetProgress = () => {
    setProgressMap({});
    setScope(DEFAULT_PROFILE_SCOPE);
    setIsExportOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 no-print">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveNav('checklist');
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            MapleDossier
          </a>

          <nav aria-label="Primary sections" className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    active
                      ? 'text-slate-900 border-rose-700'
                      : 'text-slate-600 border-transparent hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsExportOpen(true)}
              className="px-4 py-2 text-xs font-medium text-white bg-rose-700 rounded-lg hover:bg-rose-800 transition-colors whitespace-nowrap shrink-0"
            >
              Export Brief
            </button>
          </div>
        </div>

        {/* Compact mobile section switcher */}
        <nav
          aria-label="Mobile sections"
          className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-4 overflow-x-auto"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNav(item.id)}
                className={`text-xs font-medium py-1 whitespace-nowrap shrink-0 border-b-2 ${
                  active
                    ? 'text-slate-900 border-rose-700'
                    : 'text-slate-600 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main id="top" className="flex-1 max-w-[1380px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeNav === 'checklist' && (
          <ChecklistWorkspace
            scope={scope}
            onUpdateScope={handleUpdateScope}
            applicableDocs={applicableDocs}
            filteredDocs={filteredDocs}
            progressMap={progressMap}
            metrics={metrics}
            selectedDocId={selectedDocId}
            onSelectDoc={handleSelectDoc}
            filter={filter}
            onFilterChange={setFilter}
            categoryFilter={categoryFilter}
            onCategoryChange={setCategoryFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onStatusChange={handleStatusChange}
            onToggleCriterion={handleToggleCriterion}
            onNotesChange={handleNotesChange}
            isMobileDrawerOpen={isMobileDrawerOpen}
            onCloseMobileDrawer={() => setIsMobileDrawerOpen(false)}
          />
        )}

        {activeNav === 'timeline' && <TimelineValidityView crsScore={scope.crsScore} />}

        {activeNav === 'templates' && <TemplatesView crsScore={scope.crsScore} />}

        {activeNav === 'pitfalls' && <PitfallsView />}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 px-4 sm:px-6 no-print">
        <div className="max-w-[1380px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            Express Entry (CEC) Pre-ITA Document Reference · Verify country-specific PCC rules
            against official IRCC instructions before submitting e-APR.
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={handleResetProgress}
              className="text-slate-600 hover:text-slate-900 underline underline-offset-2"
            >
              Reset Saved Progress
            </button>
          </div>
        </div>
      </footer>

      {/* Export Brief Modal */}
      {isExportOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Export Document Readiness Brief"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full overflow-hidden shadow-xl">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  CEC Document Readiness Brief
                </h2>
                <p className="text-xs text-slate-500">
                  CRS {scope.crsScore} · {metrics.ready}/{metrics.total} documents ready
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsExportOpen(false)}
                aria-label="Close export modal"
                className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5">
              <pre className="max-h-80 overflow-y-auto whitespace-pre-wrap font-mono text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-4 leading-relaxed">
                {readinessMarkdown}
              </pre>
            </div>

            <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-100"
              >
                {copiedBrief ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Text</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownloadBrief}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-rose-700 rounded-lg hover:bg-rose-800"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Brief (.txt)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
