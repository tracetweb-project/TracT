import { Mail } from "lucide-react";

export function PageHero({ eyebrow, title, desc, visual = "contact" }) {
  return (
    <section
      className={`simple-hero tech-page-hero tech-page-hero-${visual}`}
    >
      <div className="container page-hero-container">
        <div className="page-hero-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{desc}</p>
        </div>
        <div
          className={`page-hero-scene scene-${visual}`}
          aria-hidden="true"
        >
          <div className="scene-orbit scene-orbit-one"></div>
          <div className="scene-orbit scene-orbit-two"></div>
          <div className="scene-panel contact-scene-panel">
            <div className="contact-scene-icon">
              <Mail size={30} strokeWidth={1.5} />
            </div>
            <span>CONTACT INTERFACE</span>
            <div className="contact-scene-wave">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <b>OPEN · CONNECT · BUILD</b>
          </div>
          <span className="scene-signal scene-signal-one"></span>
          <span className="scene-signal scene-signal-two"></span>
          <span className="scene-caption">DISCUSS · DESIGN · DELIVER</span>
        </div>
      </div>
    </section>
  );
}
