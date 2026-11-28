import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import resumeData from "../lib/resumeData";

export default function Resume() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />

      <main className="flex-grow pt-28 pb-20">
        <div className="wrap text-center">

          {/* Heading */}
          <h1 data-reveal="mask" className="text-4xl font-semibold tracking-tight">
            <span className="mask-line"><span className="mask-inner">Resume</span></span>
          </h1>

          <p data-reveal="up" style={{ "--rd": "150ms" }} className="text-muted mt-4 max-w-xl mx-auto">
            A concise overview of my experience in building end-to-end data & Gen AI products.
          </p>

          {/* Resume Card */}
          <div
            data-reveal="up"
            style={{ "--rd": "250ms" }}
            className="
              mt-14
              mx-auto
              max-w-md
              bg-bg
              border
              border-white/10
              rounded-xl
              p-8
              shadow-[0_20px_60px_rgba(0,0,0,0.45)]
            "
          >
            <div className="text-lg font-medium">
              Arnav Parashar
            </div>

            <div className="text-sm text-muted mt-1">
              Analytics & Data Science
            </div>

            <div className="mt-6 flex justify-center gap-4">
              <a
                href={resumeData.viewUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                View Resume
              </a>

              <a
                href={resumeData.downloadUrl}
                className="btn-ghost"
              >
                Download PDF
              </a>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
