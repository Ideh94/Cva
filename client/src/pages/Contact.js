import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { FiArrowUpRight, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import API_BASE_URL from "../api/config";
import { COMPANY_INFO } from "../data/cvaData";
import "./Contact.css";

function Contact() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    const params = new URLSearchParams(location.search);
    const presetSubject = params.get("subject");
    if (presetSubject) {
      setFormData((prev) => ({
        ...prev,
        subject: presetSubject
      }));
    }
  }, [location.search]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitted(false);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.name.trim() || !emailRegex.test(formData.email.trim()) || !formData.message.trim()) {
      setError("Please provide your name, a valid email address, and your project message.");
      return;
    }

    setSubmitting(true);
    try {
      await axios.post(`${API_BASE_URL}/api/contact`, formData);
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      const serverMsg =
        err.response && err.response.data && err.response.data.error
          ? err.response.data.error
          : `Unable to send via form right now. Please email us directly at ${COMPANY_INFO.email}.`;
      setError(serverMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <section className="page-header-band">
        <div className="cva-container">
          <span className="section-kicker">Project &amp; Corporate Enquiries</span>
          <h1>Contact CVA Group</h1>
          <p>
            Discuss agribusiness project development, production systems advisory,
            value-chain partnerships, or enterprise support with our Port Harcourt team.
          </p>
        </div>
      </section>

      <section className="section-block section-surface-white">
        <div className="cva-container">
          <div className="cva-contact-layout">
            {/* Official Corporate Contact Details */}
            <aside className="cva-contact-info" aria-label="Official corporate contact details">
              <span className="section-kicker">Corporate Office</span>
              <h2>Direct Channels</h2>
              <p className="cva-contact-intro">
                {COMPANY_INFO.operatingCompany} ({COMPANY_INFO.rcNumber}) serves
                agribusiness promoters, agricultural operators, and partners across
                Nigeria and wider African markets.
              </p>

              <div className="cva-contact-blocks">
                <div className="cva-contact-block">
                  <h3>Office Address</h3>
                  <p>{COMPANY_INFO.address}</p>
                </div>

                <div className="cva-contact-block">
                  <h3>Email</h3>
                  <p>
                    <a href={`mailto:${COMPANY_INFO.email}`}>
                      {COMPANY_INFO.email}
                    </a>
                  </p>
                </div>

                <div className="cva-contact-block">
                  <h3>Telephone</h3>
                  <p>
                    {COMPANY_INFO.phones.map((phone, idx) => (
                      <React.Fragment key={phone}>
                        {idx > 0 && <br />}
                        <a href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</a>
                      </React.Fragment>
                    ))}
                  </p>
                </div>

                <div className="cva-contact-block">
                  <h3>Website</h3>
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
            </aside>

            {/* Enquiry Form */}
            <div className="cva-contact-form-card">
              <h2>Send an Enquiry</h2>
              <p className="cva-form-subtitle">
                Provide brief details about your agricultural project or advisory need
                and our team will respond promptly.
              </p>

              {submitted && (
                <div className="cva-form-alert is-success" role="status">
                  <FiCheckCircle aria-hidden="true" />
                  <span>
                    <strong>Message Sent:</strong> Thank you for contacting CVA Group.
                    Our team has received your enquiry.
                  </span>
                </div>
              )}

              {error && (
                <div className="cva-form-alert is-error" role="alert">
                  <FiAlertCircle aria-hidden="true" />
                  <span>
                    <strong>Submission Notice:</strong> {error}
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="cva-contact-form" noValidate>
                <div className="cva-field-group">
                  <label htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="cva-field-group">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@organization.com"
                    required
                  />
                </div>

                <div className="cva-field-group">
                  <label htmlFor="contact-subject">Area of Enquiry</label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Select a service or topic
                    </option>
                    <option value="Agribusiness Development">
                      Agribusiness Development
                    </option>
                    <option value="Agricultural Project Development">
                      Agricultural Project Development
                    </option>
                    <option value="Production Systems & Farm Operations Support">
                      Production Systems &amp; Farm Operations Support
                    </option>
                    <option value="Value Addition & Market Access">
                      Value Addition &amp; Market Access
                    </option>
                    <option value="Business Advisory & Enterprise Support">
                      Business Advisory &amp; Enterprise Support
                    </option>
                    <option value="CVA Academy Training & Programmes">
                      CVA Academy Training &amp; Programmes
                    </option>
                    <option value="Partnership & General Enquiry">
                      Partnership &amp; General Enquiry
                    </option>
                  </select>
                </div>

                <div className="cva-field-group">
                  <label htmlFor="contact-message">Project or Enquiry Details</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your project scope, location, or enquiry..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary-cva cva-submit-btn"
                  disabled={submitting}
                >
                  <span>{submitting ? "Sending Enquiry..." : "Submit Enquiry"}</span>
                  <span className="btn-circle-arrow" aria-hidden="true">
                    <FiArrowUpRight />
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
