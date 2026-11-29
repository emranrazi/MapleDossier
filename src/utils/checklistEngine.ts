import {
  ChecklistFilter,
  DocumentCategory,
  DocumentProgress,
  DocumentRequirement,
  DocumentStatus,
  ProfileScope,
  ProgressMap,
} from '../types/dossier';

export interface ReadinessMetrics {
  total: number;
  ready: number;
  inProgress: number;
  notStarted: number;
  criticalPending: number;
  readinessPct: number;
  criteriaChecked: number;
  criteriaTotal: number;
}

export interface ValidityCheckResult {
  status: 'valid' | 'expiring_soon' | 'expired' | 'invalid_input';
  expiryDateIso: string | null;
  daysRemainingAtSubmit: number | null;
  message: string;
}

export function getDefaultProgress(doc: DocumentRequirement): DocumentProgress {
  return {
    status: 'not_started',
    checkedCriteriaIds: [],
    notes: '',
  };
}

export function getApplicableDocuments(
  docs: DocumentRequirement[],
  scope: ProfileScope
): DocumentRequirement[] {
  return docs.filter((doc) => {
    if (!doc.conditionKey) return true;
    return Boolean(scope[doc.conditionKey]);
  });
}

export function getDocStatus(progressMap: ProgressMap, docId: string): DocumentStatus {
  return progressMap[docId]?.status ?? 'not_started';
}

export function filterDocuments(
  docs: DocumentRequirement[],
  progressMap: ProgressMap,
  filter: ChecklistFilter,
  categoryFilter: DocumentCategory | 'All',
  searchQuery: string
): DocumentRequirement[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return docs.filter((doc) => {
    const status = getDocStatus(progressMap, doc.id);

    if (filter === 'critical' && !doc.isCriticalLeadTime) return false;
    if (filter === 'not_started' && status !== 'not_started') return false;
    if (filter === 'in_progress' && status !== 'in_progress') return false;
    if (filter === 'ready' && status !== 'ready') return false;

    if (categoryFilter !== 'All' && doc.category !== categoryFilter) return false;

    if (normalizedQuery) {
      const haystack = [
        doc.title,
        doc.category,
        doc.portalSlotName,
        doc.summary,
        doc.cecSpecificNote,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }

    return true;
  });
}

export function computeReadinessMetrics(
  applicableDocs: DocumentRequirement[],
  progressMap: ProgressMap
): ReadinessMetrics {
  let ready = 0;
  let inProgress = 0;
  let notStarted = 0;
  let criticalPending = 0;
  let criteriaChecked = 0;
  let criteriaTotal = 0;

  for (const doc of applicableDocs) {
    const progress = progressMap[doc.id];
    const status: DocumentStatus = progress?.status ?? 'not_started';

    if (status === 'ready') ready += 1;
    else if (status === 'in_progress') inProgress += 1;
    else notStarted += 1;

    if (doc.isCriticalLeadTime && status !== 'ready') {
      criticalPending += 1;
    }

    criteriaTotal += doc.criteria.length;
    if (progress?.checkedCriteriaIds) {
      const validIds = new Set(doc.criteria.map((c) => c.id));
      for (const id of progress.checkedCriteriaIds) {
        if (validIds.has(id)) criteriaChecked += 1;
      }
    }
  }

  const total = applicableDocs.length;
  const readinessPct = total === 0 ? 0 : Math.round((ready / total) * 100);

  return {
    total,
    ready,
    inProgress,
    notStarted,
    criticalPending,
    readinessPct,
    criteriaChecked,
    criteriaTotal,
  };
}

export function toggleCriterionProgress(
  current: DocumentProgress | undefined,
  doc: DocumentRequirement,
  criterionId: string
): DocumentProgress {
  const base = current ?? getDefaultProgress(doc);
  const exists = base.checkedCriteriaIds.includes(criterionId);
  const nextChecked = exists
    ? base.checkedCriteriaIds.filter((id) => id !== criterionId)
    : [...base.checkedCriteriaIds, criterionId];

  let nextStatus: DocumentStatus = base.status;
  if (nextChecked.length === 0 && base.status === 'in_progress') {
    nextStatus = 'not_started';
  } else if (nextChecked.length > 0 && nextChecked.length < doc.criteria.length) {
    nextStatus = 'in_progress';
  } else if (doc.criteria.length > 0 && nextChecked.length === doc.criteria.length) {
    nextStatus = 'ready';
  }

  return {
    ...base,
    checkedCriteriaIds: nextChecked,
    status: nextStatus,
  };
}

export function evaluateDocumentValidity(
  issueDateIso: string,
  validMonths: number,
  targetSubmitDateIso: string
): ValidityCheckResult {
  if (!issueDateIso || !targetSubmitDateIso || validMonths <= 0) {
    return {
      status: 'invalid_input',
      expiryDateIso: null,
      daysRemainingAtSubmit: null,
      message: 'Enter both an issue date and target e-APR submission date.',
    };
  }

  const issueDate = new Date(`${issueDateIso}T00:00:00Z`);
  const submitDate = new Date(`${targetSubmitDateIso}T00:00:00Z`);

  if (Number.isNaN(issueDate.getTime()) || Number.isNaN(submitDate.getTime())) {
    return {
      status: 'invalid_input',
      expiryDateIso: null,
      daysRemainingAtSubmit: null,
      message: 'Dates must use YYYY-MM-DD format.',
    };
  }

  const expiry = new Date(issueDate.getTime());
  expiry.setUTCMonth(expiry.getUTCMonth() + validMonths);

  const msPerDay = 24 * 60 * 60 * 1000;
  const daysRemaining = Math.floor((expiry.getTime() - submitDate.getTime()) / msPerDay);
  const expiryIso = expiry.toISOString().slice(0, 10);

  if (daysRemaining < 0) {
    return {
      status: 'expired',
      expiryDateIso: expiryIso,
      daysRemainingAtSubmit: daysRemaining,
      message: `Expires on ${expiryIso} (${Math.abs(daysRemaining)} days before target submission). Retake or renew before submitting.`,
    };
  }

  if (daysRemaining <= 45) {
    return {
      status: 'expiring_soon',
      expiryDateIso: expiryIso,
      daysRemainingAtSubmit: daysRemaining,
      message: `Expires on ${expiryIso} — only ${daysRemaining} days of buffer at target submission. Submit early or renew.`,
    };
  }

  return {
    status: 'valid',
    expiryDateIso: expiryIso,
    daysRemainingAtSubmit: daysRemaining,
    message: `Valid until ${expiryIso} (${daysRemaining} days buffer remaining at target submission).`,
  };
}

export interface ReferenceLetterParams {
  applicantName: string;
  jobTitle: string;
  nocCode: string;
  companyName: string;
  startDate: string;
  endDate: string;
  hoursPerWeek: string;
  annualSalary: string;
  duties: string;
  signerName: string;
  signerTitle: string;
}

export function generateReferenceLetterText(p: ReferenceLetterParams): string {
  const dutiesLines = p.duties
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => (line.startsWith('-') || line.startsWith('•') ? line : `- ${line}`))
    .join('\n');

  return `[PRINT ON OFFICIAL ${p.companyName.toUpperCase()} LETTERHEAD]

Date: [YYYY-MM-DD]

To: Immigration, Refugees and Citizenship Canada (IRCC)
Subject: Employment Reference Letter for ${p.applicantName || '[Applicant Full Name]'}

To Whom It May Concern,

This letter confirms that ${p.applicantName || '[Applicant Full Name]'} has been employed with ${p.companyName || '[Company Name]'} on a permanent, full-time basis from ${p.startDate || '[Start Date]'} to ${p.endDate || 'Present'}.

Employment Details:
- Job Title: ${p.jobTitle || '[Job Title]'} (NOC 2021 TEER ${p.nocCode || '[NOC Code]'})
- Employment Status: Full-time (${p.hoursPerWeek || '40'} hours per week)
- Annual Compensation: ${p.annualSalary || '[$XX,XXX CAD]'} per year, plus standard company benefits

Main Duties and Responsibilities:
${dutiesLines || '- [List 5-7 core daily duties in your company’s own words matching the NOC TEER duties]'}

If you require any further verification regarding ${p.applicantName || 'the employee'}'s employment, please contact me directly using the details below.

Sincerely,

[Signature]
${p.signerName || '[Manager / HR Representative Name]'}
${p.signerTitle || '[Title]'}
${p.companyName || '[Company Name]'}
[Direct Phone Number] · [Corporate Email Address]`;
}

export interface CecLoeParams {
  applicantName: string;
  eeProfileNumber: string;
  crsScore: number;
  currentEmployer: string;
}

export function generateCecFundsLoeText(p: CecLoeParams): string {
  return `Date: [YYYY-MM-DD]

To: Immigration, Refugees and Citizenship Canada (IRCC)
Applicant: ${p.applicantName || '[Applicant Full Name]'}
Express Entry Profile Number: ${p.eeProfileNumber || '[E00XXXXXXX]'}
Subject: Letter of Explanation — Proof of Means of Financial Support (CEC Exemption)

Dear Visa Officer,

I am submitting my electronic Application for Permanent Residence (e-APR) following my Invitation to Apply under the Canadian Experience Class (CEC) with a Comprehensive Ranking System (CRS) score of ${p.crsScore > 0 ? p.crsScore : '[Your CRS Score]'}.

As per IRCC program guidelines for candidates invited under the Canadian Experience Class, applicants are exempt from the requirement to demonstrate minimum settlement funds. Accordingly, I am uploading this Letter of Explanation in the "Proof of Means of Financial Support" placeholder slot.

${
  p.currentEmployer.trim()
    ? `For completeness, I am currently employed in Canada with ${p.currentEmployer.trim()} and have enclosed recent pay statements / Canadian employment records in my Employment Records section.`
    : 'I have enclosed my Canadian employment and tax documentation in the Employment Records section of this application.'
}

Thank you for your consideration.

Sincerely,

[Signature]
${p.applicantName || '[Applicant Full Name]'}`;
}

export function buildReadinessBriefMarkdown(
  scope: ProfileScope,
  applicableDocs: DocumentRequirement[],
  progressMap: ProgressMap
): string {
  const metrics = computeReadinessMetrics(applicableDocs, progressMap);
  const statusLabels: Record<DocumentStatus, string> = {
    ready: 'READY',
    in_progress: 'IN PROGRESS',
    not_started: 'NOT STARTED',
  };

  const lines: string[] = [
    `# Express Entry (CEC) Post-ITA Document Readiness Brief`,
    `CRS Score: ${scope.crsScore} | Ready: ${metrics.ready}/${metrics.total} (${metrics.readinessPct}%) | Critical Lead-Time Pending: ${metrics.criticalPending}`,
    ``,
    `Profile Scope:`,
    `- Spouse / Common-Law Partner: ${scope.hasSpouse ? 'Yes' : 'No'}`,
    `- Foreign Education (ECA): ${scope.hasForeignEducation ? 'Yes' : 'No'}`,
    `- Foreign Work Experience Claimed: ${scope.hasForeignWork ? 'Yes' : 'No'}`,
    `- Canadian Sibling (+15 CRS): ${scope.hasCanadianSibling ? 'Yes' : 'No'}`,
    `- Name Discrepancies: ${scope.hasNameVariation ? 'Yes' : 'No'}`,
    `- Non-English/French Documents: ${scope.hasNonEnglishDocs ? 'Yes' : 'No'}`,
    ``,
    `## Document Checklist`,
  ];

  for (const doc of applicableDocs) {
    const status = getDocStatus(progressMap, doc.id);
    const note = progressMap[doc.id]?.notes?.trim();
    lines.push(`- [${statusLabels[status]}] ${doc.title} (${doc.timing} · ${doc.leadTimeLabel})`);
    lines.push(`  Portal Slot: ${doc.portalSlotName} | Spec: ${doc.fileSpec}`);
    if (note) lines.push(`  Note: ${note}`);
  }

  return lines.join('\n');
}
