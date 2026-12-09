import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const siteUrl = "https://tracet.net";

const pageMetadata = {
  "/": {
    title: "AI and Software Engineering Solutions | Trace Technologies",
    description:
      "Trace Technologies helps businesses move forward with practical AI and software engineering solutions, performance engineering and custom development.",
  },
  "/ai-solutions": {
    title: "AI Solutions for SMEs | Trace Technologies",
    description:
      "Explore practical AI solutions for SMEs, including knowledge assistants, document intelligence, workflow automation and AI integration.",
  },
  "/performance-engineering": {
    title: "Software Performance Engineering | Trace Technologies",
    description:
      "Assess, test and improve application performance with software performance engineering shaped around your workloads and business needs.",
  },
  "/engineering": {
    title: "Custom Software Development | Trace Technologies",
    description:
      "Build and modernize business software with custom software development, system integration and quality engineering from Trace Technologies.",
  },
  "/products": {
    title: "Software Products | Trace Technologies",
    description:
      "Discover software products from Trace Technologies, including LoadTracer for web application performance and load testing.",
  },
  "/industries": {
    title: "Technology Solutions for Businesses | Trace Technologies",
    description:
      "Explore practical technology solutions for businesses across manufacturing, finance, logistics, retail, healthcare and technology services.",
  },
  "/case-studies": {
    title: "Software Engineering Case Studies | Trace Technologies",
    description:
      "Explore software engineering case studies and product stories from Trace Technologies, with project details shared as they are verified.",
  },
  "/about": {
    title: "Trace Technologies | About Us",
    description:
      "Learn about Trace Technologies and our practical, engineering-led approach to AI, software performance and custom software development.",
  },
  "/contact": {
    title: "Contact Trace Technologies",
    description:
      "Contact Trace Technologies to discuss AI solutions, performance engineering, custom software development or a technology challenge.",
  },
  "/privacy": {
    title: "Privacy Policy | Trace Technologies",
    description:
      "Read the Trace Technologies website privacy policy and information about contacting us with privacy questions.",
  },
  "/terms": {
    title: "Terms of Use | Trace Technologies",
    description:
      "Read the terms of use for the Trace Technologies website.",
  },
};

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

export default function Seo() {
  const { pathname } = useLocation();
  const normalizedPath =
    pathname === "/" ? pathname : pathname.replace(/\/+$/, "");

  useEffect(() => {
    const metadata = pageMetadata[normalizedPath] || {
      title: "Page Not Found | Trace Technologies",
      description: "The requested page could not be found.",
    };
    const canonicalUrl = `${siteUrl}${normalizedPath}`;

    document.title = metadata.title;
    setMeta("name", "description", metadata.description);
    setMeta("property", "og:title", metadata.title);
    setMeta("property", "og:description", metadata.description);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:site_name", "Trace Technologies");
    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", metadata.title);
    setMeta("name", "twitter:description", metadata.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let structuredData = document.getElementById("trace-organization-schema");
    if (!structuredData) {
      structuredData = document.createElement("script");
      structuredData.id = "trace-organization-schema";
      structuredData.type = "application/ld+json";
      document.head.appendChild(structuredData);
    }
    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Trace Technologies",
      url: siteUrl,
      email: "info@tracet.net",
      description:
        "Technology company providing AI solutions, performance engineering and software engineering.",
    });

    if (!pageMetadata[normalizedPath]) {
      setMeta("name", "robots", "noindex,follow");
    } else {
      const robots = document.head.querySelector('meta[name="robots"]');
      if (robots) robots.remove();
    }
  }, [normalizedPath]);

  return null;
}
