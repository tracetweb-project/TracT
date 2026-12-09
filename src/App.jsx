import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import ServicePage from "./pages/ServicePage";
import { Products, Industries, CaseStudies, About } from "./pages/GeneralPages";
import Contact from "./pages/Contact";
import { LegalPage } from "./pages/GeneralPages";
import Seo from "./components/Seo";
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
function NotFound() {
  return (
    <section className="simple-hero">
      <div className="container">
        <span className="eyebrow">404 · PAGE NOT FOUND</span>
        <h1>That page isn't here.</h1>
        <p>Let's get you back to somewhere useful.</p>
        <a className="button button-primary" href="/">
          Back to home
        </a>
      </div>
    </section>
  );
}
export default function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Seo />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/ai-solutions"
          element={<ServicePage path="/ai-solutions" />}
        />
        <Route
          path="/performance-engineering"
          element={<ServicePage path="/performance-engineering" />}
        />
        <Route
          path="/engineering"
          element={<ServicePage path="/engineering" />}
        />
        <Route path="/products" element={<Products />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<LegalPage type="privacy" />} />
        <Route path="/terms" element={<LegalPage type="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
