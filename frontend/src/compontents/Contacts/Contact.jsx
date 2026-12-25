
import { useState } from "react";
import {
  Mail,
  Code2,
  BriefcaseBusiness,
  MapPin,
  Send,
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";

import "./Contact.css";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit contact form to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(
        "http://localhost:5000/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send message.");
      }

      setStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      // Clear form after successful submission
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("dumresujan12@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:dumresujan12@gmail.com";
    }
  };

  return (
    <section className="contact-section" id="contacts">
      <div className="contact-container">

        {/* Section Heading */}
        <div className="contact-heading">
          <span className="section-tag">GET IN TOUCH</span>

          <h2>
            Let's Work <span>Together</span>
          </h2>

          <p>
            Have a project idea, opportunity, or just want to connect?
            Feel free to send me a message.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="contact-content">

          {/* Left: Contact Form */}
          <div className="contact-form-card">
            <h3>Send a Direct Message</h3>

            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">FULL NAME *</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="e.g. John Smith"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">EMAIL ADDRESS *</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="e.g. john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">SUBJECT / AREA OF INTEREST</label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  placeholder="e.g. Project Inquiry"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">
                  PROJECT OVERVIEW & MESSAGE *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project, opportunity, or idea..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Submission Status */}
              {status.message && (
                <p
                  className={`form-status ${status.type}`}
                  role="status"
                  aria-live="polite"
                >
                  {status.message}
                </p>
              )}

              <button
                type="submit"
                className="contact-submit"
                disabled={loading}
              >
                <Send size={18} />
                {loading ? "SENDING..." : "SEND MESSAGE NOW"}
              </button>

            </form>
          </div>

          {/* Right: Contact Information */}
          <div className="contact-sidebar">

            <div className="contact-details-card">
              <h3>Contact Details</h3>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <Mail size={21} />
                </div>

                <div className="contact-detail-text">
                  <span>EMAIL ME</span>
                  <a href="mailto:dumresujan12@gmail.com">
                    dumresujan12@gmail.com
                  </a>
                </div>

                <button
                  className="copy-email"
                  onClick={copyEmail}
                  type="button"
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                </button>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <BriefcaseBusiness size={21} />
                </div>

                <div className="contact-detail-text">
                  <span>LINKEDIN</span>
                  <a
                    href="https://linkedin.com/in/dumresujan/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Connect with me
                  </a>
                </div>

                <a
                  className="contact-detail-arrow"
                  href="https://linkedin.com/in/dumresujan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open LinkedIn"
                >
                  <ArrowUpRight size={18} />
                </a>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <MapPin size={21} />
                </div>

                <div className="contact-detail-text">
                  <span>LOCATION</span>
                  <h4>Satdobato, Lalitpur, Nepal</h4>
                </div>
              </div>

              <div className="contact-divider"></div>

              <div className="contact-social">
                <span>DEVELOPER & SOCIAL CHANNELS</span>

                <a
                  href="https://github.com/sujandumre"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <Code2 size={21} />
                </a>
              </div>
            </div>

            {/* Availability Card */}
            <div className="availability-card">
              <h4>
                <span className="availability-dot"></span>
                OPEN TO Software Engineer OPPORTUNITIES
              </h4>

              <p>
                Interested in Software Engineer roles,
                internships, freelance projects, and collaborations.
                Let's connect and build something meaningful.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
