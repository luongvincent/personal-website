// ============================================================
//  PERSONAL WEBSITE — ALL CONTENT LIVES HERE
//  Edit ONLY this file to update your site.
// ============================================================

export const CONTENT = {

  // ── Meta / SEO ─────────────────────────────────────────── //
  meta: {
    name:        "Vincent Luong",
    title:       "Vincent Luong — Data Scientist",
    description: "Data Scientist and Statistics student at UBC. I build NLP systems, ML pipelines, and data infrastructure that turn raw signals into real product impact.",
    url:         "https://vincentluong.com",
    ogImage:     "",
  },

  // ── Navigation ─────────────────────────────────────────── //
  nav: {
    links:     ["Experience", "Projects", "Education", "Contact"],
    resumeUrl: "",
  },

  // ── Hero ───────────────────────────────────────────────── //
  hero: {
    greeting: "Hi, I'm",
    name:     "Vincent Luong",
    title:    "Data Scientist",
    tagline:  "I build NLP systems, ML pipelines, and data infrastructure that turn raw signals into real product impact.",
    cta:      { label: "View My Projects", href: "#projects" },
    links: {
      github:   "https://github.com/luongvincent",
      linkedin: "https://linkedin.com/in/luongvincent",
      email:    "mailto:luongvincent3@gmail.com",
    },
  },

  // ── About ──────────────────────────────────────────────── //
  about: {
    paragraphs: [
      "I'm a 4th-year Statistics and Data Science student at the University of British Columbia, currently a Data Scientist at Samsung Research, building AI agents, data-quality checks and product features on GCP data. Previously at Later, I built NLP and ML systems that powered creator discovery at scale.",
      "I'm drawn to the full stack of a data problem: from ingestion and feature engineering to model deployment and production monitoring. My work spans LLMs and agents, physics simulation and reinforcement learning, and computer vision, always with an eye on measurable impact.",
      "Outside of work and school, I compete in hackathons and build projects that mix data with things I'm genuinely curious about.",
    ],
  },

  // ── Experience — reverse-chronological ─────────────────── //
  experience: [
    {
      role:   "Data Scientist, Applied ML/AI",
      org:    "Samsung Research",
      logo:    import.meta.env.BASE_URL + "logos/samsung.png",
      url:    "https://research.samsung.com/srca",
      dates:  "Sep 2026 — Present · Vancouver, BC",
      bullets: [
        "Let internal teams get quick answers on data quality, correlation and summary statistics by building an internal AI agent with a table-query skill, and standardized data-quality checks across 140+ tables in BigQuery SQL.",
        "Unblocked Claude for internal DS/DA teams on previously off-limits GCP data by building an MCP layer serving only aggregated, defined features for monthly product recommendations, with no raw data exposed to Claude.",
        "Built synthetic copies of 140 sensitive tables with Gaussian copulas in PySpark, validated against source distributions.",
        "Unblocked Claude for an 8-person DS/DA team on previously off-limits GCP health data by building an MCP layer serving only aggregated features with clear definitions, powering monthly product recommendations with no raw data exposed.",
        "Shaped Galaxy Watch and Ring feature proposals for Samsung Health by synthesizing 30+ peer-reviewed wearable studies into business insights and slide decks for internal R&D stakeholders, earning their buy-in on product direction.",
        "Enabled a Samsung-hosted case competition with zero real user health data exposed by generating synthetic datasets in PySpark from Gaussian copulas across 140 tables in 13 clusters, validated by matched marginals and Spearman correlations.",
        "Defined data inclusion criteria for Samsung Health modeling by engineering table-level quality features and profiling distributions across 140+ tables, flagging which data to include or exclude for each product proposal.",
      ],
    },
    {
      role:   "Data Scientist, Applied ML",
      org:    "Later",
      logo:    import.meta.env.BASE_URL + "logos/later.jpg",
      url:    "https://later.com",
      dates:  "Jan 2026 — Aug 2026 · Vancouver, BC",
      bullets: [
        "Replaced an OpenAI LLM with a fine-tuned XLM-RoBERTa served as an in-house AWS endpoint (S3, Lambda, ECR, CircleCI, ArgoCD, Helm), cutting annual cost by $2K+ at matching GPT-labeled accuracy on 3M+ records.",
        "Shipped NLP language detection on 5M+ records, raising language-filtered search precision from 40% to about 99%.",
        "Kept Share of Voice current by running it as a scheduled AWS EventBridge cron job and monitoring cluster drift every 2 weeks to flag when the clusters need retraining.",
        "Improved creator search relevance for brands by shipping NLP language detection across 5M+ records, raising precision on language-filtered queries from 40% to ~99% and fixing results that were mostly wrong-language.",
        "Replaced an OpenAI LLM with a fine-tuned XLM-RoBERTa model for brand classification over 3M+ records, matching GPT-labeled accuracy at $2K+ lower annual cost, served as an in-house AWS endpoint (S3, Lambda, ECR).",
        "Owned ML systems end to end, from preprocessing and modeling through deployment and production scaling, by building CI/CD pipelines (CircleCI, ArgoCD) and Helm-packaged services that let models ship reliably to production.",
      ],
    },
      role:   "Research Analyst",
      org:    "Government of Canada",
      logo:    import.meta.env.BASE_URL + "logos/gov.jpg",
      url:    "https://www.canada.ca",
      dates:  "May 2025 — Apr 2026 · Brandon, MB",
      bullets: [
        "Shaped federal cost-benefit policy by testing cost differences across 44 production systems with mixed-effects regression and Tukey HSD (p < 0.01); acknowledged in an upcoming government research publication.",
        "Informed federal funding decisions by building React and Power BI dashboards on crop production and energy cost across 44 systems, supporting a program that secured continued budget and expanded to 189,000+ farmers.",
        "Informed federal funding decisions by building React dashboards on crop production and energy cost across 44 systems with federal stakeholders, supporting a program that secured continued budget and expanded to 189,000+ farmers.",
        "Built mixed-effects models with Tukey HSD post-hoc tests to identify significant differences (p < 0.001) across 100+ observations from 44 production systems, informing cost-benefit recommendations for federal policy.",
        "Conducted literature review of energy efficiency and crop production research, informing statistical methodology and experimental design for federal analysis; contributions acknowledged in upcoming government research publication.",
        "Guided AAFC research program budget decisions on fertilizer use by translating mixed-effects results into reports and presentations on the cost and profitability of fertilizer treatments for federal stakeholders.",
      ],
    },
    {
      org:      "Cineplex",
      logo:    import.meta.env.BASE_URL + "logos/cineplex.jpg",
      url:      "https://cineplex.com",
      duration: "1 yr",
      location: "Langley, BC",
      roles: [
        {
          title:  "Treasury Analyst",
          dates:  "Aug 2018 — Feb 2019 · 6 mos",
          bullets: [
            "Promoted from Cast Member within 6 months based on performance.",
            "Managed and reconciled over $500K+ in revenue streams across multiple payment channels.",
          ],
        },
        {
          title:  "Cast Member",
          dates:  "Feb 2018 — Aug 2018 · 6 mos",
          bullets: [
            "Cross-trained in 4 different areas of operations, including concessions, ticketing, foods, and flooring.",
          ],
        },
      ],
    },
  ],

  // ── Projects ───────────────────────────────────────────── //
  projects: [
    {
      title:       "Pickleball Sim: GPU Physics for RL",
      metric:      { display: "190x",    label: "faster environment steps" },
      description: "A 2D pickleball simulator in NVIDIA Warp, calibrated to tracked ball video by differentiating through the physics (trajectory error cut 93%, 163 to 11.2 mm, on synthetic footage) and used to train a PPO agent.",
      tags:        ["NVIDIA Warp", "PPO", "OpenCV", "Differentiable Simulation", "Python"],
      bullets: [
        "Moved the RL environment into a single Warp kernel: env steps 1.3K to 250K/s and PPO training 39 to 12 min, checked against a reference env on CPU and GPU.",
        "Calibrated drag and restitution with Warp autodiff and Adam against OpenCV-tracked trajectories.",
        "Sim-to-sim transfer on calibrated physics: calibrated-trained agents returned 100% of serves in 5 of 5 seeds; 4 of 5 uncalibrated-trained agents scored 0%.",
      ],
      links: {
        repo: "https://github.com/luongvincent/pickleball-sim",
      title:       "Atlas: AI Earnings Call Explainer",
      metric:      { display: "93.8%", label: "answer correctness with CAG (vs. 62.5% RAG)", fill: 0.938 },
      description: "Turns earnings call transcripts into plain-language explanations for beginner investors, with every cited quote checked against the transcript. A hand-verified RAG vs. cache-augmented generation (CAG) experiment raised correctness from 62.5% to 93.8% at 6x the tokens, tracing RAG's errors to retrieval misses.",
      tags:        ["LangChain", "Pinecone", "Groq", "MLflow", "FastAPI", "Next.js"],
      bullets: [
        "Grounded Q&A over ~1,600 transcript chunks: speaker-level chunking with section metadata, local embeddings in Pinecone, and retrieval tuned to filter low-information turns and reserve Q&A context.",
        "Cut hallucinated sources by verifying every LLM-cited quote against the transcript (one resample, then refusal), traced in MLflow.",
        "Eval: 24 answerable + 6 out-of-scope questions, LLM judge, bootstrap CIs; both approaches declined all 6 out-of-scope questions.",
        "Tailors tone and depth to a risk profile from a 5-question onboarding, plus price charts, risk stats and ETF holdings for 15 stocks and 30 ETFs.",
      ],
      charts: [
        { title: "Answer correctness (LLM-judged, n=24)", rows: [
          { label: "RAG",                   fill: 0.625, text: "62.5%" },
          { label: "Full-transcript (CAG)", fill: 0.938, text: "93.8%" },
        ] },
      ],
      links: {
        repo: "https://github.com/luongvincent/atlas",
        demo: "",
      },
    },
    {
      title:       "Atlas: AI Earnings Call Explainer",
      metric:      { display: "93.8%",   label: "answer correctness with cache-augmented generation", fill: 0.938 },
      description: "Plain-language earnings call explanations for beginner investors, with citations checked word for word against the transcript. Async FastAPI + Postgres API with MLflow tracing and 89 automated tests.",
      tags:        ["FastAPI", "Postgres", "LangChain", "Pinecone", "MLflow", "Next.js"],
      bullets: [
        "Transcript quote checks caught 11% misquotes (20/186), with one resample before refusal.",
        "Cache-augmented generation beat RAG on answer correctness, 93.8% vs 62.5% (bootstrap CI excludes 0), at 6x the tokens, on a hand-verified eval judged by an LLM.",
      ],
      links: {
        repo: "https://github.com/luongvincent/atlas",
        demo: "https://www.atlasaiexplainer.com/",
      },
    },
    {
      title:       "Criteo Uplift: Ad Incrementality",
      metric:      { display: "46x", label: "ad effectiveness overstatement caught" },
      description: "Causal analysis of a 14M-user randomized ad experiment. Caught a 37-46x overstatement of ad effectiveness and a hidden assignment bias that shifted the effect ~25%, then used doubly-robust and X-learner uplift models to find the top 10% of users driving most incremental value (7x higher conversion lift).",
      tags:        ["Python", "econml", "Causal Inference", "Uplift Modeling", "A/B Testing"],
      bullets: [
        "Verified randomization first: sample ratio mismatch and covariate balance checks.",
        "Cross-checked the ATE with three covariate-adjusted estimators and compared exposure- vs assignment-based estimates.",
        "Compared S-, T-, X- and DR-learners by Qini curves and decile effects.",
        "Split-sample testing showed the policy cutoff was never stable, so the ranking is more trustworthy than any single threshold.",
      ],
      links: {
        repo: "https://github.com/luongvincent/criteo-causal-inference",
        report: "https://github.com/luongvincent/criteo-causal-inference/blob/main/reports/analysis.md",
        demo: "",
      },
    },
    {
      title:       "TFT Assistant: Corrective RAG Agent",
      metric:      { display: "0.90",    label: "F1 of a 0.6B LoRA grader vs 0.87 for a 20B model", fill: 0.90 },
      description: "A game-knowledge assistant over 686 chunks with a LangGraph corrective-RAG loop. Its relevance grader was distilled from a hosted 20B model into a LoRA-tuned Qwen3-0.6B that matches it on hand-labeled data.",
      tags:        ["PyTorch", "PEFT/LoRA", "ONNX Runtime", "LangGraph", "Pinecone", "FastAPI"],
      bullets: [
        "Fine-tuned Qwen3-0.6B on a single 6GB GPU; targeted data raised recall from 0.57 to 0.89.",
        "ONNX export matched 220/220 predictions and cut benchmarked CPU p50 latency from 673 to 308 ms; INT8 was rejected because F1 fell to 0.82.",
        "Ablation showed corrective RAG did not beat plain RAG on this knowledge base. The live demo still uses the hosted grader.",
      ],
      links: {
        repo: "https://github.com/luongvincent/tft-set17-faq-chatbot",
        demo: "https://tft-set17-faq-chatbot.vercel.app/",
      },
    },
    {
      title:       "Time Series Stock Forecasting",
      metric:      { display: "51%",     label: "lower TSLA error vs. naive",     fill: 0.51 },
      description: "Airflow ETL pipeline for 5 tickers feeding a Prophet + Auto-ARIMA ensemble. Cut TSLA forecast error 51% vs a random-walk baseline (6.9% RMSE-to-price), with a 10% RMSE gate that blocks degraded models from deployment.",
      tags:        ["Airflow", "ETL", "Prophet", "ARIMA", "yfinance", "Streamlit", "statsmodels"],
      bullets: [
        "An Airflow DAG pulls yfinance prices for 5 tickers and refits Prophet + Auto-ARIMA models.",
        "Evaluated on a 30-day test set against a random-walk baseline.",
        "A 10% RMSE gate blocks degraded models from deployment; results are served in a Streamlit app.",
      ],
      charts: [
        { title: "TSLA RMSE-to-price (lower is better)", rows: [
          { label: "Random walk (derived from 51% cut)", fill: 1,         text: "~14.1%" },
          { label: "Prophet + ARIMA",                   fill: 0.49,      text: "6.9%" },
        ] },
      ],
      links: {
        repo: "https://github.com/luongvincent/stock-price-forecast",
        demo: "https://stock-price-forecast-c6lazafwgd6aocc7qzdj9o.streamlit.app",
      },
    },
    {
      title:       "AI Face Detection",
      metric:      { display: "0.957",   label: "AUC on 40,000+ images",          fill: 0.957 },
      description: "Real vs. AI-generated face classifier. Attained 0.957 AUC (88.7% accuracy) on 40K+ images with 163ms p95 CPU inference, using ResNet50 transfer learning in TensorFlow/Keras.",
      tags:        ["TensorFlow/Keras", "React", "FastAPI", "Docker", "Vercel"],
      bullets: [
        "Fine-tuned ResNet50 via transfer learning on 40K+ real vs AI-generated faces.",
        "Sped up training input with tf.data prefetching; model inference is 163ms p95 on CPU.",
        "Served as a microservice (FastAPI) behind a React front end on Vercel.",
      ],
      charts: [
        { title: "Test performance", rows: [
          { label: "AUC",      fill: 0.957, text: "0.957" },
          { label: "Accuracy", fill: 0.887, text: "88.7%" },
        ] },
      ],
      links: {
        repo: "https://github.com/luongvincent/ai-detection",
        demo: "https://ai-detection-coral.vercel.app/",
      },
    },
    {
      title:       "Breast Cancer Chemotherapy Response Prediction",
      metric:      { display: "2nd",     label: "T-CAIREM National Health Datathon" },
      description: "Predicted pathological complete response to chemotherapy from pre-treatment biopsy slides and clinical data, using a frozen Phikon pathology-foundation-model pipeline on 89 patients. Slide embeddings plus molecular subtype reached 0.88 AUC vs 0.858 for subtype alone (0.704 for images alone), reported with bootstrap confidence intervals.",
      tags:        ["Computational Pathology", "Phikon", "Multimodal ML", "SHAP", "OpenSlide"],
      bullets: [
        "Extracted frozen Phikon embeddings from pre-treatment biopsy slides and combined them with clinical variables for 89 patients.",
        "Limited overfitting with in-fold PCA and 10x repeated stratified 5-fold cross-validation; excluded post-treatment variables to prevent leakage.",
        "Placed 2nd at the T-CAIREM National Health Datathon.",
      ],
      links: {
        repo: "https://github.com/luongvincent/health-datathon",
        report: "https://github.com/luongvincent/health-datathon/blob/main/Predicting_pathological_complete_response_from_pre_treatment_breast_biopsy_slides_with_an_open_pathology_foundation_mode.pdf",
        demo: "",
      },
    },
  ],

  // ── Skills ─────────────────────────────────────────────── //
  skills: {
    "Languages":    ["Python", "SQL", "R", "Bash", "Git"],
    "AI / ML":      ["PyTorch", "NVIDIA Warp", "PPO", "PEFT/LoRA", "ONNX Runtime", "MCP", "TensorFlow/Keras", "Hugging Face", "LangChain", "LangGraph", "OpenAI API", "scikit-learn"],
    "Cloud & Data": ["AWS S3", "AWS SageMaker", "AWS Lambda", "AWS ECR", "AWS IAM", "AWS CloudWatch", "AWS EventBridge", "AWS Secrets Manager", "GCP BigQuery", "GCP Gemini", "PySpark", "Docker", "dbt", "Airflow", "Pinecone", "Flask", "CircleCI", "ArgoCD"],
  },

  // ── Education ──────────────────────────────────────────── //
  education: [
    {
      degree: "B.Sc. in Statistics | Minor in Data Science | Concentration in Computer Science",
      school: "University of British Columbia",
      url:    "https://ubc.ca",
      dates:  "Expected 2028",
      coursework: [
        "Machine Learning",
        "Statistical Modeling",
        "Data Structures & Algorithms",
        "Relational Databases",
        "Data Visualization",
        "Regression Analysis",
        "Probability",
      ],
      awards: [
        { place: "1st",  title: "HackML",                            org: "SFU DSSS", year: "2026" },
        { place: "2nd",  title: "National Health Datathon",          org: "T-CAIREM, University of Toronto", year: "2026", url: "https://github.com/luongvincent/health-datathon" },
        { place: "3rd",  title: "Data Analytics Case Competition",    org: "UBC BOLT", year: "2025" },
        { place: "4th",  title: "Data Analytics Case Competition",    org: "UBC BOLT", year: "2026" },
      ],
    },
  ],

  // ── Contact / Footer ───────────────────────────────────── //
  contact: {
    heading:    "Let's connect",
    blurb:      "Open to new grad roles, internships, and collaborations. Best way to reach me is by email.",
    email:      "luongvincent3@gmail.com",
    links: {
      github:   "https://github.com/luongvincent",
      linkedin: "https://linkedin.com/in/luongvincent",
    },
    footerNote: "Vincent Luong · Built with React & Vite.",
  },

};
