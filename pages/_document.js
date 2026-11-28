import { Html, Head, Main, NextScript } from 'next/document';

// Runs before first paint. Only when JavaScript runs AND the visitor has not
// asked for reduced motion does the page get the `js` class that lets reveal
// styles hide content before it animates in.
// Failsafe: if the app has not signalled `motion-ready` 1.5s after the page's
// load event (all scripts have run, so it has crashed), or 10s at the latest,
// `no-motion` shows everything. Tied to `load` rather than a fixed timer so a
// slow network or a dev-server compile does not switch animations off.
const MOTION_BOOT = `(function(){var d=document.documentElement;
if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
d.classList.add('js');
function fail(){if(!d.classList.contains('motion-ready'))d.classList.add('no-motion');}
window.addEventListener('load',function(){setTimeout(fail,1500);});
setTimeout(fail,10000);})();`;

export default function Document() {
  return (
    <Html>
      <Head />
      <body>
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
