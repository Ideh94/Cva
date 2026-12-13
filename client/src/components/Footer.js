import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiFacebook, FiInstagram } from "react-icons/fi";
import LogoMark from "../assets/icons/cva-logo-mark.png";
import { COMPANY_INFO } from "../data/cvaData";
import "./Footer.css";

function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleGalleryClick = (e) => {
    e.preventDefault();
    if (location.pathname === "/") {
      const target = document.getElementById("gallery");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      navigate("/#gallery");
    }
  };

  return (
    <footer className="cva-footer">
      <div className="cva-container">
        <div className="cva-footer-grid">
          <div className="cva-footer-brand-col">
            <div className="cva-footer-brand-row">
              <img
                src={LogoMark}
                alt="CVA Group Logo"
                width="38"
                height="38"
                className="cva-footer-logo"
              />
              <div>
                <p className="cva-footer-brand-name">{COMPANY_INFO.name}</p>
                <p className="cva-footer-brand-descriptor">
                  {COMPANY_INFO.descriptor}
                </p>
              </div>
            </div>
            <p className="cva-footer-tagline">{COMPANY_INFO.tagline}</p>
            <p className="cva-footer-summary">
              Transforming agricultural opportunities into structured, commercially
              viable enterprises across Nigeria and wider African markets.
            </p>
            <p className="cva-footer-legal-id">
              Operating Company: {COMPANY_INFO.operatingCompany} · {COMPANY_INFO.rcNumber}
            </p>
            <div className="cva-footer-socials" aria-label="Social media channels">
              <a
                href={COMPANY_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="cva-footer-social-link"
                aria-label="CVA Group on Facebook"
                title="Facebook"
              >
                <FiFacebook aria-hidden="true" />
              </a>
              <a
                href={COMPANY_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="cva-footer-social-link"
                aria-label="CVA Group on Instagram"
                title="Instagram"
              >
                <FiInstagram aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="cva-footer-col">
            <h3 className="cva-footer-heading">Navigation</h3>
            <ul className="cva-footer-list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/academy">Academy</Link>
              </li>
              <li>
                <a href="/#gallery" onClick={handleGalleryClick}>
                  Gallery
                </a>
              </li>
              <li>
                <Link to="/news">News &amp; Insights</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div className="cva-footer-col">
            <h3 className="cva-footer-heading">Services</h3>
            <ul className="cva-footer-list">
              <li>
                <Link to="/services#agribusiness-development">
                  Agribusiness Development
                </Link>
              </li>
              <li>
                <Link to="/services#agricultural-project-development">
                  Agricultural Project Development
                </Link>
              </li>
              <li>
                <Link to="/services#production-systems">
                  Production Systems Support
                </Link>
              </li>
              <li>
                <Link to="/services#value-addition">
                  Value Addition &amp; Market Access
                </Link>
              </li>
              <li>
                <Link to="/services#business-advisory">
                  Business Advisory &amp; Support
                </Link>
              </li>
            </ul>
          </div>

          <div className="cva-footer-col">
            <h3 className="cva-footer-heading">Corporate Office</h3>
            <div className="cva-footer-contact-list">
              <p>{COMPANY_INFO.address}</p>
              <p>
                <a href={`mailto:${COMPANY_INFO.email}`}>
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p>
                {COMPANY_INFO.phones.map((phone, idx) => (
                  <React.Fragment key={phone}>
                    {idx > 0 && <br />}
                    <a href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</a>
                  </React.Fragment>
                ))}
              </p>
              <p>
                <a
                  href={COMPANY_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {COMPANY_INFO.website}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="cva-footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name} ·{" "}
            {COMPANY_INFO.operatingCompany} ({COMPANY_INFO.rcNumber}). All rights reserved.
          </p>
          <p className="cva-footer-credit">
            Designed by{" "}
            <a
              href="https://topfirstdigital.online"
              target="_blank"
              rel="noopener noreferrer"
              className="cva-footer-credit-link"
            >
              Topfirst Digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
