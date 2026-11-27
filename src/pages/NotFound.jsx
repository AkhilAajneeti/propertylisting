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

      <div className="notfound-wrap">
        <h1 className="notfound-code">404</h1>

        <h2 className="notfound-title mainFont">Page not found</h2>

        <p className="notfound-text">
          The page you are looking for may have been moved, renamed, or is no
          longer available.
        </p>

        <div className="notfound-actions">
          <Link to="/" className="notfound-btn">
            Back to Home
          </Link>

          <Link to="/projects" className="notfound-btn notfound-btn-alt">
            View Projects
          </Link>
        </div>
      </div>
    </>
  );
};

export default NotFound;
