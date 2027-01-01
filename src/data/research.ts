// Publications: construction and built-environment work first, chemistry last. 
// Copied from Google Scholar on 1 January 2027. To add one, copy a block and place it in the right group.
// Citations and h-index update by themselves every day from Google Scholar (scripts/update-scholar.mjs).
import stats from './scholar-stats.json';

export const scholar = {
  url: 'https://scholar.google.com/citations?user=4LD5hnUAAAAJ&hl=en',
  citations: stats.citations,
  hIndex: stats.hIndex,
  interests: [
    { title: 'Agentic AI', text: 'AI agents that plan, use tools and finish multi-step work on their own.', icon: 'agent' },
    { title: 'LLM applications in construction automation', text: 'Language models that read project documents and drive everyday site and office tasks.', icon: 'llm' },
    { title: 'Construction robotics', text: 'Machines and robots that take on repetitive, heavy or risky work on site.', icon: 'robot' },
    { title: 'Project risk management', text: 'Data and machine learning that spot delays and risks before they cost money.', icon: 'risk' },
  ],
};

export interface Paper {
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: 'Journal article' | 'Preprint' | 'Conference paper' | 'Poster';
  link: string;
  citedBy?: number;
  cite: string;
  viz: string;
  firstAuthor?: boolean;
  tags: string[];
}

export const papers: Paper[] = [
  {
    title: 'Comparative analysis of ensemble machine learning models for predicting material delivery delays in construction procurement and logistics',
    authors: 'W. Billah, A. Alshibani, A. Mohammed, M. Alkhalifah, A. M. Ghaithan, S. H. Khan',
    venue: 'International Journal of Construction Management, 1 to 27 (Taylor & Francis)',
    year: 2026,
    type: 'Journal article',
    link: 'https://www.tandfonline.com/doi/abs/10.1080/15623599.2026.2708230',
    viz: 'delays',
    cite: 'Billah, W., Alshibani, A., Mohammed, A., Alkhalifah, M., Ghaithan, A. M., & Khan, S. H. (2026). Comparative analysis of ensemble machine learning models for predicting material delivery delays in construction procurement and logistics. International Journal of Construction Management, 1-27. https://doi.org/10.1080/15623599.2026.2708230',
    citedBy: 1,
    firstAuthor: true,
    tags: ['Machine learning', 'Construction logistics'],
  },
  {
    title: 'A data-driven framework for environmental impact assessment of building materials using environmental product declarations',
    authors: 'W. Billah, A. A. Abdou, I. M. Budaiwi',
    venue: 'Current Research in Environmental Sustainability 12, 100376 (Elsevier)',
    year: 2026,
    type: 'Journal article',
    link: 'https://www.sciencedirect.com/science/article/pii/S2666049026000447',
    viz: 'epd',
    cite: 'Billah, W., Abdou, A. A., & Budaiwi, I. M. (2026). A data-driven framework for environmental impact assessment of building materials using environmental product declarations. Current Research in Environmental Sustainability, 12, 100376.',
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
    viz: 'ecc',
    cite: 'Billah, W., Alam, M. T., & Ahmed, F. (2024). An experimental study on flexural strength behavior of lightweight concrete using ECC layer. Paper presented at ICCESD 2024, KUET, Bangladesh.',
    firstAuthor: true,
    tags: ['Concrete', 'Experimental'],
  },
  {
    title: 'Risk-aware safety intervention in construction: a deep reinforcement learning framework for optimizing managerial decisions using OSHA incident data',
    authors: 'W. Billah, M. A. Aman',
    venue: 'The 1st International Online Conference on CivilEng (MDPI Sciforum), poster',
    year: 2026,
    type: 'Poster',
    link: 'https://sciforum.net/paper/37138',
    viz: 'safety',
    cite: 'Billah, W., & Aman, M. A. (2026). Risk-aware safety intervention in construction: A deep reinforcement learning framework for optimizing managerial decisions using OSHA incident data [Poster presentation]. The 1st International Online Conference on CivilEng. https://sciforum.net/paper/37138',
    firstAuthor: true,
    tags: ['Reinforcement learning', 'Construction safety'],
  },
  {
    title: 'From Knowledge to Action: Outcomes of the 2025 Large Language Model (LLM) Hackathon for Applications in Materials Science and Chemistry',
    authors: 'A. Roy, K. Shen, A. MacBride, A. Oladipupo, M. Taskeen, W. Treyde, and co-authors including W. Billah',
    venue: 'arXiv preprint, arXiv:2605.03205',
    year: 2026,
    type: 'Preprint',
    link: 'https://ui.adsabs.harvard.edu/abs/2026arXiv260503205R/abstract',
    viz: 'hackathon',
    cite: 'Roy, A., Shen, K., MacBride, A., Oladipupo, A., Taskeen, M., Treyde, W., et al. (2026). From knowledge to action: Outcomes of the 2025 Large Language Model (LLM) Hackathon for Applications in Materials Science and Chemistry. arXiv preprint arXiv:2605.03205.',
    citedBy: 5,
    tags: ['LLMs', 'Materials science'],
  },
  {
    title: 'Machine learning-driven optimization of ammonia decomposition catalysts: A multi-model comparative study with hyperparameter tuning and synthetic data augmentation',
    authors: 'M. A. S. Siddiqui, R. U. Ahmed, S. A. Shuvo, M. S. Hossain, S. Mahmud, M. M. Rahman, W. Billah, M. N. Yasmin, J. N. Fauzan',
    venue: 'Molecular Catalysis 599, 115935 (Elsevier)',
    year: 2026,
    type: 'Journal article',
    link: 'https://www.sciencedirect.com/science/article/pii/S246882312600235X',
    viz: 'ammonia',
    cite: 'Siddiqui, M. A. S., Ahmed, R. U., Shuvo, S. A., Hossain, M. S., Mahmud, S., Rahman, M. M., Billah, W., Yasmin, M. N., & Fauzan, J. N. (2026). Machine learning-driven optimization of ammonia decomposition catalysts: A multi-model comparative study with hyperparameter tuning and synthetic data augmentation. Molecular Catalysis, 599, 115935.',
    citedBy: 4,
    tags: ['Machine learning', 'Catalysis'],
  },
  {
    title: 'Interpretable reaction-aware graph learning for rapid screening of liquid organic hydrogen carriers',
    authors: 'M. H. Maruf, W. Billah, M. A. S. Siddiqui, M. Rahman, M. N. Shaikh',
    venue: 'Computational and Theoretical Chemistry 1266, 116047 (Elsevier)',
    year: 2026,
    type: 'Journal article',
    link: 'https://www.sciencedirect.com/science/article/pii/S2210271X26003919',
    viz: 'lohc',
    cite: 'Maruf, M. H., Billah, W., Siddiqui, M. A. S., Rahman, M., & Shaikh, M. N. (2026). Interpretable reaction-aware graph learning for rapid screening of liquid organic hydrogen carriers. Computational and Theoretical Chemistry, 1266, 116047.',
    tags: ['Graph learning', 'Hydrogen storage'],
  },
];
