/**
 * All site copy lives here. To re-skin this demo for a real advocate,
 * replace the values in this file; components contain no hard-coded copy.
 *
 * EVERY name, enrolment number, case number, address and contact detail
 * below is a fictional placeholder for a PS Orbit Studio demo.
 */

export interface PracticeArea {
  slug: string;
  title: string;
  forums: string[];
  summary: string;
  covers: string[];
  statutes: string[];
}

export interface Matter {
  reference: string;
  forum: string;
  area: string;
  role: string;
  issue: string;
}

export interface Note {
  slug: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  body: { heading?: string; text: string }[];
}

export interface Step {
  title: string;
  text: string;
}

export const advocate = {
  name: 'Adv. Ananya Mehrotra',
  shortName: 'Ananya Mehrotra',
  initials: 'AM',
  designation: 'Advocate, High Court of Delhi',
  tagline: 'Writ, service and commercial matters before the High Court of Delhi and its tribunals.',
  enrolment: {
    number: 'D/XXXX/2014',
    council: 'Bar Council of Delhi',
    year: '2014',
    association: 'Delhi High Court Bar Association (member)',
    courts: 'High Court of Delhi, Supreme Court of India (on brief), CAT Principal Bench, NCLT New Delhi',
  },
  education: [
    { degree: 'LL.M. (Constitutional Law)', place: 'Placeholder University, New Delhi', year: '2016' },
    { degree: 'B.A. LL.B. (Hons.)', place: 'Placeholder Law School', year: '2014' },
  ],
  bio: [
    'Ananya Mehrotra has practised before the High Court of Delhi since her enrolment in 2014. Her work is concentrated in writ jurisdiction, service law and commercial disputes on the Original Side.',
    'Before setting up independent chambers in 2020, she spent six years as a junior in the chambers of a Senior Advocate, drafting and appearing in constitutional, service and arbitration matters.',
    'She appears regularly before the Central Administrative Tribunal and the National Company Law Tribunal, and briefs counsel before the Supreme Court in special leave petitions arising from her High Court practice.',
  ],
  memberships: [
    'Delhi High Court Bar Association',
    'Placeholder Arbitration Practitioners’ Forum',
  ],
  chamber: {
    lines: ['Chamber No. 000, Lawyers’ Chambers Block', 'High Court of Delhi, Sher Shah Road', 'New Delhi 110 003'],
    phone: '+91 11 0000 0000',
    email: 'chambers@mehrotra.example',
    hours: [
      { days: 'Monday to Friday', time: '5:00 pm to 8:00 pm, by appointment' },
      { days: 'Saturday', time: '11:00 am to 2:00 pm, by appointment' },
    ],
    directions:
      'The Lawyers’ Chambers Block is inside the High Court complex. Visitors need a court entry pass, issued at the reception gate on production of photo identification.',
  },
};

/**
 * Portrait: drop a 3:4 image at public/assets/mehrotra-portrait.jpg.
 * Until the file exists, the site shows the monogram instead.
 */
export const portrait = {
  src: 'assets/mehrotra-portrait.jpg',
  alt: 'Adv. Ananya Mehrotra, chamber portrait',
  caption: 'Adv. Ananya Mehrotra, chamber portrait',
  credit: 'Illustrative portrait for this demo.',
};

export const nav = [
  { path: '/', label: 'Overview' },
  { path: '/profile', label: 'Profile' },
  { path: '/practice', label: 'Practice areas' },
  { path: '/matters', label: 'Notable matters' },
  { path: '/notes', label: 'Legal notes' },
  { path: '/contact', label: 'Chamber contact' },
] as const;

export const practiceAreas: PracticeArea[] = [
  {
    slug: 'writ',
    title: 'Constitutional and writ jurisdiction',
    forums: ['High Court of Delhi', 'Supreme Court of India (on brief)'],
    summary:
      'Petitions under Articles 226 and 227 against action by government departments, regulators, universities and public sector bodies.',
    covers: [
      'Challenges to orders of statutory authorities',
      'Tender and contractual disputes with the State',
      'Education and admission matters',
      'Special leave petitions arising from High Court judgments',
    ],
    statutes: ['Constitution of India, Articles 14, 21, 226, 227'],
  },
  {
    slug: 'service',
    title: 'Service law',
    forums: ['Central Administrative Tribunal, Principal Bench', 'High Court of Delhi'],
    summary:
      'Recruitment, promotion, seniority, disciplinary and pension disputes of central and Delhi government employees.',
    covers: [
      'Original applications before the CAT',
      'Writ petitions against CAT orders',
      'Departmental enquiry and penalty challenges',
      'Pension and retiral benefit claims',
    ],
    statutes: ['Administrative Tribunals Act, 1985', 'CCS (CCA) Rules, 1965'],
  },
  {
    slug: 'commercial',
    title: 'Commercial disputes',
    forums: ['High Court of Delhi, Commercial Division', 'District Commercial Courts'],
    summary:
      'Suits and applications on the Original Side arising from contracts, supply arrangements and services.',
    covers: [
      'Recovery and damages suits',
      'Interim injunctions',
      'Pre-institution mediation',
      'Summary judgment applications',
    ],
    statutes: ['Commercial Courts Act, 2015', 'Code of Civil Procedure, 1908'],
  },
  {
    slug: 'arbitration',
    title: 'Arbitration',
    forums: ['Arbitral tribunals seated in Delhi', 'High Court of Delhi'],
    summary: 'Court proceedings in support of, and challenging, domestic arbitrations.',
    covers: [
      'Appointment of arbitrators under Section 11',
      'Interim measures under Section 9',
      'Challenges to awards under Section 34',
      'Execution of awards',
    ],
    statutes: ['Arbitration and Conciliation Act, 1996'],
  },
  {
    slug: 'insolvency',
    title: 'Insolvency',
    forums: ['NCLT, New Delhi', 'NCLAT'],
    summary: 'Proceedings for creditors and corporate debtors under the Insolvency and Bankruptcy Code.',
    covers: ['Section 7 and Section 9 applications', 'Objections to admission', 'Appeals before the NCLAT'],
    statutes: ['Insolvency and Bankruptcy Code, 2016'],
  },
  {
    slug: 'criminal',
    title: 'Criminal proceedings',
    forums: ['High Court of Delhi', 'Sessions Courts, Delhi'],
    summary: 'Bail and quashing proceedings, mainly in economic and cheque dishonour matters.',
    covers: ['Regular and anticipatory bail', 'Quashing under Section 528 BNSS', 'Complaints under Section 138, NI Act'],
    statutes: ['Bharatiya Nagarik Suraksha Sanhita, 2023', 'Negotiable Instruments Act, 1881'],
  },
];

export const mattersIntro =
  'A selection of the kinds of matters the chamber has appeared in. They are listed to describe the practice, not its results. Case numbers are withheld, and no outcome in one matter indicates the outcome of another.';

export const matters: Matter[] = [
  {
    reference: 'W.P.(C) XXXX/2025',
    forum: 'High Court of Delhi',
    area: 'Writ',
    role: 'For the petitioners',
    issue: 'A batch of petitions by contractual teaching staff on the applicability of a regularisation policy.',
  },
  {
    reference: 'O.A. XXXX/2024',
    forum: 'CAT, Principal Bench',
    area: 'Service',
    role: 'For the applicant',
    issue: 'Seniority of a directly recruited officer against officers promoted in the same recruitment year.',
  },
  {
    reference: 'CS(COMM) XXX/2024',
    forum: 'High Court of Delhi, Commercial Division',
    area: 'Commercial',
    role: 'For the defendant',
    issue: 'A recovery suit on a software services contract, including the question of whether mediation under Section 12A was required.',
  },
  {
    reference: 'ARB.P. XXX/2025',
    forum: 'High Court of Delhi',
    area: 'Arbitration',
    role: 'For the petitioner',
    issue: 'Appointment of a sole arbitrator where the contract named an officer of one party as the arbitrator.',
  },
  {
    reference: 'C.P. (IB) XXX/2024',
    forum: 'NCLT, New Delhi',
    area: 'Insolvency',
    role: 'For the corporate debtor',
    issue: 'Whether a pre-existing dispute barred admission of an operational creditor’s application.',
  },
  {
    reference: 'CRL.M.C. XXXX/2025',
    forum: 'High Court of Delhi',
    area: 'Criminal',
    role: 'For the petitioner',
    issue: 'Quashing of a cheque dishonour complaint against a non-executive director.',
  },
];

export const focus = [
  {
    title: 'Writs against public authorities',
    text: 'The largest part of the practice: drafting and arguing petitions that test the legality of administrative decisions.',
  },
  {
    title: 'Service disputes of government employees',
    text: 'Regular appearances before the CAT Principal Bench, and in writ petitions that follow its orders.',
  },
  {
    title: 'Original Side commercial work',
    text: 'Commercial suits and arbitration petitions in the High Court’s original jurisdiction.',
  },
];

export const steps: Step[] = [
  { title: 'Request an appointment', text: 'By telephone or email to the chamber. The website is not used to accept briefs.' },
  { title: 'Conflict check', text: 'Names of the parties are checked before any documents are reviewed.' },
  { title: 'First meeting', text: 'The documents are read with you, and the options and timelines are explained.' },
  { title: 'Engagement', text: 'Scope of work and professional fees are agreed in writing, in person, before any filing.' },
];

export const notes: Note[] = [
  {
    slug: 'article-226-alternative-remedy',
    title: 'Writ petitions and the rule of alternative remedy',
    category: 'Constitutional law',
    date: '2 December 2026',
    summary:
      'Why the High Court may decline a writ petition when a statutory appeal is available, and the recognised exceptions.',
    body: [
      {
        text: 'The High Court’s power under Article 226 is wide, but it is discretionary. Where a statute provides an effective appeal or revision, the court will usually ask the petitioner to use it first.',
      },
      {
        heading: 'Recognised exceptions',
        text: 'The Supreme Court has held that the existence of an alternative remedy is not an absolute bar. A writ petition may still be entertained where a fundamental right is in issue, where the principles of natural justice have been violated, where the order was passed without jurisdiction, or where the vires of a statute is challenged.',
      },
      {
        heading: 'In practice',
        text: 'A petition that relies on an exception should say so plainly and early, and explain why the statutory remedy would not be adequate on the facts.',
      },
    ],
  },
  {
    slug: 'cat-limitation',
    title: 'Limitation before the Central Administrative Tribunal',
    category: 'Service law',
    date: '18 November 2026',
    summary: 'The one-year period under Section 21 of the Administrative Tribunals Act, and when delay can be condoned.',
    body: [
      {
        text: 'Section 21 of the Administrative Tribunals Act, 1985 generally requires an original application to be filed within one year of the final order on the grievance.',
      },
      {
        heading: 'Representations and delay',
        text: 'Where the employee has made a representation and no order has been passed on it within six months, the one-year period is counted from the end of those six months. Repeated representations do not by themselves extend limitation.',
      },
      {
        heading: 'Condonation',
        text: 'The Tribunal may admit an application after the period if sufficient cause is shown. The explanation for delay should be specific and supported by documents.',
      },
    ],
  },
  {
    slug: 'section-11-appointment',
    title: 'Unilateral appointment of arbitrators',
    category: 'Arbitration',
    date: '30 October 2026',
    summary: 'Clauses that let one party alone appoint the sole arbitrator, and how courts have treated them.',
    body: [
      {
        text: 'Many standard-form contracts allow one party, often through its own officer, to appoint a sole arbitrator. The Supreme Court has held that a person who is ineligible to act as an arbitrator cannot appoint one either.',
      },
      {
        heading: 'Effect on proceedings',
        text: 'Where a clause of this kind is relied on, the other party may approach the High Court under Section 11 for appointment of an independent arbitrator.',
      },
      {
        heading: 'Points to check',
        text: 'Whether the right to object has been waived in writing after the dispute arose, and whether the arbitration has already commenced, can both affect the remedy.',
      },
    ],
  },
  {
    slug: 'section-138-directors',
    title: 'Cheque dishonour complaints against company directors',
    category: 'Criminal law',
    date: '14 October 2026',
    summary: 'When a director can be made liable under Section 141 of the Negotiable Instruments Act.',
    body: [
      {
        text: 'Where a cheque issued by a company is dishonoured, Section 141 extends liability to persons who were in charge of, and responsible to, the company for the conduct of its business at the relevant time.',
      },
      {
        heading: 'Specific averments',
        text: 'The complaint must contain specific averments about the role of each director. A bare statement that a person was a director is generally not enough, particularly for non-executive and independent directors.',
      },
      {
        heading: 'Remedy',
        text: 'A director against whom the necessary averments are missing may seek quashing of the summons before the High Court.',
      },
    ],
  },
];

export const disclaimer = {
  title: 'Disclaimer',
  intro:
    'As per the rules of the Bar Council of India, advocates are not permitted to solicit work or advertise. By entering this website you acknowledge the following:',
  points: [
    'Rule 36 of the Bar Council of India Rules prohibits advocates from soliciting work or advertising, whether directly or indirectly.',
    'You are visiting this website voluntarily, of your own accord, to obtain general information. There has been no advertisement, personal communication, solicitation, invitation or inducement of any sort from the advocate or anyone on her behalf.',
    'The material on this website is for general information only. It is not legal advice, and using this website or contacting the chamber does not create an advocate-client relationship.',
  ],
  full: [
    'The information on this website is provided at the visitor’s request and for informational purposes only. It should not be interpreted as soliciting or advertisement.',
    'The advocate is not liable for any consequence of any action taken by a person relying on material or information on this website. Visitors with a legal issue should seek independent legal advice.',
    'Content on this website reflects the law as understood on the date of publication and may not reflect later changes.',
    'Links to external websites are provided for convenience. The advocate does not endorse, and is not responsible for, their content.',
    'Information sent to the chamber by email or telephone before an advocate-client relationship is formally established will not be treated as confidential or privileged.',
  ],
  demoNote:
    'This is a demonstration website by PS Orbit Studio. The advocate’s name, enrolment number, case references, address and contact details are fictional placeholders.',
};

export const footer = {
  credit: 'Demo website designed by PS Orbit Studio.',
  placeholderNote:
    'All names, enrolment numbers, case references, addresses and contact details on this site are fictional placeholders.',
};
