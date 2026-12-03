import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/seo/SEO";

// Catch-all for URLs that match no route. Without this the router rendered
// nothing, so a mistyped or retired link showed the navbar and footer with a
// blank gap between them - and search engines were served a 200 with no
// content (a soft 404). noindex keeps those URLs out of the index.
//
// The artwork is drawn here rather than loaded: CSS and one inline SVG, in
// the site's own red/black and gold. Nothing to download, nothing to cache,
// and it cannot end up in a visible box the way a photograph did.
const NotFound = () => {
  return (
    <>
      <SEO
        title="Page Not Found | Jenika Ventures Private Limited"
        description="The page you are looking for could not be found."
        noindex
      />

      <section className="nf-wrap">
        {/* Slow gold motes drifting upward. Decorative only. */}
        <span className="nf-mote nf-mote--1" aria-hidden="true" />
        <span className="nf-mote nf-mote--2" aria-hidden="true" />
        <span className="nf-mote nf-mote--3" aria-hidden="true" />
        <span className="nf-mote nf-mote--4" aria-hidden="true" />
        <span className="nf-mote nf-mote--5" aria-hidden="true" />

        <div className="nf-inner">
          {/* The digits are decoration; the heading below carries the
              meaning. "Error 404" is read out for screen readers only. */}
          <p className="nf-sr">Error 404</p>

          <div className="nf-code" aria-hidden="true">
            <span className="nf-digit nf-digit--left">4</span>

            <span className="nf-lock">
              <span className="nf-lock__ring" />
              <span className="nf-lock__face">
                <svg
                  className="nf-keyhole"
                  viewBox="0 0 48 68"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="24" cy="22" r="13" fill="url(#nfKeyGrad)" />
                  <path
                    d="M17.5 33h13l5.5 26a3 3 0 0 1-3 3.6H15a3 3 0 0 1-3-3.6L17.5 33Z"
                    fill="url(#nfKeyGrad)"
                  />
                  <defs>
                    <linearGradient
                      id="nfKeyGrad"
                      x1="4"
                      y1="4"
                      x2="44"
                      y2="64"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#c80a17" />
                      <stop offset="1" stopColor="#1a1a1a" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </span>

            <span className="nf-digit nf-digit--right">4</span>
          </div>

          <h1 className="nf-title mainFont">This door doesn&rsquo;t open</h1>

          <p className="nf-text">
            The link may be mistyped, or the page has been moved or retired.
            Let us show you somewhere worth looking instead.
          </p>

          <div className="nf-actions">
            <Link to="/" className="nf-btn">
              Back to Home
            </Link>

            <Link to="/projects" className="nf-btn nf-btn--gold">
              Browse Projects
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
