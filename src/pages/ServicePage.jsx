import {
  ArrowUpRight,
  Activity,
  BrainCircuit,
  Check,
  Code2,
  Compass,
  DraftingCompass,
  Rocket,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal, SectionHeading, CTA } from "../components/Sections";
import { services, aiCapabilities } from "../data";
const details = {
  "/ai-solutions": {
    eyebrow: "AI SOLUTIONS",
    title: "Make AI work for your business.",
    desc: "Identify where AI can make a meaningful difference — then turn those opportunities into practical solutions.",
    tag: "INTELLIGENCE THAT WORKS",
    visual: "ai",
    items: aiCapabilities,
    process: ["Discover", "Design", "Develop", "Deploy", "Improve"],
    extra: "Responsible AI, designed around your business",
    extraDesc:
      "We consider data privacy, security, accuracy and human oversight when shaping AI solutions. Implementation should reflect appropriate access controls and business governance.",
  },
  "/performance-engineering": {
    eyebrow: "PERFORMANCE ENGINEERING",
    title: "Performance is not optional.",
    desc: "Understand, test and improve application performance so your systems are better prepared for real-world workloads and future growth.",
    tag: "BUILT TO PERFORM",
    visual: "performance",
    items: [
      {
        icon: Compass,
        title: "Performance assessment",
        desc: "Establish a baseline and identify potential weaknesses in application behaviour.",
      },
      {
        icon: Rocket,
        title: "Load & stress testing",
        desc: "Evaluate application behaviour under expected and beyond-normal workloads.",
      },
      {
        icon: DraftingCompass,
        title: "Bottleneck analysis",
        desc: "Investigate application, database, infrastructure and integration constraints.",
      },
      {
        icon: RefreshCw,
        title: "Scalability & optimization",
        desc: "Identify improvements to responsiveness, resource use and system scalability.",
      },
    ],
    process: ["Assess", "Test", "Analyze", "Optimize", "Validate"],
    extra: "Featured product: LoadTracer",
    extraDesc:
      "LoadTracer is a web application performance and load testing product in the Trace Technologies ecosystem. Visit its dedicated website for current capabilities and availability.",
  },
  "/engineering": {
    eyebrow: "SOFTWARE ENGINEERING",
    title: "Engineering solutions built around your business.",
    desc: "Design, develop and evolve software that supports your business objectives and adapts as your needs change.",
    tag: "ENGINEERED AROUND YOU",
    visual: "engineering",
    items: [
      {
        icon: DraftingCompass,
        title: "Custom software",
        desc: "Business applications designed around your operational requirements.",
      },
      {
        icon: RefreshCw,
        title: "Application modernization",
        desc: "Improve existing applications and make systems easier to maintain and evolve.",
      },
      {
        icon: Compass,
        title: "System & API integration",
        desc: "Connect applications and systems to improve information flow.",
      },
      {
        icon: ShieldCheck,
        title: "Quality engineering",
        desc: "Strengthen software quality through structured testing and validation.",
      },
    ],
    process: ["Understand", "Design", "Develop", "Validate", "Support"],
    extra: "An engineering approach that starts with listening",
    extraDesc:
      "We emphasize clear requirements, appropriate architecture, maintainable code, systematic testing and continuous improvement.",
  },
};
export default function ServicePage({ path }) {
  const d = details[path];
  return (
    <>
      <section className="inner-hero">
        <div className="container inner-hero-grid">
          <div>
            <span className="eyebrow">{d.eyebrow}</span>
            <h1>{d.title}</h1>
            <p>{d.desc}</p>
            <Link to="/contact" className="button button-primary">
              Discuss your requirements <ArrowUpRight size={17} />
            </Link>
          </div>
          <div
            className={`inner-hero-art hero-art-${d.visual}`}
            aria-hidden="true"
          >
            <div className="art-ring"></div>
            {d.visual === "ai" && (
              <div className="art-card ai-visual-card">
                <span>AI WORKFLOW</span>
                <div className="ai-visual-core">
                  <BrainCircuit size={42} strokeWidth={1.4} />
                  <i className="ai-node ai-node-one" />
                  <i className="ai-node ai-node-two" />
                  <i className="ai-node ai-node-three" />
                  <i className="ai-node ai-node-four" />
                </div>
                <b>Data into insight</b>
              </div>
            )}
            {d.visual === "performance" && (
              <div className="art-card performance-visual-card">
                <span>PERFORMANCE MONITOR</span>
                <div className="performance-visual-chart">
                  <Activity size={27} strokeWidth={1.5} />
                  <div className="art-bars">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
                <b>Load · Response · Scale</b>
              </div>
            )}
            {d.visual === "engineering" && (
              <div className="art-card engineering-visual-card">
                <div className="engineering-visual-heading">
                  <span>DELIVERY PIPELINE</span>
                  <Code2 size={20} strokeWidth={1.6} />
                </div>
                <div className="engineering-code-lines">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <b>Design · Build · Test</b>
              </div>
            )}
            <div className="art-chip chip-one">01 / {d.process[0]}</div>
            <div className="art-chip chip-two">02 / {d.process[1]}</div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="WHAT WE CAN DO"
            title="Capabilities shaped around real needs."
            description="The right combination of capabilities depends on your goals, systems and operating environment."
          />
          <div className="capability-grid">
            {d.items.map((x, i) => {
              const I = x.icon;
              return (
                <Reveal key={x.title}>
                  <article className="capability-card">
                    <span className="capability-icon">
                      <I />
                    </span>
                    <span className="service-number">0{i + 1}</span>
                    <h3>{x.title}</h3>
                    <p>{x.desc}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section process-section">
        <div className="container">
          <SectionHeading
            eyebrow="HOW WE WORK"
            title="A thoughtful path from challenge to solution."
            description="We work in clear stages, keeping business needs and technical decisions connected."
            center
          />
          <div className="process-grid">
            {d.process.map((x, i) => (
              <div className="process-step" key={x}>
                <span>0{i + 1}</span>
                <b>{x}</b>
                {i !== d.process.length - 1 && <i />}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container highlight-panel">
          <div>
            <span className="eyebrow">OUR APPROACH</span>
            <h2>{d.extra}</h2>
            <p>{d.extraDesc}</p>
            {path === "/performance-engineering" && (
              <a
                href="https://loadtracer.com"
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Visit LoadTracer <ArrowUpRight size={16} />
              </a>
            )}
          </div>
          <div className="highlight-symbol">
            <ShieldCheck size={76} />
          </div>
        </div>
      </section>
      <CTA
        title="Let's explore what's possible."
        description="Tell us about your goals and challenges. We'll help you consider a practical next step."
        button="Talk to Trace"
      />
    </>
  );
}
