import { useEffect, useRef, useState, useCallback, lazy, Suspense } from "react";
import SeoHead from "./SeoHead";
import { useLocation } from "react-router-dom";
import Loading from "./Loading";
import Header from "./Header";
import SubHeader from "./SubHeader";
import Footer from "./Footer";
import Herosection from "./Herosection";
import { MENU_CONFIG, MENU_LOOKUP, DEFAULT_MENU_ID } from "../config/menuConfig";
const About = lazy(() => import("./About"));
const Services = lazy(() => import("./Services"));
const Career = lazy(() => import("./Career"));
const Blogs = lazy(() => import("./Blogs"));
const Insights = lazy(() => import("./Insights"));
const ContactUs = lazy(() => import("./ContactUs"));
// Strategy page removed
const Sip = lazy(() => import("./Sip"));
// Admin portal removed for static site
const Downloads = lazy(() => import("./Downloads"));
const Leads = lazy(() => import("./Leads"));
const SipCalculator = lazy(() => import("./SipCalculator"));
import { LOGIN_URL } from "../constants";
import { FiTarget, FiShield, FiCheckCircle, FiUsers, FiTrendingUp, FiBarChart2, FiZap, FiAward, FiChevronUp, } from 'react-icons/fi';
import AnnouncementBot from "./AnnouncementBot";
import { FaQuoteRight } from 'react-icons/fa';
import { AiFillAlert } from "react-icons/ai";
import { SiAwsorganizations } from "react-icons/si";
import { GiBrain } from "react-icons/gi";
import { FaUserTie } from "react-icons/fa";


// Home-only extra sections for a complete landing experience
function TiltCard({ children }) {
  const ref = useRef(null);
  const [style, setStyle] = useState({});
  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const rx = ((y / r.height) - 0.5) * -6; // rotateX
    const ry = ((x / r.width) - 0.5) * 6;  // rotateY
    setStyle({ transform: `translateY(-6px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)` });
  };
  const onLeave = () => setStyle({ transform: 'translateY(0) rotateX(0) rotateY(0)' });
  return (
    <div className="tilt-card" ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} style={style}>
      {children}
    </div>
  );
}

function HomeExtras() {
  const scrollTop = () => {
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch { window.scrollTo(0,0); }
  };
  const valuesGrid = [
    {
      title: "Compliant Mindset ",
      copy: "We are always ‘Audit-Ready’ in spirit too. Ethics is in our DNA.",
      icon: GiBrain,
      accent: "linear-gradient(135deg, rgba(4, 75, 115, 0.22), rgba(8, 142, 217, 0.28))",
      badge: "linear-gradient(135deg, rgba(4, 75, 115, 0.18), rgba(8, 142, 217, 0.32))",
    },
    {
      title: "Competent Organization",
      copy: "Meritocracy will prevail throughout the organization. We tolerate no mediocracy. We are great learners.",
      icon: SiAwsorganizations,
      accent: "linear-gradient(135deg, rgba(1, 87, 117, 0.25), rgba(0, 180, 204, 0.3))",
      badge: "linear-gradient(135deg, rgba(0, 129, 164, 0.16), rgba(0, 180, 204, 0.32))",
    },
    {
      title: "Proactive Behavior",
      copy: "Whether it is a customer service, adopting new technology or developing investor friendly products we always go an extra-mile to stay ahead. We are always ready to experiment.",
      icon: FaUserTie,
      accent: "linear-gradient(135deg, rgba(25, 101, 104, 0.225), rgba(47, 179, 177, 0.29))",
      badge: "linear-gradient(135deg, rgba(34, 138, 141, 0.20), rgba(57, 188, 185, 0.34))",
    },
    {
      title: "Sense of Urgency",
      copy: "As an organisation and as a country we need to do a lot. We are calm in planning and superfast in action. We have a start-up mentality.",
      icon: AiFillAlert,
      accent: "linear-gradient(135deg, rgba(49, 115, 92, 0.2), rgba(94, 178, 150, 0.28))",
      badge: "linear-gradient(135deg, rgba(68, 147, 118, 0.24), rgba(115, 196, 166, 0.36))",
    },
    
  ];
  return (
    <>
      {/* Trust metrics */}
      {/* <section id="trust" className="trust-bar py-4 border-top border-bottom">
        <div className="container">
          <div className="row text-center g-3 g-md-0 align-items-center">
            <div className="col-6 col-md-3">
              <div className="metric">
                <div className="metric-value">350+</div>
                <div className="metric-label">Client Families</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="metric">
                <div className="metric-value">₹12,850 Cr</div>
                <div className="metric-label">Assets Advised</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="metric">
                <div className="metric-value">12</div>
                <div className="metric-label">Cities Served</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="metric">
                <div className="metric-value">~2 hrs</div>
                <div className="metric-label">Avg. Response</div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Primary CTA band */}
      <section className="cta-band py-5">
        <div className="container">
          <div className="row align-items-center g-3">
            <div className="col-lg-8">
              <h2 className="mb-2">Invest with Behaviour-First Mutual Fund Strategies</h2>
              <p className="mb-0 lead-alt">Seamless onboarding via our secure portal, research-backed guidance, and a partner that plans for your goals.</p>
            </div>
            <div className="col-lg-4 d-flex gap-2 justify-content-lg-end">
              <a href={LOGIN_URL} target="_blank" rel="noopener noreferrer" className="btn btn-light px-3 py-2 rounded-pill fw-semibold ga-cta ga-cta--live">Start SIP</a>
              <a href={LOGIN_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light px-3 py-2 rounded-pill fw-semibold">Login</a>
            </div>
          </div>
        </div>
      </section>

      {/* Wisdom quotes
      <section className="wisdom py-5">
        <div className="container">
          <div className="row text-center mb-4">
            <div className="col">
              <h3 className="mb-2">Investor Wisdom</h3>
              <p className="text-secondary m-0">Principles to keep your compass steady.</p>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-12 col-md-4">
              <div className="glass-panel h-100 p-3">
                <p className="mb-2 fw-semibold">“If you aren't willing to own a stock for 10 yeras, don't even think about owing it for 10 minutes.”</p>
                <div className="text-secondary">— Warren Baffett</div>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="glass-panel h-100 p-3">
                <p className="mb-2 fw-semibold">“Respect the market. Have an open mind. Know what to stake. Know when to take a loss. Be responsible.”</p>
                <div className="text-secondary">— Rakesh Jhunjhunwala</div>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="glass-panel h-100 p-3">
                <p className="mb-2 fw-semibold">“Successful investing is about managing risk, not avoiding it.”</p>
                <div className="text-secondary">— Benjamin Graham</div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Feature highlights */}
      {/* <section className="features py-5">
        <div className="container">
          <div className="row text-center mb-4">
            <div className="col">
              <h3 className="mb-2">Why choose Growth Avenues</h3>
              <p className="text-secondary m-0">Behaviour-first frameworks, transparent execution, and research that keeps you ahead.</p>
            </div>
          </div>
          <div className="row g-4">
            {[
              { t: 'Behaviour-first planning', d: 'We map your goals, constraints and behaviours before products, to build resilient plans.', icon: FiTarget },
              { t: 'Research-powered strategies', d: 'A dedicated desk tracks macro, sectors and risks for data-backed decision making.', icon: FiBarChart2 },
              { t: 'Transparent execution', d: 'Clear fees, documented rationale, and reports that keep you in control.', icon: FiCheckCircle },
              { t: 'Ongoing partnership', d: 'Quarterly reviews, timely alerts and proactive rebalancing around your milestones.', icon: FiUsers },
            ].map((f) => (
              <div className="col-12 col-md-6 col-lg-3" key={f.t}>
                <div className="tilt-scene">
                  <TiltCard>
                    <div className="card h-100 shadow-sm feature-card ga-card ga-tilt">
                      <div className="card-body d-flex flex-column">
                        <div className="feature-icon-wrap mb-2"><f.icon className="feature-icon" size={26} /></div>
                        <h5 className="card-title ga-title">{f.t}</h5>
                        <p className="card-text m-0 ga-sub">{f.d}</p>
                      </div>
                    </div>
                  </TiltCard>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}
      


      {/* Our values */}
      <section className="values-section py-5" id="values">
        <div className="container">
          <div className="row text-center mb-4">
            <div className="col">
              <span className="values-kicker">Our values</span>
              <h3 className="mb-2">Principles that shape every recommendation</h3>
              <p className="text-secondary m-0">
                A behaviour-first practice backed by research, technology, and radical transparency so investors stay rational for the long game.
              </p>
            </div>
          </div>
          <div className="row g-4">
            {valuesGrid.map(({ title, copy, icon: Icon, accent, badge }) => (
              <div className="col-12 col-md-6 col-xl-3" key={title}>
                <div
                  className="values-card h-100"
                  style={{ '--values-accent': accent, '--values-icon-bg': badge }}
                >
                  <span className="values-icon">
                    <Icon />
                  </span>
                  <h4>{title}</h4>
                  <p>{copy}</p>
                </div>
              </div>
            ))}
          </div> 
        </div>
      </section>

      {/* Testimonials */}
      {/* <section className="testimonials py-5">
        <div className="container">
          <div className="row text-center mb-4">
            <div className="col">
              <h3 className="mb-2">What clients say</h3>
              <p className="text-secondary m-0">A partnership focused on long-term outcomes.</p>
            </div>
          </div>
          <div className="row g-4">
            {[
              { n: 'Rohan Sharma', q: 'The easiest onboarding experience I’ve had. Their plan nudged me to stay consistent and I’m seeing the benefits.' },
              { n: 'Aparna Desai', q: 'They explained risks clearly and set up reports I actually use. Decisions feel calmer now.' },
              { n: 'Vikrant B.', q: 'Quarterly reviews keep us aligned, and the documentation helps our family stay on the same page.' },
            ].map((t) => (
              <div className="col-12 col-md-4" key={t.n}>
                <div className="card h-100 shadow-sm testimonial-card">
                  <div className="card-body">
                    <div className="quote-icon text-primary mb-2"><FaQuoteRight /></div>
                    <p className="mb-3">“{t.q}”</p>
                    <div className="fw-semibold">{t.n}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* FAQ */}
      <section className="faq py-5" id="faqs">
        <div className="container">
          <div className="row text-center mb-4">
            <div className="col">
              <h3 className="mb-2">Frequently asked questions</h3>
              <p className="text-secondary m-0">A quick primer before you get started.</p>
            </div>
          </div>
          <div className="accordion" id="homeFAQ">
            {[
              { q: 'How long does account opening take?', a: 'Most clients complete KYC and onboarding within minutes. Some cases may take up to 24–48 hours depending on verification.' },
              { q: 'What are your fees?', a: 'We keep our fee structure transparent and aligned to your chosen services. Your proposal outlines fees before you sign up.' },
              { q: 'Can I pause or change my SIP?', a: 'Yes. You can pause, top-up, or change your SIP as needed. We’ll also recommend step-ups aligned with income changes.' },
              { q: 'Is support available?', a: 'Yes. Our team responds quickly during business hours and we strive for an average response time of ~2 hours.' },
            ].map((item, idx) => (
              <div className="accordion-item" key={idx}>
                <h2 className="accordion-header" id={`faq-h-${idx}`}>
                  <button className={`accordion-button${idx===0?'':' collapsed'}`} type="button" data-bs-toggle="collapse" data-bs-target={`#faq-c-${idx}`} aria-expanded={idx===0?'true':'false'} aria-controls={`faq-c-${idx}`}>
                    {item.q}
                  </button>
                </h2>
                <div id={`faq-c-${idx}`} className={`accordion-collapse collapse${idx===0?' show':''}`} aria-labelledby={`faq-h-${idx}`} data-bs-parent="#homeFAQ">
                  <div className="accordion-body">{item.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Back to top */}
      {/* <button type="button" className="back-top btn btn-primary rounded-pill" onClick={scrollTop} aria-label="Back to top"><FiChevronUp /></button> */}

      <style>{`
        .trust-bar { background: #ffffff; }
        .metric-value { font-weight: 800; font-size: 22px; }
        .metric-label { color: #6b7280; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: .3px; }

        .cta-band { background: linear-gradient(112deg, #012a44 10%, #044b73 52%, #0a82b8 92%); color: #fff; }
        .lead-alt { opacity: .85; }

        .feature-card { border: 1px solid rgba(0,0,0,0.06); border-radius: 14px; transition: box-shadow .2s ease, border-color .2s ease; backdrop-filter: saturate(140%) blur(4px); }
        .feature-card .card-title { font-weight: 700; }
        .feature-card .card-text { color: #374151; }
        .feature-icon-wrap { width: 40px; height: 40px; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #e6f0f9, #f6fbff); border: 1px solid rgba(4,75,115,0.12); }
        .feature-icon { color: #044B73; }

        .tilt-scene { perspective: 900px; }
        .tilt-card { transform-style: preserve-3d; transition: transform .15s ease; will-change: transform; }
        .tilt-card:active { transition: transform .05s ease; }

        .values-section { position: relative; background: linear-gradient(180deg, #f6f9fb 0%, #ffffff 68%); }
        .values-section::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at top left, rgba(4, 75, 115, 0.12), transparent 58%),
            radial-gradient(circle at 85% 20%, rgba(8, 142, 217, 0.08), transparent 60%);
          pointer-events: none;
        }
        .values-section .container { position: relative; z-index: 1; }
        .values-kicker {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 6px 16px;
          border-radius: 999px;
          background: rgba(4, 75, 115, 0.1);
          color: #044B73;
          font-weight: 600;
          letter-spacing: .6px;
          text-transform: uppercase;
          font-size: 13px;
          margin-bottom: 12px;
        }
        .values-card {
          position: relative;
          overflow: hidden;
          border-radius: 22px;
          padding: 28px 26px;
          background: #ffffff;
          border: 1px solid rgba(4, 78, 115, 0.12);
          box-shadow: 0 18px 40px rgba(2, 39, 62, 0.08);
          transition: transform .25s ease, box-shadow .25s ease;
        }
        .values-card::before {
          content: "";
          position: absolute;
          inset: -45% -35% 65% -35%;
          background: var(--values-accent, rgba(4, 75, 115, 0.12));
          opacity: 0;
          filter: blur(60px);
          transition: opacity .3s ease;
        }
        .values-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 22px 50px rgba(2, 39, 62, 0.18);
        }
        .values-card:hover::before { opacity: 1; }
        .values-card h4 {
          position: relative;
          z-index: 1;
          font-size: 18px;
          font-weight: 600;
          color: #012a44;
          margin-bottom: 10px;
        }
        .values-card p {
          position: relative;
          z-index: 1;
          margin: 0;
          color: rgba(15, 35, 52, 0.78);
          line-height: 1.7;
          font-size: 15px;
        }
        .values-icon {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 52px;
          height: 52px;
          border-radius: 16px;
          background: var(--values-icon-bg, rgba(4, 75, 115, 0.12));
          color: #012a44;
          margin-bottom: 18px;
          box-shadow: 0 14px 28px rgba(2, 39, 62, 0.12);
        }
        .values-icon svg { width: 22px; height: 22px; }

        .testimonials { background: #f7f9fb; }
        .testimonial-card { border: 1px solid rgba(0,0,0,0.06); }
        .quote-icon { opacity: .65; }

        .disclaimer { background: #f9fafb; }

        .back-top { position: fixed; right: 14px; bottom: 86px; width: 42px; height: 42px; padding: 0; display: inline-flex; align-items: center; justify-content: center; font-weight: 700; z-index: 1199; }

        /* Dark theme overrides removed to keep home sections light */

        @media (prefers-reduced-motion: reduce) {
          .tilt-card { transition: none !important; }
        }

        /* Glassmorphism panel (Apple water drop style) */
        .glass-panel {
          position: relative;
          border-radius: 16px;
          border: 1px solid rgba(255,255,255,0.35);
          background: radial-gradient(120% 140% at 0% 0%, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.14) 30%, rgba(255,255,255,0.08) 60%, rgba(255,255,255,0.06) 100%),
                      linear-gradient(180deg, rgba(255,255,255,0.28), rgba(255,255,255,0.10));
          backdrop-filter: saturate(160%) blur(14px);
          -webkit-backdrop-filter: saturate(160%) blur(14px);
          box-shadow: 0 12px 28px rgba(2, 20, 35, 0.15), inset 0 1px 0 rgba(255,255,255,0.35);
          color: #0f172a;
        }
        .glass-panel::before {
          content: '';
          position: absolute;
          top: 8px;
          left: 10px;
          width: 42%;
          height: 28px;
          border-radius: 999px;
          background: linear-gradient(180deg, rgba(255,255,255,0.8), rgba(255,255,255,0.25));
          filter: blur(0.3px);
          opacity: .9;
          pointer-events: none;
        }
        .glass-panel::after {
          content: '';
          position: absolute;
          right: 12px;
          bottom: 12px;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(255,255,255,0.35) 60%, rgba(255,255,255,0) 70%);
          opacity: .85;
          pointer-events: none;
        }
        .wisdom .glass-panel p { color: #0b1730; }
        .wisdom { background: linear-gradient(180deg, #f8fbff 0%, #f5f8fc 100%); }
      `}</style>
    </>
  );
}

const PAGES = {
  home: Herosection,
  about: About,
  services: Services,
  'why-mf': Services,
  solutions: Services,
  career: Career,
  blogs: Blogs,
  insights: Insights,
  contact: ContactUs,
  sip: Sip,
  product: Sip,
  leads: Leads,
  downloads: Downloads,
  calculator: SipCalculator,
};

function LandingPage() {
  const [activeMenuId, setActiveMenuId] = useState(DEFAULT_MENU_ID);
  const heroRef = useRef(null);

  const location = useLocation();
  const mapPathToPage = (pathname) => {
    const path = String(pathname || "/").replace(/\/+$/, "");
    if (path === "/") return "home";
    if (path === "/services") return "services";
    if (path === "/why-mf") return "why-mf";
    if (path === "/solutions") return "solutions";
    if (path === "/product") return "product";
    if (path === "/leads") return "leads";
    if (path === "/sip") return "sip";
    if (path === "/calculator") return "calculator";
    if (path === "/calculators") return "calculator";
    if (path === "/blogs") return "blogs";
    if (path === "/insights") return "insights";
    if (path === "/about") return "about";
    if (path === "/contact") return "contact";
    if (path === "/downloads") return "downloads";
    return "home";
  };

  const resolveMenuIdFromComponent = useCallback((componentKey) => {
    const match = MENU_CONFIG.find((item) => item.componentKey === componentKey);
    return match ? match.id : DEFAULT_MENU_ID;
  }, []);

  const activeMenuItem = MENU_LOOKUP[activeMenuId] || MENU_LOOKUP[DEFAULT_MENU_ID];
  const activePage = activeMenuItem.componentKey;
  const Page = PAGES[activePage] || Herosection;

  // Sync page with hash (so footer/# links work and deep links open correct section)
  useEffect(() => {
    const componentKey = mapPathToPage(location.pathname);
    const nextId = resolveMenuIdFromComponent(componentKey);
    if (nextId !== activeMenuId) {
      setActiveMenuId(nextId);
    }
  }, [location.pathname, activeMenuId, resolveMenuIdFromComponent]);

  useEffect(() => {
    if (!location.hash) return;
    const hash = location.hash.replace(/^#/, "");
    if (!hash) return;
    const item = MENU_LOOKUP[hash];
    if (item && item.id !== activeMenuId) {
      setActiveMenuId(item.id);
    }
  }, [location.hash, activeMenuId]);

  const handleMenuClick = useCallback(
    (menuOrItem) => {
      const menuItem =
        typeof menuOrItem === "string" ? MENU_LOOKUP[menuOrItem] : menuOrItem;
      if (!menuItem) return;
      if (menuItem.id !== activeMenuId) {
        setActiveMenuId(menuItem.id);
      }
      if (typeof window !== "undefined") {
        const { pathname, search, href, origin } = window.location;
        const base = `${pathname}${search}`.replace(/#.*$/, "");
        const hashFragment =
          menuItem.hash && menuItem.hash !== "home" ? `#${menuItem.hash}` : "";
        const newUrl = `${base}${hashFragment}`;
        if (`${origin}${newUrl}` !== href) {
          window.history.replaceState(null, "", newUrl);
          try {
            window.dispatchEvent(
              new HashChangeEvent("hashchange", {
                oldURL: href,
                newURL: `${origin}${newUrl}`,
              })
            );
          } catch {
            // HashChangeEvent unsupported; safe to ignore.
          }
        }
      }
      requestAnimationFrame(() => {
        try {
          heroRef.current?.focus({ preventScroll: true });
        } catch {}
        try {
          heroRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        } catch {}
      });
    },
    [activeMenuId]
  );

  // If on the calculators route, ensure the calculators section is focused via query param
  useEffect(() => {
    try {
      if (location.pathname === "/calculators") {
        const url = new URL(window.location.href);
        if (!url.searchParams.get("sec")) {
          url.searchParams.set("sec", "calculators");
          window.history.replaceState({}, "", url.toString());
        }
      }
    } catch {}
  }, [location.pathname]);

  // Move focus to the swapped HERO content for accessibility
  useEffect(() => {
    const t = setTimeout(() => {
      try { heroRef.current && heroRef.current.focus(); } catch {}
    }, 0);
    return () => clearTimeout(t);
  }, [activePage]);

  // SEO maps (safe defaults)
  const SEO_TITLES = {
    home: "Growth Avenues – Behaviour-First Mutual Fund Strategies",
    "why-mf": "Why Mutual Funds | Growth Avenues",
    solutions: "Mutual Fund Solutions | Growth Avenues",
    sip: "SIP & Goal Planning | Growth Avenues",
    blogs: "Learn – Blogs & Resources | Growth Avenues",
    insights: "Insights | Growth Avenues",
    about: "About Us | Growth Avenues",
    contact: "Contact | Growth Avenues",
    downloads: "Downloads Library | Growth Avenues",
    calculator: "SIP Calculator | Growth Avenues",
    services: "Our Services | Growth Avenues",
    product: "Products | Growth Avenues",
  };
  const SEO_DESCS = {
    home: "Behaviour-first mutual fund distribution and goal-based SIP planning. Simple, disciplined, transparent investing.",
    "why-mf": "Benefits of Mutual Funds: diversification, professional management, SIP discipline, goal-based planning.",
    solutions: "Explore mutual fund categories: Equity, Debt, Hybrid, Index/ETF, Solution-oriented, Liquid.",
    sip: "Plan SIPs with an interactive calculator and goal-based guidance.",
    blogs: "Short explainers on SIPs, risk, asset allocation, ELSS, and more.",
    insights: "Fresh perspectives and explainers on behaviour-first investing.",
    about: "Our mission: behaviour-first investing with research-driven guidance.",
    contact: "Get in touch – book a call, ask a question, or request support.",
    downloads: "Browse research PDFs, playbooks, and client-ready documents.",
    calculator: "Use our SIP calculator to estimate future value and plan contributions.",
    services: "Explore advisory services: wealth, portfolio review, retirement, family office, and more.",
    product: "Explore our products with SIP journeys and calculators to get started.",
  };

  // Basic SEO: update title, meta description, and canonical per section
  useEffect(() => {
    const titles = {
      home: "Growth Avenues — Behaviour‑First Mutual Fund Strategies",
      "why-mf": "Why Mutual Funds | Growth Avenues",
      solutions: "Mutual Fund Solutions | Growth Avenues",
      sip: "SIP & Goal Planning | Growth Avenues",
      blogs: "Learn — Blogs & Resources | Growth Avenues",
      insights: "Insights | Growth Avenues",
      about: "About Us | Growth Avenues",
      contact: "Contact | Growth Avenues",
      downloads: "Downloads Library | Growth Avenues",
      calculator: "SIP Calculator | Growth Avenues",
      services: "Our Services | Growth Avenues",
      product: "Products | Growth Avenues",
      
    };
    const descs = {
      services: "Explore advisory services: wealth, portfolio review, retirement, family office, and more.",
      product: "Explore our products with SIP journeys and calculators to get started.",
      home: "Behaviour‑first mutual fund distribution and goal‑based SIP planning. Simple, disciplined, transparent investing.",
      "why-mf": "Benefits of Mutual Funds: diversification, professional management, SIP discipline, goal‑based planning.",
      solutions: "Explore mutual fund categories: Equity, Debt, Hybrid, Index/ETF, Solution‑oriented, Liquid.",
      sip: "Plan SIPs with an interactive calculator and goal‑based guidance.",
      blogs: "Short explainers on SIPs, risk, asset allocation, ELSS, and more.",
      insights: "Fresh perspectives and explainers on behaviour-first investing.",
      about: "Our mission: behaviour‑first investing with research‑driven guidance.",
      contact: "Get in touch — book a call, ask a question, or request support.",
      downloads: "Browse research PDFs, playbooks, and client‑ready documents.",
      
    };
    try {
      document.title = titles[activePage] || titles.home;
      const ensure = (selector, create) => {
        let el = document.querySelector(selector);
        if (!el && create) {
          el = document.createElement(create.tag);
          Object.entries(create.attrs || {}).forEach(([k,v]) => el.setAttribute(k, v));
          document.head.appendChild(el);
        }
        return el;
      };
      const mDesc = ensure('meta[name="description"]', { tag: 'meta', attrs: { name: 'description' } });
      if (mDesc) mDesc.setAttribute('content', descs[activePage] || descs.home);
      const linkCanon = ensure('link[rel="canonical"]', { tag: 'link', attrs: { rel: 'canonical' } });
      if (linkCanon) linkCanon.setAttribute('href', window.location.origin + '/');
      // Update OpenGraph basic tags
      const ogTitle = ensure('meta[property="og:title"]', { tag: 'meta', attrs: { property: 'og:title' } });
      if (ogTitle) ogTitle.setAttribute('content', document.title);
      const ogDesc = ensure('meta[property="og:description"]', { tag: 'meta', attrs: { property: 'og:description' } });
      if (ogDesc) ogDesc.setAttribute('content', descs[activePage] || descs.home);
    } catch {}
  }, [activePage]);

  // After swapping active page, perform a deferred scroll to target id with header offset.
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const params = new URLSearchParams(location.search);
        const hasHash = !!location.hash;
        const shouldDefer = (location.pathname === "/sip" && params.has("sec")) || hasHash;
        if (!shouldDefer) {
          window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        }
      } catch {}
    }, 0);
    return () => clearTimeout(t);
  }, [activePage, location.pathname, location.search, location.hash]);

  // If a hash is present (e.g. /insights#slug), scroll with header offset so content isn't hidden
  useEffect(() => {
    if (!location.hash) return;
    const t = setTimeout(() => {
      try {
        const id = location.hash.replace('#','');
        const el = document.getElementById(id);
        if (!el) return;
        const headerH = 56 + 56; // subheader + header approx
        const y = el.getBoundingClientRect().top + window.pageYOffset - headerH;
        window.scrollTo({ top: Math.max(0, y), behavior: 'auto' });
      } catch {}
    }, 0);
    return () => clearTimeout(t);
  }, [location.hash]);

  return (
    <>
      <SeoHead
        title={SEO_TITLES[activePage] || SEO_TITLES.home}
        description={SEO_DESCS[activePage] || SEO_DESCS.home}
        canonical={(typeof window !== 'undefined' ? window.location.origin : '') + '/'}
        og={{ url: (typeof window !== 'undefined' ? window.location.href : '/'), title: SEO_TITLES[activePage] || SEO_TITLES.home, description: SEO_DESCS[activePage] || SEO_DESCS.home }}
        twitter={{ title: SEO_TITLES[activePage] || SEO_TITLES.home, description: SEO_DESCS[activePage] || SEO_DESCS.home, card: 'summary_large_image' }}
      />
      {/* SubHeader as main top bar */}
      <SubHeader />
      {/* Header as sub-navigation */}
      <Header activePage={activePage} onMenuClick={handleMenuClick} />
      {/* Spacer to offset two fixed headers */}
      <div className="app-fixed-offset" style={{ height: 'calc(var(--subheader-h, 56px) + var(--header-h, 56px))' }} />

      {/* Render only the active section inside HERO shell with transition */}
      <section aria-live="polite" aria-label="Main content" className="hero-swap-shell">
        <div key={activePage} ref={heroRef} tabIndex={-1} className="hero-swap enter">
          {activePage === 'home' ? (
            <Herosection />
          ) : (
            <Suspense fallback={<div className="hero-loading"><Loading /></div>}>
              {activePage === 'downloads' ? <Downloads embedded /> : activePage === 'calculator' ? <SipCalculator calculatorsOnly /> : <Page />}
            </Suspense>
          )}
        </div>
      </section>

      {/* Home extras for a complete landing page */}
      {activePage === 'home' ? <HomeExtras /> : null}
      {/* legacy demat component removed */}
      <Footer />
      {/* Floating updates widget */}
      <AnnouncementBot />
      <style>{`
        .hero-swap-shell { min-height: 40vh; }
        .hero-swap { outline: none; }
        .hero-swap.enter { animation: fadeSlideIn .28s ease both; }
        .hero-loading { padding: 32px; text-align: center; color: #6b7280; }
        @keyframes fadeSlideIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </>
  );
}

export default LandingPage;
