export type SubmissionStatus =
  | "Submitted"
  | "Under Review"
  | "Approved"
  | "Revisions";

export interface TimelineStep {
  label: string;
  date: string;
  done: boolean;
}

export interface Submission {
  id: string;
  title: string;
  author: string;
  email: string;
  department: string;
  submitted: string;
  status: SubmissionStatus;
  abstract: string;
  coAuthors: string[];
  keywords: string[];
  reviewerNotes: string;
  reviewer: string;
  timeline: TimelineStep[];
}

export const DEPARTMENTS = [
  "Computer Science",
  "Biomedical Engineering",
  "Physics",
  "Economics",
  "Neuroscience",
  "Environmental Science",
  "Mechanical Engineering",
  "Psychology",
  "Mathematics",
  "Chemistry",
  "Political Science",
  "Materials Science",
] as const;

export const STATUSES: SubmissionStatus[] = [
  "Submitted",
  "Under Review",
  "Approved",
  "Revisions",
];

// Deterministic sample data — no Math.random / Date.now to avoid hydration drift.
export const SUBMISSIONS: Submission[] = [
  {
    id: "CR-2026-0142",
    title: "Attention-Guided Graph Networks for Protein Folding Prediction",
    author: "Aisha Rahman",
    email: "a.rahman@campus.edu",
    department: "Computer Science",
    submitted: "2026-07-14",
    status: "Under Review",
    abstract:
      "We introduce a graph attention architecture that predicts tertiary protein structure from residue-level embeddings, achieving competitive accuracy against diffusion baselines while cutting inference cost by 38%. The model generalizes to unseen fold families through a curriculum of contact-map objectives.",
    coAuthors: ["Aisha Rahman", "Dr. Leon Wu"],
    keywords: ["graph neural networks", "protein folding", "attention", "structural biology"],
    reviewerNotes:
      "Strong empirical results. Reviewer requests an ablation isolating the curriculum schedule and clarification of the contact-map loss weighting.",
    reviewer: "Dr. Priya Nadar",
    timeline: [
      { label: "Submitted", date: "2026-07-14", done: true },
      { label: "Desk screen passed", date: "2026-07-16", done: true },
      { label: "Assigned to peer review", date: "2026-07-18", done: true },
      { label: "Decision", date: "Pending", done: false },
    ],
  },
  {
    id: "CR-2026-0138",
    title: "Wearable Biosensors for Continuous Glucose Estimation via Sweat Analytes",
    author: "Marcus Feld",
    email: "m.feld@campus.edu",
    department: "Biomedical Engineering",
    submitted: "2026-07-11",
    status: "Approved",
    abstract:
      "A flexible microfluidic patch correlates sweat lactate and glucose gradients to blood glucose within a mean absolute error of 8.4 mg/dL across 42 participants, offering a non-invasive monitoring pathway for pre-diabetic screening.",
    coAuthors: ["Marcus Feld", "Dr. Elena Vostrikova", "Sam Ojo"],
    keywords: ["biosensors", "microfluidics", "glucose", "wearables"],
    reviewerNotes:
      "Accepted. Rigorous validation cohort and clear clinical framing. Recommended for the departmental showcase.",
    reviewer: "Dr. Harold Chen",
    timeline: [
      { label: "Submitted", date: "2026-07-11", done: true },
      { label: "Desk screen passed", date: "2026-07-12", done: true },
      { label: "Peer review complete", date: "2026-07-19", done: true },
      { label: "Approved", date: "2026-07-21", done: true },
    ],
  },
  {
    id: "CR-2026-0135",
    title: "Topological Signatures of Quantum Phase Transitions in Kagome Lattices",
    author: "Yuki Tanaka",
    email: "y.tanaka@campus.edu",
    department: "Physics",
    submitted: "2026-07-09",
    status: "Revisions",
    abstract:
      "Using tensor-network simulations we map Berry-curvature invariants across a doping range of a kagome antiferromagnet, revealing a previously unreported intermediate topological order between the spin-liquid and ordered phases.",
    coAuthors: ["Yuki Tanaka"],
    keywords: ["condensed matter", "topology", "kagome", "quantum phases"],
    reviewerNotes:
      "Promising, but the finite-size scaling analysis is insufficient to claim a distinct phase. Revise with larger bond dimensions and a comparison to DMRG.",
    reviewer: "Dr. Priya Nadar",
    timeline: [
      { label: "Submitted", date: "2026-07-09", done: true },
      { label: "Desk screen passed", date: "2026-07-10", done: true },
      { label: "Revisions requested", date: "2026-07-20", done: true },
      { label: "Resubmission", date: "Pending", done: false },
    ],
  },
  {
    id: "CR-2026-0131",
    title: "Behavioral Nudges and Loan Default: Evidence from a Campus Microfinance Trial",
    author: "Priya Kapoor",
    email: "p.kapoor@campus.edu",
    department: "Economics",
    submitted: "2026-07-06",
    status: "Under Review",
    abstract:
      "A randomized field experiment among 1,200 student borrowers finds that framing repayment reminders around peer commitment reduces 90-day default rates by 6.1 percentage points, with heterogeneous effects by income bracket.",
    coAuthors: ["Priya Kapoor", "Dr. Samuel Adeyemi"],
    keywords: ["behavioral economics", "microfinance", "field experiment", "RCT"],
    reviewerNotes:
      "Reviewer flagged the need for a robustness check on attrition and requested pre-registration details.",
    reviewer: "Dr. Nora Bright",
    timeline: [
      { label: "Submitted", date: "2026-07-06", done: true },
      { label: "Desk screen passed", date: "2026-07-08", done: true },
      { label: "Assigned to peer review", date: "2026-07-12", done: true },
      { label: "Decision", date: "Pending", done: false },
    ],
  },
  {
    id: "CR-2026-0127",
    title: "Decoding Spatial Memory Consolidation with Closed-Loop Optogenetics",
    author: "Daniel Osei",
    email: "d.osei@campus.edu",
    department: "Neuroscience",
    submitted: "2026-07-03",
    status: "Submitted",
    abstract:
      "We describe a closed-loop stimulation protocol that selectively disrupts hippocampal sharp-wave ripples during sleep, quantifying a causal deficit in spatial recall the following day across a rodent cohort.",
    coAuthors: ["Daniel Osei", "Dr. Mei Lin"],
    keywords: ["neuroscience", "optogenetics", "memory", "hippocampus"],
    reviewerNotes: "Awaiting desk screen assignment.",
    reviewer: "Unassigned",
    timeline: [
      { label: "Submitted", date: "2026-07-03", done: true },
      { label: "Desk screen", date: "Pending", done: false },
      { label: "Peer review", date: "Pending", done: false },
      { label: "Decision", date: "Pending", done: false },
    ],
  },
  {
    id: "CR-2026-0124",
    title: "Carbon Flux Modeling of Restored Coastal Wetlands Under Sea-Level Rise",
    author: "Sofia Marchetti",
    email: "s.marchetti@campus.edu",
    department: "Environmental Science",
    submitted: "2026-06-30",
    status: "Approved",
    abstract:
      "A coupled hydrological-biogeochemical model projects that restored salt marshes can remain net carbon sinks under moderate sea-level scenarios, contingent on sediment supply thresholds we quantify for three estuarine sites.",
    coAuthors: ["Sofia Marchetti", "Dr. Owen Blackwood"],
    keywords: ["blue carbon", "wetlands", "climate", "biogeochemistry"],
    reviewerNotes:
      "Accepted with minor edits already incorporated. Excellent policy relevance and transparent uncertainty reporting.",
    reviewer: "Dr. Nora Bright",
    timeline: [
      { label: "Submitted", date: "2026-06-30", done: true },
      { label: "Desk screen passed", date: "2026-07-01", done: true },
      { label: "Peer review complete", date: "2026-07-14", done: true },
      { label: "Approved", date: "2026-07-17", done: true },
    ],
  },
  {
    id: "CR-2026-0119",
    title: "Additively Manufactured Lattice Structures for Crash Energy Absorption",
    author: "Ravi Menon",
    email: "r.menon@campus.edu",
    department: "Mechanical Engineering",
    submitted: "2026-06-27",
    status: "Under Review",
    abstract:
      "We optimize gyroid lattice geometries printed in aluminum for specific energy absorption, demonstrating a 22% improvement over honeycomb baselines in quasi-static compression and validating with dynamic drop-tower tests.",
    coAuthors: ["Ravi Menon", "Dr. Clara Fontaine"],
    keywords: ["additive manufacturing", "lattices", "crashworthiness", "mechanics"],
    reviewerNotes:
      "Reviewer requests fatigue data and clarification of the print-orientation controls.",
    reviewer: "Dr. Harold Chen",
    timeline: [
      { label: "Submitted", date: "2026-06-27", done: true },
      { label: "Desk screen passed", date: "2026-06-29", done: true },
      { label: "Assigned to peer review", date: "2026-07-02", done: true },
      { label: "Decision", date: "Pending", done: false },
    ],
  },
  {
    id: "CR-2026-0115",
    title: "Digital Phenotyping of Rumination Using Passive Smartphone Signals",
    author: "Hannah Berg",
    email: "h.berg@campus.edu",
    department: "Psychology",
    submitted: "2026-06-24",
    status: "Revisions",
    abstract:
      "Passive keystroke dynamics and mobility traces from 310 participants predict self-reported rumination scores with an AUC of 0.79, raising both clinical opportunity and privacy considerations we discuss in depth.",
    coAuthors: ["Hannah Berg", "Dr. Ivan Petrov"],
    keywords: ["digital phenotyping", "mental health", "mobile sensing", "privacy"],
    reviewerNotes:
      "Interesting, but the privacy framework needs strengthening and the label reliability should be reported. Revise and resubmit.",
    reviewer: "Dr. Mei Lin",
    timeline: [
      { label: "Submitted", date: "2026-06-24", done: true },
      { label: "Desk screen passed", date: "2026-06-25", done: true },
      { label: "Revisions requested", date: "2026-07-11", done: true },
      { label: "Resubmission", date: "Pending", done: false },
    ],
  },
  {
    id: "CR-2026-0110",
    title: "Fast Approximation Algorithms for Correlation Clustering at Scale",
    author: "Tomasz Nowak",
    email: "t.nowak@campus.edu",
    department: "Mathematics",
    submitted: "2026-06-20",
    status: "Approved",
    abstract:
      "We present a near-linear-time algorithm for correlation clustering achieving a 2.4-approximation in expectation, with a distributed variant that scales to graphs of a billion edges on commodity hardware.",
    coAuthors: ["Tomasz Nowak", "Dr. Grace Idowu"],
    keywords: ["algorithms", "clustering", "approximation", "graphs"],
    reviewerNotes:
      "Accepted. Clean theoretical contribution with a compelling empirical section. Nominated for best-paper consideration.",
    reviewer: "Dr. Priya Nadar",
    timeline: [
      { label: "Submitted", date: "2026-06-20", done: true },
      { label: "Desk screen passed", date: "2026-06-21", done: true },
      { label: "Peer review complete", date: "2026-07-05", done: true },
      { label: "Approved", date: "2026-07-08", done: true },
    ],
  },
  {
    id: "CR-2026-0104",
    title: "Photocatalytic Degradation of PFAS Using Doped Titania Nanotubes",
    author: "Elena Duarte",
    email: "e.duarte@campus.edu",
    department: "Chemistry",
    submitted: "2026-06-16",
    status: "Submitted",
    abstract:
      "Nitrogen-doped TiO2 nanotube arrays degrade perfluorooctanoic acid under visible light with 71% defluorination after six hours, presenting a scalable route toward remediation of persistent fluorinated pollutants.",
    coAuthors: ["Elena Duarte", "Dr. Kofi Mensah"],
    keywords: ["photocatalysis", "PFAS", "nanomaterials", "remediation"],
    reviewerNotes: "Queued for desk screen.",
    reviewer: "Unassigned",
    timeline: [
      { label: "Submitted", date: "2026-06-16", done: true },
      { label: "Desk screen", date: "Pending", done: false },
      { label: "Peer review", date: "Pending", done: false },
      { label: "Decision", date: "Pending", done: false },
    ],
  },
];

export interface Stat {
  label: string;
  value: string;
  sub: string;
}

export const STATS: Stat[] = [
  { label: "Submissions", value: "540+", sub: "this academic year" },
  { label: "Departments", value: "12", sub: "actively participating" },
  { label: "Reviewers", value: "48", sub: "faculty & senior peers" },
  { label: "Approval rate", value: "63%", sub: "post peer review" },
];

export interface DepartmentCard {
  name: string;
  count: number;
  lead: string;
}

export const DEPARTMENT_CARDS: DepartmentCard[] = [
  { name: "Computer Science", count: 86, lead: "Dr. Priya Nadar" },
  { name: "Biomedical Engineering", count: 54, lead: "Dr. Harold Chen" },
  { name: "Physics", count: 47, lead: "Dr. Owen Blackwood" },
  { name: "Neuroscience", count: 39, lead: "Dr. Mei Lin" },
  { name: "Economics", count: 44, lead: "Dr. Nora Bright" },
  { name: "Environmental Science", count: 51, lead: "Dr. Grace Idowu" },
];

export interface WorkflowStep {
  step: string;
  title: string;
  body: string;
}

export const WORKFLOW: WorkflowStep[] = [
  {
    step: "01",
    title: "Submit",
    body: "Students upload a title, abstract, authors and keywords. Each submission receives a unique tracking ID instantly.",
  },
  {
    step: "02",
    title: "Screen",
    body: "An editor runs a desk screen for scope, formatting and integrity before anything reaches a reviewer.",
  },
  {
    step: "03",
    title: "Peer review",
    body: "Two or more faculty or senior peers assess methodology, novelty and clarity with structured notes.",
  },
  {
    step: "04",
    title: "Decision",
    body: "Authors receive an approval, a revision request, or feedback — all tracked on a transparent timeline.",
  },
];
