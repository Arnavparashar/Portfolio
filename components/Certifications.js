export default function Certifications() {
  const certs = [
    { label: 'SQL (Advanced) — HackerRank', url: 'https://www.hackerrank.com/certificates/f469f184fe56' },
    { label: 'Oracle GenAI Professional — Oracle', url: 'https://drive.google.com/file/d/1PPxTUZuD65MuLsYhmj09MFWnuDwqW4Mk/view?usp=drive_link' },
    { label: 'IBM Data Science Capstone — Coursera', url: 'https://www.coursera.org/user/76817eb96039ea012f3a23591335a45b' },
    { label: 'Industry 4.0 and Enabling Technologies — VIT', url: 'https://drive.google.com/file/d/1ukkOoRrI40LjjwTa-uaSdhguxtCF1hz9/view' },
    { label: 'Adobe India Hackathon 2025 — Adobe', url: 'https://drive.google.com/file/d/10fZfqI9mwHF29f6vcdcPcsoG52i-liAm/view' }
  ];

  return (
    <section className="py-20 relative overflow-hidden border-t border-b border-line">
      
      <div className="wrap relative z-10">
        {/* Section Header with design system styling */}
        <div data-reveal="fade" className="flex items-center gap-4 mb-6">
          <div className="h-px w-12 bg-gradient-to-r from-accent to-accent"></div>
          <span className="text-sm font-medium tracking-widest uppercase text-accent">
            Credentials
          </span>
        </div>
        
        <div className="mb-12">
          <h2 data-reveal="mask" style={{ "--rd": "100ms" }} className="text-4xl md:text-5xl font-bold tracking-tight text-fg mb-4">
            <span className="mask-line"><span className="mask-inner">Certifications <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent">&</span> Recognitions</span></span>
          </h2>
          <p data-reveal="up" style={{ "--rd": "250ms" }} className="text-lg text-muted max-w-3xl">
            Professional certifications and industry recognitions that validate my technical expertise 
            and commitment to continuous learning in data science and analytics.
          </p>
        </div>

        {/* Certifications Grid */}
        <div data-stagger="80" className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((cert, index) => (
            <a
              key={cert.label}
              data-reveal="up"
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              className="project-card group relative p-6 rounded-xl border border-line hover:border-line-strong transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Certificate Icon */}
              <div className="mb-6 relative">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-bg to-surface border border-line flex items-center justify-center group-hover:border-line-strong transition-all duration-300">
                  <svg 
                    className="w-6 h-6 text-muted group-hover:text-accent transition-colors duration-300" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent to-accent opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                </div>
              </div>

              {/* Certificate Label */}
              <h3 className="text-lg font-semibold text-fg mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-accent group-hover:to-accent transition-all duration-300">
                {cert.label.split('—')[0].trim()}
              </h3>
              
              {/* Issuer */}
              <div className="mb-4">
                <span className="text-sm font-medium px-3 py-1 rounded-full bg-accent/10 text-accent border border-line">
                  {cert.label.split('—')[1].trim()}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-muted mb-6">
                Professional certification demonstrating advanced skills and expertise in the domain.
              </p>

              {/* View Button */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-accent group-hover:text-fg transition-colors duration-300">
                  View Certificate
                </span>
                <svg 
                  className="w-5 h-5 text-muted group-hover:text-accent group-hover:translate-x-1 transition-all duration-300" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>

            </a>
          ))}
        </div>
      </div>
    </section>
  );
}