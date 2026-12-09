import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Send,
  CheckCircle2,
} from "lucide-react";
import { PageHero } from "./Shared";
export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    country: "",
    interest: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const update = (e) =>
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  const submit = (e) => {
    e.preventDefault();
    setError("");
    const subject = encodeURIComponent(`Website enquiry: ${form.interest}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\\nCompany: ${form.company}\\nEmail: ${form.email}\\nPhone: ${form.phone}\\nCountry: ${form.country}\\nInterest: ${form.interest}\\n\\nRequirements:\\n${form.message}`,
    );
    window.location.href = `mailto:info@tracet.net?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return (
    <>
      <PageHero
        visual="contact"
        eyebrow="CONTACT TRACE"
        title="Let's talk about your next technology challenge."
        desc="Have a project in mind or just starting to explore an opportunity? We'd be glad to hear from you."
      />
      <section className="section contact-section">
        <div className="container contact-layout">
          <div className="contact-info">
            <span className="eyebrow">START A CONVERSATION</span>
            <h2>Tell us what you're looking to achieve.</h2>
            <p>
              Share a little about your requirements. We'll help you explore a
              practical next step.
            </p>
            <div className="contact-method">
              <span>
                <Mail />
              </span>
              <div>
                <small>EMAIL</small>
                <b>info@tracet.net</b>
                <em>Replace with your verified official email if different.</em>
              </div>
            </div>
            <div className="contact-method">
              <span>
                <MapPin />
              </span>
              <div>
                <small>MARKETS</small>
                <b>India & international</b>
              </div>
            </div>
            <div className="contact-note">
              Your information should only be used to respond to your enquiry.
              Add the approved privacy policy before launch.
            </div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <div className="form-heading">
              <h3>Send us an enquiry</h3>
              <p>Fields marked * are required.</p>
            </div>
            <div className="form-grid">
              <label>
                Your name *
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="Full name"
                />
              </label>
              <label>
                Company *
                <input
                  required
                  name="company"
                  value={form.company}
                  onChange={update}
                  placeholder="Company name"
                />
              </label>
              <label>
                Business email *
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={update}
                  placeholder="you@company.com"
                />
              </label>
              <label>
                Phone
                <input
                  name="phone"
                  value={form.phone}
                  onChange={update}
                  placeholder="+91 ..."
                />
              </label>
              <label>
                Country
                <input
                  name="country"
                  value={form.country}
                  onChange={update}
                  placeholder="Country"
                />
              </label>
              <label>
                Area of interest *
                <select
                  required
                  name="interest"
                  value={form.interest}
                  onChange={update}
                >
                  <option value="">Select an area</option>
                  {[
                    "AI Solutions",
                    "Performance Engineering",
                    "Software Engineering",
                    "Products",
                    "Partnership",
                    "Other",
                  ].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label className="full-field">
                Tell us about your requirements *
                <textarea
                  required
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={update}
                  placeholder="A short description of your challenge or project..."
                />
              </label>
            </div>
            <button
              className="button button-primary submit-button"
              type="submit"
            >
              Send enquiry <Send size={16} />
            </button>
            <p className="form-footnote">
              This starter form opens your email application. Connect it to your
              backend or CRM before production launch.
            </p>
            {sent && (
              <p className="success-message">
                <CheckCircle2 size={16} /> Your email application should open
                with the enquiry details.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
