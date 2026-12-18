/**
 * All site copy lives here. To re-skin this demo for a real advocate,
 * replace the values in this file; components contain no hard-coded copy.
 *
 * EVERY name, enrolment number, address and contact detail below is a
 * fictional placeholder for a PS Orbit Studio demo.
 */

export interface Court {
  name: string;
  detail: string;
}

export interface PracticeArea {
  title: string;
  text: string;
  law: string;
}

export interface InfoNote {
  title: string;
  points: string[];
  law: string;
}

export const advocate = {
  name: 'Adv. Saurabh Awasthi',
  shortName: 'Saurabh Awasthi',
  designation: 'Advocate, District and Sessions Court, Lucknow',
  intro:
    'Civil, criminal and family matters in the courts of Lucknow district, with occasional appearances before the Lucknow Bench of the High Court.',
  enrolment: {
    number: 'UP/XXXX/2020',
    council: 'Bar Council of Uttar Pradesh',
    year: '2020',
    association: 'Member, Placeholder District Bar Association, Lucknow',
  },
  background: [
    'Saurabh Awasthi enrolled with the Bar Council of Uttar Pradesh in 2020 after completing his LL.B. at a Lucknow law faculty. He trained for three years in the chamber of a senior trial lawyer at the Lucknow civil court before starting an independent practice in 2023.',
    'His practice is a general district court practice: bail and criminal trials, civil suits about property and injunctions, family and maintenance proceedings, cheque dishonour complaints, and consumer and motor accident claims.',
    'He works in Hindi and English, and keeps a small chamber at the civil court compound.',
  ],
  languages: 'Hindi and English',
  practiceSince: 'Since 2023',
  courtsSummary: 'District and Sessions Court, Lucknow; Lucknow Bench of the High Court',
  chamber: {
    lines: ['Chamber No. 00, Advocates’ Chamber Block', 'Civil Court Compound', 'Lucknow 226 001, Uttar Pradesh'],
    phone: '+91 522 000 0000',
    email: 'chamber@awasthi.example',
    hours: [
      { days: 'Monday to Saturday', time: '4:30 pm to 7:30 pm' },
      { days: 'Sunday and court holidays', time: 'Closed' },
    ],
    hoursNote: 'Meetings are by prior appointment only.',
    noBriefs: 'Briefs and instructions are not accepted through this website.',
  },
};

/**
 * Portrait: drop a 3:4 image at public/assets/awasthi-portrait.jpg.
 * Shown in the hero. If the file is missing, the frame is hidden.
 */
export const portrait = {
  src: 'assets/awasthi-portrait.jpg',
  alt: 'Adv. Saurabh Awasthi, chamber portrait',
  caption: 'Adv. Saurabh Awasthi, chamber portrait',
  credit: 'Illustrative portrait for this demo.',
  initials: 'SA',
};

export const nav = [
  { id: 'background', label: 'Background' },
  { id: 'enrolment', label: 'Enrolment & courts' },
  { id: 'practice', label: 'Practice areas' },
  { id: 'notes', label: 'Notes' },
  { id: 'chamber', label: 'Chamber' },
] as const;

export const courts: Court[] = [
  { name: 'District and Sessions Court, Lucknow', detail: 'Bail, criminal trials and criminal revisions.' },
  { name: 'Civil Courts, Lucknow', detail: 'Suits for injunction, declaration, partition and possession.' },
  { name: 'Family Court, Lucknow', detail: 'Divorce, maintenance, custody and guardianship.' },
  { name: 'District Consumer Commission, Lucknow', detail: 'Consumer complaints within the District Commission’s limits.' },
  { name: 'Motor Accident Claims Tribunal', detail: 'Compensation claims arising from road accidents.' },
  { name: 'High Court, Lucknow Bench', detail: 'Bail applications and criminal revisions, on occasion.' },
];

export const practiceAreas: PracticeArea[] = [
  {
    title: 'Criminal matters',
    text: 'Bail and anticipatory bail, representation at trial, and revisions.',
    law: 'Bharatiya Nagarik Suraksha Sanhita, 2023; Bharatiya Nyaya Sanhita, 2023',
  },
  {
    title: 'Civil and property suits',
    text: 'Injunctions, declarations of title, partition and possession of property.',
    law: 'Code of Civil Procedure, 1908; Specific Relief Act, 1963',
  },
  {
    title: 'Family and maintenance',
    text: 'Divorce, restitution, maintenance and custody of children.',
    law: 'Hindu Marriage Act, 1955; Section 144 BNSS',
  },
  {
    title: 'Cheque dishonour',
    text: 'Complaints and defence in cases of dishonoured cheques.',
    law: 'Negotiable Instruments Act, 1881, Section 138',
  },
  {
    title: 'Consumer complaints',
    text: 'Complaints about deficient services and defective goods.',
    law: 'Consumer Protection Act, 2019',
  },
  {
    title: 'Revenue and mutation',
    text: 'Mutation of land records and related proceedings before revenue courts.',
    law: 'Uttar Pradesh Revenue Code, 2006',
  },
];

export const notesIntro =
  'Short notes on questions that often come up in district court practice. They are general information, not legal advice on any particular case.';

export const notes: InfoNote[] = [
  {
    title: 'Timelines in a cheque dishonour case',
    points: [
      'A written demand notice must be sent to the drawer within 30 days of receiving the bank’s return memo.',
      'The drawer then has 15 days from receiving the notice to pay the amount.',
      'If payment is not made, the complaint must be filed within one month after those 15 days end. A court may condone delay if sufficient cause is shown.',
    ],
    law: 'Negotiable Instruments Act, 1881, Sections 138 and 142',
  },
  {
    title: 'Who can claim maintenance',
    points: [
      'A wife who is unable to maintain herself, minor children, and parents unable to maintain themselves can apply for a monthly maintenance allowance.',
      'This provision was earlier Section 125 of the Code of Criminal Procedure. Since 1 July 2024 it is Section 144 of the BNSS.',
      'Proceedings can be filed where the applicant or the respondent resides.',
    ],
    law: 'Bharatiya Nagarik Suraksha Sanhita, 2023, Section 144',
  },
  {
    title: 'Which consumer commission hears a complaint',
    points: [
      'District Commissions hear complaints where the value of goods or services paid for is up to ₹50 lakh.',
      'State Commissions hear those above ₹50 lakh and up to ₹2 crore. The National Commission hears those above ₹2 crore.',
      'A complaint can generally be filed where the complainant lives or works.',
    ],
    law: 'Consumer Protection Act, 2019, and the 2021 jurisdiction rules',
  },
  {
    title: 'Mutation is not a decision on title',
    points: [
      'Mutation (dakhil kharij) updates the revenue record to show who is in possession for revenue purposes.',
      'An entry in the revenue record does not by itself decide who owns the land. Disputes about title are decided by a competent court.',
    ],
    law: 'Uttar Pradesh Revenue Code, 2006',
  },
];

export const disclaimer = {
  title: 'Disclaimer',
  intro:
    'The Bar Council of India does not permit advocates to solicit work or advertise. Before entering this website, please read and accept the following.',
  points: [
    'Under Rule 36 of the Bar Council of India Rules, advocates may not solicit work or advertise in any manner, directly or indirectly.',
    'You are visiting this website on your own initiative to obtain general information. There has been no solicitation, advertisement, invitation or inducement of any kind by the advocate or anyone acting for him.',
    'Nothing on this website is legal advice. Using it, or contacting the chamber, does not create an advocate-client relationship.',
  ],
  full: [
    'The information on this website is shared only at the visitor’s request and for information. It is not an advertisement or an attempt to solicit work.',
    'The content is general and may not reflect the latest changes in law. Please consult a qualified advocate about the facts of your own matter.',
    'The advocate is not responsible for any action taken on the basis of this website.',
    'Information sent to the chamber before an advocate-client relationship is formally established is not treated as confidential.',
  ],
  demoNote:
    'This is a demonstration website by PS Orbit Studio. The advocate’s name, enrolment number, address and contact details are fictional placeholders.',
};

export const footer = {
  credit: 'Demo website designed by PS Orbit Studio.',
  placeholderNote: 'All names, enrolment numbers, addresses and contact details on this site are fictional placeholders.',
};
