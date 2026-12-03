import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/seo/SEO";

// Catch-all for URLs that match no route. Without this the router rendered
// nothing, so a mistyped or retired link showed the navbar and footer with a
// blank gap between them - and search engines were served a 200 with no
// content (a soft 404). noindex keeps those URLs out of the index.
const NotFound = () => {
  return (
    <>
      <SEO
        title="Page Not Found | Jenika Ventures Private Limited"
        description="The page you are looking for could not be found."
        noindex
      />

      <section className="nf-sky">
        {/* Drifting clouds behind the artwork. Pure CSS shapes, no extra
            requests, and aria-hidden so a screen reader skips them. */}
        <span className="nf-cloud nf-cloud--1" aria-hidden="true" />
        <span className="nf-cloud nf-cloud--2" aria-hidden="true" />
        <span className="nf-cloud nf-cloud--3" aria-hidden="true" />
        <span className="nf-cloud nf-cloud--4" aria-hidden="true" />

        <div className="nf-inner">
          <div className="nf-art-wrap">
            <img
              className="nf-art"
              src="/404.webp"
              alt="The number 404 formed out of clouds, with a paper plane flying past"
              width="1100"
              height="536"
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <h1 className="nf-title mainFont">This page drifted away</h1>

          <p className="nf-text">
            The link may be mistyped, or the page has been moved or retired.
            Let us point you somewhere useful instead.
          </p>

          <div className="nf-actions">
            <Link to="/" className="nf-btn">
              Back to Home
            </Link>

            <Link to="/projects" className="nf-btn nf-btn--ghost">
              Browse Projects
            </Link>
          </div>

          <div className="nf-links">
            <span className="nf-links__label">Or try:</span>
            <Link to="/whoweare">Who We Are</Link>
            <Link to="/career">Careers</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
