// Tutti i testi del sito stanno qui, in inglese (en) e in italiano (it).
// Per cambiare un testo, modificalo in entrambe le lingue.
// Link vuoti e liste vuote non vengono mostrati.

export type Lang = 'en' | 'it';
type T = Record<Lang, string>;
type Link = { label: string; href: string };

export const site = {
  url: 'https://g4ix.github.io',
  name: 'Gaia Simeoni',
  initials: 'gs',
  links: {
    email: '',
    github: 'https://github.com/g4ix',
    linkedin: 'https://www.linkedin.com/in/gaia-simeoni-322b90248/',
    scholar: '',
    orcid: '',
    // Percorso di un PDF in public/ (es. '/cv.pdf'). Vuoto = nessun pulsante.
    cv: '',
  },
};

export const ui = {
  title: { en: 'M.Sc. in Computer Science', it: 'Dottoressa magistrale in Informatica' } as T,
  description: {
    en: 'Personal page of Gaia Simeoni: information retrieval, AI evaluation, network science and data engineering.',
    it: 'Pagina personale di Gaia Simeoni: information retrieval, valutazione dei sistemi di IA, network science e data engineering.',
  } as T,
  // Paragrafi separati da una riga vuota (\n\n).
  about: {
    en: "Hi everyone, I'm Gaia Simeoni. I hold a Master's degree in Computer Science from the University of Udine, where I graduated with 110/110 cum laude, after a Bachelor's in Internet of Things.\n\nI'm fascinated by the world of data in general: how it's collected, moved, transformed and made reliable, so that it can actually be put to use. That's what draws me to data engineering and to building the pipelines and infrastructure behind data-driven products. I'm also passionate about machine learning and artificial intelligence, because I believe these technologies can help solve many real-world problems.\n\nI'm a motivated and determined person, always looking for new challenges that help me grow both professionally and personally.",
    it: "Ciao a tutti, sono Gaia Simeoni. Ho una Laurea Magistrale in Informatica all'Università di Udine, conseguita con 110/110 e lode, dopo una triennale in Internet of Things.\n\nMi affascina il mondo dei dati in generale: come vengono raccolti, spostati, trasformati e resi affidabili, così da poter essere davvero utilizzati. È questo che mi avvicina al data engineering e alla costruzione delle pipeline e delle infrastrutture dietro i prodotti basati sui dati. Sono appassionata anche di machine learning e intelligenza artificiale, perché credo che queste tecnologie possano aiutare a risolvere molti problemi reali.\n\nSono una persona motivata e determinata, sempre alla ricerca di nuove sfide che mi facciano crescere sia professionalmente sia personalmente.",
  } as T,
  interests: {
    en: ['Information retrieval', 'AI & LLM evaluation', 'Network science', 'Data engineering', 'Crowdsourcing'],
    it: ['Information retrieval', 'Valutazione di IA e LLM', 'Network science', 'Data engineering', 'Crowdsourcing'],
  },
  nav: {
    projects: { en: 'Projects', it: 'Progetti' } as T,
    publications: { en: 'Publications', it: 'Pubblicazioni' } as T,
    cv: { en: 'CV', it: 'CV' } as T,
  },
  headings: {
    news: { en: 'News', it: 'Novità' } as T,
    publications: { en: 'Publications', it: 'Pubblicazioni' } as T,
    projects: { en: 'Projects', it: 'Progetti' } as T,
    experience: { en: 'Experience', it: 'Esperienze' } as T,
    education: { en: 'Education', it: 'Istruzione' } as T,
    awards: { en: 'Awards & certifications', it: 'Riconoscimenti e certificazioni' } as T,
    skills: { en: 'Skills', it: 'Competenze' } as T,
  },
  with: { en: 'with', it: 'con' } as T,
  downloadCv: { en: 'Download CV (PDF)', it: 'Scarica il CV (PDF)' } as T,
  status: {
    published: { en: 'Published', it: 'Pubblicato' } as T,
    review: { en: 'Under review', it: 'In revisione' } as T,
  },
  switchLang: { en: 'Italiano', it: 'English' } as T,
  footer: { en: 'Built with Astro, hosted on GitHub Pages.', it: 'Fatto con Astro, ospitato su GitHub Pages.' } as T,
};

export const news: { date: string; text: T }[] = [
  {
    date: '2027-01',
    text: {
      en: 'Starting as Junior Data Engineer at Quantyca.',
      it: 'Inizio come Junior Data Engineer in Quantyca.',
    },
  },
  {
    date: '2026-05',
    text: {
      en: 'Started an internship as Data Engineer at Monethical Agri.',
      it: 'Iniziato il tirocinio come Data Engineer in Monethical Agri.',
    },
  },
  {
    date: '2026-04',
    text: {
      en: 'Research visit to the NLP group of the AI Lab, University of Copenhagen, as a winner of the "Next Step" call.',
      it: 'Visita di ricerca al gruppo di NLP dell\'AI Lab dell\'Università di Copenaghen, come vincitrice del bando "Next Step".',
    },
  },
  {
    date: '2026-03',
    text: {
      en: 'Our paper on AI evaluation benchmarks is at ECIR 2026 in Delft, and I received an ECIR student grant.',
      it: 'Il nostro articolo sui benchmark di valutazione dell\'IA è a ECIR 2026 a Delft, e ho ricevuto uno student grant di ECIR.',
    },
  },
];

export const publications: {
  status: 'published' | 'review';
  authors: string;
  title: string;
  venue: string;
  links: Link[];
}[] = [
  {
    status: 'published',
    authors: 'G. Simeoni, M. Soprano, R. Lunardi, K. Roitero, S. Mizzaro',
    title: 'Analyzing AI Evaluation Benchmarks Through Information Retrieval and Network Science',
    venue: 'ECIR 2026, 48th European Conference on Information Retrieval, Delft',
    links: [{ label: 'code', href: 'https://github.com/g4ix/advLab1-HITS' }],
  },
  {
    status: 'review',
    authors: 'E. Maddalena, G. Fontanot, G. Simeoni, M. E. Zuliani, A. Checco',
    title: 'Beyond Awareness: How Volunteers and Crowdworkers Perceive Data Donation',
    venue: 'Human Behavior and Emerging Technologies (Wiley)',
    links: [],
  },
  {
    status: 'review',
    authors: 'E. Maddalena, G. Simeoni, M. Soprano',
    title: 'Human-Driven Evaluation of Synthetic Images for Deep Learning Classifiers',
    venue: 'ACM Journal of Data and Information Quality (JDIQ), 2026',
    links: [],
  },
];

export const projects: { title: T; text: T; tags: string[]; href: string; with?: { name: string; href: string } }[] = [
  {
    title: { en: 'LLM benchmarks through HITS', it: 'Benchmark per LLM con HITS' },
    text: {
      en: 'How robust are LLM benchmarks? We looked at them from an IR perspective to find which questions really tell models apart and whether leaderboards are driven by easy, high-hubness items.',
      it: 'Quanto sono solidi i benchmark per LLM? Li abbiamo studiati con gli strumenti dell\'IR per capire quali domande distinguono davvero i modelli e se le classifiche sono dominate da domande facili ad alta hubness.',
    },
    tags: ['Python', 'IR', 'Network science', 'LLM'],
    href: 'https://github.com/g4ix/advLab1-HITS',
  },
  {
    title: { en: 'Redundant constraints on GPU', it: 'Vincoli ridondanti su GPU' },
    text: {
      en: 'Finding redundant constraints in systems of linear inequalities with CUDA, using parallel reductions and tiling.',
      it: 'Rilevamento in CUDA dei vincoli ridondanti in sistemi di disuguaglianze lineari, con riduzioni parallele e tiling.',
    },
    tags: ['CUDA', 'C', 'GPU'],
    href: 'https://github.com/g4ix/cuda-redundancy-elimination',
    with: { name: 'gabrielefontanot', href: 'https://github.com/gabrielefontanot' },
  },
  {
    title: { en: "Chef's Pocket", it: "Chef's Pocket" },
    text: {
      en: 'A Flutter app for the Mobile App Design course: recipes, a meal planner and a grocery list that fills itself.',
      it: 'Un\'app Flutter per il corso di Progettazione di Applicazioni Mobili: ricette, pianificazione dei pasti e lista della spesa automatica.',
    },
    tags: ['Flutter', 'Dart', 'Mobile'],
    href: 'https://github.com/g4ix/ChefsPocket',
  },
];

export const experience: { when: string; role: T; where: string; text: T }[] = [
  {
    when: '01/2027 – now',
    role: { en: 'Junior Data Engineer', it: 'Junior Data Engineer' },
    where: 'Quantyca',
    text: { en: '', it: '' },
  },
  {
    when: '05/2026 – 11/2026',
    role: { en: 'Data Engineer (intern)', it: 'Data Engineer (tirocinio)' },
    where: 'Monethical Agri',
    text: {
      en: 'Cleaning, checking and integrating heterogeneous datasets, and designing a unified data model.',
      it: 'Pulizia, verifica e integrazione di dataset eterogenei, e progettazione di un modello dati unificato.',
    },
  },
  {
    when: '09/2023 – 08/2024',
    role: { en: 'Firmware Engineer', it: 'Firmware Engineer' },
    where: 'UniUd E-Racing Team',
    text: {
      en: 'Member of the firmware department of the university\'s electric racing team, working in Rust.',
      it: 'Nel reparto firmware della squadra corse elettrica dell\'università, programmando in Rust.',
    },
  },
];

export const education: { when: string; degree: T; where: string; note: T }[] = [
  {
    when: '2024 – 2026',
    degree: { en: 'M.Sc. in Computer Science', it: 'Laurea Magistrale in Informatica' },
    where: 'Università degli Studi di Udine',
    note: {
      en: '110/110 cum laude. Thesis: Which Way to Judge? An Orchestrated LLM Assessor for Pointwise, Pairwise and Listwise Relevance Judgments',
      it: '110/110 e lode. Tesi: Which Way to Judge? An Orchestrated LLM Assessor for Pointwise, Pairwise and Listwise Relevance Judgments',
    },
  },
  {
    when: '2021 – 2024',
    degree: { en: 'B.Sc. in Internet of Things, Big Data & Machine Learning', it: 'Laurea Triennale in Internet of Things, Big Data & Machine Learning' },
    where: 'Università degli Studi di Udine',
    note: {
      en: '105/110. Thesis: Crowd-Based Assessment to Validate Synthetic Generated Inputs for Deep Learning Image Classifiers',
      it: '105/110. Tesi: Crowd-Based Assessment to Validate Synthetic Generated Inputs for Deep Learning Image Classifiers',
    },
  },
];

export const awards: { when: string; title: T; where: string }[] = [
  {
    when: '2026',
    title: { en: '"Next Step" call winner, research visit', it: 'Vincitrice del bando "Next Step", visita di ricerca' },
    where: 'Scuola Superiore "di Toppo Wassermann" · AI Lab, University of Copenhagen',
  },
  {
    when: '2026',
    title: { en: 'ECIR 2026 Student Grant', it: 'ECIR 2026 Student Grant' },
    where: 'European Conference on Information Retrieval',
  },
  {
    when: '2021',
    title: { en: 'Italian Cybersecurity Olympiads', it: 'Olimpiadi Italiane di Cybersecurity' },
    where: 'CINI Cybersecurity National Lab',
  },
  {
    when: '',
    title: { en: 'English C1 certificate', it: 'Certificazione di inglese C1' },
    where: 'Cambridge Assessment English',
  },
];

export const skills: { group: T; items: string | T }[] = [
  { group: { en: 'Languages', it: 'Linguaggi' }, items: 'Python, R, SQL, C, Dart' },
  { group: { en: 'Data & AI', it: 'Dati e IA' }, items: 'Information retrieval, network analysis, LLM evaluation, statistics, data modelling' },
  { group: { en: 'Tools', it: 'Strumenti' }, items: 'Git, Jupyter, Flutter, LaTeX' },
  { group: { en: 'Spoken', it: 'Lingue' }, items: { en: 'Italian (native), English (C1)', it: 'Italiano (madrelingua), inglese (C1)' } },
  {
    group: { en: 'International', it: 'Esperienza internazionale' },
    items: { en: 'Short stays abroad: Amsterdam, Copenhagen', it: "Soggiorni brevi all'estero: Amsterdam, Copenaghen" },
  },
];
