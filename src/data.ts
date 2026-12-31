// Anshuman — Portfolio Data (verified from GitHub + actual resume)

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  shortDesc: string;
  tags: string[];
  fullTags: string[];
  description: string;
  challenges: string[];
  achievements: string[];
  architecture: string;
  liveUrl: string;
  githubUrl?: string;
  previewImage?: string;
  category: 'ml' | 'fullstack' | 'devops' | 'all';
  metrics: { label: string; value: string }[];
  year: string;
  status: 'live' | 'research' | 'open-source';
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  details: string[];
  type: 'experience' | 'education' | 'extra';
}

export interface SkillCategory {
  category: string;
  techs: string[];
  id: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface Achievement {
  id: string;
  title: string;
  body: string;
  year: string;
}

// ─────────────────── PROJECTS (all from GitHub — anshumanvatsa) ───────────────────

// Shown first, as large cards, in this order. Everything else sits behind "Show all".
export const FEATURED_IDS = ['previral', 'cloudpilot', 'gradeguard', 'rainfall', 'bond-desk', 'bharat-truth-lens'];

// Projects whose preview is a real screenshot of the running app (the others are illustrations).
export const REAL_SCREENSHOTS = [...FEATURED_IDS, 'heartdisease', 'artful-heaven'];

export const PROJECTS: Project[] = [
  {
    id: 'previral',
    title: 'PreViral — AI Social Media Predictor',
    subtitle: 'Know Before You Post | Gemini + LightGBM + Counterfactuals',
    shortDesc:
      'Pre-publication social media performance predictor. Calibrated LightGBM (F1 0.78) trained on 183K real posts. Uses Gemini multimodal analysis, my own counterfactual engine, and a Model-Validated AI Rewrite Director. Built under Deuglo and live on Google Cloud Run.',
    tags: ['Gemini API', 'LightGBM', 'FastAPI'],
    fullTags: ['Gemini API', 'LightGBM', 'Counterfactual Engine', 'FastAPI', 'Python', 'Google Cloud Run', 'Docker', 'SHAP', 'Search Grounding'],
    description:
      'PreViral is a production-grade AI platform that predicts social media post performance before publishing — across Instagram, YouTube, TikTok, LinkedIn, Twitter, and Facebook.\n\nThe core engine is a custom LightGBM model trained on 183,276 real posts with 46 engineered features (VADER sentiment, Flesch-Kincaid readability, cyclical timing transforms, hashtag competition ratios). Isotonic calibration turns its output into a trustworthy probability (F1 0.78 ± 0.002, AUC 0.86 across 5 seeds, under 12 ms per prediction).\n\nMy own gap-based counterfactual engine then tells creators which changes would move a LOW score towards HIGH, using thresholds learned from high-performing posts, with specific suggestions like "add 5 hashtags" or "add a face to your thumbnail."\n\nThe AI Content Director (Gemini) rewrites the caption and re-scores it through LightGBM to verify the rewrite actually improved the score. If Gemini\'s rewrite scores lower, the system rejects it and recommends keeping the original — preventing AI hallucinations from misleading creators.\n\nSearch Grounding pulls live trending hashtags in real time. A 10-day reach trajectory is generated based on platform and follower tier. Safety moderation flags inappropriate content before analysis.\n\nDeployed on Google Cloud Run (Mumbai, asia-south1). Built under Deuglo, where I am an ML Intern.',
    challenges: [
      'Building a pre-publication predictor using only features available before posting — no early engagement signals allowed (strict data leakage prevention).',
      'Preventing AI hallucinations: Gemini rewrites are re-scored by LightGBM before being recommended. If the rewrite scores lower, the system rejects it.',
      'Handling cold-start latency on Cloud Run: solved by loading the 87MB LightGBM model once at startup and keeping it in memory for all subsequent requests.',
    ],
    achievements: [
      'Calibrated LightGBM model: F1 = 0.78, AUC = 0.86 on 183,276 real posts across 6 platforms (5 seeds).',
      'Model-Validated AI Rewrite Director — Gemini suggestions are mathematically verified by LightGBM before being shown to users.',
      'Deployed live on Google Cloud Run (Mumbai) with Gemini multimodal analysis, counterfactual suggestions, and real-time Search Grounding.',
    ],
    architecture: 'Web Frontend → FastAPI → LightGBM Predictor → Counterfactual Engine → Gemini AI Director → Cloud Run',
    liveUrl: 'https://previral-in-268278227902.asia-south1.run.app',
    githubUrl: 'https://github.com/anshumanvatsa/PreViral-AI-Social-Media-Predictor',
    previewImage: '/previral-preview.jpg',
    category: 'ml',
    metrics: [
      { label: 'F1 Score', value: '0.78' },
      { label: 'AUC-ROC', value: '0.86' },
      { label: 'Dataset', value: '183K' },
    ],
    year: '2026',
    status: 'live',
  },
  {
    id: 'gradeguard',
    title: 'GradeGuard AI',
    subtitle: 'Paper-Mill Grade-Change Intelligence · Honeywell QCS Hackathon',
    shortDesc:
      'Real-time off-spec prediction for paper-mill grade changes, trained on simulated data. A Bi-LSTM + Attention model reaches validation F1 91.75% / ROC-AUC 97.28%, with SHAP, Granger causality and counterfactual "three futures" simulation.',
    tags: ['PyTorch', 'FastAPI', 'React'],
    fullTags: ['PyTorch', 'Bi-LSTM + Attention', 'XGBoost', 'SHAP', 'Granger Causality', 'DTW', 'FastAPI', 'WebSockets', 'React 19', 'Gemini'],
    description:
      'GradeGuard AI predicts basis-weight off-spec events during paper-machine grade changes before they happen. A Bi-LSTM with attention scores break risk from simulated mill telemetry streamed over WebSockets at 200 Hz. It is trained on 500 simulated grade-change events, not real mill records. XGBoost + SHAP explain which process variables are driving the deviation, Granger causality discovers lagged cause-effect links between variables, and a DTW retriever pulls the most similar past transitions from the simulated set. A counterfactual engine simulates three futures (do nothing, recommended action, time saved), so operators see the payoff of an action before taking it. Built for an industrial HMI on top of the Honeywell QCS problem statement.',
    challenges: [
      'Predicting off-spec risk early in a transition, when deviations are still small and noisy.',
      'Streaming 200 Hz telemetry to the browser while running model inference on the same backend.',
      'Separating true causal drivers from correlated variables with Granger causality across time lags.',
    ],
    achievements: [
      'Bi-LSTM + Attention on simulated data: validation F1 91.75%, ROC-AUC 97.28%, precision 89.3%, recall 94.2%.',
      'XGBoost regressor R² 0.94; DTW retriever top-1 accuracy 87%.',
      'Found 9 lagged relationships in the simulated data with Granger causality, 6 of them not in the recipe documentation.',
      'Counterfactual "three futures" simulation and a Gemini-powered operator copilot.',
    ],
    architecture: 'Simulated Mill Telemetry → WebSocket (200Hz) → Bi-LSTM + Attention → XGBoost/SHAP + Granger + DTW → Counterfactual Engine → React HMI',
    liveUrl: 'https://gradeguard-ai.vercel.app',
    githubUrl: 'https://github.com/anshumanvatsa/gradeguard-ai',
    previewImage: '/gradeguard-preview.jpg',
    category: 'ml',
    metrics: [
      { label: 'Validation F1', value: '91.75%' },
      { label: 'Val. ROC-AUC', value: '97.28%' },
      { label: 'Stream', value: '200Hz' },
    ],
    year: '2026',
    status: 'live',
  },
  {
    id: 'rainfall',
    title: 'Extreme Rainfall Risk Scoring',
    subtitle: 'Hybrid BiLSTM + XGBoost · Research (targeting IEEE Access)',
    shortDesc:
      'Research project scoring extreme-rainfall risk (0–100) one day ahead for 6 South Indian cities. AUC-ROC 0.865 on 24 years of ERA5 data, and it flagged the 2021 Chennai floods and Cyclone Michaung out of sample.',
    tags: ['PyTorch', 'XGBoost', 'SHAP'],
    fullTags: ['PyTorch', 'BiLSTM', 'XGBoost', 'SHAP', 'ERA5', 'NOAA ENSO', 'Time Series', 'Research'],
    description:
      'A hybrid residual-correction model: a two-layer bidirectional LSTM learns from 30-day weather windows, and an XGBoost model learns the errors the BiLSTM leaves behind. Trained on 52,596 real daily records (ERA5 reanalysis + NOAA ENSO, 2000–2023) for Chennai, Thiruvananthapuram, Kochi, Madurai, Kozhikode and Coimbatore. Each day gets a Risk Score Index (0–100), a risk level and a prevention action, and SHAP shows which factors drive the risk. Strictly causal: every prediction uses only data up to the day before.',
    challenges: [
      'Severe class imbalance: only ~5% of days are extreme events.',
      'Preventing data leakage with strictly causal t−1 features and a chronological split.',
      'Turning model output into a risk index that maps to concrete prevention actions.',
    ],
    achievements: [
      'AUC-ROC 0.865 and 93.5% accuracy on a held-out 2020–2023 test set.',
      'Hybrid beats standalone BiLSTM, XGBoost and Random Forest on R², RMSE, MAE, F1 and recall.',
      'Out-of-sample: scored the Nov 2021 Chennai floods Critical (77.8) and Cyclone Michaung High (74.8).',
      'Interactive showcase site with a 1,284-day risk explorer and 11 publication-quality figures.',
    ],
    architecture: 'ERA5 + NOAA ONI → 30-day Windows → BiLSTM ×2 → XGBoost Residual Correction → RSI 0–100 + SHAP → Prevention Strategy',
    liveUrl: 'https://rainfall-prediction-rho.vercel.app',
    githubUrl: 'https://github.com/anshumanvatsa/Rainfall-prediction',
    previewImage: '/rainfall-preview.jpg',
    category: 'ml',
    metrics: [
      { label: 'AUC-ROC', value: '0.865' },
      { label: 'Records', value: '52.6K' },
      { label: 'Years', value: '24' },
    ],
    year: '2026',
    status: 'research',
  },
  {
    id: 'roadpavement',
    title: 'PavePro Vision',
    subtitle: 'YOLOv8 Road Damage Detection & Forecasting',
    shortDesc:
      'YOLOv8 trained on RDD2022 dataset (mAP@50: 55%, Precision: 0.608, 20 epochs). Hybrid XGBoost model fusing weather + traffic + vision features for pavement degradation forecasting. React digital twin dashboard.',
    tags: ['YOLOv8', 'XGBoost', 'FastAPI'],
    fullTags: ['YOLOv8', 'XGBoost', 'Python', 'TypeScript', 'FastAPI', 'React', 'RDD2022', 'Computer Vision'],
    description:
      'PavePro Vision is an AI-driven road maintenance platform built on real training data. The YOLOv8 detection model was trained for 20 epochs on the RDD2022 road damage dataset, achieving mAP@50 of 55% (up from 15.6% at epoch 1) with precision 0.608 and recall 0.511 — still trending upward at cutoff. A hybrid XGBoost regressor fuses weather, traffic, and vision-derived severity features to forecast future pavement degradation. The system includes a React digital twin dashboard with a FastAPI backend for maintenance scheduling.',
    challenges: [
      'Training YOLOv8 on the RDD2022 multi-country road damage dataset and managing class imbalance across damage types (D00, D10, D20).',
      'Fusing heterogeneous inputs (YOLOv8 detections, weather API, traffic volume) into a single XGBoost regression pipeline.',
      'Model was cut short at 20 epochs (still improving) — a longer training run would push mAP@50 toward ~65–70%.',
    ],
    achievements: [
      'YOLOv8 on RDD2022: mAP@50 = 55.0%, Precision = 0.608, Recall = 0.511 (20 epochs, real training run).',
      'CNN severity classifier across 5 damage classes: 55% accuracy (vs 20% random baseline).',
      'Hybrid XGBoost forecaster outperforms weather-only and severity-only baselines.',
    ],
    architecture: 'React Digital Twin → FastAPI → YOLOv8 Detection → XGBoost Hybrid Forecaster',
    liveUrl: 'https://predictive-pavement.vercel.app',
    githubUrl: 'https://github.com/anshumanvatsa/Road-Pavement-Damage-Prediction',
    previewImage: '/pave-pro-preview.png',
    category: 'ml',
    metrics: [
      { label: 'mAP@50', value: '55%' },
      { label: 'Precision', value: '0.608' },
      { label: 'Dataset', value: 'RDD2022' },
    ],
    year: '2025',
    status: 'open-source',
  },
  {
    id: 'carepredict',
    title: 'CarePredictAI',
    subtitle: 'Clinical Risk Prediction System',
    shortDesc:
      'Full-stack health risk platform predicting 90-day patient deterioration across 4 conditions. v2 added XGBoost classifiers with risk stratification and explainability dashboard.',
    tags: ['React', 'FastAPI', 'PyTorch LSTM'],
    fullTags: ['React', 'FastAPI', 'PyTorch LSTM', 'XGBoost', 'SHAP', 'Python', 'Tailwind CSS'],
    description:
      'CarePredictAI is a full-stack health risk platform predicting 90-day patient deterioration across 4 clinical conditions using PyTorch LSTM models. A FastAPI backend serves the inference layer with a React dashboard for clinical visualization. Version 2 added XGBoost classifiers with SHAP-based risk stratification and a full explainability dashboard so clinicians can trace which features drove the prediction.',
    challenges: [
      'Handling clinical time-series data with irregular sampling intervals and significant missing value rates.',
      'Building a model explainability layer that translates SHAP outputs into actionable clinical summaries.',
      'Coordinating v2 XGBoost pipeline alongside the existing LSTM model without breaking the live inference API.',
    ],
    achievements: [
      'PyTorch LSTM pipeline for patient deterioration prediction across 4 clinical conditions.',
      'v2 XGBoost classifiers with full SHAP explainability and risk stratification dashboard.',
      'Deployed live at care-predict-ai.vercel.app.',
    ],
    architecture: 'React Dashboard → FastAPI → PyTorch LSTM / XGBoost → PostgreSQL',
    liveUrl: 'https://care-predict-ai.vercel.app',
    githubUrl: 'https://github.com/anshumanvatsa/care-predict-ai-v1',
    previewImage: '/carepredict-preview.png',
    category: 'ml',
    metrics: [
      { label: 'Conditions', value: '4' },
      { label: 'Models', value: '2' },
      { label: 'Live', value: 'Vercel' },
    ],
    year: '2025',
    status: 'live',
  },
  {
    id: 'varuna',
    title: 'VARUNA',
    subtitle: 'Live Ocean Hazard Reporting Platform',
    shortDesc:
      'Co-built live ocean hazard reporting platform with an interactive Leaflet.js map. I built the social-media mining pipeline (Reddit + Gemini) and worked on the backend.',
    tags: ['Next.js 14', 'Gemini', 'Leaflet.js'],
    fullTags: ['Next.js 14', 'Leaflet.js', 'MongoDB', 'Reddit API', 'Gemini', 'NLP', 'Tailwind CSS'],
    description:
      'VARUNA is a live ocean hazard reporting platform where users submit and view coastal hazard events on an interactive Leaflet.js map with real-time updates. I co-built this project as part of a team. I built the social-media mining pipeline, which collects posts about coastal hazards from Reddit, uses Gemini to filter and classify them, and feeds the results into the platform alongside citizen reports. I also worked on the backend, which stores hazard events in MongoDB.',
    challenges: [
      'Separating real hazard reports from noise and off-topic chatter in social-media posts.',
      'Turning unstructured Reddit posts into structured hazard events with Gemini.',
      'Rendering a Leaflet.js map with real-time hazard markers that update without a full page reload.',
    ],
    achievements: [
      'Built the Reddit + Gemini social-media mining pipeline for hazard detection.',
      'Worked on the backend that stores and serves hazard events.',
      'MongoDB-backed hazard event store feeding live updates to the map.',
      'Live at varuna001.vercel.app.',
    ],
    architecture: 'Reddit → Gemini Classifier → MongoDB → Next.js 14 + Leaflet.js Map',
    liveUrl: 'https://varuna001.vercel.app',
    githubUrl: 'https://github.com/Krishna-Kilrofkansa/VARUNA',
    previewImage: '/varuna-preview.png',
    category: 'fullstack',
    metrics: [
      { label: 'Stack', value: 'Next 14' },
      { label: 'DB', value: 'MongoDB' },
      { label: 'Live', value: 'Vercel' },
    ],
    year: '2025',
    status: 'live',
  },
  {
    id: 'bharat-truth-lens',
    title: 'Bharat Truth Lens',
    subtitle: 'AI-Powered Fake News Detection',
    shortDesc:
      'A full-stack platform combining AI fact-checking with real civic engagement, featuring virtual elections and age-wise voting statistics.',
    tags: ['React', 'FastAPI', 'MongoDB'],
    fullTags: ['React', 'TypeScript', 'FastAPI', 'Python', 'MongoDB', 'AI', 'Civic Tech', 'Fact Checking'],
    description:
      'Pulse of India - Bharat Truth Lens is a full-stack civic technology platform combining AI-powered fake news detection with interactive civic engagement. Users can analyze news articles with AI fact-checking to detect misinformation and participate in virtual PM elections with dynamic, age-wise voting statistics.',
    challenges: [
      'Integrating a robust AI fact-checking pipeline that accurately flags misinformation in real-time.',
      'Building a secure and scalable voting system for virtual elections using MongoDB.',
      'Designing a seamless full-stack architecture connecting a React/TypeScript frontend with a FastAPI backend.',
    ],
    achievements: [
      'Deployed live AI fake news detection engine.',
      'Interactive virtual election system with real-time demographic analytics.',
      'Modern, responsive UI built with React and Tailwind CSS.',
    ],
    architecture: 'React UI → FastAPI Backend → AI Fact-Checker → MongoDB',
    liveUrl: 'https://bharat-truth-lens.vercel.app',
    githubUrl: 'https://github.com/anshumanvatsa/bharat-truth-lens',
    previewImage: '/bharat-truth-lens-preview.jpg',
    category: 'fullstack',
    metrics: [
      { label: 'Stack', value: 'FastAPI' },
      { label: 'DB', value: 'MongoDB' },
      { label: 'Live', value: 'Vercel' },
    ],
    year: '2025',
    status: 'live',
  },
  {
    id: 'cloudpilot',
    title: 'CloudPilot',
    subtitle: 'DevOps Monitoring Dashboard',
    shortDesc:
      'DevOps monitoring dashboard replicating Vercel/Render functionality — JWT auth, CSRF protection, live container CPU and memory from docker stats, one-command Docker deployment.',
    tags: ['TypeScript', 'Docker', 'AWS EC2'],
    fullTags: ['TypeScript', 'Python', 'Docker', 'AWS EC2', 'WebSockets', 'JWT', 'CSRF Protection', 'CI/CD'],
    description:
      'CloudPilot is a DevOps monitoring dashboard that replicates Vercel/Render-style cloud deployment workflows. It streams real container CPU and memory usage (from docker stats) over WebSockets, with JWT authentication, CSRF protection, and one-command Docker deployment. Developers can deploy and manage services from a unified UI — deployed on AWS EC2.',
    challenges: [
      'Streaming live container CPU and memory readings from AWS EC2 to browsers without high polling overhead.',
      'Implementing JWT + CSRF protection on a stateless REST API without degrading developer UX.',
      'Making Docker deployment configuration trivial enough to run with a single terminal command.',
    ],
    achievements: [
      'Live container CPU and memory tracking via WebSockets with JWT auth and CSRF protection.',
      'One-command Docker deployment pipeline for rapid service spin-up.',
      'Live at cloudpilot.54.79.165.130.sslip.io on AWS EC2.',
    ],
    architecture: 'React Dashboard → WebSocket Server → docker stats (CPU / memory) → AWS EC2',
    liveUrl: 'http://cloudpilot.54.79.165.130.sslip.io',
    githubUrl: 'https://github.com/anshumanvatsa/cloudpilot-devops-platform',
    previewImage: '/cloudpilot-preview.jpg',
    category: 'devops',
    metrics: [
      { label: 'Auth', value: 'JWT' },
      { label: 'Deploy', value: '1-cmd' },
      { label: 'Host', value: 'AWS EC2' },
    ],
    year: '2025',
    status: 'live',
  },
  {
    id: 'multi-platform-engagement',
    title: 'Multi-Platform Social Media Predictor',
    subtitle: 'LightGBM Engagement Forecasting',
    shortDesc:
      'Early research version of PreViral, trained on 800K+ posts. Its F1 of 0.87 relied on data only known after posting, so PreViral (F1 0.78) replaced it.',
    tags: ['LightGBM', 'Python', 'FastAPI'],
    fullTags: ['LightGBM', 'Python', 'FastAPI', 'SHAP', 'Pandas', 'Machine Learning', 'Data Science'],
    description:
      'A research machine learning system that classifies social media posts as HIGH or LOW engagement across five platforms (Facebook, TikTok, Twitter, YouTube). Trained on 800,953 real posts, this system uses per-platform binarisation and compares 5 models with 5-fold stratified cross-validation. The winning LightGBM model achieves an F1 score of 0.87 and AUC of 0.94 on a 160K held-out test set, with SHAP TreeExplainer for full explainability.\n\n> Note: These scores are a research result, not real-world performance. The model used columns that only exist after a post is published (data leakage). Dropping them gave the live "Social Media Predictor" (F1 0.63), and the current model, PreViral, reaches F1 0.78 using pre-publication data only.',
    challenges: [
      'Handling severe class imbalance and differing engagement baselines across 5 separate social platforms.',
      'Processing an 800K row dataset with 5-fold stratified cross-validation, then finding that post-publication columns were inflating the scores.',
      'Deploying the model via a FastAPI microservice with SHAP TreeExplainer for real-time inference.',
    ],
    achievements: [
      'F1 0.87 and AUC 0.94 on a 160K held-out test set, with post-publication columns included (research result).',
      'Full SHAP explainability with 7 publication-ready figures.',
      'Per-platform thresholding ensuring "High" engagement means high for that specific platform.',
    ],
    architecture: '800K Dataset → Feature Engineering → LightGBM Model → SHAP Explainer → FastAPI',
    liveUrl: 'https://engageiq-sk54.onrender.com/',
    githubUrl: 'https://github.com/anshumanvatsa/multi-platform-engagement-predictor',
    previewImage: '/multi-platform-preview.png',
    category: 'ml',
    metrics: [
      { label: 'F1 (research)', value: '0.87' },
      { label: 'AUC (research)', value: '0.94' },
      { label: 'Dataset', value: '800K' },
    ],
    year: '2025',
    status: 'open-source',
  },
  {
    id: 'pillsafe-ai',
    title: 'PillSafe-AI',
    subtitle: 'Medicine Safety & Adverse Reaction AI',
    shortDesc:
      'A comprehensive medicine safety checker with a modern React frontend and a robust Flask backend. Uses XGBoost ML models to predict adverse reactions and provide clinical safety insights.',
    tags: ['React', 'Flask', 'XGBoost'],
    fullTags: ['React', 'Flask', 'XGBoost', 'Python', 'TypeScript', 'Machine Learning', 'Healthcare AI'],
    description:
      'PillSafe-AI is a comprehensive medicine safety platform designed to analyze drug interactions and predict potential adverse reactions. Built with a modern React UI and a Flask backend, the system leverages an XGBoost machine learning model trained on extensive clinical data to deliver high-accuracy safety insights. It aims to empower healthcare professionals and users with transparent, data-driven medication safety checks.',
    challenges: [
      'Training the XGBoost model on complex, high-dimensional pharmaceutical datasets.',
      'Translating raw ML probability scores into understandable clinical insights for the UI.',
      'Building a seamless bridge between a Python/Flask inference engine and a React frontend.',
    ],
    achievements: [
      'Successfully deployed an XGBoost ML model with high confidence scores for interaction predictions.',
      'Developed a highly polished, futuristic glassmorphism UI for displaying clinical data.',
      'Achieved low-latency inference for real-time medication safety checks.',
    ],
    architecture: 'React Frontend → Flask Backend API → XGBoost ML Model → Clinical Insights',
    liveUrl: 'https://pill-wise-health-main.vercel.app/',
    githubUrl: 'https://github.com/anshumanvatsa/PillSafe-AI',
    previewImage: '/pillsafe-preview.png',
    category: 'ml',
    metrics: [
      { label: 'Model', value: 'XGBoost' },
      { label: 'Backend', value: 'Flask' },
      { label: 'Type', value: 'Health AI' },
    ],
    year: '2025',
    status: 'live',
  },
  {
    id: 'construction',
    title: 'Construction Digital Twin',
    subtitle: 'Real-time IoT Site Monitoring Platform',
    shortDesc:
      'Real-time construction site digital twin using FastAPI, WebSockets, and React to simulate worker movement, safety monitoring, and risk analytics in an IoT-based environment.',
    tags: ['React', 'FastAPI', 'WebSockets'],
    fullTags: ['React', 'FastAPI', 'WebSockets', 'TypeScript', 'Python', 'IoT', 'Real-time Analytics'],
    description:
      'A real-time construction site digital twin that simulates worker movement, safety monitoring zones, and risk analytics in an IoT-based environment. FastAPI powers the backend with WebSocket streams delivering live sensor events to a React frontend dashboard. Safety incidents are detected in real-time and risk scores are updated dynamically across the site map.',
    challenges: [
      'Streaming live IoT sensor events at high frequency via WebSockets without performance degradation.',
      'Building a spatial site map UI that updates worker positions and safety zones in real-time.',
      'Designing a risk scoring model that processes incoming sensor events and updates dynamically.',
    ],
    achievements: [
      'Real-time IoT event streaming via WebSockets to a React digital twin dashboard.',
      'Worker movement simulation and safety zone monitoring across the site map.',
      'Dynamic risk analytics and alerting system for site safety events.',
    ],
    architecture: 'IoT Sensors → FastAPI WebSocket → React Digital Twin Dashboard → Risk Analytics',
    liveUrl: 'http://54.79.165.130:4001',
    githubUrl: 'https://github.com/anshumanvatsa/construction-digital-twin',
    previewImage: '/construction-preview.png',
    category: 'fullstack',
    metrics: [
      { label: 'Stack', value: 'TypeScript' },
      { label: 'Stream', value: 'WebSocket' },
      { label: 'Type', value: 'IoT Twin' },
    ],
    year: '2025',
    status: 'open-source',
  },
  {
    id: 'social-media-pre',
    title: 'Social Media Predictor',
    subtitle: 'Pre-Publication Engagement Analytics',
    shortDesc:
      'Engagement predictor for social media posts trained on 800K+ real posts, explaining predictions in plain English using SHAP.',
    tags: ['Python', 'Random Forest', 'SHAP'],
    fullTags: ['Python', 'Random Forest', 'SHAP', 'Machine Learning', 'Analytics'],
    description:
      'A pre-publication engagement predictor designed for content managers. Before hitting publish, users receive a HIGH or LOW engagement prediction with a confidence score. The system is trained on 800K+ posts and accepts only features known before posting (platform, post type, time, hashtags, media). It uses SHAP to provide 3 plain-English reasons for the prediction and 1 actionable recommendation.',
    challenges: [
      'Training a Random Forest model on 800,000 rows of social media data.',
      'Translating complex SHAP values into actionable, plain-English recommendations for non-technical content managers.',
      'Restricting the feature set strictly to data available before a post is published.',
    ],
    achievements: [
      'Achieved F1=0.63 and AUC-ROC=0.64 using strictly pre-publication features.',
      'Generated SHAP-driven plain-English explanations for model predictions.',
      'Built a practical tool directly applicable to social media content strategy workflows.',
    ],
    architecture: '800K Dataset → Random Forest Model → SHAP Explainer → Plain-English Output',
    liveUrl: 'https://engageiq-sk54.onrender.com/',
    githubUrl: 'https://github.com/anshumanvatsa/Social-Media-engagement-prediction',
    previewImage: '/social-media-pre-preview.png',
    category: 'ml',
    metrics: [
      { label: 'F1 Score', value: '0.63' },
      { label: 'AUC-ROC', value: '0.64' },
      { label: 'XAI', value: 'SHAP' },
    ],
    year: '2025',
    status: 'open-source',
  },
  {
    id: 'autostream',
    title: 'AutoStream AI Agent',
    subtitle: 'Conversational Lead-Gen AI Agent',
    shortDesc:
      'Full-stack conversational AI agent converting user chats into qualified leads using a LangGraph workflow: intent detection, knowledge-base lookup, and controlled lead capture.',
    tags: ['FastAPI', 'LangGraph', 'React'],
    fullTags: ['FastAPI', 'LangGraph', 'Python', 'React', 'TypeScript', 'LLMs', 'Groq'],
    description:
      'AutoStream is a full-stack conversational AI agent that converts user chats into qualified leads using intent detection, knowledge-base lookup, and controlled lead capture workflows. Built with FastAPI, LangGraph, and React for a production-style SaaS experience. The LangGraph agent maintains multi-turn conversation state, answers pricing, feature and policy questions with keyword matching over a local JSON knowledge base, and triggers lead capture at the right moment in the conversation flow.',
    challenges: [
      'Designing a LangGraph state machine that gracefully handles diverse user intents without falling into loops.',
      'Keeping answers grounded in a small structured knowledge base instead of free-form generation.',
      'Triggering lead capture at the optimal conversational moment without feeling intrusive.',
    ],
    achievements: [
      'Multi-turn conversational AI with LangGraph state management and intent detection.',
      'Keyword-matched knowledge-base answers for pricing, features and policies.',
      'Full-stack SaaS-style architecture: FastAPI backend + React frontend.',
    ],
    architecture: 'React Chat UI → FastAPI → LangGraph Agent (Intent → Knowledge Lookup → Lead Collection → Tool) → Lead Capture',
    liveUrl: 'https://github.com/anshumanvatsa/AutoStream-AI-Agent',
    githubUrl: 'https://github.com/anshumanvatsa/AutoStream-AI-Agent',
    previewImage: '/autostream-preview.png',
    category: 'ml',
    metrics: [
      { label: 'Agent', value: 'LangGraph' },
      { label: 'Flow', value: 'Lead-gen' },
      { label: 'Type', value: 'AI Agent' },
    ],
    year: '2025',
    status: 'open-source',
  },
  {
    id: 'heartdisease',
    title: 'Heart Disease Predictor',
    subtitle: 'Multi-Model ML Classification Pipeline',
    shortDesc:
      'ML pipeline comparing Logistic Regression, Random Forest, XGBoost & MLP for heart disease prediction using the UCI Cleveland dataset, with SHAP explainability.',
    tags: ['Python', 'XGBoost', 'SHAP'],
    fullTags: ['Python', 'Scikit-learn', 'XGBoost', 'MLP', 'SHAP', 'Pandas', 'Matplotlib', 'UCI Dataset'],
    description:
      'A comprehensive ML pipeline that benchmarks Logistic Regression, Random Forest, XGBoost, and MLP neural network classifiers for heart disease prediction using the UCI Cleveland Heart Disease dataset. The project includes thorough EDA, feature engineering, hyperparameter tuning, and SHAP explainability analysis to identify the most predictive clinical features, with publication-ready output charts.',
    challenges: [
      'Conducting rigorous model comparison with consistent cross-validation methodology across all classifiers.',
      'Generating SHAP force plots and summary plots that provide clinically interpretable feature importance.',
      'Handling class imbalance in the UCI dataset without data leakage during preprocessing.',
    ],
    achievements: [
      'Multi-model benchmarking: Logistic Regression, Random Forest, XGBoost, MLP.',
      'SHAP explainability analysis identifying key clinical predictors.',
      'Publication-ready evaluation outputs and visualizations.',
      'Live as HeartSense: a React clinical dashboard backed by a FastAPI service that serves all 4 models plus SHAP.',
    ],
    architecture: 'UCI Dataset → EDA + Feature Engineering → Model Pipeline → SHAP Analysis → Reports',
    liveUrl: 'https://heart-disease-predictor-bice.vercel.app',
    githubUrl: 'https://github.com/anshumanvatsa/Heart-Disease-Predictor',
    previewImage: '/heartdisease-preview.jpg',
    category: 'ml',
    metrics: [
      { label: 'AUC-ROC', value: '0.912' },
      { label: 'Models', value: '4' },
      { label: 'XAI', value: 'SHAP' },
    ],
    year: '2025',
    status: 'live',
  },
  {
    id: 'documind',
    title: 'DocuMind RAG',
    subtitle: 'Document Q&A Chatbot with RAG',
    shortDesc:
      'RAG-based document intelligence chatbot — upload PDFs and get context-aware answers using sentence-transformer embeddings, ChromaDB retrieval, and a Flask API.',
    tags: ['Flask', 'ChromaDB', 'RAG'],
    fullTags: ['Python', 'Flask', 'ChromaDB', 'sentence-transformers', 'RAG', 'PDF Parsing'],
    description:
      'DocuMind is a RAG-based document Q&A system that lets users upload PDFs and receive context-aware AI-generated answers. Documents are parsed, chunked, and embedded with sentence-transformers into a ChromaDB vector store. The Flask backend retrieves the most relevant chunks and generates grounded responses — eliminating hallucinations by anchoring answers to source documents.',
    challenges: [
      'Designing an optimal chunking strategy that preserves semantic context across document sections.',
      'Tuning retrieval k-nearest neighbors to balance precision and recall in the RAG pipeline.',
      'Handling diverse PDF structures (tables, headers, multi-column layouts) during parsing.',
    ],
    achievements: [
      'End-to-end RAG pipeline: PDF parsing → embedding → vector retrieval → LLM generation.',
      'Context-grounded answers that reduce hallucination by anchoring to source documents.',
      'Lightweight Flask API with local sentence-transformer embeddings (no paid embedding API needed).',
    ],
    architecture: 'PDF Upload → Chunking → sentence-transformers → ChromaDB → Flask API → Grounded Answer',
    liveUrl: 'https://github.com/anshumanvatsa/Documind---rag',
    githubUrl: 'https://github.com/anshumanvatsa/Documind---rag',
    previewImage: '/documind-preview.png',
    category: 'ml',
    metrics: [
      { label: 'Type', value: 'RAG' },
      { label: 'API', value: 'Flask' },
      { label: 'Store', value: 'ChromaDB' },
    ],
    year: '2025',
    status: 'open-source',
  },
  {
    id: 'vaultview-deception',
    title: 'VaultView - Adaptive Deception System',
    subtitle: 'Behavior-Driven Cybersecurity Platform',
    shortDesc:
      'A cyber-deception system that serves real or AI-generated decoy data based on real-time trust scoring using multi-signal behavioral analysis.',
    tags: ['Deception', 'Flask', 'React'],
    fullTags: ['Adaptive Deception', 'Flask', 'React', 'Behavioral Analysis', 'Honeytokens', 'Python'],
    description:
      'A behavior-driven cybersecurity platform designed to protect sensitive data through Adaptive Deception. Instead of relying solely on binary access control (allow/deny), VaultView continuously scores a user\'s behavior in real-time. Depending on the user\'s "Trust Score", the system dynamically alters the reality they see: serving real data to trusted users, deploying tarpits and honeytokens to suspicious users, and feeding entirely fake/decoy data to hostile attackers.',
    challenges: [
      'Designing a real-time behavioral trust engine that accurately scores user intent.',
      'Implementing seamless on-the-fly generation of decoy data that appears indistinguishable from real data.',
      'Developing an effective 3-tier deception model (Trusted, Suspicious, Hostile) to mitigate attacks without impacting real users.',
    ],
    achievements: [
      'Real-time behavioral trust engine with 5 distinct signals.',
      'Dynamic 3-tier deception response mechanism including tarpitting and honeytokens.',
      'Comprehensive audit logging for hostile actors.',
    ],
    architecture: 'React UI → Flask API → Trust Engine → Adaptive Deception Logic → DB',
    liveUrl: 'https://vaultview-deception.vercel.app',
    githubUrl: 'https://github.com/anshumanvatsa/adaptive-deception-system',
    previewImage: '/vaultview-preview.jpg',
    category: 'fullstack',
    metrics: [
      { label: 'Deception', value: '3-Tier' },
      { label: 'Security', value: 'Behavioral' },
      { label: 'Type', value: 'Cybersecurity' },
    ],
    year: '2026',
    status: 'open-source',
  },
  {
    id: 'medicine-safety',
    title: 'DrugSafe AI',
    subtitle: 'Medicine Safety Predictor',
    shortDesc:
      'A complete drug safety prediction system with a Flask backend API and React frontend for batch CSV predictions.',
    tags: ['Flask', 'React', 'Python'],
    fullTags: ['Flask', 'React', 'Python', 'Machine Learning', 'API Design'],
    description:
      'DrugSafe AI is a comprehensive medicine safety prediction system that replaced a legacy Streamlit interface with a production-grade full-stack architecture. It features a Flask REST API backend and a React frontend, allowing users to upload batch CSV files of patient data and drug information to receive instant safety predictions and risk assessments.',
    challenges: [
      'Migrating a tightly-coupled Streamlit ML app into a decoupled API and frontend architecture.',
      'Handling batch CSV processing and prediction generation efficiently over REST endpoints.',
      'Designing a user-friendly React interface for medical data upload and risk visualization.',
    ],
    achievements: [
      'Built a scalable Flask API for serving ML predictions on batch CSV data.',
      'Developed a modern React frontend for seamless user interaction and data visualization.',
      'Improved system architecture from a monolithic script to a modular full-stack application.',
    ],
    architecture: 'React Frontend → Flask API → ML Model → Prediction Output',
    liveUrl: 'https://github.com/anshumanvatsa/Medicine_safety_checker',
    githubUrl: 'https://github.com/anshumanvatsa/Medicine_safety_checker',
    previewImage: '/medicine-safety-preview.png',
    category: 'fullstack',
    metrics: [
      { label: 'Backend', value: 'Flask' },
      { label: 'Input', value: 'CSV Batch' },
      { label: 'Type', value: 'Medical AI' },
    ],
    year: '2025',
    status: 'open-source',
  },
  {
    id: 'artful-heaven',
    title: 'Artful Heaven',
    subtitle: 'Premium E-Commerce Art Platform',
    shortDesc: 'A highly aesthetic, UI/UX-heavy digital art and e-commerce platform featuring glassmorphism, fluid animations, and premium dark-mode styling.',
    tags: ['React', 'UI/UX', 'Tailwind'],
    fullTags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'UI/UX Design', 'Frontend', 'E-Commerce'],
    description: 'Artful Heaven is a premium digital art and e-commerce platform with an extreme focus on UI/UX design. It features immersive glassmorphism, dynamic routing, and fluid micro-animations that make discovering art feel luxurious. Built with modern React and Tailwind CSS, it implements complex interactive states and seamless page transitions.',
    challenges: [
      'Designing an ultra-premium dark theme using glassmorphic UI elements and subtle neon accents.',
      'Implementing smooth micro-animations for interactive elements without compromising performance.',
      'Structuring a scalable component system for an e-commerce layout.'
    ],
    achievements: [
      'Highly aesthetic UI/UX design that elevates the standard of frontend presentation.',
      'Responsive, mobile-first layouts with complex grid systems.',
      'Optimized asset delivery for high-resolution digital art.'
    ],
    architecture: 'React Frontend -> Framer Motion Animations -> Custom UI Design System',
    liveUrl: 'http://54.79.165.130:4000',
    githubUrl: 'https://github.com/anshumanvatsa/the-artful-haven',
    previewImage: '/artful-heaven-preview.png',
    category: 'fullstack',
    metrics: [
      { label: 'Type', value: 'E-Commerce' },
      { label: 'Design', value: 'UI/UX' },
      { label: 'Host', value: 'AWS EC2' }
    ],
    year: '2025',
    status: 'live'
  },
  {
    id: 'bond-desk',
    title: 'Bond Desk',
    subtitle: 'High-Precision Bond Pricing Engine · Yubi Engineering Challenge',
    shortDesc:
      'Zero-dependency fixed-income pricing engine with sub-1e-10 precision, an O(1) batch pricer for millions of bonds per second, and an interactive trading-desk UI.',
    tags: ['JavaScript', 'FinTech', 'Numerics'],
    fullTags: ['JavaScript (ES Modules)', 'Fixed Income', "Brent's Method", 'BigInt', 'Typed Arrays', 'Node.js', 'Vercel'],
    description:
      "Bond Desk prices fixed-rate bonds from yield and solves yield from price using a bracketed Brent's method, with full risk metrics: clean/dirty price, accrued interest, Macaulay and modified duration, convexity, DV01, yield-to-call and yield-to-worst. It supports 30/360, 30E/360, ACT/360, ACT/365F and ACT/ACT day counts with timezone-proof integer calendar math. A Structure-of-Arrays batch engine prices bonds in O(1) per bond with zero allocations, and a 50-digit BigInt reference oracle bounds floating-point error. The browser desk runs the exact same engine code as the test suite.",
    challenges: [
      'Matching a 50-digit exact BigInt oracle to within 1e-10 using floating point.',
      'Handling day-count edge cases (February end-of-month, ICMA periods) without Date objects.',
      'Scaling to millions of bonds per second with zero allocations on the hot path.',
    ],
    achievements: [
      'Sub-1e-10 pricing precision verified against a 50-digit BigInt oracle.',
      'O(1) zero-allocation batch pricer handling millions of bonds per second.',
      'Interactive desk: price–yield curve with drag-to-shock, shock ladder, Z-spread solver, in-browser benchmark.',
      '8/8 mathematical invariants verified live in the browser.',
    ],
    architecture: 'Term Sheet → Day-Count + Calendar Engine → Closed-form Pricer / Brent Solver → Risk Metrics → Bond Desk UI',
    liveUrl: 'https://bond-desk-five.vercel.app',
    githubUrl: 'https://github.com/anshumanvatsa/yubi-bond-pricing-engine',
    previewImage: '/bonddesk-preview.jpg',
    category: 'fullstack',
    metrics: [
      { label: 'Precision', value: '1e-10' },
      { label: 'Deps', value: '0' },
      { label: 'Batch', value: 'O(1)' },
    ],
    year: '2026',
    status: 'live',
  },
  {
    id: 'cosmic-merge',
    title: 'Cosmic Merge',
    subtitle: 'Physics Merge Game · Flutter + Forge2D',
    shortDesc:
      'A cosmic merge-puzzle game built with Flutter and Forge2D physics: drop and merge celestial bodies from meteoroids up to black holes. Playable in the browser.',
    tags: ['Flutter', 'Dart', 'Forge2D'],
    fullTags: ['Flutter', 'Dart', 'Flame', 'Forge2D', 'Flutter Web', 'Netlify'],
    description:
      'Cosmic Merge is a merge-puzzle game where players drop celestial bodies into a physics arena; two of the same tier merge into the next, through 10 tiers from meteoroid to black hole. It is built with Flutter and the Forge2D physics engine and ships to the web, Android and Windows from one codebase.',
    challenges: [
      'Stable 2D rigid-body physics for many stacked circular bodies.',
      'Collision-driven merge logic that stays deterministic at high frame rates.',
      'One Flutter codebase targeting web, Android and Windows.',
    ],
    achievements: [
      '10-tier evolution chain with a universe-reset bonus when two black holes collide.',
      'Live in the browser via Flutter Web on Netlify.',
    ],
    architecture: 'Flutter UI → Flame Game Loop → Forge2D Physics → Merge Engine → Scoring',
    liveUrl: 'https://cosmicmerger.netlify.app',
    githubUrl: 'https://github.com/anshumanvatsa/Cosmic-Merger',
    previewImage: '/cosmic-preview.jpg',
    category: 'fullstack',
    metrics: [
      { label: 'Engine', value: 'Forge2D' },
      { label: 'Tiers', value: '10' },
      { label: 'Platform', value: 'Web' },
    ],
    year: '2026',
    status: 'live',
  },
];

// ─────────────────────── TIMELINE (verified dates) ───────────────────────

export const TIMELINE: TimelineItem[] = [
  {
    id: 'exp1',
    period: 'May 2026 — Present',
    role: 'ML Intern',
    organization: 'Deuglo',
    details: [
      'Building PreViral, which predicts how a social media post will perform before it is published: calibrated LightGBM on 183K posts (F1 0.78, AUC 0.86), live on Google Cloud Run.',
      'Shipped AI content tools (captions, hashtags, cross-platform adaptation) across 6 new backend endpoints for DG Social.',
    ],
    type: 'experience',
  },
  {
    id: 'exp2',
    period: 'Mar 2024 — Mar 2026',
    role: 'Propulsion Engineer',
    organization: 'Special Team-Ignition (Student Rocketry Team)',
    details: [
      'Validated CFD models against experimental data for nozzle flow and combustion accuracy.',
      'Used OpenRocket/OpenMotor for motor design, trajectory, and thrust optimization.',
    ],
    type: 'experience',
  },
  {
    id: 'exp3',
    period: 'Jul 2025 — Jul 2026',
    role: 'General Secretary',
    organization: 'Magadh-Mithila Club · VIT Chennai',
    details: [
      'Planned and executed 15+ large-scale student events end-to-end.',
      'Managed cross-functional teams, budgets, and sponsorship coordination.',
    ],
    type: 'extra',
  },
  {
    id: 'edu1',
    period: 'Jul 2023 — Present',
    role: 'B.Tech Computer Science & Engineering',
    organization: 'VIT Chennai · CGPA 8.83 / 10',
    details: [
      'Core coursework: Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks, OOP.',
      'Additional focus: AI/ML tools and frameworks pursued through personal projects and certifications.',
    ],
    type: 'education',
  },
];

// ─────────────────────── SKILLS (from actual resume) ───────────────────────

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ml',
    category: 'AI / ML',
    techs: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'XGBoost', 'Bi-LSTM', 'Transformers', 'LLMs', 'RAG', 'Prompt Engineering', 'YOLOv8', 'LangChain', 'LangGraph'],
  },
  {
    id: 'fullstack',
    category: 'Full-Stack',
    techs: ['React.js', 'Next.js 14', 'Node.js', 'FastAPI', 'WebSockets', 'REST APIs', 'Tailwind CSS'],
  },
  {
    id: 'devops',
    category: 'DevOps & Cloud',
    techs: ['Docker', 'Kubernetes', 'Jenkins', 'Git', 'CI/CD', 'AWS EC2', 'Vercel', 'GitHub Actions'],
  },
  {
    id: 'databases',
    category: 'Databases',
    techs: ['PostgreSQL', 'MongoDB', 'Firebase', 'Redis', 'Supabase', 'Neo4j', 'ChromaDB'],
  },
  {
    id: 'languages',
    category: 'Languages',
    techs: ['Python', 'C++', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'other',
    category: 'Security & Simulation',
    techs: ['AES-256-GCM', 'JWT', 'RBAC', 'CSRF Protection', 'ANSYS', 'OpenRocket', 'OpenMotor', 'CFD Analysis'],
  },
];

// ─────────────────────── CERTIFICATIONS (verified) ───────────────────────

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'c1',
    name: 'IBM DevOps Fundamentals',
    issuer: 'IBM',
    date: '2025',
  },
  {
    id: 'c2',
    name: 'IBM Agile & Design Thinking',
    issuer: 'IBM',
    date: '2025',
  },
  {
    id: 'c3',
    name: 'IBM DevOps Training',
    issuer: 'AdroIT Technologies',
    date: '2025',
  },
  {
    id: 'c4',
    name: 'Machine Learning I',
    issuer: 'Columbia+',
    date: '2025',
  },
];

// ─────────────────────── ACHIEVEMENTS (verified) ───────────────────────

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a1',
    title: 'IBM DevOps Certified',
    body: 'Completed IBM DevOps Fundamentals and IBM Agile & Design Thinking, plus IBM DevOps training with AdroIT Technologies.',
    year: '2025',
  },
  {
    id: 'a2',
    title: 'CGPA 8.83 / 10',
    body: 'Consistent academic performance at VIT Chennai in Computer Science & Engineering.',
    year: '2023–Present',
  },
  {
    id: 'a3',
    title: '15+ Live Deployments',
    body: 'Successfully built, containerized, and deployed 15+ production-ready applications across Vercel, Render, and AWS.',
    year: '2023–Present',
  },
  {
    id: 'a4',
    title: 'General Secretary',
    body: 'Led and executed 15+ large-scale student events as General Secretary of the Magadh-Mithila Club.',
    year: 'Jul 2025–Jul 2026',
  },
];
