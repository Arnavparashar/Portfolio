import '../styles/globals.css';
import Head from 'next/head';
import { Archivo, Inter } from 'next/font/google';
import { useScrollReveal } from '../components/Motion';

// Both fonts are self-hosted by Next.js at build time.
// Archivo is a variable font; the width axis gives the bold, slightly
// condensed display style (set per use with font-variation-settings).
const display = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  variable: '--font-display'
});

const body = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body'
});

export default function MyApp({ Component, pageProps }) {
  useScrollReveal();

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Arnav Parashar | GenAI & AI Systems Engineer</title>
        <meta name="description" content="I build data products using analytics, ML, and forecasting. I’m Arnav Parashar — an Analytics & Data Science professional focused on forecasting, machine learning, and building end-to-end data products using real-world datasets." />
      </Head>
      {/* Expose the fonts on :root so body and portals can use them */}
      <style jsx global>{`
        :root {
          --font-display: ${display.style.fontFamily};
          --font-body: ${body.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}
