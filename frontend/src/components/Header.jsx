// Header.jsx (optimized)
import React, {
  useEffect,
  useMemo,
  useState,
  useCallback,
  useRef,
} from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { FiBarChart2, FiDownload, FiBell, FiBookOpen, FiTrendingUp } from 'react-icons/fi';
import { Link, useNavigate, useLocation } from "react-router-dom";
import ProductServicesMenu from "./ProductServicesMenu";

/** CONFIG */
const HEADER_HEIGHT = 40;
const SUBHEADER_HEIGHT = 40; // height of top sub-header bar
const LOGO_SRC_DEFAULT = "assets/companylogo.png";

/** UTILS */





function scrollToWithOffset(id, offset = HEADER_HEIGHT + SUBHEADER_HEIGHT) {
  try {
    const el = id ? document.getElementById(id) : null;
    if (!el) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const y = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  } catch {
    // safe no-op
  }
}

function collapseMobileNav() {
  try {
    const nav = document.getElementById("mainNav");
    if (!nav) return;
    const bs = window?.bootstrap;
    if (!bs?.Collapse) return;
    const instance = bs.Collapse.getInstance(nav) || new bs.Collapse(nav, { toggle: false });
    instance.hide();
  } catch {
    // safe no-op
  }
}

// (no auth features in static mode)

/** COMPONENT */
export default function Header({
  activePage = "home",
  onMenuClick = () => {},
  logoSrc = LOGO_SRC_DEFAULT,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  /** NAV ITEMS (stable) */
  const navItems = useMemo(
    () => [
      { id: "home", label: "Home", route: "/" },
      { id: "about", label: "About Us", route: "/about" },
      { id: "product", label: "Services & Products", route: "/product" },
      { id: "insights", label: "Insights", route: "/insights" },
      { id: "utilities", label: "Utilities" },
      // { id: "blogs", label: "Blogs", route: "/blogs" },
      // { id: "downloads", label: "Downloads", route: "/downloads" },
      { id: "contact", label: "Contact Us", route: "/contact" },
    ],
    []
  );

  /** ACTIVE STATE (fallback to scroll if parent doesn't drive it) */
  const [activeByScroll, setActiveByScroll] = useState(navItems[0]?.id || "home");
  const currentActive = activePage || activeByScroll;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // No notifications/auth in static mode
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownCloseTimer = useRef(null);

  const clearDropdownCloseTimer = useCallback(() => {
    if (dropdownCloseTimer.current) {
      clearTimeout(dropdownCloseTimer.current);
      dropdownCloseTimer.current = null;
    }
  }, []);

  const scheduleDropdownClose = useCallback(() => {
    clearDropdownCloseTimer();
    dropdownCloseTimer.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 220);
  }, [clearDropdownCloseTimer]);

  useEffect(() => { return () => clearDropdownCloseTimer(); }, [clearDropdownCloseTimer]);

  /** IntersectionObserver to keep nav highlight synced to scroll */
  useEffect(() => {
    const ids = [...new Set(["home", ...navItems.filter((n) => !n.route).map((n) => n.id)])];
    const opts = {
      root: null,
      rootMargin: `-${HEADER_HEIGHT + SUBHEADER_HEIGHT + 8}px 0px -60% 0px`,
      threshold: 0,
    };

    // Guard: if no matching elements, skip
    const observed = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (observed.length === 0) {
      // If no sections exist, ensure we highlight "home" by default
      setActiveByScroll("home");
      return;
    }

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.target.id) {
          setActiveByScroll(entry.target.id);
        }
      });
    }, opts);

    observed.forEach((el) => obs.observe(el));

    // Handle deep link on first load
    if (window.location.hash) {
      const hashId = window.location.hash.replace("#", "");
      // Allow DOM to settle
      setTimeout(() => scrollToWithOffset(hashId), 0);
    }

    return () => obs.disconnect();
  }, [navItems]);

  // No notification popover

  /** Handlers */
  const onBrandClick = useCallback((e) => {
    e.preventDefault();
    // Ensure Home page is active, then scroll to top/hero
    try { onMenuClick('home'); } catch {}
    try { window.location.hash = '#home'; } catch {}
    setTimeout(() => {
      const home = document.getElementById('home');
      if (home) scrollToWithOffset('home');
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 0);
    collapseMobileNav();
  }, [onMenuClick]);

  const onNavClick = useCallback(
    (e, item) => {
      e.preventDefault();
      collapseMobileNav();
      if (item.route) {
        try { navigate(item.route); } catch { window.location.href = item.route; }
      } else {
        onMenuClick(item.id);
      }
    },
    [onMenuClick, navigate]
  );

  return (
    <>
      <header className={`header-bar shadow-sm${isScrolled ? " scrolled" : ""}`}>
        <nav className="navbar navbar-expand-lg py-0" aria-label="Main navigation">
          <div className="container px-3 px-md-4" >
            {/* Converted to sub-header: remove brand/logo */}

            {/* Toggler for mobile */}
            <button
              className="navbar-toggler ms-auto"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#mainNav"
              aria-controls="mainNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon" />
            </button>

            {/* Menu aligned left */}
            <div className="collapse navbar-collapse justify-content-start" id="mainNav">
              <ul className="navbar-nav gap-lg-4 gap-2 menu-list">
                {navItems.map((item) => {
                  const isProduct = item.id === "product";
                  const isUtilities = item.id === "utilities";
                  const isInsights = item.id === "insights";
                  const isDropdown = isProduct || isUtilities || isInsights;
                  const isDropdownOpen = isDropdown && openDropdown === item.id;
                  const isActiveByRoute = item.route && pathname === item.route;
                  const linkClass = ["nav-link", isDropdown && "dropdown-toggle", (currentActive === item.id || isActiveByRoute) && "active"]
                    .filter(Boolean)
                    .join(' ');

                  const handleItemClick = (event) => {
                    if (isDropdown) {
                      event.preventDefault();
                      clearDropdownCloseTimer();
                      setOpenDropdown((prev) => (prev === item.id ? null : item.id));
                      return;
                    }
                    onNavClick(event, item);
                  };

                  const handleProductOptionClick = (event, sectionId) => {
                    event.preventDefault();
                    clearDropdownCloseTimer();
                    collapseMobileNav();
                    setOpenDropdown(null);
                    if (sectionId) {
                      const url = `/sip?sec=${encodeURIComponent(sectionId)}`;
                      try { navigate(url); } catch { window.location.href = url; }
                    } else {
                      const url = "/sip";
                      try { navigate(url); } catch { window.location.href = url; }
                    }
                  };

                  return (
                    <li
                      className={`nav-item${isDropdown ? " dropdown product-dropdown" : ""}`}
                      key={item.id}
                      onMouseEnter={() => {
                        if (!isDropdown) return;
                        clearDropdownCloseTimer();
                        setOpenDropdown(item.id);
                      }}
                      onMouseLeave={() => {
                        if (isDropdown) scheduleDropdownClose();
                      }}
                      onFocus={() => {
                        if (!isDropdown) return;
                        clearDropdownCloseTimer();
                        setOpenDropdown(item.id);
                      }}
                      onBlur={(event) => {
                        if (isDropdown && !event.currentTarget.contains(event.relatedTarget)) {
                          scheduleDropdownClose();
                        }
                      }}
                    >
                      {isDropdown ? (
                        <button
                          id={isProduct ? "ps-toggle" : isUtilities ? "util-toggle" : "ins-toggle"}
                          type="button"
                          className={linkClass}
                          aria-haspopup="true"
                          aria-expanded={isDropdownOpen ? "true" : "false"}
                          aria-controls={isProduct ? "ps-menu" : isUtilities ? "util-menu" : "ins-menu"}
                          onClick={handleItemClick}
                          onKeyDown={(e) => {
                            if (e.key === 'ArrowDown') {
                              e.preventDefault();
                              clearDropdownCloseTimer();
                              setOpenDropdown(item.id);
                            }
                            if (e.key === 'Escape') { setOpenDropdown(null); }
                          }}
                        >
                          {item.label}
                        </button>
                      ) : (
                        <Link
                          id={undefined}
                          to={item.route || "/"}
                          className={linkClass}
                          onClick={handleItemClick}
                          aria-current={currentActive === item.id ? "page" : undefined}
                        >
                          {item.label}
                        </Link>
                      )}
                      {isProduct && (
                        <ProductServicesMenu
                          open={isDropdownOpen}
                          onClose={() => setOpenDropdown(null)}
                          labelledBy="ps-toggle"
                          menuId="ps-menu"
                          showUpcoming
                          onMenuSelect={(menuId) => {
                            if (!menuId) return;
                            try { onMenuClick(menuId); } catch {}
                          }}
                        />
                      )}
                      {isUtilities && (
                        <div className={`util-panel${isDropdownOpen ? ' show' : ''}`} role="menu" id="util-menu" aria-labelledby="util-toggle">
                            <section className="ps-col" aria-label="Utilities">
                              <h3 className="ps-h">Utilities</h3>
                              <Link to="/calculator" className="ps-card" role="menuitem" onClick={(e) => { e.preventDefault(); navigate('/calculator'); collapseMobileNav(); setOpenDropdown(null); }}>
                                <div className="ps-thumb" aria-hidden="true"><FiBarChart2 size={20} /></div>
                                <div className="ps-meta">
                                  <span className="ps-title">Calculators</span>
                                  <span className="ps-sub">Planning tools</span>
                                </div>
                              </Link>
                              <Link to="/downloads" className="ps-card" role="menuitem" onClick={(e) => { e.preventDefault(); navigate('/downloads'); collapseMobileNav(); setOpenDropdown(null); }}>
                                <div className="ps-thumb" aria-hidden="true"><FiDownload size={20} /></div>
                                <div className="ps-meta">
                                  <span className="ps-title">Downloads</span>
                                  <span className="ps-sub">Resources</span>
                                </div>
                              </Link>
                              {/* <Link to="/updates" className="ps-card" role="menuitem" onClick={(e) => { e.preventDefault(); navigate('/updates'); collapseMobileNav(); setOpenDropdown(null); }}>
                                <div className="ps-thumb" aria-hidden="true"><FiBell size={20} /></div>
                                <div className="ps-meta">
                                  <span className="ps-title">Updates Manager</span>
                                  <span className="ps-sub">News & announcements</span>
                                </div>
                              </Link> */}
                            </section>
                       
                        </div>
                      )}
                      {isInsights && (
                        <div className={`ins-panel${isDropdownOpen ? ' show' : ''}`} role="menu" id="ins-menu" aria-labelledby="ins-toggle">
                          <div className="ps-menu">
                            <div className="ps-grid">
                              <a href="/insights#bfi" className="ps-card" role="menuitem" onClick={(e) => { e.preventDefault(); try { navigate('/insights#bfi'); } catch { window.location.href = '/insights#bfi'; } collapseMobileNav(); setOpenDropdown(null); }}>
                                <div className="ps-thumb" aria-hidden="true"><FiBookOpen size={20} /></div>
                                <div className="ps-meta">
                                  <span className="ps-title">Behaviour-First Investing</span>
                                  <span className="ps-sub">Mindset, discipline, long-term</span>
                                </div>
                              </a>
                              <a href="/insights#market-research" className="ps-card" role="menuitem" onClick={(e) => { e.preventDefault(); try { navigate('/insights#market-research'); } catch { window.location.href = '/insights#market-research'; } collapseMobileNav(); setOpenDropdown(null); }}>
                                <div className="ps-thumb" aria-hidden="true"><FiTrendingUp size={20} /></div>
                                <div className="ps-meta">
                                  <span className="ps-title">Market Research</span>
                                  <span className="ps-sub">Weekly & macro snapshots</span>
                                </div>
                              </a>
                            </div>
                          </div>
                        </div>
                      )}
                      {/* End dropdown panels */}
                    </li>
                  );
                })}

                {/* Mobile: no auth area in static mode */}
              </ul>
            </div>

            {/* Right section removed for static site */}
          </div>
        </nav>
      </header>

      {/* Component-scoped styles */}
      <style>{`
/* HEADER LAYOUT */
:root { --header-h: ${HEADER_HEIGHT}px; --brand-space: 160px; }
.header-bar {
  position: fixed;
  top: var(--subheader-h, ${SUBHEADER_HEIGHT}px);
  left: 0;
  right: 0;
  z-index: 1030;
  height: var(--header-h);
  background: #ffffff;
  opacity: 1;
  width: 100%;
}
.navbar { height: 100%; }
.header-bar.scrolled { box-shadow: 0 10px 26px rgba(0,0,0,.06) !important; }

/* Removed logo from sub-header version */

/* Desktop menu width alignment */
@media (min-width: 992px) {
  .menu-list { min-width: 711px; min-height: 26px; padding-left: var(--brand-space); }
}

/* Refined nav spacing & type */
.navbar-nav .nav-link {
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  font-weight: 600;
  font-size: 14.5px;
  letter-spacing: 0.2px;
  padding: .5rem .75rem;
  line-height: 1.1;
}
.navbar-nav .nav-link::after {
  content: "";
  display: block;
  height: 2px;
  background: linear-gradient(96.91deg, #044B73 13.64%, #0077BA 36.46%, #088ED9 70.39%);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform .2s ease;
  margin-top: 6px;
}
.navbar-nav .nav-link:hover::after,
.navbar-nav .nav-link.active::after { transform: scaleX(1); }
.nav-link { font-weight: 600; color: rgba(0,0,0,.8); }
.nav-link:hover { color: #000; text-decoration: none; background: rgba(4,75,115,0.06); border-radius: 12px; }
.nav-link.active { color: #044B73; }

/* Mobile collapse panel polish */
@media (max-width: 991.98px) {
  #mainNav { background-color: rgba(255,255,255,0.98); padding: 12px 16px; z-index: 999; box-shadow: 0 8px 24px rgba(0,0,0,.06); backdrop-filter: saturate(160%) blur(6px); }
  #mainNav .nav-link { padding: .65rem .5rem; font-size: 15px; }
  .navbar-toggler { border-color: rgba(0,0,0,.15); border-width: 1px; }
}

/* Mobile collapse panel */
@media (max-width: 991.98px) {
  #mainNav {
    background-color: #ffffff;
    padding: 12px 16px;
    z-index: 999;
    box-shadow: 0 8px 24px rgba(0,0,0,.06);
  }
  #mainNav .nav-link { color: rgba(23, 22, 22, 0.78); }
  #mainNav .nav-link:hover { color: #000; }
  #mainNav .btn-login {
    background: linear-gradient(96.91deg, #044B73 13.64%, #0077BA 36.46%, #088ED9 70.39%);
    color: #fff;
    border: none;
  }
}

/* Desktop Login button */
.btn-login {
  width: 99px;
  height: 35px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 14px;
  border-radius: 20px;
  border: 1px solid #0b0b0b;
  font-weight: 600;
  color: #0b0b0b;
  background: none;
  transition: background .2s ease, color .2s ease, border-color .2s ease;
}
.btn-login:hover {
  background: #044B73;
  color: #fff;
  border-color: #044B73;
  text-decoration: none;
}

/* Links */
.nav-link { font-weight: 500; color: rgba(0,0,0,.75); }
.nav-link:hover { color: #000; text-decoration: none; }
.nav-link.active { color: #044B73; }

/* Product dropdown */
.product-dropdown { position: relative; }
.product-dropdown .dropdown-menu { min-width: 320px; border-radius: 14px; border: 1px solid rgba(0,0,0,0.08); box-shadow: 0 12px 30px rgba(0,0,0,0.12); margin-top: 12px; }
.start-sip-link {
  display: block;
  text-align: center;
  font-weight: 600;
  border-radius: 999px;
  padding: 10px 18px;
  background: linear-gradient(96.91deg, #044B73 13.64%, #0077BA 36.46%, #088ED9 70.39%);
  color: #fff;
}
.start-sip-link:hover {
  color: #fff;
  text-decoration: none;
  filter: brightness(1.05);
}

/* Toggler icon */
.navbar-toggler { border-color: rgba(0,0,0,.15); }
.navbar-toggler-icon {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba(0,0,0,0.7)' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
}

/* Notification & Auth */
.icon-btn {
  min-width: 38px;
  height: 35px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  background: #fff;
  color: #111;
  transition: background .2s ease, border-color .2s ease;
  border: 1px solid rgba(0,0,0,.08);
}
.icon-btn:hover { background: #f6f6f6; }
.icon-btn:focus { outline: none; box-shadow: 0 0 0 3px rgba(4, 75, 115, 0.2); }

/* Remove dark theme overrides for header to keep light look on all screens */

.badge-dot {
  position: absolute;
  top: 1px;
  right: 1px;
  width: 4px;
  height: 4px;
  border-radius: 999px;
  background: #dc3545;
}

/* Products & Services mega menu */
.ps-menu { padding: 16px; }
.ps-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; min-width: 520px; }
.ps-col { min-width: 0; }
.ps-h { font-size: 0.9rem; font-weight: 700; margin: 0 0 .5rem 0; color: #0b1730; }
.ps-link { display: inline-flex; align-items: center; gap: .5rem; padding: .5rem .5rem; border-radius: .5rem; text-decoration: none; color: #0b1730; }
.ps-link:hover { background: rgba(4,75,115,0.06); text-decoration: none; }
.ps-item.disabled { pointer-events: none; opacity: .6; padding: .5rem .5rem; border-radius: .5rem; }
.ps-sep { margin: .5rem 0  .75rem 0; }
.ps-services { display: flex; flex-wrap: wrap; gap: .5rem; }
.ps-services .ps-link { padding: .4rem .6rem; border: 1px solid rgba(0,0,0,0.08); border-radius: .75rem; }
.badge { font-size:.75rem; padding:.125rem .375rem; border-radius:.25rem; background: #eef6ff; color: #044B73; border: 1px solid rgba(4,75,115,.2); }
@media (max-width: 767.98px) { .ps-grid { grid-template-columns: 1fr; min-width: 280px; } }

/* ps-card (match mega menu cards) */
.ps-card {
  display: grid;
  grid-template-columns: 56px 1fr auto;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f9fafb;
  border: 1px solid rgba(0,0,0,0.06);
  border-radius: 12px;
  text-decoration: none;
  cursor: pointer;
  transition: transform 140ms ease, background 140ms ease, box-shadow 140ms ease;
  outline: none;
}
.ps-card:is(:hover, :focus-visible) {
  background: #f3f4f6;
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(0,0,0,0.08);
}
.ps-thumb {
  width: 56px; height: 56px;
  display: grid; place-items: center;
  background: #ffffff;
  border: 1px solid rgba(0,0,0,0.06);
  border-radius: 10px;
  overflow: hidden;
}
.ps-meta { display: grid; gap: 4px; }
.ps-title { font-size: 15px; font-weight: 700; color: #0f172a; line-height: 1.2; }
.ps-sub { font-size: 12px; color: #475569; }

/* Utilities/Insights small panels */
.util-panel, .ins-panel { position: absolute; top: calc(100% + 8px); left: 0; min-width: 520px; background: #fff; border: 1px solid rgba(0,0,0,0.08); border-radius: 12px; box-shadow: 0 20px 40px rgba(0,0,0,0.10); padding: 15px; display: none; z-index: 2000; }
.util-panel.show, .ins-panel.show { display: block; }
.util-list { display: grid; gap: 6px; }
.util-item .ps-link { display: inline-flex; align-items: center; gap: .5rem; padding: .35rem .5rem; border-radius: .5rem; }
.util-item .ps-link:hover { background: rgba(4,75,115,0.06); text-decoration: none; }
@media (max-width: 767.98px) { .util-panel { min-width: 280px; } }

/* Popover styling */
.notif-popover { position: absolute; top: calc(100% + 10px); right: 0; width: 300px; max-height: 320px; background: #fff; border: 1px solid rgba(0,0,0,0.12); border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.12), 0 4px 10px rgba(0,0,0,0.06); overflow: hidden; z-index: 2000; }
.notif-popover-arrow { position: absolute; top: -8px; right: 14px; width: 0; height: 0; border-left: 8px solid transparent; border-right: 8px solid transparent; border-bottom: 8px solid rgba(0,0,0,0.12); }
.notif-header { display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; background: #f8fafc; border-bottom: 1px solid rgba(0,0,0,0.06); font-weight: 600; }
/* Remove dark theme overrides for header popovers */
.notif-count { background: #044B73; color: #fff; border-radius: 999px; padding: 0 8px; font-size: 12px; line-height: 22px; height: 22px; }
.notif-body { max-height: 260px; overflow: auto; }
.notif-empty { padding: 16px; color: #6b7280; text-align: center; font-size: 14px; }
.notif-list { list-style: none; padding: 0; margin: 0; }
.notif-item { padding: 12px 14px; border-bottom: 1px solid rgba(0,0,0,0.06); }
.notif-item:last-child { border-bottom: none; }
.notif-title { font-weight: 600; font-size: 14px; color: #111827; }
.notif-detail { font-size: 13px; color: #6b7280; margin-top: 2px; }

/* Avatar badge */
.avatar-circle {
  width: 30px; height: 30px; border-radius: 999px;
  display: inline-flex; align-items: center; justify-content: center;
  background: #044B73; color: #fff; font-weight: 700; font-size: 12px;
}

/* Keep logo reasonable on very small screens */
@media (max-width: 575.98px) {
  .logo-img { width: 150px; height: auto; }
}
      `}</style>
    </>
  );
}
