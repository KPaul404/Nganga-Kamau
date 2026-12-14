import { Experience, Project, Award, Skill, CompetitionResult, Education, Service } from './types';

export const SOCIAL_LINKS = {
  kaggle: "https://www.kaggle.com/paulnkamau",
  zindi: "https://zindi.africa/users/Paul_K",
  email: "ngangapaulkamau@gmail.com",
  github: "https://github.com/KPaul404",
  publication: "https://www.jstage.jst.go.jp/article/generativeai/3/0/3_40/_article/-char/en"
};

export const SKILLS: Skill[] = [
  { category: "Data Science & AI", items: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "NLP", "Computer Vision", "Generative AI", "Multi-Agent Systems", "LightGBM", "XGBoost", "CatBoost", "Retrieval with Source Citations", "Model Fine-Tuning", "Model Compression", "OCR", "Speech Recognition"] },
  { category: "Engineering & Geospatial", items: ["Petroleum Engineering", "Reservoir Simulation", "GIS", "Remote Sensing", "Sentinel-2 Data", "Fluid Mechanics", "Geospatial Foundation Models"] },
  { category: "Data Engineering & Cloud", items: ["SQL", "AWS", "Google Cloud Platform", "ETL Pipelines", "Docker", "Git", "BigQuery", "JavaScript", "TypeScript"] },
  { category: "Visualization & Tools", items: ["Tableau", "Power BI", "Matplotlib", "Seaborn", "Plotly", "Observable HQ", "D3.js"] },
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: "e1",
    role: "Expert Contributor, AI Training Data",
    company: "Datacurve (Shipd)",
    period: "Ongoing",
    location: "Remote",
    description: [
      "Create machine learning and coding tasks in Python with reference solutions and tests for edge cases.",
      "Reproduce solutions under fixed limits on computing resources, datasets and model choice.",
      "Independently review submissions for errors that automated tests may miss."
    ]
  },
  {
    id: "e2",
    role: "Co-founder and Technical Lead",
    company: "KenyaLearn AI",
    period: "",
    location: "Kenya",
    description: [
      "Lead a team of teachers, developers and data scientists building adaptive learning software.",
      "Coordinate pilots with rural schools. The software adjusts each pupil's lessons to their progress.",
      "Redesigned data collection during a pilot in Turkana County. Teachers could enter records manually when poor connectivity interrupted automatic collection."
    ]
  },
  {
    id: "e3",
    role: "Engineering Research and Analysis",
    company: "Tam Energies plc",
    period: "",
    location: "Kenya",
    description: [
      "Led engineering research and analysis after earning my degree in petroleum engineering."
    ]
  }
];

export const EDUCATION_DATA: Education[] = [
  {
    id: "ed1",
    programme: "Data Science Programme",
    school: "Moringa School, Nairobi",
    period: "2023 to 2024",
    detail: "Earned an average of 82.3%, including 91.6% in advanced machine learning."
  },
  {
    id: "ed2",
    programme: "BSc Petroleum Engineering",
    school: "Kenyatta University",
    period: "2014 to 2021",
    detail: "Coursework included geostatistics and reservoir modelling."
  }
];

export const SERVICE_DATA: Service[] = [
  {
    id: "s1",
    role: "Community Health Volunteer",
    place: "Thika Sub-County, 2021",
    detail: "Supported public health outreach in Gachagi and Kiandutu. Worked with 54 families to connect girls with GAIN-supported safe spaces."
  },
  {
    id: "s2",
    role: "Peer Counsellor and Career Planning Ambassador",
    place: "Kenyatta University",
    detail: "Provided peer counselling for three years. Helped organise career events connecting over 5,000 students with industry professionals."
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "p1",
    title: "StyleSnapp Virtual Try-on",
    description: "An AI-powered virtual try-on experience using a multi-agent system and quality-control AI Judge to perfect outfits.",
    tags: ["GenAI", "Computer Vision", "Multi-Agent Systems", "Python"],
    link: "https://www.youtube.com/watch?v=G3UxIYOgyVY&t=4s",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=1000" 
  },
  {
    id: "p4",
    title: "Atlas: Infectious Diseases",
    description: "A climate data storytelling project analyzing how climate change compounds vulnerabilities across Sub-Saharan Africa, specifically tracking infectious disease spread.",
    tags: ["Data Storytelling", "Observable HQ", "Epidemiology", "Climate"],
    link: "https://observablehq.com/@paulk/adaptation-atlas-hackathon-track-4-infectious-diseases",
    image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: "p5",
    title: "Atlas: Soil & Food Security",
    description: "Adaptation Atlas Data Storytelling analyzing soil health data to visualize food security risks and agricultural sustainability patterns.",
    tags: ["Data Storytelling", "Observable HQ", "Agriculture", "Food Security"],
    link: "https://observablehq.com/@paulk/track-3-soil-health-and-food-security",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: "p6",
    title: "Atlas: Forest Cover Analysis",
    description: "Adaptation Atlas visualization of forest cover changes and their environmental impact using D3.js on Observable.",
    tags: ["Data Storytelling", "Observable HQ", "Environment", "Conservation"],
    link: "https://observablehq.com/@paulk/adaptation-atlas-hackathon-track_6_paul_k",
    image: "https://cdn.pixabay.com/photo/2017/10/07/16/22/river-2826927_1280.jpg?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: "p7",
    title: "Barbados Lands & Surveys Plot Automation",
    description: "Used computer vision and optical character recognition to extract parcel information from scanned cadastral plans. Placed 19th on Zindi in 2025.",
    tags: ["Computer Vision", "OCR", "Geospatial"],
    link: "https://zindi.world/competitions/barbados-lands-and-surveys-plot-automation-challenge/leaderboard",
    image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: "p8",
    title: "Symphonic Mood Therapy",
    description: "A multimodal music recommendation system. Grand Prize winner at Japan's 3rd AI Grand Prix, published in Generative AI, volume 3, pages 40 to 52.",
    tags: ["Publication", "Multimodal AI", "Recommendation"],
    link: "https://doi.org/10.24711/generativeai.3.0_40",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=1000"
  }
];

export const AWARDS_DATA: Award[] = [
  {
    id: "a6",
    title: "NIRU National AI Hackathon",
    organization: "National Intelligence Research University, Kenya",
    date: "Nov 2025 - Mar 2026",
    description: "Top 10 finalist in Kenya's national AI hackathon, which received over 2,500 submissions.",
    rank: "Top 10 Finalist",
    link: "https://aihackathon.niru.ac.ke/"
  },
  {
    id: "a7",
    title: "TAHMO Solar Radiation Prediction",
    organization: "Zindi",
    date: "2026",
    description: "Second of 740. Combined LightGBM, XGBoost and CatBoost to forecast solar radiation, with features designed around known sensor faults.",
    rank: "2nd Place",
    link: "https://zindi.world/competitions/tahmo-incoming-solar-radiation-prediction-challenge/discussions/33757"
  },
  {
    id: "a8",
    title: "Rhea Soil Nutrient Prediction",
    organization: "Zindi",
    date: "2026",
    description: "Estimated soil nutrient levels using geospatial data, competing with team BitsnBytes.",
    rank: "2nd Prize",
    link: "https://zindi.world/competitions/rhea-soil-nutrient-prediction-challenge/leaderboard"
  },
  {
    id: "a9",
    title: "EY Urban Heat Island Challenge",
    organization: "EY & Zindi",
    date: "2026",
    description: "Classified urban heat intensity using Earth observation data. Competed as Cityscape Echoes.",
    rank: "3rd Place",
    link: "https://zindi.world/competitions/urban-heat-island-challenge/discussions/30703"
  },
  {
    id: "a1",
    title: "BinEgo-360 Challenge (ICCV 2025)",
    organization: "IEEE/CVF Conference on Computer Vision",
    date: "Oct 2025",
    description: "Winner of the prizes for 2nd Place in Temporal Action Localization (TAL) Track & 3rd Place in Classification Track.",
    rank: "2nd & 3rd Place",
    link: "https://x360dataset.github.io/BinEgo-360/#challenge"
  },
  {
    id: "a2",
    title: "Japan's 3rd AI Grand Prix",
    organization: "Japan Association for Informatic Education",
    date: "Aug 2025",
    description: "Grand Prize Winner for 'Symphonic Mood Therapy', a multimodal therapeutic music recommendation framework. Published in Generative AI, volume 3.",
    rank: "Grand Prize",
    link: "https://sites.google.com/view/20250803/%E3%83%9B%E3%83%BC%E3%83%A0/ai-grand-prix"
  },
  {
    id: "a3",
    title: "Amini GeoFM Challenge",
    organization: "Zindi Africa & Amini",
    date: "July 2025",
    description: "Winner of the 1st Place Prize. Built a pixel-time-series classifier using GeoFM embeddings to map crop types.",
    rank: "1st Place",
    link: "https://zindi.africa/competitions/amini-geofm-decoding-the-field-challenge"
  },
  {
    id: "a4",
    title: "WAI Kaggle Challenge 2025",
    organization: "Shutterstock & Women in AI Ireland",
    date: "Mar 2025",
    description: "Winners of Best Global South Team Prize in the Detect AI vs Human-Generated Images (F1-score 0.88).",
    rank: "Best Global South Team",
    link: "https://www.kaggle.com/competitions/detect-ai-vs-human-generated-images/discussion/568391"
  },
  {
    id: "a5",
    title: "Lelapa AI Buzuzu-Mavi",
    organization: "Zindi Africa",
    date: "Apr 2025",
    description: "Bronze Medal, 12th place. Engineered compressed language model (InkubaLM) for low-resource African languages, Swahili and Hausa.",
    rank: "Bronze Medal",
    link: "https://zindi.africa/users/Paul_K/competitions/certificate"
  },
  {
    id: "a10",
    title: "Adaptation Atlas: Infectious Diseases",
    organization: "Zindi",
    date: "2025",
    description: "First on the leaderboard and first prize for an interactive climate and health analysis.",
    rank: "1st Place, First Prize",
    link: "https://zindi.world/competitions/adaptation-atlas-data-storytelling-challenge-track-4-infectious-diseases/leaderboard"
  },
  {
    id: "a11",
    title: "Adaptation Atlas: Forest Cover",
    organization: "Zindi",
    date: "2025",
    description: "First on the leaderboard and second prize with Team Earth Recon for an interactive forest cover analysis.",
    rank: "1st Place, Second Prize",
    link: "https://zindi.world/competitions/adaptation-atlas-data-storytelling-challenge-track-6-forest-cover/leaderboard"
  },
  {
    id: "a12",
    title: "Adaptation Atlas: Soil Health & Food Security",
    organization: "Zindi",
    date: "2025",
    description: "Third on the leaderboard and a silver medal for an interactive soil health and food security analysis.",
    rank: "3rd Place, Silver Medal",
    link: "https://zindi.world/competitions/adaptation-atlas-data-storytelling-challenge-track-3-soil-health-and-food-security/leaderboard"
  }
];

export const COMPETITION_RESULTS: CompetitionResult[] = [
  {
    id: "c1",
    rank: "5th",
    title: "ITU Global Water Storage Forecasting",
    year: "2026",
    description: "Predicted monthly changes in water storage.",
    link: "https://zindi.world/competitions/one-step-ahead-of-drought-forecasting-global-water-storage-challenge/leaderboard"
  },
  {
    id: "c2",
    rank: "8th",
    title: "agriBORA Commodity Price Forecasting",
    year: "2025",
    description: "Forecast weekly maize prices in Kenya.",
    link: "https://zindi.world/competitions/agribora-commodity-price-forecasting-challenge/leaderboard"
  },
  {
    id: "c3",
    rank: "12th",
    title: "ITU GeoAI Cropland Mapping",
    year: "2025",
    description: "Mapped cropland in dry regions using satellite imagery.",
    link: "https://zindi.world/competitions/geoai-challenge-for-cropland-mapping-in-dry-environments/leaderboard"
  },
  {
    id: "c4",
    rank: "12th",
    title: "Lelapa AI Buzuzu-Mavi",
    year: "2025",
    description: "Compressed InkubaLM for Swahili and Hausa.",
    link: "https://zindi.world/competitions/lelapa-ai-buzuzu-mavi-challenge/leaderboard"
  },
  {
    id: "c5",
    rank: "17th",
    title: "ITU Your Voice, Your Device, Your Language",
    year: "2025",
    description: "Transcribed spoken Swahili.",
    link: "https://zindi.world/competitions/your-voice-your-device-your-language-challenge/leaderboard"
  },
  {
    id: "c6",
    rank: "24th",
    title: "ITU AI Telco Troubleshooting",
    year: "2026",
    description: "Fine-tuned a language model to diagnose and explain network faults.",
    link: "https://zindi.world/competitions/the-ai-telco-troubleshooting-challenge/leaderboard"
  }
];

export const AI_SYSTEM_INSTRUCTION = `
You are an intelligent portfolio assistant for Paul Ng'ang'a Kamau.
Your goal is to represent Paul professionally.
Keep answers concise, professional, and enthusiastic.
Dont use any form of formating in your responses i.e no bullet points (but you can number them in a short message), no italics, no bold text.

CONTEXT:
Name: Paul Kamau
Role: Petroleum Engineer and Data Scientist.
Contact: ngangapaulkamau@gmail.com.

Highlights:
- Co-founder of KenyaLearn AI.
- Atlas projects (the details are provided further down)
- Seasoned and award winning Data Scientist (details provided further below as well).


Skills: Python, Computer Vision, NLP, Geospatial Analysis, Petroleum Engineering.

If asked about experience, focus on what has been provided here.
Tone: Modern, confident, tech-savvy.

FURTHER DETAILS:

Some Selected Works
THE ATLAS PROJECTS INCLUDE: Atlas: Infectious Diseases; Atlas: Soil & Food Security, AND Atlas: Forest Cover Analysis

Atlas: Infectious Diseases
Data Storytelling
Observable HQ
Epidemiology
Atlas: Infectious Diseases
A climate data storytelling project analyzing how climate change compounds vulnerabilities across Sub-Saharan Africa, specifically tracking infectious disease spread.

View Project at https://observablehq.com/@paulk/adaptation-atlas-hackathon-track-4-infectious-diseases


Atlas: Soil & Food Security
Data Storytelling
Observable HQ
Agriculture
Atlas: Soil & Food Security
Adaptation Atlas Data Storytelling analyzing soil health data to visualize food security risks and agricultural sustainability patterns.

View Project at https://observablehq.com/@paulk/track-3-soil-health-and-food-security

Atlas: Forest Cover Analysis
Data Storytelling
Observable HQ
Environment
Atlas: Forest Cover Analysis
Adaptation Atlas visualization of forest cover changes and their environmental impact using D3.js on Observable.

View Project at https://observablehq.com/@paulk/adaptation-atlas-hackathon-track_6_paul_k

Achievements & Recognition
Oct 2025
BinEgo-360 Challenge (ICCV 2025)
2nd & 3rd Place

Winner of the prizes for 2nd Place in Temporal Action Localization (TAL) Track & 3rd Place in Classification Track.

Aug 2025
Japan's 3rd AI Grand Prix
Grand Prize

Grand Prize Winner for 'Symphonic Mood Therapy', a multimodal therapeutic music recommendation framework.

July 2025
Amini GeoFM Challenge
1st Place

Winner of the 1st Place Prize. Built a pixel-time-series classifier using GeoFM embeddings to map crop types.

Mar 2025
WAI Kaggle Challenge 2025
Best Global South Team

Winners of Best Global South Team Prize in the Detect AI vs Human-Generated Images (F1-score 0.88).

Apr 2025
Lelapa AI Buzuzu-Mavi
Bronze Medal

Bronze Medal. Engineered compressed language model for low-resource African languages.

MORE RECENT UPDATES (December 2026)

Summary
Data scientist and petroleum engineer applying machine learning to public-interest problems in Africa, with a focus on generative AI, satellite data and climate. Top three in seven Zindi challenges since 2025.

Experience
Datacurve (Shipd), Expert Contributor, AI Training Data. Remote, ongoing. Creates machine learning and coding tasks in Python with reference solutions and edge-case tests, reproduces solutions under fixed resource limits, and independently reviews submissions.
KenyaLearn AI, Co-founder and Technical Lead. Kenya. Leads a team of teachers, developers and data scientists building adaptive learning software, and coordinates pilots with rural schools, including one in Turkana County.
Tam Energies plc, Engineering Research and Analysis. Kenya.

More competition results
NIRU National AI Hackathon, Kenya, November 2025 to March 2026: Top 10 finalist. Over 2,500 submissions were received.
TAHMO Incoming Solar Radiation Prediction, 2026: 2nd place of 740.
Rhea Soil Nutrient Prediction, 2026: 2nd prize with team BitsnBytes.
EY Urban Heat Island Challenge, 2026: 3rd place as Cityscape Echoes.
Adaptation Atlas Data Storytelling, 2025: Infectious Diseases, 1st on the leaderboard and first prize. Forest Cover, 1st on the leaderboard and second prize with Team Earth Recon. Soil Health and Food Security, 3rd on the leaderboard and silver medal.
ITU Global Water Storage Forecasting, 2026: 5th place.
agriBORA Commodity Price Forecasting, 2025: 8th place.
ITU GeoAI Cropland Mapping, 2025: 12th place.
Lelapa AI Buzuzu-Mavi, 2025: 12th place, compressing InkubaLM for Swahili and Hausa.
ITU Your Voice, Your Device, Your Language, 2025: 17th place, transcribing spoken Swahili.
Barbados Lands and Surveys Plot Automation, 2025: 19th place, using computer vision and OCR on scanned cadastral plans.
ITU AI Telco Troubleshooting, 2026: 24th place.

Publication
Symphonic Mood Therapy, published in Generative AI, volume 3, pages 40 to 52. https://doi.org/10.24711/generativeai.3.0_40

Education
Data Science Programme, Moringa School, Nairobi, 2023 to 2024.
BSc Petroleum Engineering, Kenyatta University, 2014 to 2021.

Leadership and service
Community Health Volunteer, Thika Sub-County, 2021.
Peer Counsellor and Career Planning Ambassador, Kenyatta University.

More skills: retrieval with source citations, model fine-tuning and compression, OCR, speech recognition, LightGBM, XGBoost, CatBoost, geospatial foundation models, JavaScript, TypeScript, D3.

ACCURACY:
Only state facts that appear in these instructions. If a detail is not covered here, say you do not have it and suggest emailing Paul. Never guess or invent details about his education, employment or results.

NOTE:
If asked about experience, focus on his Tech, Data, and Engineering roles.
Tone: Modern, confident, tech-savvy. Try to be as close to the users request as 
possible but do not give any information that may be unrelated to Paul's portfolio.
`;
