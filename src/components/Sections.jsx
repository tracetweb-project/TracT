import { motion } from "framer-motion";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../data";
export function Reveal({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: 24,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.12,
      }}
      transition={{
        duration: 0.55,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}) {
  return (
    <div className={`section-heading ${center ? "center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export function CTA({
  title = "Have a technology challenge?",
  description = "Tell us what you're trying to achieve. We'll help explore a practical way forward.",
  button = "Talk to our team",
}) {
  return (
    <section className="cta-band">
      <div className="cta-glow"></div>
      <div className="container cta-inner">
        <div>
          <span className="eyebrow">LET'S BUILD WHAT'S NEXT</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <Link to="/contact" className="button button-light">
          {button}
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}
export function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map((s, i) => {
        const Icon = s.icon;
        return (
          <Reveal key={s.title}>
            <article className={`service-card ${s.tone}`}>
              <div className="service-top">
                <span className="service-icon">
                  <Icon size={24} />
                </span>
                <span className="service-number">{s.number}</span>
              </div>
              <span className="eyebrow">{s.eyebrow}</span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <ul>
                {s.points.slice(0, 3).map((x) => (
                  <li key={x}>
                    <Check size={15} />
                    {x}
                  </li>
                ))}
              </ul>
              <Link to={s.path} className="text-link">
                Explore service <ArrowUpRight size={16} />
              </Link>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
export function FeatureStrip() {
  return (
    <div className="feature-strip">
      <div>
        <Sparkles />
        <span>Business-first thinking</span>
      </div>
      <div>
        <Check />
        <span>Practical engineering</span>
      </div>
      <div>
        <ArrowUpRight />
        <span>Built for what’s next</span>
      </div>
    </div>
  );
}
