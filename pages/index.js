import NavBar from '../components/NavBar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import Certifications from '../components/Certifications';
import About from '../components/About';
import ProjectCard from '../components/ProjectCard';
import projectsData from '../lib/projectsData';
import Recommendations from '../components/Recommendations';


export default function Home({ projects }) {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />

      <main className="flex-grow">
        <Hero />
        <About />
        <Recommendations />

        {/* Featured Projects (wrapper restores the divider Certifications used to draw here) */}
        <div className="border-t border-line">
        <section className="py-16">
          <div className="wrap">
            <div className="text-center mb-12">
              <h3 data-reveal="mask" className="text-3xl md:text-4xl font-bold mb-4">
                <span className="mask-line"><span className="mask-inner">Featured Projects</span></span>
              </h3>
              <p data-reveal="up" style={{ "--rd": "150ms" }} className="text-muted max-w-2xl mx-auto text-lg">
                A selection of data projects and dashboards
              </p>
            </div>

            <div data-stagger="90" className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {projects.slice(0, 3).map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>

            <div data-reveal="up" className="mt-12 text-center">
              <a
                href="/projects"
                className="
                  inline-flex
                  items-center
                  gap-2
                  text-sm
                  font-medium
                  px-6
                  py-3
                  rounded-full
                  border
                  border-white/20
                  hover:border-white/40
                  transition
                "
              >
                View all projects
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
            </div>
          </div>
        </section>
        </div>

        {/* Last before the footer: drop its bottom divider so it doesn't double the footer's */}
        <div className="[&>section]:border-b-0">
          <Certifications />
        </div>
      </main>

      <Footer />
    </div>
  );
}

/* ✅ STATIC + VERCEL SAFE */
export async function getStaticProps() {
  return {
    props: {
      projects: projectsData,
    },
  };
}
