export const LINKS = {
  email: 'aashrithpandala@gmail.com',
  github: 'https://github.com/Aashrith-1',
  linkedin: 'https://www.linkedin.com/in/aashrith-pandala-2b7a34271',
};

export const MARQUEE: { name: string; group: string }[] = [
  { name: 'Python', group: 'Language' }, { name: 'PySpark', group: 'Data' },
  { name: 'Delta Lake', group: 'Data' }, { name: 'Databricks', group: 'Data' },
  { name: 'scikit-learn', group: 'ML' }, { name: 'Random Forest', group: 'ML' },
  { name: 'OpenCV', group: 'Vision' }, { name: 'MediaPipe', group: 'Vision' },
  { name: 'Gemini API', group: 'GenAI' }, { name: 'Claude API', group: 'GenAI' },
  { name: 'LangChain', group: 'GenAI' }, { name: 'React Native', group: 'Mobile' },
  { name: 'Expo', group: 'Mobile' }, { name: 'React', group: 'Web' },
  { name: 'Three.js', group: 'Web' }, { name: 'Spark MLlib', group: 'ML' },
  { name: 'Java', group: 'Language' }, { name: 'SQL', group: 'Language' },
  { name: 'Netlify Functions', group: 'Cloud' }, { name: 'MongoDB', group: 'Database' },
  { name: 'Git', group: 'Tools' },
];

export const SKILLS = [
  { number: '01', name: 'AI/ML & Computer Vision', description: 'scikit-learn, Pandas, NumPy, Random Forest, Regression, CNNs, NLP, OpenCV, MediaPipe, PyAutoGUI, Feature Engineering.' },
  { number: '02', name: 'Generative AI', description: 'LLMs, Gemini API, Anthropic Claude API, Function Calling, LangChain, Ollama.' },
  { number: '03', name: 'Data Engineering & Cloud', description: 'Apache Spark, PySpark, Spark MLlib, Delta Lake, Databricks, ETL, AWS Fundamentals.' },
  { number: '04', name: 'Web & Mobile', description: 'HTML, CSS, React.js, React Native, Expo, Three.js, Streamlit, Netlify Functions.' },
  { number: '05', name: 'Languages & Fundamentals', description: 'Python, Java, C, C++, JavaScript, SQL. MySQL, MongoDB, Git, GitHub, Linux, Jupyter, DSA, OOP, Multithreading.' },
];

export interface Project {
  number: string; category: string; name: string; stack: string;
  github?: string; live?: string; contact?: boolean; repo?: string;
  situation: string; task: string; action: string[];
  metrics: { value: string; label: string }[];
}

export const PROJECTS: Project[] = [
  {
    number: '01', category: 'Team of 3', name: 'Space Debris Orbital Decay Risk', stack: 'Spark · Delta Lake · MLlib · Three.js',
    github: 'https://github.com/Aashrith-1/space-debris-decay-risk', repo: 'Aashrith-1/space-debris-decay-risk', live: 'https://space-debris-sav.netlify.app',
    situation: 'Tracked orbital debris has to be ranked by how likely it is to decay into a high-risk state, from noisy orbital records.',
    task: 'Build an end-to-end pipeline and an interactive tool that scores decay risk.',
    action: [
      'Co-built a Bronze–Silver–Gold ETL pipeline on Databricks with physics-based quality checks.',
      'Compared Linear Regression, Logistic Regression and Random Forest: 80/20 stratified split, five-fold cross-validation.',
      'Co-built a client-side JavaScript app with local training, inference and an interactive Three.js orbit view.',
    ],
    metrics: [{ value: '0.984', label: 'F1, high-risk class' }, { value: '4,813', label: 'of 5,000 records kept' }],
  },
  {
    number: '02', category: 'Solo', name: 'ThyroAI: AI Thyroid Health Analysis', stack: 'React Native · Expo · Python',
    github: 'https://github.com/Aashrith-1/thyroai', repo: 'Aashrith-1/thyroai', live: 'https://thyro-ai.netlify.app',
    situation: 'Thyroid lab values are hard to interpret without context, and most people get a number with no explanation.',
    task: 'Ship a cross-platform app that classifies lab results and explains them in plain language.',
    action: [
      'Built a Random Forest research prototype in Python with preprocessing and feature engineering.',
      'Built the Expo and React Native app: rule-based lab classification, results dashboard, context-aware AI chat.',
      'Routed Gemini and Claude through a Netlify serverless proxy so API keys stay server-side, with offline fallback tips.',
    ],
    metrics: [{ value: '2', label: 'AI providers, one proxy' }, { value: '0', label: 'API keys in the client' }],
  },
  {
    number: '03', category: 'Solo', name: 'Cognitive Multi-Modal Agent', stack: 'Python · OpenCV · MediaPipe · Gemini',
    contact: true,
    situation: 'People who cannot use a mouse and keyboard need another way to control a computer.',
    task: 'Build a real-time, hands-free interface for cursor and OS control.',
    action: [
      'Combined iris and head-pose tracking for cursor control, with mouth-aspect-ratio gestures latching state.',
      'Wired Gemini 1.5 Flash function calling to PyAutoGUI for voice-driven OS actions.',
      'Used multithreading and moving-average smoothing to cut cursor jitter.',
    ],
    metrics: [{ value: '3', label: 'inputs: gaze, gesture, voice' }, { value: '0', label: 'hands needed' }],
  },
];

export const ABOUT_TEXT =
  'I build AI systems that ship: ML models, data pipelines and the apps around them. M.S. in Computer Science at University at Buffalo, with hands-on work in Spark, computer vision and generative AI. Open to AI/ML, Data and Software Engineer roles. Let\u2019s build something useful together!';

export const BACKGROUND = {
  education: [
    'M.S. Computer Science & Engineering, University at Buffalo (Aug 2026 – present)',
    'B.E. Computer Science, Sreenidhi Institute of Science and Technology (2022–2026), CGPA 7.9/10',
  ],
  certs: [
    'AWS Academy: Cloud Foundations and Architecture',
    'Google AI/ML Virtual Internship (EduSkills/AICTE)',
    'Machine Learning Using Python (Simplilearn)',
    'Technical Workshop, IIT Hyderabad (Remark Skill)',
    'UI/UX Design Appreciation (SNIST)',
  ],
  leadership: ['Volunteer Coordinator, Street Cause', 'Marketing Coordinator, ICNSIET'],
};
