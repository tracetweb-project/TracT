import {
  ArrowUpRight,
  ArrowRight,
  MoveUpRight,
  ShieldCheck,
  Zap,
  Boxes,
  CircleCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { services, industries, principles } from "../data";
import { CTA,
  FeatureStrip,
  Reveal,
  SectionHeading,
  ServiceCards,
} from "../components/Sections";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid" aria-hidden="true">
          <span className="grid-beam grid-beam-one"></span>
          <span className="grid-beam grid-beam-two"></span>
          <span className="grid-node grid-node-one"></span>
          <span className="grid-node grid-node-two"></span>
          <span className="grid-node grid-node-three"></span>
        </div>
        <div className="container hero-layout">
          <div className="hero-copy">
            <motion.div
              className="hero-pill"
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
            >
              <span className="pulse"></span> AI · PERFORMANCE · ENGINEERING
            </motion.div>
            <motion.h1
              initial={{
                opacity: 0,
                y: 22,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.08,
              }}
            >
              Technology that moves <em>your business</em> forward.
            </motion.h1>
            <motion.p
              initial={{
                opacity: 0,
                y: 18,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.18,
              }}
            >
              We turn complex technology challenges into practical solutions —
              helping businesses work smarter, perform better and grow with
              confidence.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.3,
              }}
            >
              <Link to="/contact" className="button button-primary">
                Talk to our team <ArrowUpRight size={17} />
              </Link>
              <Link to="/#services" className="button button-outline">
                Explore solutions <ArrowRight size={17} />
              </Link>
            </motion.div>
            <div className="hero-note">
              <div className="avatar-stack">
                <span>T</span>
                <span>AI</span>
                <span>↗</span>
              </div>
              <span>Engineering-led. Business-focused.</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>
            <div className="visual-core">
              <div className="core-mark">
                T<span>.</span>
              </div>
              <span>
                TRACE
                <br />
                TECHNOLOGIES
              </span>
            </div>
            <div className="float-card float-ai">
              <span className="float-icon purple">✳</span>
              <div>
                <b>AI Solutions</b>
                <small>Intelligence that works</small>
              </div>
              <span className="float-dot"></span>
            </div>
            <div className="float-card float-performance">
              <span className="float-icon aqua">⌁</span>
              <div>
                <b>Performance</b>
                <small>Built to perform</small>
              </div>
              <span className="float-dot"></span>
            </div>
            <div className="float-card float-code">
              <span className="float-icon blue">{"</>"}</span>
              <div>
                <b>Engineering</b>
                <small>Made around you</small>
              </div>
              <span className="float-dot"></span>
            </div>
            <div className="visual-caption">
              IDEAS INTO IMPACT <span>↗</span>
            </div>
          </div>
        </div>
      </section>
      <div className="container">
        <FeatureStrip />
      </div>
      <section className="section section-services" id="services">
        <div className="container">
          <SectionHeading
            eyebrow="WHAT WE DO"
            title="Three capabilities. One technology partner."
            description="From intelligent automation to application performance and custom software, we help you make technology work harder for your business."
          />
          <ServiceCards />
        </div>
      </section>
      <section className="section section-challenges">
        <div className="container split-layout">
          <Reveal>
            <span className="eyebrow">THE RIGHT STARTING POINT</span>
            <h2>
              Technology should solve problems. <em>Not create more.</em>
            </h2>
            <p className="lead">
              As businesses grow, systems and processes need to keep up. We help
              identify the friction and engineer a clearer path forward.
            </p>
            <Link to="/contact" className="text-link">
              Tell us what you're solving <ArrowUpRight size={16} />
            </Link>
          </Reveal>
          <Reveal>
            <div className="challenge-panel">
              <div className="panel-label">COMMON BUSINESS CHALLENGES</div>
              {[
                "Manual work slowing teams down",
                "Applications struggling under demand",
                "Disconnected tools and information",
                "Legacy software holding back progress",
              ].map((x, i) => (
                <div className="challenge-row" key={x}>
                  <span>0{i + 1}</span>
                  <p>{x}</p>
                  <ArrowUpRight size={17} />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="INDUSTRIES WE SUPPORT"
            title="Built around the way your business works."
            description="We bring practical technology thinking to the challenges that businesses face across sectors."
            center
          />
          <div className="industry-grid">
            {industries.map((x, i) => {
              const I = x.icon;
              return (
                <Reveal key={x.title}>
                  <article className="industry-card">
                    <span className="industry-icon">
                      <I size={22} />
                    </span>
                    <h3>{x.title}</h3>
                    <p>{x.desc}</p>
                    <ArrowUpRight className="industry-arrow" size={18} />
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section section-why">
        <div className="container">
          <SectionHeading
            eyebrow="WHY TRACE TECHNOLOGIES"
            title="Good technology starts with good thinking."
            description="We believe the best solutions come from understanding the context, choosing carefully and engineering with purpose."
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
      <section className="product-feature">
        <div className="container product-layout">
          <Reveal>
            <div className="product-art">
              <div className="product-window">
                <div className="window-bar">
                  <i />
                  <i />
                  <i />
                  <span>LOADTRACER / PERFORMANCE</span>
                </div>
                <div className="window-content">
                  <div className="window-sidebar"></div>
                  <div className="window-main">
                    <div className="chart-title">Performance overview</div>
                    <div className="chart-metrics">
                      <b>
                        Response time<small>Live test metric</small>
                      </b>
                      <b>
                        Virtual users<small>Workload profile</small>
                      </b>
                    </div>
                    <div className="chart-lines">
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <svg viewBox="0 0 360 100" preserveAspectRatio="none">
                        <path
                          d="M0 76 C30 70 35 32 70 48 S120 76 150 42 S205 25 235 40 S290 68 320 20 S345 28 360 8"
                          fill="none"
                          stroke="#24c5d7"
                          strokeWidth="3"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div className="product-orb"></div>
            </div>
          </Reveal>
          <Reveal>
            <span className="eyebrow">A TRACE TECHNOLOGIES PRODUCT</span>
            <h2>
              Meet <em>LoadTracer.</em>
            </h2>
            <p className="lead">
              Performance testing for web applications. Explore a purpose-built
              product from the Trace Technologies ecosystem.
            </p>
            <ul className="check-list">
              <li>
                <CircleCheck />
                Evaluate application behaviour under load
              </li>
              <li>
                <CircleCheck />
                Explore performance and scalability
              </li>
              <li>
                <CircleCheck />
                Understand potential bottlenecks
              </li>
            </ul>
            <a
              href="https://loadtracer.com"
              target="_blank"
              rel="noreferrer"
              className="button button-primary"
            >
              Explore LoadTracer <ArrowUpRight size={17} />
            </a>
            <p className="micro-note">
              Product capabilities and availability should be confirmed on the
              official product website.
            </p>
          </Reveal>
        </div>
      </section>
      <CTA
        title="Your next technology improvement starts here."
        description="Share your challenge with us. Let's explore the right approach together."
        button="Start a conversation"
      />
    </>
  );
}
