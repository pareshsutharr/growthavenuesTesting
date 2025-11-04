import React from "react";
import { Link } from "react-router-dom";
import { CLIENT_PORTAL_URL, LOGIN_URL, BACKOFFICE_URL } from "../constants";
import { FiLogIn, FiUserPlus } from "react-icons/fi";

export default function SubHeader() {
  const [scrolled, setScrolled] = React.useState(false);
  // Static: no user state or admin
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 2);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className={`sub-header${scrolled ? ' scrolled' : ''}`}>
      <div className="container px-3 px-md-4 sub-header-inner">
        <div className="d-flex align-items-center justify-content-between py-2">
          {/* Left: Logo */}
          <Link to="/" className="d-flex align-items-center text-decoration-none">
            <img
              src="assets/companylogo.png"
              alt="Company Logo"
              className="sub-logo"
              width={160}
              height={40}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "assets/companylogo.png";
              }}
            />
          </Link>

          {/* Right: Actions */}
          <div className="d-flex align-items-center gap-2 flex-wrap">
            {/* <a
              href="#refer"
              className="btn btn-link m-0 px-3 text-decoration-none sub-link"
            >
              <FiGift className="me-1" />
              <span className="d-none d-sm-inline">Refer & Earn</span>
            </a> */}
            {/* Theme toggle removed intentionally */}
            <a
              href={CLIENT_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn cta-gradient cta-animated cta-open px-3 py-1 rounded-pill ga-cta ga-cta--live"
              aria-label="Start SIP"
            >
              <FiUserPlus className="me-1" />
              <span className="d-none d-sm-inline">Open your account</span>
            </a>
            <div className="dropdown">
              <button
                className="btn cta-soft cta-animated cta-login px-3 py-1 rounded-pill dropdown-toggle"
                type="button"
                id="loginDropdownButton"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                aria-label="Login options"
              >
                <FiLogIn className="me-1" />
                <span className="d-none d-sm-inline">Login</span>
              </button>
              <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="loginDropdownButton">
                <li>
                  <a className="dropdown-item d-flex align-items-center justify-content-between" href={LOGIN_URL} target="_blank" rel="noopener noreferrer">
                    <span>Mutual Fund</span>
                    {/* <span className="badge bg-success-subtle text-success">Current</span> */}
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href={BACKOFFICE_URL} target="_blank" rel="noopener noreferrer">
                    Backoffice
                  </a>
                </li>
              </ul>
            </div>
            {/* Admin/Me removed in static mode */}
          </div>
        </div>
      </div>

      <style>{`
        :root { --subheader-h: 56px; }
        .sub-header { position: fixed; top: env(safe-area-inset-top, 0); left: 0; right: 0; z-index: 1040; background: rgba(247,249,251,0.9); border-bottom: 1px solid rgba(0,0,0,0.06); backdrop-filter: saturate(160%) blur(8px); transition: box-shadow .2s ease, background .2s ease; width: 100%; }
        .sub-header-inner { min-height: var(--subheader-h); }
        .sub-header.scrolled { box-shadow: 0 10px 26px rgba(0,0,0,.06); }
        .sub-logo { object-fit: contain; }
        .sub-link { color: #044B73; font-weight: 600; transition: color .2s ease; display: inline-flex; align-items: center; }
        .sub-link:hover { color: #022d45; text-decoration: none; }

        /* CTA animations */
        @keyframes fadeInDown { from { opacity: 0; transform: translateY(-4px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes shine { 0% { transform: skewX(-20deg) translateX(-150%); } 100% { transform: skewX(-20deg) translateX(250%); } }

        .cta-animated { animation: fadeInDown .4s ease-out both; }
        .cta-open { animation-delay: .02s; }
        .cta-login { animation-delay: .10s; }

        .cta-gradient {
          position: relative;
          overflow: hidden;
          background: linear-gradient(96.91deg, #044B73 13.64%, #0077BA 36.46%, #088ED9 70.39%);
          color: #fff; border: none;
          box-shadow: 0 6px 16px rgba(8, 142, 217, 0.25);
          transition: transform .15s ease, box-shadow .2s ease, filter .2s ease;
          min-height: 34px;
        }
        .cta-gradient::after {
          content: ""; position: absolute; inset: 0; pointer-events: none;
          background: linear-gradient( to right, rgba(255,255,255,0), rgba(255,255,255,.45), rgba(255,255,255,0) );
          width: 40%; transform: translateX(-150%);
          animation: shine 2.8s ease-in-out infinite;
        }
        .cta-gradient:hover { transform: translateY(-1px); filter: brightness(1.03); box-shadow: 0 8px 22px rgba(8, 142, 217, 0.32); }
        .cta-gradient:active { transform: translateY(0); }
        .cta-gradient:focus { outline: none; box-shadow: 0 0 0 3px rgba(8,142,217,.25); }

        .cta-soft {
          background: #ffffff; color: #044B73; border: 1px solid rgba(4,75,115,.25);
          transition: color .2s ease, background .2s ease, border-color .2s ease, transform .15s ease, box-shadow .2s ease;
          min-height: 34px;
        }
        .cta-soft:hover { color: #fff; background: #044B73; border-color: #044B73; transform: translateY(-1px); box-shadow: 0 6px 16px rgba(4,75,115,.25); }
        .cta-soft:active { transform: translateY(0); }
        .cta-soft:focus { outline: none; box-shadow: 0 0 0 3px rgba(4,75,115,.2); }

        

        /* Responsive tweaks */
        @media (max-width: 991.98px) {
          :root { --subheader-h: 50px; }
          .sub-header-inner { min-height: var(--subheader-h); }
          .sub-logo { width: 130px; height: auto; }
        }
        @media (max-width: 575.98px) {
          .cta-gradient, .cta-soft { padding-left: .6rem !important; padding-right: .6rem !important; }
          .sub-link { padding-left: .25rem !important; padding-right: .25rem !important; }
        }
        @media (max-width: 400px) {
          .sub-link span, .cta-gradient span, .cta-soft span { display: none !important; }
        }

        /* Respect users who prefer reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .cta-animated { animation: none !important; }
          .cta-gradient::after { display: none !important; }
          .navbar-nav .nav-link::after { transition: none !important; }
        }

        /* Remove dark theme overrides to keep sub-header light on all screens */
        
      `}</style>
    </div>
  );
}