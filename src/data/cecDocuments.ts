import { DocumentRequirement, ProfileScope } from '../types/dossier';

export const DEFAULT_PROFILE_SCOPE: ProfileScope = {
  crsScore: 0,
  hasSpouse: false,
  hasForeignEducation: true,
  hasForeignWork: false,
  hasCanadianSibling: false,
  hasNameVariation: false,
  hasNonEnglishDocs: false,
};

export const CEC_DOCUMENTS: DocumentRequirement[] = [
  {
    id: 'passport',
    title: 'Passport & Travel Document Scans',
    category: 'Identity & Status',
    timing: 'Get Before ITA',
    leadTimeLabel: '1 day (6+ mo validity check)',
    isCriticalLeadTime: false,
    validityNote: 'Must be valid at e-APR submission; renew early if < 6 months remaining.',
    portalSlotName: 'Passport / Travel Documents (Multiple)',
    fileSpec: 'Single merged PDF · ≤ 4 MB · Colour scans',
    summary:
      'Clear colour scan of the passport biographical page plus every page containing visas, entry/exit stamps, annotations, or renewals (exclude completely blank pages unless requested).',
    cecSpecificNote:
      'If you renewed your passport during your time in Canada, include your previous passport bio page and Canadian visa/permit stamps so IRCC can reconcile your travel history.',
    rejectionRisk:
      'Uploading only the bio page without stamped pages or submitting a cropped/unreadable MRZ code triggers R10 delays.',
    criteria: [
      { id: 'pass-bio', label: 'Bio-data page scanned in colour with full MRZ lines visible' },
      { id: 'pass-stamps', label: 'All pages with stamps, visas, or markings included in order' },
      { id: 'pass-expiry', label: 'Passport valid for at least 6–12 months beyond expected ITA' },
      { id: 'pass-old', label: 'Previous passport pages merged if travel history spans prior passport' },
    ],
  },
  {
    id: 'canadian-status',
    title: 'Current Canadian Permits & Status History',
    category: 'Identity & Status',
    timing: 'Get Before ITA',
    leadTimeLabel: '1–2 days',
    isCriticalLeadTime: false,
    validityNote: 'Must show legal temporary resident status during your claimed Canadian work period.',
    portalSlotName: 'Client Information / Proof of Status (optional merge)',
    fileSpec: 'Single PDF · ≤ 4 MB',
    summary:
      'Scans of your current Work Permit (PGWP, closed LMIA, or BOWP), prior Study Permits, Visitor Records, or maintained-status submission confirmations.',
    cecSpecificNote:
      'Work experience gained while on a Study Permit as a full-time student does NOT count toward CEC. IRCC checks permit issue/expiry dates against your job start date—including the exact date you applied for your PGWP if you worked under implied/maintained status.',
    rejectionRisk:
      'Counting co-op work or pre-graduation hours toward CEC 1-year experience is one of the top CEC refusal reasons.',
    criteria: [
      { id: 'stat-wp', label: 'Current & previous Work Permits (PGWP / LMIA / Open WP) scanned' },
      { id: 'stat-maintained', label: 'PGWP/WP application receipt included if worked on maintained status' },
      { id: 'stat-study', label: 'Prior Study Permits & completion letter saved to verify post-grad start date' },
    ],
  },
  {
    id: 'canadian-work',
    title: 'Canadian Employment Reference Letters & Tax Proof',
    category: 'Work Experience',
    timing: 'Get Before ITA',
    leadTimeLabel: '1–3 weeks (HR turnaround)',
    isCriticalLeadTime: true,
    validityNote: 'If currently employed, request a fresh letter dated close to ITA/submission.',
    portalSlotName: 'Employment Records (per qualifying job)',
    fileSpec: '1 merged PDF per job · ≤ 4 MB',
    summary:
      'Official reference letter(s) on company letterhead for every Canadian skilled job (NOC 2021 TEER 0, 1, 2, or 3) claimed in your Express Entry Work History.',
    cecSpecificNote:
      'To qualify for CEC, you need at least 1 year (1,560 hours at max 30 hrs/week counted) in the last 3 years. Merge your Reference Letter with T4 slips, CRA Notice of Assessment (NOA), recent pay stubs, and initial offer letter in one PDF per employer.',
    rejectionRisk:
      'Missing weekly hours, missing main duties, duties copied word-for-word from the NOC website, or lacking supervisor signature/contact details causes direct R10 refusal.',
    criteria: [
      { id: 'cw-letterhead', label: 'Printed on official company letterhead with address, phone, email & logo' },
      { id: 'cw-dates', label: 'Exact start date, end date (or "Present"), and full-time/part-time status' },
      { id: 'cw-hours', label: 'Explicit weekly hours (e.g., "37.5 hours/week" or "40 hours/week")' },
      { id: 'cw-salary', label: 'Annual salary plus benefits stated clearly' },
      { id: 'cw-duties', label: 'Main duties listed in natural language matching claimed NOC TEER code' },
      { id: 'cw-signed', label: 'Signed by manager or HR with printed name, title, and contact info' },
      { id: 'cw-proof', label: 'Supporting T4s, CRA NOAs, and recent pay stubs merged into the same PDF' },
    ],
  },
  {
    id: 'pcc',
    title: 'Police Clearance Certificates (PCCs)',
    category: 'Police & Medical',
    timing: 'Get Before ITA',
    leadTimeLabel: '4–12 weeks (Longest lead time)',
    isCriticalLeadTime: true,
    validityNote:
      'Current country (non-Canada): issued ≤ 6 months before e-APR. Past countries: issued AFTER your last stay of 6+ consecutive months.',
    portalSlotName: 'Police Certificates (Multiple)',
    fileSpec: 'Colour scan of original · ≤ 4 MB PDF',
    summary:
      'Official police clearance certificates for every country/territory (other than Canada) where you lived for 6 months or more in a row since turning 18.',
    cecSpecificNote:
      'You do NOT need an RCMP check upfront unless IRCC specifically requests it later. Because FBI (USA), India (BLS/PSK), UK (ACRO), and other national PCCs frequently take 4–12 weeks, start requesting them while you are in the Express Entry pool.',
    rejectionRisk:
      'Submitting an incomplete PCC (e.g., state-level instead of FBI Identity History Summary, or issued before you finally left a country) triggers automatic R10 rejection—even if you upload a receipt.',
    criteria: [
      { id: 'pcc-list', label: 'Listed every country (excluding Canada) lived in for 6+ consecutive months since age 18' },
      { id: 'pcc-timing', label: 'Past-country PCCs issued AFTER final departure date from that country' },
      { id: 'pcc-current', label: 'Any current-residence (non-Canada) PCC will be < 6 months old at submission' },
      { id: 'pcc-color', label: 'Original colour certificate scanned front and back (plus certified translation if not EN/FR)' },
    ],
  },
  {
    id: 'language-test',
    title: 'Official Language Test Report (IELTS / CELPIP / PTE / TEF)',
    category: 'Language & Education',
    timing: 'Get Before ITA',
    leadTimeLabel: 'Ready (verify expiry date)',
    isCriticalLeadTime: false,
    validityNote: 'MUST be < 2 years old on the exact date you submit your e-APR (not just at ITA).',
    portalSlotName: 'Education / Language (or Client Info if no separate slot)',
    fileSpec: 'Official PDF / colour scan · ≤ 4 MB',
    summary:
      'Your official Test Report Form (TRF for IELTS, Official Score Report for CELPIP-G / PTE Core, or Attestation for TEF/TCF Canada).',
    cecSpecificNote:
      'Verify that your TRF / Certificate number, test date, and four individual band scores in your Express Entry profile match the PDF byte-for-byte. If your test turns 2 years old during the 60-day post-ITA window, book a retake before submitting.',
    rejectionRisk:
      'Allowing a language test to expire between receiving the ITA and hitting Submit makes you ineligible under A11.2.',
    criteria: [
      { id: 'lang-valid', label: 'Test date will remain < 2 years old on your expected e-APR submission date' },
      { id: 'lang-match', label: 'Certificate/TRF number and band scores match Express Entry profile exactly' },
      { id: 'lang-pdf', label: 'Full official score report saved cleanly as PDF' },
    ],
  },
  {
    id: 'canadian-education',
    title: 'Canadian Degree / Diploma & Official Transcripts',
    category: 'Language & Education',
    timing: 'Get Before ITA',
    leadTimeLabel: '3–7 business days',
    isCriticalLeadTime: false,
    validityNote: 'No expiry. Must show official graduation / completion conferred.',
    portalSlotName: 'Education (diplomas/degrees) & Transcripts',
    fileSpec: 'Merged PDF (Degree + Transcripts) · ≤ 4 MB',
    summary:
      'Final Canadian degree, diploma, or certificate parchment along with official final transcripts from your Designated Learning Institution (DLI).',
    cecSpecificNote:
      'If you claimed CRS points for Canadian education (15 pts for 1–2 yr credential, 30 pts for 3+ yr / Master’s / PhD), IRCC checks that you studied full-time in Canada for at least 8 months and physically attended ≥ 50% in person (outside COVID exemptions).',
    rejectionRisk:
      'Uploading an unofficial portal grade printout without conferral date or omitting the actual diploma parchment.',
    criteria: [
      { id: 'ced-diploma', label: 'Colour scan of official Canadian degree / diploma / certificate' },
      { id: 'ced-transcript', label: 'Official final transcript showing all courses and "Degree Conferred" date' },
      { id: 'ced-completion', label: 'Graduation / completion letter included if helpful for timeline clarity' },
    ],
  },
  {
    id: 'medical-exam',
    title: 'Immigration Medical Exam (IME) Status or Upfront Exam',
    category: 'Police & Medical',
    timing: 'Gather Near ITA',
    leadTimeLabel: '1–3 weeks for panel appointment',
    isCriticalLeadTime: false,
    validityNote: 'IME results are valid for 12 months from exam date.',
    portalSlotName: 'Proof of Medical Exam',
    fileSpec: 'IMM 1017B / eMedical sheet or LOE PDF · ≤ 4 MB',
    summary:
      'Since October 1, 2023, Express Entry applicants are no longer required to complete an upfront medical exam before submitting e-APR—you may upload a blank/explanatory page and wait for IRCC’s medical request, OR book an upfront exam with an IRCC Panel Physician.',
    cecSpecificNote:
      'If you are in Canada and already completed an IRCC medical exam within the past 5 years (e.g., for your Study/Work Permit) and posed no public health risk, check if you qualify under the extended medical exemption public policy and provide your previous IME number/eMedical sheet.',
    rejectionRisk:
      'Leaving the mandatory upload slot completely empty (you must upload either your eMedical information sheet, prior IME number sheet, or a brief note stating you await medical instructions).',
    criteria: [
      { id: 'ime-choice', label: 'Decided between using prior 5-year in-Canada IME, booking upfront IME, or awaiting IRCC request' },
      { id: 'ime-sheet', label: 'Saved eMedical IMM 1017B sheet / prior IME number / short placeholder LOE PDF' },
    ],
  },
  {
    id: 'digital-photo',
    title: 'Digital PR Photo (IRCC Specification)',
    category: 'Identity & Status',
    timing: 'Gather Near ITA',
    leadTimeLabel: '1 day (studio or compliant digital)',
    isCriticalLeadTime: false,
    validityNote: 'Must be taken within the last 6 months prior to submission.',
    portalSlotName: 'Digital Photo',
    fileSpec: 'JPEG/PNG · Min 420×540 px · 60 KB–4 MB',
    summary:
      'A recent digital photograph meeting IRCC permanent resident specifications (neutral expression, eyes open, plain white/light background, no shadows or glasses glare).',
    cecSpecificNote:
      'Getting this taken ~2–3 weeks before submission ensures it easily satisfies the 6-month recency rule.',
    rejectionRisk:
      'Uploading an old selfie, cropped passport scan, or dimensions under 420 × 540 pixels.',
    criteria: [
      { id: 'photo-date', label: 'Taken within 6 months of submission date' },
      { id: 'photo-dims', label: 'Meets 420×540 px minimum, 35×45mm head framing, plain white background' },
    ],
  },
  {
    id: 'pof-exemption',
    title: 'CEC Proof of Funds Exemption Letter (LOE)',
    category: 'Financial & Explanations',
    timing: 'Post-ITA / Flexible',
    leadTimeLabel: '15 minutes',
    isCriticalLeadTime: false,
    validityNote: 'CEC-invited applicants are legally exempt from settlement funds requirements.',
    portalSlotName: 'Proof of Means of Financial Support',
    fileSpec: '1-page signed PDF · ≤ 4 MB',
    summary:
      'Even though Canadian Experience Class (CEC) applicants do not need minimum settlement funds, the IRCC portal still displays a mandatory "Proof of Means of Financial Support" upload field.',
    cecSpecificNote:
      'Upload a concise signed Letter of Explanation stating you received an Invitation to Apply under the Canadian Experience Class (CEC) and are exempt from the proof of funds requirement under IRCC guidelines. You can optionally attach your recent pay stubs or current Canadian employment letter.',
    rejectionRisk:
      'Uploading an empty/corrupt file, or confusing officers by showing unverified cash deposits without stating your CEC exemption.',
    criteria: [
      { id: 'pof-letter', label: 'Drafted signed 1-page LOE citing CEC invitation and settlement funds exemption' },
      { id: 'pof-attach', label: 'Optionally appended recent Canadian pay stubs or CRA NOA (not mandatory)' },
    ],
  },
  {
    id: 'travel-address-history',
    title: '10-Year Personal, Address & Travel History Log',
    category: 'Identity & Status',
    timing: 'Get Before ITA',
    leadTimeLabel: '2–4 hours to reconstruct accurately',
    isCriticalLeadTime: false,
    validityNote: 'Must have zero time gaps from age 18 (or past 10 years, whichever is shorter).',
    portalSlotName: 'e-APR Online Forms (Personal / Address / Travel History)',
    fileSpec: 'Online form fields (entered directly in IRCC portal)',
    summary:
      'A complete chronological spreadsheet/log of every address lived at, every job/study/unemployment period, and every international trip outside your home/current country over the last 10 years (or since age 18).',
    cecSpecificNote:
      'Every day must be accounted for with zero gaps—even 1-month gaps between graduation and starting work must be logged as "Unemployed / Job Seeking". Preparing this log beforehand prevents last-minute scrambling inside the portal.',
    rejectionRisk:
      'Unexplained gaps in personal/address history or omitted trips that appear in your passport stamps.',
    criteria: [
      { id: 'hist-personal', label: 'Personal activity history (work, study, unemployed) has zero date gaps for 10 yrs / since age 18' },
      { id: 'hist-address', label: 'Every residential address since age 18 / 10 yrs recorded with exact month/year' },
      { id: 'hist-travel', label: 'All trips outside country of origin/residence match passport entry/exit stamps' },
    ],
  },
  {
    id: 'foreign-education-eca',
    title: 'Foreign Degree, Transcripts & ECA Report',
    category: 'Language & Education',
    timing: 'Get Before ITA',
    leadTimeLabel: 'Ready (verify 5-year ECA validity)',
    isCriticalLeadTime: false,
    validityNote: 'ECA report must be less than 5 years old when IRCC receives your e-APR.',
    portalSlotName: 'Education (diplomas/degrees) & ECA',
    fileSpec: 'Merged PDF (ECA + Degree + Transcripts) · ≤ 4 MB',
    summary:
      'Official Educational Credential Assessment (WES, IQAS, ICAS, CES, MCC, or PEBC) report for your non-Canadian degree(s), paired with scanned copies of the degree certificate and final transcripts.',
    cecSpecificNote:
      'Many CEC candidates hold both a foreign Bachelor’s and a Canadian credential ("Two or more certificates, diplomas, or degrees"). Make sure the ECA reference number entered in your Express Entry profile matches the report exactly.',
    rejectionRisk:
      'Uploading only the ECA without the underlying degree certificate and final transcripts.',
    conditionKey: 'hasForeignEducation',
    criteria: [
      { id: 'eca-valid', label: 'ECA report issue date is < 5 years old at expected e-APR submission' },
      { id: 'eca-ref', label: 'ECA reference number and institution name match Express Entry profile' },
      { id: 'eca-docs', label: 'Original foreign degree certificate AND official transcripts merged with ECA PDF' },
    ],
  },
  {
    id: 'foreign-work',
    title: 'Foreign Employment Reference Letters & Pay Evidence',
    category: 'Work Experience',
    timing: 'Get Before ITA',
    leadTimeLabel: '2–6 weeks (overseas HR delays)',
    isCriticalLeadTime: true,
    validityNote: 'Must reflect continuous full-time (or equivalent) skilled experience claimed for CRS points.',
    portalSlotName: 'Employment Records (per foreign job)',
    fileSpec: '1 merged PDF per employer · ≤ 4 MB',
    summary:
      'Letterhead employment reference letter(s) for any non-Canadian NOC TEER 0/1/2/3 work experience claimed in your Express Entry profile for CRS points, plus corroborating financial/tax proof.',
    cecSpecificNote:
      'Even though CEC eligibility only requires 1 year of Canadian work, foreign work experience claimed in Work History can add up to 50 CRS points. IRCC scrutinizes foreign letters heavily—always include pay slips, tax returns, bank salary credits, and offer/relieving letters.',
    rejectionRisk:
      'A plain relieving letter without job duties, weekly hours, or salary will strip your foreign work CRS points and drop your score below the draw cutoff (A11.2 refusal).',
    conditionKey: 'hasForeignWork',
    criteria: [
      { id: 'fw-letter', label: 'Letterhead reference letter includes job title, NOC duties, dates, hours/week & salary' },
      { id: 'fw-signed', label: 'Signed by supervisor/HR with verifiable phone & corporate email' },
      { id: 'fw-corroborate', label: 'Pay slips, bank statements showing salary deposits, and tax filings attached' },
    ],
  },
  {
    id: 'spouse-docs',
    title: 'Spouse / Common-Law Partner Core Documents',
    category: 'Family & Ties',
    timing: 'Get Before ITA',
    leadTimeLabel: '4–12 weeks (for spouse PCCs)',
    isCriticalLeadTime: true,
    validityNote: 'Spouse medical, PCCs, and passport are mandatory even if non-accompanying.',
    portalSlotName: 'Spouse Document Slots (Passport, Marriage/Common-Law, PCC, Medical, Photo)',
    fileSpec: 'Separate PDFs per spouse portal slot · ≤ 4 MB each',
    summary:
      'Complete document set for your spouse or common-law partner: Marriage Certificate (or IMM 5409 + 12-month cohabitation proof), spouse passport, digital photo, spouse PCCs (6+ months since age 18), spouse IME, and spouse Language/ECA if claiming CRS points.',
    cecSpecificNote:
      'If claiming common-law status, gather at least 12 consecutive months of joint leases, joint bank statements, utility bills, and government IDs showing the same address alongside signed IMM 5409.',
    rejectionRisk:
      'Omitting spouse PCCs or medical exam, or failing to prove 12 full months of continuous cohabitation for common-law partners.',
    conditionKey: 'hasSpouse',
    criteria: [
      { id: 'sp-rel', label: 'Official Marriage Certificate OR signed IMM 5409 + 12-month joint address proof' },
      { id: 'sp-id', label: 'Spouse passport (bio + stamped pages) and compliant PR digital photo' },
      { id: 'sp-pcc', label: 'Spouse Police Certificates for every non-Canada country lived 6+ months since 18' },
      { id: 'sp-pts', label: 'Spouse Language Test & ECA included if CRS points were claimed for them' },
    ],
  },
  {
    id: 'canadian-sibling',
    title: 'Canadian Sibling Relationship & Residency Proof (+15 CRS)',
    category: 'Family & Ties',
    timing: 'Get Before ITA',
    leadTimeLabel: '1 week',
    isCriticalLeadTime: false,
    validityNote: 'Residency proof (bills/NOA/pay stubs) should be recent (within last 3–6 months).',
    portalSlotName: 'Proof of Relationship & Family Member Status',
    fileSpec: 'Merged PDF · ≤ 4 MB',
    summary:
      'Proof that you (or your spouse) have a brother or sister who is 18+, is a Canadian Citizen or Permanent Resident, and currently lives in Canada.',
    cecSpecificNote:
      'You must prove BOTH the biological/adoptive link (both birth certificates showing at least one common parent) AND their current Canadian status + physical residence in Canada.',
    rejectionRisk:
      'Uploading only the sibling’s Canadian passport without both birth certificates or recent proof they actually reside in Canada.',
    conditionKey: 'hasCanadianSibling',
    criteria: [
      { id: 'sib-status', label: 'Sibling’s Canadian Citizenship Certificate / Passport OR front & back of PR Card' },
      { id: 'sib-births', label: 'Both your birth certificate and sibling’s birth certificate showing shared parent' },
      { id: 'sib-res', label: 'Recent proof sibling lives in Canada (utility bill, lease, CRA NOA, bank statement)' },
    ],
  },
  {
    id: 'name-discrepancy',
    title: 'One-and-Same-Person Affidavit & Name Change Proof',
    category: 'Financial & Explanations',
    timing: 'Gather Near ITA',
    leadTimeLabel: '2–5 days (notary)',
    isCriticalLeadTime: false,
    validityNote: 'No expiry once notarized.',
    portalSlotName: 'Client Information (Letter of Explanation)',
    fileSpec: 'Merged PDF · ≤ 4 MB',
    summary:
      'Notarized "One and the Same Person" affidavit plus official name-change certificate, marriage certificate, or gazette notice explaining any spelling, order, or middle-name mismatch across your documents.',
    cecSpecificNote:
      'Very common when foreign degrees/transcripts abbreviate a middle name or omit a surname compared to your passport and T4s.',
    rejectionRisk:
      'Unexplained name discrepancies between your passport, ECA, and employment reference letters.',
    conditionKey: 'hasNameVariation',
    criteria: [
      { id: 'name-aff', label: 'Notarized affidavit listing every name variation across passport, degrees & T4s' },
      { id: 'name-cert', label: 'Supporting official name change / marriage certificate attached if applicable' },
    ],
  },
  {
    id: 'certified-translations',
    title: 'Certified Translations & Translator Affidavits',
    category: 'Financial & Explanations',
    timing: 'Get Before ITA',
    leadTimeLabel: '3–7 business days',
    isCriticalLeadTime: false,
    validityNote: 'Translations must match the exact original scan uploaded alongside them.',
    portalSlotName: 'Merged into the corresponding document slot',
    fileSpec: 'Original + Translation + Affidavit in 1 PDF · ≤ 4 MB',
    summary:
      'For any document not originally issued in English or French (e.g., birth certificate, marriage certificate, foreign PCC, tax receipts), IRCC requires a certified translation.',
    cecSpecificNote:
      'If translated by a certified Canadian translator (e.g., ATIO, STIBC, OTTIAQ), their seal/certification suffices. If translated by a non-certified translator abroad, you MUST include a notarized Translator’s Affidavit swearing accuracy—and applicants can NEVER translate their own documents.',
    rejectionRisk:
      'Uploading only the English translation without scanning the original source-language document in the same PDF.',
    conditionKey: 'hasNonEnglishDocs',
    criteria: [
      { id: 'tr-orig', label: 'Clear colour scan of original non-English/French document included' },
      { id: 'tr-stamp', label: 'Certified translator stamp OR notarized Translator Affidavit attached' },
      { id: 'tr-self', label: 'Confirmed translation was NOT performed by applicant or family member' },
    ],
  },
];

export interface TimelinePhase {
  id: string;
  phase: string;
  windowLabel: string;
  urgency: 'Action Now' | 'Verify Early' | 'Post-ITA Window';
  description: string;
  actions: string[];
}

export const TIMELINE_PHASES: TimelinePhase[] = [
  {
    id: 'now',
    phase: '01. Immediate Pre-ITA Priorities (While in Pool)',
    windowLabel: 'Start Today · 4–12 Weeks Lead Time',
    urgency: 'Action Now',
    description:
      'While waiting in the CEC pool, lock in the slowest external bottlenecks first so the 60-day post-ITA clock never traps you.',
    actions: [
      'Apply for Police Clearance Certificates (PCCs) for every country (except Canada) where you lived 6+ months in a row since age 18—if you already left that country permanently, these PCCs never expire.',
      'Request detailed Employment Reference Letters from past Canadian (and foreign, if claimed) employers with exact weekly hours, annual salary, dates, and NOC TEER duties.',
      'Audit your Language Test and ECA issue dates: confirm neither expires within the next 4–5 months.',
    ],
  },
  {
    id: 'near-ita',
    phase: '02. Pre-Submission Assembly (2 Weeks Before / At ITA)',
    windowLabel: 'At Draw Day · Days 1–14 Post-ITA',
    urgency: 'Verify Early',
    description:
      'Once your Invitation to Apply arrives, your CRS profile locks in snapshot form and the 60-calendar-day countdown begins.',
    actions: [
      'Request an updated letter from your current Canadian employer dated after or right around your ITA.',
      'Get your IRCC-compliant digital PR photo taken (must be within 6 months of e-APR submission).',
      'Reconcile your 10-year Personal, Address, and Travel History log with zero date gaps.',
      'Decide your Medical Exam route (use valid prior 5-yr in-Canada IME, book upfront Panel Physician exam, or prepare a placeholder LOE to receive post-ITA instructions).',
    ],
  },
  {
    id: 'post-ita',
    phase: '03. Final QA, PDF Merging & e-APR Submission',
    windowLabel: 'Days 15–50 Post-ITA (Target Early Submit)',
    urgency: 'Post-ITA Window',
    description:
      'Aim to submit by Day 40–45 rather than Day 59 so you have buffer time for portal outages or missing signatures.',
    actions: [
      'Merge multi-page bundles cleanly (Reference Letter + T4 + NOA + Pay Stubs into one PDF ≤ 4 MB per job).',
      'Upload your signed CEC Proof of Funds Exemption LOE in the Settlement Funds slot.',
      'Verify every character of passport numbers, TRF/ECA IDs, and job dates matches your Express Entry profile.',
      'Pay Processing + Right of Permanent Residence Fee (RPRF) upfront together to avoid a mid-process RPRF delay later.',
    ],
  },
];

export interface R10Pitfall {
  id: string;
  title: string;
  severity: 'Critical' | 'High';
  trigger: string;
  prevention: string;
}

export const R10_PITFALLS: R10Pitfall[] = [
  {
    id: 'r10-duties',
    title: 'Reference Letter Missing Weekly Hours, Salary, or Copy-Pasted NOC Duties',
    severity: 'Critical',
    trigger:
      'Submitting an HR employment verification letter that only confirms dates and title—or duties copied verbatim from the ESDC NOC website.',
    prevention:
      'Every letter must state weekly hours, total compensation, start/end dates, supervisor contact/signature, and original duties written in your company’s own words matching the NOC TEER lead statement.',
  },
  {
    id: 'r10-pcc-receipt',
    title: 'Submitting a PCC Application Receipt Without Explanation (or Wrong Country Scope)',
    severity: 'Critical',
    trigger:
      'Uploading only a BLS/FBI payment receipt without strong proof of timely application & LOE, or obtaining a state/local police check instead of the official national clearance.',
    prevention:
      'Order national PCCs before your ITA arrives. Check IRCC’s country-specific PCC page for the exact issuing authority.',
  },
  {
    id: 'r10-study-hours',
    title: 'Claiming Work Experience Gained While a Full-Time Student',
    severity: 'Critical',
    trigger:
      'Counting part-time jobs, co-op terms, or hours worked before submitting your PGWP application toward your 1-year CEC requirement.',
    prevention:
      'CEC experience only starts counting after you complete your program AND apply for a Post-Graduation Work Permit (or hold a valid Work Permit). Verify exact permit/submission dates.',
  },
  {
    id: 'r10-expiry',
    title: 'Language Test or ECA Expiring Before e-APR Submission Date',
    severity: 'High',
    trigger:
      'Assuming ITA locks your language test validity. If your IELTS/CELPIP turns 2 years old on Day 25 post-ITA and you submit on Day 30, you fail A11.2.',
    prevention:
      'Check your exact test date now. If it is approaching 22–23 months old, book a fresh test immediately or submit e-APR before the 2-year anniversary.',
  },
  {
    id: 'r10-pof-blank',
    title: 'Leaving CEC Proof of Funds Slot Empty or Uploading Misleading Balances',
    severity: 'High',
    trigger:
      'The IRCC upload portal still shows a mandatory "Proof of Means of Financial Support" slot for CEC invitees.',
    prevention:
      'Upload a clean 1-page signed Letter of Explanation stating you were invited under CEC and are exempt from settlement funds requirements.',
  },
  {
    id: 'r10-translation',
    title: 'Uploading a Translation Without the Original Source Document Scan',
    severity: 'High',
    trigger:
      'Submitting only the translated English PDF of a birth/marriage certificate or foreign PCC without the original-language scan and translator affidavit.',
    prevention:
      'Always merge: (1) colour scan of original document + (2) certified translation + (3) translator’s affidavit (if non-certified body) into one PDF.',
  },
];
