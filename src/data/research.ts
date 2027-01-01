// Publications, newest first. Copied from Google Scholar on 1 January 2027.
// To add one: copy a block, fill it in, and keep the list in date order.

export const scholar = {
  url: 'https://scholar.google.com/citations?user=4LD5hnUAAAAJ&hl=en',
  citations: 10,
  hIndex: 2,
  interests: ['Generative AI in construction', 'Sustainable building materials'],
};

export interface Paper {
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: 'Journal article' | 'Preprint' | 'Conference paper';
  link: string;
  citedBy?: number;
  firstAuthor?: boolean;
  tags: string[];
}

export const papers: Paper[] = [
  {
    title: 'Interpretable reaction-aware graph learning for rapid screening of liquid organic hydrogen carriers',
    authors: 'M. H. Maruf, W. Billah, M. A. S. Siddiqui, M. Rahman, M. N. Shaikh',
    venue: 'Computational and Theoretical Chemistry 1266, 116047 (Elsevier)',
    year: 2026,
    type: 'Journal article',
    link: 'https://www.sciencedirect.com/science/article/pii/S2210271X26003919',
    tags: ['Graph learning', 'Hydrogen storage'],
  },
  {
    title: 'Comparative analysis of ensemble machine learning models for predicting material delivery delays in construction procurement and logistics',
    authors: 'W. Billah, A. Alshibani, A. Mohammed, M. Alkhalifah, A. M. Ghaithan, S. H. Khan',
    venue: 'International Journal of Construction Management, 1 to 27 (Taylor & Francis)',
    year: 2026,
    type: 'Journal article',
    link: 'https://www.tandfonline.com/doi/abs/10.1080/15623599.2026.2708230',
    citedBy: 1,
    firstAuthor: true,
    tags: ['Machine learning', 'Construction logistics'],
  },
  {
    title: 'Machine learning-driven optimization of ammonia decomposition catalysts: A multi-model comparative study with hyperparameter tuning and synthetic data augmentation',
    authors: 'M. A. S. Siddiqui, R. U. Ahmed, S. A. Shuvo, M. S. Hossain, S. Mahmud, M. M. Rahman, W. Billah, M. N. Yasmin, J. N. Fauzan',
    venue: 'Molecular Catalysis 599, 115935 (Elsevier)',
    year: 2026,
    type: 'Journal article',
    link: 'https://www.sciencedirect.com/science/article/pii/S246882312600235X',
    citedBy: 4,
    tags: ['Machine learning', 'Catalysis'],
  },
  {
    title: 'From Knowledge to Action: Outcomes of the 2025 Large Language Model (LLM) Hackathon for Applications in Materials Science and Chemistry',
    authors: 'A. Roy, K. Shen, A. MacBride, A. Oladipupo, M. Taskeen, W. Treyde, and co-authors including W. Billah',
    venue: 'arXiv preprint, arXiv:2605.03205',
    year: 2026,
    type: 'Preprint',
    link: 'https://ui.adsabs.harvard.edu/abs/2026arXiv260503205R/abstract',
    citedBy: 5,
    tags: ['LLMs', 'Materials science'],
  },
  {
    title: 'A data-driven framework for environmental impact assessment of building materials using environmental product declarations',
    authors: 'W. Billah, A. A. Abdou, I. M. Budaiwi',
    venue: 'Current Research in Environmental Sustainability 12, 100376 (Elsevier)',
    year: 2026,
    type: 'Journal article',
    link: 'https://www.sciencedirect.com/science/article/pii/S2666049026000447',
    firstAuthor: true,
    tags: ['Data-driven', 'Sustainability'],
  },
  {
    title: 'An experimental study on flexural strength behavior of lightweight concrete using ECC layer',
    authors: 'W. Billah, M. T. Alam, F. Ahmed',
    venue: 'ICCESD 2024, KUET',
    year: 2024,
    type: 'Conference paper',
    link: 'https://iccesd.kuet.ac.bd/2024/Papers/274.pdf',
    firstAuthor: true,
    tags: ['Concrete', 'Experimental'],
  },
];
