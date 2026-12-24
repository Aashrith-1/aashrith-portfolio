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
    situation: 'Thousands of objects are tracked in low Earth orbit, and a few will decay into dense atmosphere or collision-prone regions much sooner than the rest. Orbital records are noisy and sometimes physically impossible (bad eccentricity, altitude or drag values), so a model trained on them directly learns garbage. Our team of three had to turn that raw feed into a trustworthy risk ranking, and make the result explorable by people who do not run Spark.',
    task: 'Design a reproducible pipeline that cleans orbital data with physics-based rules, trains and fairly compares models on a high-risk classification target, and ship an interactive web tool that runs entirely in the browser, with no backend to host.',
    action: [
      'Built a Bronze–Silver–Gold medallion pipeline on Databricks with Delta Lake tables: raw ingest, physics-based validity checks (rejecting impossible orbital parameters), then a feature-engineered gold table. 5,000 synthetic records in, 4,813 valid out.',
      'Trained Linear Regression, Logistic Regression and Random Forest with Spark MLlib, using an 80/20 stratified split to preserve the rare high-risk class and five-fold cross-validation for stable estimates. Spark Logistic Regression won on high-risk F1.',
      'Re-implemented the CSV loader, cleaning, training and inference in client-side JavaScript so the model trains locally in the browser, and rendered orbits and risk in an interactive Three.js scene. Deployed as a static site on Netlify.',
    ],
    metrics: [{ value: '0.984', label: 'F1, high-risk class' }, { value: '4,813', label: 'of 5,000 records kept' }],
  },
  {
    number: '02', category: 'Solo', name: 'ThyroAI: AI Thyroid Health Analysis', stack: 'React Native · Expo · Python',
    github: 'https://github.com/Aashrith-1/thyroai', repo: 'Aashrith-1/thyroai', live: 'https://thyro-ai.netlify.app',
    situation: 'A thyroid lab report gives patients a handful of numbers (TSH, T3, T4) with reference ranges and no context. People either ignore a borderline value or panic over it, and generic chatbots answer without knowing the patient\u2019s actual results. Shipping an AI feature also raises a practical problem: a mobile or web client cannot hold a paid model API key safely.',
    task: 'Build a cross-platform app (iOS, Android and web from one codebase) that classifies a user\u2019s lab values transparently, explains them in plain language with an AI chat that knows the results, keeps API keys off the client, and still works when the AI is unavailable.',
    action: [
      'Prototyped a Random Forest classifier in Python on clinical biomarkers (imputation, encoding, feature engineering) to explore thyroid disorder prediction, and kept the shipped classification as an auditable rule-based TSH classifier so users see why they got a result.',
      'Built the app with Expo and React Native using file-based routing and shared React context for the entered values, a results dashboard, and a chat screen that injects the lab results into the model prompt as context.',
      'Added a Netlify serverless function as the only holder of the Gemini and Anthropic keys. It validates role and format, caps message count, length and max tokens, normalizes both providers to one response shape, and falls back to static educational recommendations when the AI call fails.',
    ],
    metrics: [{ value: '2', label: 'AI providers, one proxy' }, { value: '0', label: 'API keys in the client' }],
  },
  {
    number: '03', category: 'Solo', name: 'Cognitive Multi-Modal Agent', stack: 'Python · OpenCV · MediaPipe · Gemini',
    contact: true,
    situation: 'For people with limited or no use of their hands, a mouse and keyboard are a barrier to basic computer use, and most assistive tools are either expensive or need dedicated hardware. A webcam and microphone are already on nearly every laptop, so the signals exist; the hard part is turning noisy face, eye and voice input into precise and stable control without constant false triggers.',
    task: 'Build a real-time, hands-free interface on commodity hardware that moves the cursor from gaze and head pose, issues clicks with deliberate facial gestures, and lets the user run OS actions by voice, while keeping the cursor steady enough to be usable.',
    action: [
      'Extracted face and iris landmarks with MediaPipe and OpenCV, and fused iris position with head-pose estimation (a hybrid of gaze and head tracking) to drive the cursor.',
      'Detected mouth-open gestures from the mouth aspect ratio (MAR) and used state latching so one gesture toggles a mode once instead of re-firing on every frame.',
      'Connected Gemini 1.5 Flash function calling to PyAutoGUI so spoken commands map to structured OS actions; ran capture, tracking and actions on separate threads and applied moving-average smoothing to remove cursor jitter.',
    ],
    metrics: [{ value: '3', label: 'inputs: gaze, gesture, voice' }, { value: '0', label: 'hands needed' }],
  },
];

export const ABOUT_TEXT =
  'I build AI systems that ship: ML models, data pipelines and the apps around them. M.S. in Computer Science at University at Buffalo, with hands-on work in Spark, computer vision and generative AI. Open to AI/ML, Data and Software Engineer roles. Let\u2019s build something useful together!';

export const BACKGROUND = {
  education: [
    'M.S. Computer Science & Engineering, University at Buffalo (Aug 2026 – present)',
    'B.E. Computer Science, Sreenidhi Institute of Science and Technology (2022–2026)',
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
