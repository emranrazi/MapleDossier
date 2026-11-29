export type DocumentStatus = 'not_started' | 'in_progress' | 'ready';

export type DocumentCategory =
  | 'Identity & Status'
  | 'Work Experience'
  | 'Language & Education'
  | 'Police & Medical'
  | 'Financial & Explanations'
  | 'Family & Ties';

export type TimingWindow = 'Get Before ITA' | 'Gather Near ITA' | 'Post-ITA / Flexible';

export interface ProfileScope {
  crsScore: number;
  hasSpouse: boolean;
  hasForeignEducation: boolean;
  hasForeignWork: boolean;
  hasCanadianSibling: boolean;
  hasNameVariation: boolean;
  hasNonEnglishDocs: boolean;
}

export interface VerificationCriterion {
  id: string;
  label: string;
}

export interface DocumentRequirement {
  id: string;
  title: string;
  category: DocumentCategory;
  timing: TimingWindow;
  leadTimeLabel: string;
  isCriticalLeadTime: boolean;
  validityNote: string;
  portalSlotName: string;
  fileSpec: string;
  summary: string;
  cecSpecificNote: string;
  rejectionRisk: string;
  criteria: VerificationCriterion[];
  conditionKey?: keyof Omit<ProfileScope, 'crsScore'>;
}

export interface DocumentProgress {
  status: DocumentStatus;
  checkedCriteriaIds: string[];
  notes: string;
  expiryDate?: string;
}

export type ProgressMap = Record<string, DocumentProgress>;

export type ActiveNavSection = 'checklist' | 'timeline' | 'templates' | 'pitfalls';

export type ChecklistFilter = 'all' | 'critical' | 'not_started' | 'in_progress' | 'ready';
