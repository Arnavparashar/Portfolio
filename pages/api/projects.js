// Mock API for projects; replace with DB calls later
export default function handler(req, res) {
  const projects = [
    {
      id: 1,
      title: "Merchant Churn Prediction Dashboard",
      description:
        "An end-to-end analytics dashboard that predicts merchant churn using machine learning models and engineered time-series and behavioral features.",
      impact:
        "Enabled proactive identification of high-risk merchants, supporting data-driven retention strategies.",
      github: "https://github.com/Arnavparashar/Customer_churn_dashboard",
      live: "https://customerchurndashboard-thmv3wnh7gvscx7cjoqbui.streamlit.app/",
      icon: "/icons/merchant-churn.svg",
    },
  {
    id: 2,
    title: "Owl Harness — LLM & Classifier Evaluation Harness",
    description:
      "A local benchmarking platform that evaluates language models and classifiers on your own labelled datasets (CSV, JSONL, Parquet or Hugging Face Hub) across Ollama, Hugging Face, OpenAI-compatible and custom REST providers, with a React dashboard for runs, results and model comparison.",
    impact:
      "Enforces one reproducible evaluation standard (fixed data hashes, deterministic seeds, full config recording) and reports every metric with 95% confidence intervals and McNemar significance tests, so results across models are directly comparable.",
    github: "https://github.com/Arnavparashar/Owl-Harness",
    live: null, // runs locally — no hosted demo
    icon: "/icons/owl-harness.svg",
  },

    {
      id: 3,
      title: "QuickLingo — Cloud-Based Language Translator",
      description:
        "A lightweight, serverless language translation web application built on AWS, enabling fast and intuitive text translation.",
      impact:
        "Demonstrated scalable cloud-native application design using serverless AWS services.",
      github: "https://github.com/Arnavparashar/QuickLingo",
      live: "http://langtranslate1.s3-website-us-east-1.amazonaws.com/",
      icon: "/icons/quicklingo.svg",
    },
  ];

  res.status(200).json(projects);
}
