import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/resume", label: "Resume" },
  { href: "https://github.com/Arnavparashar", label: "GitHub", external: true },
];

function NavLink({ href, label, external, active, className = "", onClick }) {
  const cls = `nav-link ${active ? "is-active" : ""} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls} onClick={onClick}>
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-current={active ? "page" : undefined} onClick={onClick}>
      {label}
    </Link>
  );
}

function Arrow({ className = "" }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useRouter();
  const close = () => setOpen(false);

  // Lock page scroll while the mobile menu is open; close it with Escape.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-bg">
      <nav className="wrap grid h-16 grid-cols-[1fr_auto] items-center md:h-20 lg:grid-cols-[1fr_auto_1fr]" aria-label="Main">
        {/* Wordmark */}
        <Link href="/" onClick={close} className="display justify-self-start whitespace-nowrap text-[22px] leading-none md:text-[24px]">
          A<span className="text-accent">R</span>NAV PARASHAR
        </Link>

        {/* Centered links (desktop) */}
        <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
          {LINKS.map((l) => (
            <li key={l.href}>
              <NavLink {...l} active={!l.external && pathname === l.href} />
            </li>
          ))}
        </ul>

        {/* Split CTA (desktop) */}
        <div className="hidden justify-self-end lg:block">
          <Link href="/contact" className="btn-split">
            <span className="btn-split__icon"><Arrow /></span>
            <span className={`btn-split__label ${pathname === "/contact" ? "border-accent" : ""}`}>Contact</span>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="-mr-2.5 flex h-11 w-11 items-center justify-center justify-self-end lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 8h18M3 16h18" />}
          </svg>
        </button>
      </nav>

      {/* Mobile full-screen menu */}
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-bg md:top-20 lg:hidden">
          <ul className="wrap flex flex-col pt-6">
            {LINKS.map((l) => (
              <li key={l.href} className="border-b border-line">
                <NavLink
                  {...l}
                  active={!l.external && pathname === l.href}
                  onClick={close}
                  className="display block py-4 text-[44px] font-extrabold leading-none tracking-[-0.01em]"
                />
              </li>
            ))}
          </ul>
          <div className="wrap pt-10">
            <Link href="/contact" onClick={close} className="btn-split">
              <span className="btn-split__icon"><Arrow /></span>
              <span className="btn-split__label">Contact</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
