export default function About() {
  return (
    <section className="py-32 relative overflow-hidden">
      
      <div className="wrap">
        
        {/* Header with accent line */}
        <div className="mb-20">
          <div data-reveal="fade" className="flex items-center gap-4 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-accent to-accent"></div>
            <span className="text-sm font-medium tracking-widest uppercase text-accent">
              Professional Profile
            </span>
          </div>
          <h2 data-reveal="mask" style={{ "--rd": "100ms" }} className="text-4xl md:text-5xl font-bold tracking-tight text-fg mb-6">
            <span className="mask-line"><span className="mask-inner">About <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent">Me</span></span></span>
          </h2>
          <p data-reveal="up" style={{ "--rd": "250ms" }} className="text-lg text-muted max-w-3xl">
            GenAI engineer and Technology Consultant at EY, specializing in agentic AI for security
            operations, LLM fine-tuning and benchmarking, and production AI systems for enterprise environments.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-16">
          {/* Left Column - Personal & Education */}
          <div className="lg:col-span-2 space-y-16">
            
            {/* Introduction Card */}
            <div data-reveal="up" className="project-card group relative p-8 rounded-2xl border border-line hover:border-line-strong transition-all duration-300">
              <h3 className="text-2xl font-semibold text-fg mb-6">Overview</h3>
              <div className="space-y-6 text-muted">
                <p className="text-lg leading-relaxed">
                  With a strong foundation in <span className="text-fg font-medium bg-gradient-to-r from-accent to-accent bg-clip-text text-transparent">large language models, agentic AI, and cloud infrastructure</span>, 
                  I focus on building production-grade AI systems that solve real enterprise problems.
                </p>
                <p className="leading-relaxed">
                  I hold a <span className="text-fg font-medium">B.Tech in Information Technology</span> from 
                  <span className="text-accent font-medium"> VIT Vellore</span>, with hands-on experience in 
                  LLM fine-tuning and benchmarking, agentic AI, Text-to-SQL systems, data pipelines, and AWS cloud deployments.
                </p>
              </div>
              
              {/* Icon decoration */}
              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                <svg className="w-12 h-12 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
            </div>

            {/* Experience Timeline */}
            <div>
              <div data-reveal="up" className="flex items-center gap-3 mb-8">
                <div className="p-2 rounded-lg bg-accent/10">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-accent to-accent"></div>
                </div>
                <h3 className="text-2xl font-semibold text-fg">Professional Journey</h3>
              </div>

              <div data-stagger="90" className="relative pl-10 space-y-12">
                {/* Timeline line */}
                <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent/20 via-accent/30 to-transparent"></div>
                {/* EY Experience */}
                <div data-reveal="up" className="relative">
                  <div className="absolute -left-10 top-0 w-4 h-4 rounded-full bg-gradient-to-r from-accent to-accent border-4 border-bg"></div>
                  <div className="project-card group relative p-6 rounded-xl border border-line hover:border-line-strong transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                      <h4 className="text-xl font-semibold text-fg group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-accent group-hover:to-accent transition-all duration-300">
                        Senior Analyst – Technology Consulting
                      </h4>
                      <span className="text-sm font-medium px-3 py-1 rounded-full bg-accent/10 text-accent border border-line group-hover:bg-accent/20 group-hover:border-line-strong transition-all duration-300">
                        Jul 2026 – Present
                      </span>
                    </div>
                    <div className="mb-3">
                      <span className="text-muted">EY India</span>
                    </div>
                    <ul className="space-y-3 text-muted">
                      {[
                      "Architecting agentic AI systems for Security Operations as part of the R&D team, covering model selection, reinforcement learning workflows, and product integration planning.",
                      "Fine-tuning and benchmarking large language models for cybersecurity use cases, optimizing performance across precision variants and evaluating models with an internal benchmarking harness.",
                      "Engineering end-to-end data pipelines for collection, quality filtering, and deduplication, producing tiered, production-grade cybersecurity training corpora at scale."
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <svg className="w-1.5 h-1.5 text-accent mt-2 flex-shrink-0" fill="currentColor" viewBox="0 0 8 8">
                            <circle cx="4" cy="4" r="4" />
                          </svg>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Company icon */}
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-10 transition-opacity duration-300">
                      <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Titan Experience */}
                <div data-reveal="up" className="relative">
                  <div className="absolute -left-10 top-0 w-4 h-4 rounded-full bg-gradient-to-r from-accent to-accent border-4 border-bg"></div>
                  <div className="project-card group relative p-6 rounded-xl border border-line hover:border-line-strong transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                      <h4 className="text-xl font-semibold text-fg group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-accent group-hover:to-accent transition-all duration-300">
                        Gen AI Intern
                      </h4>
                      <span className="text-sm font-medium px-3 py-1 rounded-full bg-accent/10 text-accent border border-line group-hover:bg-accent/20 group-hover:border-line-strong transition-all duration-300">
                        Jan 2026 – Jun 2026
                      </span>
                    </div>
                    <div className="mb-3">
                      <span className="text-muted">Titan Company Limited (Tanishq)</span>
                    </div>
                    <ul className="space-y-3 text-muted">
                      {[
                        "Implemented a natural language–driven Text-to-SQL solution to reduce dependency on manual SQL for internal analytics teams.",
                        "Adapted and benchmarked LLMs against enterprise database schemas, validating generated queries across real business use cases.",
                        "Orchestrated cloud deployment on AWS with Docker and CloudFormation, packaging models and services into a stable, production-ready internal application."
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <svg className="w-1.5 h-1.5 text-accent mt-2 flex-shrink-0" fill="currentColor" viewBox="0 0 8 8">
                            <circle cx="4" cy="4" r="4" />
                          </svg>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Company icon */}
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-10 transition-opacity duration-300">
                      <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* SlashCurate Experience */}
                <div data-reveal="up" className="relative">
                  <div className="absolute -left-10 top-0 w-4 h-4 rounded-full bg-gradient-to-r from-accent to-accent border-4 border-bg"></div>
                  <div className="project-card group relative p-6 rounded-xl border border-line hover:border-line-strong transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                      <h4 className="text-xl font-semibold text-fg group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-accent group-hover:to-accent transition-all duration-300">
                        Data Science Intern
                      </h4>
                      <span className="text-sm font-medium px-3 py-1 rounded-full bg-accent/10 text-accent border border-line group-hover:bg-accent/20 group-hover:border-line-strong transition-all duration-300">
                        May 2025 – July 2025
                      </span>
                    </div>
                    <div className="mb-3">
                      <span className="text-muted">SlashCurate Technologies</span>
                    </div>
                    <ul className="space-y-3 text-muted">
                      {[
                        "Performed exploratory data analysis (EDA) on 50K+ UPI transactions to uncover user behavior patterns, boosting churn model accuracy by 10%.",
                        "Developed a time-series forecasting pipeline using ARIMA and LSTM, achieving 92% accuracy in soundbox usage prediction.",
                        "Proposed data-driven retention strategies projected to cut merchant churn by 15% and enhance overall client retention."
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <svg className="w-1.5 h-1.5 text-accent mt-2 flex-shrink-0" fill="currentColor" viewBox="0 0 8 8">
                            <circle cx="4" cy="4" r="4" />
                          </svg>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>                    
                    {/* Company icon */}
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-10 transition-opacity duration-300">
                      <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Skills & Focus */}
          <div className="space-y-16">
            
            {/* What I Do */}
            <div>
              <h3 data-reveal="up" className="text-2xl font-semibold text-fg mb-6">Expertise</h3>
              <div data-reveal="up" className="project-card group relative p-6 rounded-xl border border-line hover:border-line-strong transition-all duration-300">
                <p className="text-muted leading-relaxed">
                  I design and ship end-to-end AI systems — from building the data pipelines that feed
                  models and fine-tuning and benchmarking LLMs, to architecting agentic workflows and
                  deploying production applications on AWS with Docker.
                </p>
                
                {/* Decorative icon */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-10 transition-opacity duration-300">
                  <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Technical Focus */}
            <div>
              <h3 data-reveal="up" className="text-2xl font-semibold text-fg mb-6">Technical Stack</h3>
              <div className="project-card group relative p-6 rounded-xl border border-line hover:border-line-strong transition-all duration-300">
                <ul data-stagger="70" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                      "Generative AI & LLMs",
                      "LLM Fine-tuning & Benchmarking",
                      "Agentic AI Systems",
                      "Reinforcement Learning",
                      "Text-to-SQL",
                      "Data Pipelines & ETL",
                      "Machine & Deep Learning",
                      "Time-Series Forecasting",
                      "AWS, Docker & Kubernetes",
                      "Data Analysis & EDA",
                      "Python & SQL",
                      "Power BI & Tableau"
                  ].map((skill, index) => (
                    <li key={index} data-reveal="up" className="flex items-start gap-3 group/item hover:translate-x-1 transition-transform duration-200">
                      <svg className="w-2.5 h-2.5 text-accent mt-1.5 flex-shrink-0 group-hover/item:scale-125 transition-transform" fill="currentColor" viewBox="0 0 8 8">
                        <circle cx="4" cy="4" r="4" />
                      </svg>
                      <span className="text-muted group-hover/item:text-fg font-medium transition-colors text-sm">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
                
                {/* Additional info */}
                <div className="mt-6 pt-6 border-t border-line">
                  <p className="text-xs text-muted/70">
                    Proficient in Python, SQL (MySQL, PostgreSQL), MongoDB, AWS, Docker,
                    Kubernetes, and Streamlit for both ML and GenAI system development.
                  </p>
                </div>
                
                {/* Decorative icon */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-10 transition-opacity duration-300">
                  <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
              </div>
            </div>

         {/* Current Focus */}
        <div>
          <h3 data-reveal="up" className="text-2xl font-semibold text-fg mb-6">Current Focus</h3>
          <div data-reveal="up" className="bg-gradient-to-br from-bg/60 via-accent/10 to-bg/60 backdrop-blur-sm rounded-xl p-6 border border-line group hover:border-line-strong transition-all duration-300">
            <p className="text-muted leading-relaxed">
              At EY as a Technology Consultant, building agentic AI systems for Security
              Operations — fine-tuning and benchmarking LLMs for cybersecurity and engineering
              the data pipelines behind them — while continuing to grow across ML, GenAI, and
              enterprise data engineering.
            </p>
                
                {/* Decorative icon */}
                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                  <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}