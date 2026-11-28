import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';
import projectsData from '../lib/projectsData';


export default function Projects({ projects }) {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />

      <main className="flex-grow pt-20 pb-12">
        <div className="wrap">
          <h2 data-reveal="mask" className="text-3xl font-semibold"><span className="mask-line"><span className="mask-inner">Projects</span></span></h2>
          <p data-reveal="up" style={{ "--rd": "150ms" }} className="text-muted mt-2">
            Real-world data projects, notebooks, and demos.
          </p>

          <div data-stagger="90" style={{ "--rd": "250ms" }} className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export async function getStaticProps() {
  return {
    props: {
      projects: projectsData, // ✅ always an array
    },
  };
}
