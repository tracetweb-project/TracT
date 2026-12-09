import { ArrowUpRight, ArrowRight, Check, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { industries, principles } from "../data";
import { CTA, Reveal, SectionHeading } from "../components/Sections";
function PageHeroVisual({ visual }) {
  return (
    <div className={`page-hero-scene scene-${visual}`} aria-hidden="true">
      <div className="scene-orbit scene-orbit-one"></div>
      <div className="scene-orbit scene-orbit-two"></div>
      {visual === "products" && (
        <div className="scene-panel product-scene-panel">
          <span>PRODUCT SYSTEMS</span>
          <div className="scene-product-chart">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <b>DESIGN · BUILD · EVOLVE</b>
        </div>
      )}
      {visual === "industries" && (
        <div className="scene-network">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      )}
      {visual === "cases" && (
        <div className="scene-panel case-scene-panel">
          <span>ENGINEERING OUTCOMES</span>
          <div className="scene-case-chart">
            <i />
            <i />
            <i />
            <i />
            <i />
            <svg viewBox="0 0 240 80">
              <path d="M4 62 C35 54 42 23 78 39 S126 59 154 27 S203 31 236 8" />
            </svg>
          </div>
          <b>CHALLENGE → SOLUTION</b>
        </div>
      )}
      {visual === "about" && (
        <div className="scene-globe">
          <div className="scene-globe-latitude"></div>
          <div className="scene-globe-longitude"></div>
          <div className="scene-globe-core">T<span>.</span></div>
        </div>
      )}
      <span className="scene-signal scene-signal-one"></span>
      <span className="scene-signal scene-signal-two"></span>
      <span className="scene-caption">
        {visual === "products" && "SOFTWARE · SYSTEMS"}
        {visual === "industries" && "CONNECTED · ADAPTABLE"}
        {visual === "cases" && "INSIGHT · IMPACT"}
        {visual === "about" && "ENGINEERING · PURPOSE"}
      </span>
    </div>
  );
}
function PageHero({ eyebrow, title, desc, visual }) {
  return (
    <section
      className={
        visual ? `simple-hero tech-page-hero tech-page-hero-${visual}` : "simple-hero"
      }
    >
      <div className="container page-hero-container">
        <div className="page-hero-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{desc}</p>
        </div>
        {visual && <PageHeroVisual visual={visual} />}
      </div>
    </section>
  );
}
export function Products() {
  return (
    <>
      <PageHero
        visual="products"
        eyebrow="OUR PRODUCTS"
        title="Software products built to solve real problems."
        desc="Purpose-built tools shaped by practical engineering experience."
      />
      <section className="section">
        <div className="container product-card-large">
          <div className="product-large-art">
            <div className="product-window">
              <div className="window-bar">
                <i />
                <i />
                <i />
                <span>LOADTRACER</span>
              </div>
              <div className="window-content">
                <div className="window-sidebar"></div>
                <div className="window-main">
                  <div className="chart-title">Test summary</div>
                  <div className="chart-metrics">
                    <b>
                      Load profile<small>Scenario overview</small>
                    </b>
                    <b>
                      Performance<small>Test insights</small>
                    </b>
                  </div>
                  <div className="chart-lines">
                    <span />
                    <span />
                    <span />
                    <svg viewBox="0 0 360 100">
                      <path
                        d="M0 72 Q45 20 90 54 T180 35 T270 60 T360 12"
                        fill="none"
                        stroke="#26c6d5"
                        strokeWidth="3"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="product-large-copy">
            <span className="eyebrow">FEATURED PRODUCT</span>
            <h2>LoadTracer</h2>
            <p>
              Make application performance measurable. LoadTracer is a web
              application performance and load testing product in the Trace
              Technologies ecosystem.
            </p>
            <ul className="check-list">
              <li>
                <Check />
                Evaluate application behaviour under workloads
              </li>
              <li>
                <Check />
                Explore performance and scalability
              </li>
              <li>
                <Check />
                Understand potential bottlenecks
              </li>
            </ul>
            <a
              className="button button-primary"
              href="https://loadtracer.com"
              target="_blank"
              rel="noreferrer"
            >
              Visit LoadTracer <ExternalLink size={16} />
            </a>
            <small className="micro-note">
              Confirm current product capabilities and availability on the
              official website.
            </small>
          </div>
        </div>
      </section>
      <CTA
        title="Have an idea for a software product?"
        description="Let's explore product development, engineering and partnership opportunities."
        button="Contact Trace"
      />
    </>
  );
}
export function Industries() {
  return (
    <>
      <PageHero
        visual="industries"
        eyebrow="INDUSTRIES"
        title="Technology for the way your business works."
        desc="Different sectors have different realities. We help businesses explore practical solutions for shared technology and operational challenges."
      />
      <section className="section">
        <div className="container industry-grid industry-grid-large">
          {industries.map((x, i) => {
            const I = x.icon;
            return (
              <Reveal key={x.title}>
                <article className="industry-card industry-card-large">
                  <span className="industry-icon">
                    <I size={24} />
                  </span>
                  <span className="service-number">0{i + 1}</span>
                  <h3>{x.title}</h3>
                  <p>{x.desc}</p>
                  <Link to="/contact" className="text-link">
                    Discuss your needs <ArrowUpRight size={15} />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
      <CTA
        title="Your industry. Your challenges. Practical technology."
        button="Discuss your requirements"
      />
    </>
  );
}
export function CaseStudies() {
  return (
    <>
      <PageHero
        visual="cases"
        eyebrow="CASE STUDIES"
        title="Real challenges. Thoughtful engineering."
        desc="We believe the best way to demonstrate capability is through actual work. This section will grow with verified projects and product stories."
      />
      <section className="section">
        <div className="container case-grid">
          <Reveal>
            <article className="case-card">
              <div className="case-visual case-visual-one">
                <div className="case-graphic">
                  <span>LOAD</span>
                  <b>01</b>
                  <i />
                </div>
              </div>
              <div className="case-content">
                <span className="eyebrow">
                  PRODUCT ENGINEERING · LOADTRACER
                </span>
                <h2>Building a web application performance testing tool.</h2>
                <p>
                  A product-development story exploring the challenge,
                  engineering approach and verified product capabilities behind
                  LoadTracer.
                </p>
                <span className="case-status">
                  Product story · Details to be verified
                </span>
              </div>
            </article>
          </Reveal>
          <Reveal>
            <article className="case-card">
              <div className="case-visual case-visual-two">
                <div className="case-graphic">
                  <span>ENGINEER</span>
                  <b>02</b>
                  <i />
                </div>
              </div>
              <div className="case-content">
                <span className="eyebrow">SOFTWARE ENGINEERING</span>
                <h2>Enterprise software and integration.</h2>
                <p>
                  Use this space for a genuine project covering the business
                  context, solution architecture, implementation and measurable
                  outcome.
                </p>
                <span className="case-status">
                  Awaiting approved project details
                </span>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
      <CTA
        title="Have a similar technology challenge?"
        button="Talk to Trace"
      />
    </>
  );
}
export function About() {
  return (
    <>
      <PageHero
        visual="about"
        eyebrow="ABOUT TRACE"
        title="Engineering experience. Practical innovation."
        desc="We believe technology creates value when it solves real business problems."
      />
      <section className="section">
        <div className="container split-layout about-layout">
          <Reveal>
            <span className="eyebrow">OUR STORY</span>
            <h2>Technology should move business forward.</h2>
            <p className="lead">
              Trace Technologies brings together software engineering
              experience, performance expertise and emerging AI capabilities to
              help businesses build better technology solutions.
            </p>
            <p>
              Our work and interests have evolved alongside the technology
              landscape — from software development and application performance
              to intelligent automation and AI-enabled solutions. We continue to
              focus on understanding challenges and choosing practical
              approaches.
            </p>
          </Reveal>
          <Reveal>
            <div className="about-visual">
              <div className="about-monogram">
                T<span>.</span>
              </div>
              <span>
                THOUGHTFUL ENGINEERING
                <br />
                PRACTICAL INNOVATION
              </span>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section section-why">
        <div className="container">
          <SectionHeading
            eyebrow="OUR PHILOSOPHY"
            title="The principles behind our work."
            center
          />
          <div className="principle-grid">
            {principles.map((x) => {
              const I = x.icon;
              return (
                <Reveal key={x.title}>
                  <div className="principle">
                    <I />
                    <h3>{x.title}</h3>
                    <p>{x.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <CTA
        title="Let's build something useful together."
        button="Contact Trace"
      />
    </>
  );
}
export function LegalPage({ type = "privacy" }) {
  const privacy = type === "privacy";
  return (
    <>
      <PageHero
        eyebrow="LEGAL INFORMATION"
        title={privacy ? "Privacy policy" : "Terms of use"}
        desc="This is a starter page. Replace this text with the company-approved legal document before publishing."
      />
      <section className="section">
        <div className="container legal-copy">
          <h2>
            {privacy ? "How enquiries are handled" : "Using this website"}
          </h2>
          <p>
            {privacy
              ? "Trace Technologies should explain what personal information is collected through the website, why it is collected, how it is used, how long it is retained and how visitors can contact the company about their information."
              : "This website provides general information about Trace Technologies and its services. The final terms should explain acceptable use, intellectual property, disclaimers, limitations and applicable law."}
          </p>
          <h3>
            {privacy
              ? "Information submitted through forms"
              : "Website content"}
          </h3>
          <p>
            {privacy
              ? "Contact form details should only be used for responding to enquiries and related business communication, subject to the company’s approved privacy practices."
              : "All company names, product descriptions, content and materials should be used in accordance with the company’s rights and permissions."}
          </p>
          <h3>Contact</h3>
          <p>
            For questions about this document, contact the company using its
            verified official contact details.
          </p>
          <p className="micro-note">
            Draft placeholder only — obtain appropriate legal review before
            publication.
          </p>
        </div>
      </section>
      <CTA title="Questions? Get in touch." button="Contact Trace" />
    </>
  );
}
