import test from 'node:test';
import assert from 'node:assert/strict';
import { CEC_DOCUMENTS, DEFAULT_PROFILE_SCOPE } from '../data/cecDocuments';
import {
  buildReadinessBriefMarkdown,
  computeReadinessMetrics,
  evaluateDocumentValidity,
  filterDocuments,
  generateCecFundsLoeText,
  generateReferenceLetterText,
  getApplicableDocuments,
  toggleCriterionProgress,
} from './checklistEngine';
import { ProgressMap } from '../types/dossier';

test('getApplicableDocuments includes core CEC docs and conditional docs based on scope', () => {
  const baseDocs = getApplicableDocuments(CEC_DOCUMENTS, DEFAULT_PROFILE_SCOPE);
  assert.equal(baseDocs.some((d) => d.id === 'pcc'), true);
  assert.equal(baseDocs.some((d) => d.id === 'pof-exemption'), true);
  assert.equal(baseDocs.some((d) => d.id === 'foreign-education-eca'), true);
  assert.equal(baseDocs.some((d) => d.id === 'spouse-docs'), false);
  assert.equal(baseDocs.some((d) => d.id === 'foreign-work'), false);

  const withSpouseAndForeignWork = getApplicableDocuments(CEC_DOCUMENTS, {
    ...DEFAULT_PROFILE_SCOPE,
    hasSpouse: true,
    hasForeignWork: true,
  });
  assert.equal(withSpouseAndForeignWork.some((d) => d.id === 'spouse-docs'), true);
  assert.equal(withSpouseAndForeignWork.some((d) => d.id === 'foreign-work'), true);
  assert.equal(withSpouseAndForeignWork.length, baseDocs.length + 2);
});

test('computeReadinessMetrics accurately counts ready, in-progress, and critical lead-time pending', () => {
  const docs = getApplicableDocuments(CEC_DOCUMENTS, DEFAULT_PROFILE_SCOPE);
  const progress: ProgressMap = {
    passport: { status: 'ready', checkedCriteriaIds: ['pass-bio'], notes: '' },
    'canadian-work': { status: 'in_progress', checkedCriteriaIds: ['cw-letterhead'], notes: '' },
  };

  const metrics = computeReadinessMetrics(docs, progress);
  assert.equal(metrics.total, docs.length);
  assert.equal(metrics.ready, 1);
  assert.equal(metrics.inProgress, 1);
  assert.equal(metrics.notStarted, docs.length - 2);
  assert.equal(metrics.criticalPending, 2); // canadian-work + pcc
  assert.equal(metrics.readinessPct, Math.round((1 / docs.length) * 100));
});

test('toggleCriterionProgress advances status automatically as criteria are checked', () => {
  const digitalPhoto = CEC_DOCUMENTS.find((d) => d.id === 'digital-photo')!;
  let progress = toggleCriterionProgress(undefined, digitalPhoto, 'photo-date');
  assert.equal(progress.status, 'in_progress');
  assert.deepEqual(progress.checkedCriteriaIds, ['photo-date']);

  progress = toggleCriterionProgress(progress, digitalPhoto, 'photo-dims');
  assert.equal(progress.status, 'ready');
  assert.equal(progress.checkedCriteriaIds.length, 2);

  progress = toggleCriterionProgress(progress, digitalPhoto, 'photo-dims');
  assert.equal(progress.status, 'in_progress');
});

test('filterDocuments narrows results by filter, category, and search query', () => {
  const docs = getApplicableDocuments(CEC_DOCUMENTS, DEFAULT_PROFILE_SCOPE);
  const progress: ProgressMap = {
    passport: { status: 'ready', checkedCriteriaIds: [], notes: '' },
  };

  const critical = filterDocuments(docs, progress, 'critical', 'All', '');
  assert.equal(critical.every((d) => d.isCriticalLeadTime), true);

  const readyOnly = filterDocuments(docs, progress, 'ready', 'All', '');
  assert.equal(readyOnly.length, 1);
  assert.equal(readyOnly[0].id, 'passport');

  const searchPcc = filterDocuments(docs, progress, 'all', 'All', 'RCMP');
  assert.equal(searchPcc.length, 1);
  assert.equal(searchPcc[0].id, 'pcc');
});

test('evaluateDocumentValidity flags expired, expiring soon, and valid dates accurately', () => {
  const valid = evaluateDocumentValidity('2026-01-15', 24, '2027-02-01');
  assert.equal(valid.status, 'valid');
  assert.equal(valid.expiryDateIso, '2028-01-15');

  const soon = evaluateDocumentValidity('2025-03-01', 24, '2027-02-01');
  assert.equal(soon.status, 'expiring_soon');
  assert.equal(soon.daysRemainingAtSubmit, 28);

  const expired = evaluateDocumentValidity('2024-11-01', 24, '2026-12-15');
  assert.equal(expired.status, 'expired');
});

test('template generators and readiness brief embed user fields cleanly', () => {
  const refLetter = generateReferenceLetterText({
    applicantName: 'Aarav Patel',
    jobTitle: 'Senior Software Developer',
    nocCode: '21232',
    companyName: 'Northline Systems Inc.',
    startDate: '2024-05-01',
    endDate: 'Present',
    hoursPerWeek: '40',
    annualSalary: '$105,000 CAD',
    duties: 'Architect microservices\nLead code reviews',
    signerName: 'Claire Moreau',
    signerTitle: 'Engineering Manager',
  });
  assert.match(refLetter, /NOC 2021 TEER 21232/);
  assert.match(refLetter, /40 hours per week/);
  assert.match(refLetter, /- Architect microservices/);

  const loe = generateCecFundsLoeText({
    applicantName: 'Aarav Patel',
    eeProfileNumber: 'E003948120',
    crsScore: 512,
    currentEmployer: 'Northline Systems Inc.',
  });
  assert.match(loe, /512/);
  assert.match(loe, /Canadian Experience Class \(CEC\)/);

  const loeDefault = generateCecFundsLoeText({
    applicantName: 'Aarav Patel',
    eeProfileNumber: 'E003948120',
    crsScore: 0,
    currentEmployer: '',
  });
  assert.match(loeDefault, /\[Your CRS Score\]/);

  const docs = getApplicableDocuments(CEC_DOCUMENTS, DEFAULT_PROFILE_SCOPE);
  const md = buildReadinessBriefMarkdown(DEFAULT_PROFILE_SCOPE, docs, {});
  assert.match(md, /CRS Score: 0/);
  assert.match(md, /Police Clearance Certificates/);
});
