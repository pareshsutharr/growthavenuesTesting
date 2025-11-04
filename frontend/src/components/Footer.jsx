// Footer.jsx
import React, { useMemo } from "react";
import { ARN_NUMBER, SEBI_REG, NISM_CERTS, BSE, NSE, SEBI } from "../constants";
import "bootstrap/dist/css/bootstrap.min.css";

const ORG = {
  legalName: "JBV Share Broker And Fintech Pvt. Ltd.",
  brand: "Growth Avenues",
  addressLine:
    "2001, The Junomoneta Tower,  Opp. Pal RTO, Nr. Rajhans Cinema, Pal - Adajan, Surat- 395009",
  cin: "U66120GJ2024PTC152671",
  sebi: "INZ000319830", 
  nse: "90409", 
  bse: "6900", 

  registries: [
    ...(ARN_NUMBER ? [{ label: "ARN", value: ARN_NUMBER }] : []),
    ...(SEBI_REG ? [{ label: "SEBI (MF Reg.)", value: SEBI_REG }] : []),
    ...(NISM_CERTS ? [{ label: "NISM", value: NISM_CERTS }] : []),
    ...(BSE ? [{ label: "BSE", value: BSE }] : []),
    ...(NSE ? [{ label: "NSE", value: NSE }] : []),
    ...(SEBI ? [{ label: "SEBI", value: SEBI }] : []),
  ],
  linksCol1: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Mutual Funds", href: "/sip" },
    { label: "Insights", href: "/insights" },
    { label: "Calculators", href: "/calculator" },
    { label: "Downloads", href: "/downloads" },
    { label: "Contact Us", href: "/contact" },
    // { label: "Why Mutual Funds", href: "/why-mf" },
    // { label: "Solutions", href: "/solutions" },
    
  ],
  linksCol2: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms and Conditions", href: "/terms" },
    { label: "Disclosures", href: "/disclosures" },
    { label: "Disclaimer", href: "/disclaimer" },
    { label: "Refund and Cancellation Policy", href: "/refund" },
  ],
  linksCol3: [
    { label: "JBV Adminssion letter", href: "https://jbvshares.com/doc/ADMISSION%20LETTER-JBV%20SHARE%20BROKER%20AND%20FINTECH%20PRIVATE%20LIMITED.pdf" },
    { label: "BSE Adminssion letter", href: "https://jbvshares.com/doc/BSE_Admission%20Letter_JBV.pdf" },
    { label: "TM Cod letter", href: "https://jbvshares.com/doc/TM%20CODE%20LETTER-JBV%20SHARE%20BROKER%20AND%20FINTECH%20PRIVATE%20LIMITED.pdf" },
  ],
  social: [
    { name: "LinkedIn", href: "https://www.linkedin.com/company/growth-avenues1/", icon: "/assets/linkedin.png", width: 21, height: 21 },
    { name: "Instagram", href: "https://www.instagram.com/growth.avenues?igsh=MTIybWxueGI3aDU2dQ==", icon: "/assets/instagram.png", width: 19, height: 19 },
  ],
  logo: { src: "/assets/companylogo.png", width: 150, height: 37, alt: "Growth Avenues" },
};

const Footer = ({ org = ORG }) => {
  const year = useMemo(() => new Date().getFullYear(), []);
  const regulatorEntries = useMemo(() => {
    const entries = [];
    if (org.bse) entries.push({ label: "BSE", value: org.bse });
    if (org.nse) entries.push({ label: "NSE", value: org.nse });
    if (org.sebi) entries.push({ label: "SEBI", value: org.sebi });
    return entries;
  }, [org.bse, org.nse, org.sebi]);
  const hasRegulatorEntries = regulatorEntries.length > 0;
  const addressColumnClasses = "col-12 col-lg-5 col-xl-4";
  const linksColumnClasses = "col-12 col-lg-7 col-xl-8";

  return (
    <footer className="ga-footer w-100 pt-5 pb-4">
      <div className="container px-3 px-lg-4">
        <div className="row g-4 align-items-start">
          {/* LEFT */}
          <div className={addressColumnClasses}>
            <a href="/" className="d-inline-flex align-items-center gap-2 text-decoration-none">
              <img
                src={org.logo.src}
                alt={org.logo.alt}
                className="ga-logo"
                width={org.logo.width}
                height={org.logo.height}
                loading="lazy"
                decoding="async"
              />
              <span className="visually-hidden">{org.brand}</span>
            </a>

            <p className="ga-text mt-4 mb-2">{org.addressLine}</p>
            {org.cin && <p className="ga-cin mb-3">CIN: {org.cin}</p>}

            <p className="ga-text mb-2">Connect with us on:</p>
            <nav aria-label="Social links" className="d-flex gap-3 align-items-center">
              {org.social.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="d-inline-block ga-social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={s.icon}
                    alt={s.name}
                    className={`ga-social ${s.name.toLowerCase()}`}
                    width={s.width}
                    height={s.height}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              ))}
            </nav>
          </div>

          {/* RIGHT */}
          <div className={linksColumnClasses}>
            <nav className="ga-links-grid" aria-label="Footer navigation">
              <FooterLinks title="Explore" items={org.linksCol1} />
              <FooterLinks title="Legal" items={org.linksCol2} />
              <FooterLinks title="Documents" items={org.linksCol3} />
            </nav>
          </div>
        </div>

        {/* Registry line + disclaimer */}
        {hasRegulatorEntries && (
          <div className="mt-4">
            <p className="ga-reg-line m-0">
              {regulatorEntries.map(({ label, value }, index) => (
                <React.Fragment key={label}>
                  <span className="ga-reg-entry">{label}: {value}</span>
                  {index < regulatorEntries.length - 1 && (
                    <span className="ga-reg-separator" aria-hidden="true">|</span>
                  )}
                </React.Fragment>
              ))}
            </p>
          </div>
        )}

        

        <hr className="ga-divider-line my-4" />

        <section
          className="ga-investor-alert mt-4 mb-4"
          aria-labelledby="ga-investor-alert-heading"
        >
          <h2 id="ga-investor-alert-heading" className="ga-investor-heading text-center">
            Attention Investors
          </h2>
          <ul className="ga-alert-list">
            <li>Stock brokers can accept securities as margin from clients only by way of pledge in the depository system w.e.f. September 1, 2020.</li>
            <li>Update your mobile number and email ID with your stock broker or depository participant and receive OTP directly from the depository on your email or mobile number to create a pledge.</li>
            <li>Pay 20% upfront margin of the transaction value to trade in the cash market segment.</li>
            <li>Refer to exchange FAQs issued via circulars NSE/INSP/45191 (July 31, 2020) and NSE/INSP/45534 (August 31, 2020) and other guidelines issued from time to time.</li>
            <li>Check your securities, mutual funds, and bonds in the consolidated account statement issued by NSDL/CDSL every month.</li>
            <li>Voluntary freezing or blocking of online trading account access is allowed as per exchange circular NSE/INSP/61529.</li>
            <li>
              Admission Letter:&nbsp;
              <a
                href="https://jbvshares.com/doc/ADMISSION%20LETTER-JBV%20SHARE%20BROKER%20AND%20FINTECH%20PRIVATE%20LIMITED.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="ga-link-inline"
              >
                View document
              </a>
              &nbsp;| Email:&nbsp;
              <a href="mailto:info.jbvcm@gmail.com" className="ga-link-inline">
                info.jbvcm@gmail.com
              </a>
            </li>
          </ul>
        </section>

        <hr className="ga-divider-line my-4" />

        <p className="ga-risk-note text-center mt-3 mb-3">
          Mutual fund investments are subject to market risks. Read all scheme related documents carefully. Past performance does not guarantee future results. Tax treatment may change and depends on individual circumstances.
        </p>

        <p className="text-center ga-copy m-0">
          &copy; {year} {org.legalName}
        </p>
      </div>

      <style>{`
        .ga-footer{ background:#F2F8FC; }
        .ga-logo{ width:150px; height:37px; object-fit:contain; transform:rotate(0deg); opacity:1; }
        .ga-text{ color:#044B73; font:500 16px/1 Montserrat,sans-serif; }
        .ga-cin{ color:#044B73; font:600 16px "Plus Jakarta Sans",sans-serif; }
        .ga-links-grid{
          display:grid;
          gap:1.75rem;
          grid-template-columns:repeat(auto-fit, minmax(170px, 1fr));
          align-items:start;
        }
        .ga-links-col{
          display:flex;
          flex-direction:column;
          gap:0.75rem;
        }
        .ga-links-heading{
          margin:0;
          font:600 14px "Plus Jakarta Sans",sans-serif;
          letter-spacing:.18em;
          text-transform:uppercase;
          color:#156941;
        }
        .ga-links-list{
          list-style:none;
          margin:0;
          padding:0;
          display:flex;
          flex-direction:column;
          gap:.45rem;
        }
        .ga-links-item{ margin:0; }
        .ga-link{
          color:#044B73;
          text-decoration:none;
          display:inline-flex;
          align-items:center;
          gap:.4rem;
          font:500 15px "Plus Jakarta Sans",sans-serif;
        }
        .ga-link:hover{ text-decoration:underline; }
        .ga-link-inline{
          color:#044B73;
          font-weight:600;
          text-decoration:underline;
        }
        .ga-link-inline:hover{ color:#022d4a; }
        .ga-social{ transition:transform .2s ease; }
        .ga-social-link:hover .ga-social{ transform:translateY(-2px) scale(1.05); }
        .ga-reg-line{
          color:#156941;
          text-align:center;
          font:600 16px "Plus Jakarta Sans",sans-serif;
          letter-spacing:.12em;
        }
        .ga-reg-entry{
          display:inline-block;
          color:inherit;
          font-weight:600;
        }
        .ga-reg-separator{
          display:inline-block;
          margin:0 1rem;
          color:#156941;
          font-weight:600;
        }
        .ga-investor-alert{
          background:rgba(255,255,255,0.55);
          border:1px solid rgba(4,75,115,0.12);
          border-radius:18px;
          padding:1.75rem 1.5rem;
        }
        .ga-investor-heading{
          margin:0 0 1.2rem 0;
          font:600 18px "Plus Jakarta Sans",sans-serif;
          letter-spacing:.16em;
          text-transform:uppercase;
          color:#156941;
;
        }
        .ga-alert-list{
          margin:0;
          padding-left:1.35rem;
          display:grid;
          gap:.55rem;
          color:#044B73;
          font:500 15px "Plus Jakarta Sans",sans-serif;
        }
        .ga-copy{ color:#156941; font:400 16px "Plus Jakarta Sans",sans-serif; }
        .ga-risk-note{
          color:#044B73;
          font:500 14px/1.7 "Plus Jakarta Sans",sans-serif;
        }
        .ga-divider-line{ border:0; border-top:.5px solid #156941; opacity:.8; }

        /* MOBILE: render link groups inline for better space use */
        @media (max-width: 576px){
          .ga-links-grid{
            display:flex;
            flex-direction:column;
            gap:1.25rem;
            text-align:center;
          }
          .ga-links-col{
            align-items:center;
          }
          .ga-links-heading{
            letter-spacing:.16em;
          }
          .ga-links-list{
            flex-direction:row;
            flex-wrap:wrap;
            justify-content:center;
            gap:.35rem;
          }
          .ga-links-item{
            display:inline-flex;
            align-items:center;
            position:relative;
            padding:0 .6rem;
          }
          .ga-links-item::after{
            content:\"\";
            display:block;
            width:1px;
            height:18px;
            background:#156941;
            opacity:.55;
            margin-left:.6rem;
          }
          .ga-links-item:last-child::after{
            display:none;
          }
          .ga-investor-alert{
            padding:1.25rem 1rem;
            text-align:left;
          }
          .ga-investor-heading{
            font-size:16px;
            letter-spacing:.12em;
          }
          .ga-alert-list{
            padding-left:1rem;
            font-size:14px;
            gap:.5rem;
          }
        }
      `}</style>
    </footer>
  );
};

const FooterLinks = ({ title, items = [] }) => (
  <section className="ga-links-col">
    {title ? <h3 className="ga-links-heading">{title}</h3> : null}
    <ul className="ga-links-list">
      {items.map(({ label, href, external }, i) => (
        <li key={i} className="ga-links-item">
          <a
            href={href}
            className="ga-link"
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  </section>
);

export default Footer;
