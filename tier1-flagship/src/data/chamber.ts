/**
 * All site copy lives here. To re-skin this demo for a real advocate,
 * replace the values in this file; components contain no hard-coded copy.
 *
 * EVERY name, enrolment number, address and contact detail below is a
 * fictional placeholder for a PS Orbit Studio demo.
 */

export interface PracticeArea {
  id: string;
  forum: string;
  title: string;
  summary: string;
  work: string[];
  statutes: string[];
}

export interface Engagement {
  matter: string;
  forum: string;
  stage: string;
}

export interface Court {
  name: string;
  detail: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  detail: string;
}

export interface Member {
  name: string;
  role: string;
  enrolment: string;
}

export interface LegalNote {
  id: string;
  title: string;
  topic: string;
  date: string;
  readMinutes: number;
  summary: string;
  body: string[];
}

export const chamber = {
  shortName: 'Kulkarni',
  fullName: 'Adv. Raghavendra Kulkarni & Associates',
  descriptor: 'Chambers',
  advocate: 'Adv. Raghavendra Kulkarni',
  initials: 'RK',
  enrolment: 'MAH/XXXX/2018',
  barCouncil: 'Bar Council of Maharashtra & Goa',
  heroLine:
    'Advocates practising before the Bombay High Court, the Supreme Court of India and the commercial tribunals of Mumbai.',
  address: [
    'Chamber 14, Third Floor',
    'Placeholder House, Fort',
    'Mumbai 400 001',
  ],
  phone: '+91 22 0000 0000',
  email: 'chambers@kulkarni.example',
  hours: 'Monday to Saturday, by prior appointment',
  noBriefsNote:
    'The chambers does not accept briefs or instructions through this website.',
};

/**
 * Portrait: drop a 3:4 image at public/assets/kulkarni-portrait.jpg.
 * Until the file exists, the site shows the engraved seal instead.
 */
export const portrait = {
  src: 'assets/kulkarni-portrait.jpg',
  alt: 'Adv. Raghavendra Kulkarni, chamber portrait',
  caption: 'Adv. Raghavendra Kulkarni, chamber portrait',
  credit: 'Illustrative portrait for this demo.',
};

export const navSections = [
  { id: 'profile', label: 'Profile' },
  { id: 'practice', label: 'Practice areas' },
  { id: 'engagements', label: 'Areas of engagement' },
  { id: 'courts', label: 'Courts of practice' },
  { id: 'notes', label: 'Legal notes' },
  { id: 'chamber', label: 'Chamber & contact' },
] as const;

export const courtStrip = [
  'Supreme Court of India',
  'Bombay High Court',
  'NCLT, Mumbai Bench',
  'City Civil Court, Mumbai',
  'MahaRERA',
];

export const philosophy = {
  quote:
    'A brief is read three times: once for the facts, once for the law, and once for what the other side will say about both.',
  attribution: 'Raghavendra Kulkarni',
  paragraphs: [
    'The chambers keeps a deliberately small docket. Every matter is prepared by the advocate who will argue it, with the associates working from the same file.',
    'Pleadings are drafted to be read by a bench with a long board, so they are short, indexed and precise about the relief sought.',
  ],
};

export const practiceAreas: PracticeArea[] = [
  {
    id: 'commercial',
    forum: 'Bombay High Court, Commercial Division',
    title: 'Commercial and contract disputes',
    summary:
      'Suits arising from supply, distribution, licensing and services contracts, from pre-institution mediation to trial.',
    work: [
      'Pre-institution mediation under Section 12A',
      'Summary suits and recovery proceedings',
      'Interim injunctions and deposit applications',
    ],
    statutes: ['Commercial Courts Act, 2015', 'Code of Civil Procedure, 1908', 'Specific Relief Act, 1963'],
  },
  {
    id: 'arbitration',
    forum: 'Arbitral tribunals and the High Court',
    title: 'Arbitration',
    summary:
      'Representation in institutional and ad hoc arbitrations seated in Mumbai, and in court proceedings that support or challenge them.',
    work: [
      'Section 9 and Section 17 interim measures',
      'Section 34 challenges and Section 37 appeals',
      'Enforcement of domestic and foreign awards',
    ],
    statutes: ['Arbitration and Conciliation Act, 1996'],
  },
  {
    id: 'writ',
    forum: 'High Court, Appellate Side and Supreme Court',
    title: 'Constitutional and writ matters',
    summary:
      'Writ petitions against regulatory and administrative action, and special leave petitions before the Supreme Court.',
    work: [
      'Petitions under Articles 226 and 227',
      'Special leave petitions under Article 136',
      'Service, tender and licensing challenges',
    ],
    statutes: ['Constitution of India'],
  },
  {
    id: 'insolvency',
    forum: 'NCLT, Mumbai Bench and NCLAT',
    title: 'Insolvency and restructuring',
    summary:
      'Applications by financial and operational creditors, and responses for corporate debtors and their promoters.',
    work: [
      'Section 7 and Section 9 applications',
      'Claims before resolution professionals',
      'Appeals before the NCLAT',
    ],
    statutes: ['Insolvency and Bankruptcy Code, 2016'],
  },
  {
    id: 'property',
    forum: 'City Civil Court and MahaRERA',
    title: 'Property and real estate',
    summary:
      'Title, tenancy and redevelopment disputes, and homebuyer and promoter proceedings before the real estate regulator.',
    work: [
      'Declaration and possession suits',
      'Society redevelopment disputes',
      'Complaints and appeals under RERA',
    ],
    statutes: ['Real Estate (Regulation and Development) Act, 2016', 'Transfer of Property Act, 1882'],
  },
  {
    id: 'criminal',
    forum: 'Sessions Court and High Court',
    title: 'White-collar criminal matters',
    summary:
      'Defence in economic offences, cheque dishonour and fraud complaints, including bail and quashing proceedings.',
    work: [
      'Anticipatory and regular bail',
      'Quashing petitions under Section 528 BNSS',
      'Complaints under Section 138, NI Act',
    ],
    statutes: ['Bharatiya Nagarik Suraksha Sanhita, 2023', 'Negotiable Instruments Act, 1881'],
  },
];

export const engagements: Engagement[] = [
  { matter: 'Recovery on unpaid invoices under a supply contract', forum: 'Commercial Division, Bombay HC', stage: 'Mediation to trial' },
  { matter: 'Interim protection of assets pending arbitration', forum: 'Bombay HC, Section 9', stage: 'Urgent hearing' },
  { matter: 'Challenge to a tender disqualification', forum: 'Bombay HC, Article 226', stage: 'Admission and final hearing' },
  { matter: 'Operational creditor application', forum: 'NCLT, Mumbai Bench', stage: 'Admission' },
  { matter: 'Society redevelopment dispute', forum: 'City Civil Court, Mumbai', stage: 'Interim relief' },
  { matter: 'Special leave petition from a High Court judgment', forum: 'Supreme Court of India', stage: 'Notice' },
];

export const engagementNote =
  'These describe the kinds of matters the chambers appears in. They are not a record of outcomes, and no result in one matter indicates a result in another.';

export const courts: Court[] = [
  { name: 'Supreme Court of India', detail: 'Special leave petitions and appeals, instructed through Advocates-on-Record.' },
  { name: 'Bombay High Court', detail: 'Original and Appellate Sides at the principal seat, Mumbai.' },
  { name: 'NCLT and NCLAT', detail: 'Mumbai Bench of the tribunal, and appeals before the appellate tribunal.' },
  { name: 'Arbitral tribunals', detail: 'Institutional and ad hoc arbitrations seated in Mumbai.' },
  { name: 'City Civil and Sessions Court', detail: 'Civil suits and criminal proceedings in Greater Mumbai.' },
  { name: 'MahaRERA', detail: 'Complaints and appeals under the real estate statute.' },
];

export const timeline: TimelineEntry[] = [
  { year: '2013', title: 'Five-year law course', detail: 'B.L.S., LL.B., University of Mumbai.' },
  { year: '2018', title: 'Enrolled as an advocate', detail: 'Bar Council of Maharashtra & Goa, MAH/XXXX/2018.' },
  { year: '2018', title: 'Junior in senior chambers', detail: 'Four years in the chambers of a Senior Advocate on the Original Side.' },
  { year: '2022', title: 'Independent chambers', detail: 'Chambers established at Fort, Mumbai.' },
  { year: '2024', title: 'Associates join', detail: 'Two associates join; Supreme Court matters briefed from Mumbai.' },
];

export const members: Member[] = [
  { name: 'Adv. Raghavendra Kulkarni', role: 'Principal advocate', enrolment: 'MAH/XXXX/2018' },
  { name: 'Adv. Meera Deshpande', role: 'Associate', enrolment: 'MAH/XXXX/2020' },
  { name: 'Adv. Kabir Shah', role: 'Associate', enrolment: 'MAH/XXXX/2022' },
];

export const notes: LegalNote[] = [
  {
    id: 'section-9',
    title: 'Interim relief before an arbitral tribunal is constituted',
    topic: 'Arbitration',
    date: '12 November 2026',
    readMinutes: 3,
    summary:
      'When a party may approach the court under Section 9, and why the court steps back once a tribunal is in place.',
    body: [
      'Section 9 of the Arbitration and Conciliation Act, 1996 allows a party to seek interim measures from a court before, during or after arbitral proceedings. It is most often used before the tribunal exists, when assets or evidence need protecting urgently.',
      'After the 2015 amendment, Section 9(3) limits this. Once the tribunal is constituted, a court will ordinarily not entertain a Section 9 application unless the remedy under Section 17, before the tribunal itself, would not be efficacious.',
      'A party that obtains interim relief before the arbitration begins is also expected to start the arbitration within the period the statute prescribes.',
    ],
  },
  {
    id: 'section-12a',
    title: 'Pre-institution mediation in commercial suits',
    topic: 'Commercial litigation',
    date: '28 October 2026',
    readMinutes: 2,
    summary:
      'Section 12A of the Commercial Courts Act requires mediation before most commercial suits are filed.',
    body: [
      'A commercial suit that does not seek urgent interim relief must first go through pre-institution mediation under Section 12A of the Commercial Courts Act, 2015.',
      'The Supreme Court has treated this requirement as mandatory, so a plaint filed without it, and without a genuine claim to urgent relief, is open to rejection.',
      'Whether a suit genuinely seeks urgent interim relief is judged from the plaint and the circumstances, not from the label the plaintiff gives it.',
    ],
  },
  {
    id: 'new-codes',
    title: 'The new criminal codes in practice',
    topic: 'Criminal procedure',
    date: '9 October 2026',
    readMinutes: 3,
    summary:
      'Since 1 July 2024, offences, procedure and evidence are governed by the BNS, BNSS and BSA.',
    body: [
      'The Bharatiya Nyaya Sanhita, the Bharatiya Nagarik Suraksha Sanhita and the Bharatiya Sakshya Adhiniyam replaced the Indian Penal Code, the Code of Criminal Procedure and the Indian Evidence Act with effect from 1 July 2024.',
      'Familiar provisions have new numbers. The High Court’s inherent power to quash proceedings, formerly Section 482 of the CrPC, now sits in Section 528 of the BNSS.',
      'Which code applies depends on when the offence was committed and when proceedings began, so older matters can still run under the earlier statutes.',
    ],
  },
];

export const notesDisclaimer =
  'Legal notes are general information on the law as it stood on the date shown. They are not legal advice on any particular situation.';

export const disclaimer = {
  title: 'Disclaimer',
  intro:
    'The Bar Council of India does not permit advocates to solicit work or advertise. Please read and accept the following before entering this website.',
  points: [
    'Under Rule 36 of the Bar Council of India Rules, advocates may not solicit work or advertise, directly or indirectly.',
    'You are accessing this website of your own accord, to obtain general information about the advocates and their practice. There has been no solicitation, advertisement, invitation or inducement of any kind from the advocates or anyone acting for them.',
    'Nothing on this website is legal advice, and reading it or contacting the chambers does not create an advocate-client relationship.',
  ],
  full: [
    'The information on this website is provided only at the request of the visitor, for informational purposes. It is not an advertisement and should not be read as an attempt to solicit work.',
    'The content is general in nature and may not reflect the current state of the law. It should not be relied upon as a substitute for advice from a qualified advocate on the facts of a specific matter.',
    'The advocates are not responsible for any action taken on the basis of the information on this website. Any links to third-party websites are provided for convenience only, and the advocates do not endorse their content.',
    'Any communication sent through the contact details on this website will not be treated as confidential or privileged unless an advocate-client relationship has been formally established.',
  ],
  demoNote:
    'This is a demonstration website by PS Orbit Studio. The names, enrolment numbers, address and contact details are fictional placeholders.',
};

export const footer = {
  credit: 'Demo website designed by PS Orbit Studio.',
  placeholderNote:
    'All names, enrolment numbers, addresses and contact details on this site are fictional placeholders.',
};
