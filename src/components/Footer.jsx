import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { FaThreads } from "react-icons/fa6";
import ScrollToTop from "./ScrollToTop";
import { Link } from "react-router-dom";
import Chatbot from "./chatbot/Chatbot";
import SparkleIcon from "./chatbot/SparkleIcon";
import CallandWhatsapp from "./contactIcon/CallandWhatsapp";
export default function Footer() {
  const [open, setOpen] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [vibrate, setVibrate] = useState(false);
  const hintTimerRef = useRef(null);
  const restartHintTimer = () => {
    if (hintTimerRef.current) {
      clearTimeout(hintTimerRef.current);
    }

    hintTimerRef.current = setTimeout(() => {
      if (!open) {
        setShowHint((prev) => (prev ? prev : true));

        setVibrate(true);
        setTimeout(() => setVibrate(false), 800);
      }
    }, 4000);
  };
  // hide buttons for projects
  const location = useLocation();
  const hideButton =
    location.pathname.startsWith("/projects") ||
    location.pathname === "/doorstep-property-access" ||
    location.pathname === "/client-registration"||
    location.pathname === "/payment-status";
  useEffect(() => {
    if (!open) {
      restartHintTimer();
    }

    return () => {
      if (hintTimerRef.current) {
        clearTimeout(hintTimerRef.current);
      }
    };
  }, [open]);

  return (
    <footer className="mainfooter py-5" style={{ zIndex: "99!important" }}>
      <div className="container">
        <div className="row ">
          {/* Left Column */}
          <div className="col-lg-4 col-12 mb-4">
            {/* Logo */}
            {/* <h4 className="fw-bold mb-3">ANAROCK</h4> */}
            <img
              src="/Group-2.png"
              alt="Anarock"
              width="272"
              height="177"
              style={{ height: "100px", width: "auto" }}
              loading="lazy"
              decoding="async"
            />
            {/* <p className="mb-0 small fw-bold text-uppercase">Jenika Ventures</p> */}

            {/* Social Links */}
            <div className="d-flex gap-3 my-3">
              <a
                href="https://www.facebook.com/jenikaventures"
                className="text-light"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jenika Ventures on Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://x.com/JenikaVentures"
                className="text-light"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jenika Ventures on X"
              >
                <FaTwitter />
              </a>
              <a
                href="https://www.linkedin.com/company/71280221/"
                className="text-light"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jenika Ventures on LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://www.instagram.com/jenikaventures/"
                className="text-light"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jenika Ventures on Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.youtube.com/@jenikaventures"
                className="text-light"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jenika Ventures on YouTube"
              >
                <FaYoutube />
              </a>
              <a
                href="https://www.threads.com/@jenikaventures"
                className="text-light"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jenika Ventures on Threads"
              >
                <FaThreads />
              </a>
            </div>

          </div>
          {/* About Us */}
          <div className="col-lg-2 col-6 col-md-6 mb-4">
            <h6 className="fw-bold">About Us</h6>
            <ul className="list-unstyled ">
              <li>
                <Link to="/whoweare" className="link link--metis">
                  Who we are
                </Link>
              </li>

              <li>
                <Link to="/client-testimonial" className="link link--metis">
                  Client Testimonials
                </Link>
              </li>
              <li>
                <Link to="/aboutus/awards" className="link link--metis">
                  Awards & Recognition
                </Link>
              </li>
              <li>
                <Link to="/our-team" className="link link--metis">
                  Our Team
                </Link>
              </li>
            </ul>
          </div>
          {/* Services */}
          <div className="col-lg-2 col-6 col-md-6 mb-4">
            <h6 className="fw-bold">Projects</h6>
            <ul className="list-unstyled">
              <li>
                <Link
                  to="/projects?category=residential-property"
                  className="link link--metis"
                >
                  Residential
                </Link>
              </li>
              <li>
                <Link
                  to="/projects?category=commercial"
                  className="link link--metis"
                >
                  Commercial
                </Link>
              </li>
              <li>
                <Link
                  to="/projects?category=studio-apartments"
                  className="link link--metis"
                >
                  Studio Apartments
                </Link>
              </li>
              <li>
                <Link
                  to="/projects?category=plots"
                  className="link link--metis"
                >
                  Plots
                </Link>
              </li>
            </ul>
          </div>
          {/* Technology */}
          <div className="col-lg-2 col-6 col-md-6 mb-4">
            <h6 className="fw-bold">Developers</h6>
            <ul className="list-unstyled">
              <li>
                <Link to="/projects?brand=tata" className="link link--metis">
                  TATA
                </Link>
              </li>
              <li>
                <Link to="/projects?brand=ats" className="link link--metis">
                  ATS
                </Link>
              </li>
              <li>
                <Link to="/projects?brand=omaxe" className="link link--metis">
                  Omaxe
                </Link>
              </li>
              <li>
                <Link to="/projects?brand=bhutani" className="link link--metis">
                  Bhutani
                </Link>
              </li>
              <li>
                <Link to="/projects?brand=m3m" className="link link--metis">
                  M3M
                </Link>
              </li>
              <li>
                <Link to="/projects?brand=godrej" className="link link--metis">
                  Godrej
                </Link>
              </li>
            </ul>
          </div>
          {/* Projects */}
          <div className="col-lg-2 col-6 col-md-6 mb-4">
            <h6 className="fw-bold">Others</h6>
            <ul className="list-unstyled">
              <li>
                <Link to="/career" className="link link--metis">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="link link--metis">
                  Contact us
                </Link>
              </li>
              <li>
                <Link to="/privacypolicy" className="link link--metis">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="link link--metis">
                  Terms And Conditions
                </Link>
              </li>
            </ul>
            <h6 className="fw-bold">Insights</h6>
            <ul className="list-unstyled">
              <li>
                <Link to="/insight/news&media" className="link link--metis">
                  New & Media
                </Link>
              </li>

              <li>
                <Link to="/blog" className="link link--metis">
                  Blogs
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="border-top pt-3 mt-4 text-center small text-light">
          We value diversity within Jenika Ventures Private Limited and are committed to
          offering equal opportunities in employment...
        </div>
       
        <div className=" pt-3 text-center small text-light">
          © 2026 {" "}
          <a href="https://jenikaventures.com/" target="_blank">
            Jenika Ventures Private Limited
          </a>
        </div>
         <div className=" pt-3 text-center small text-light">
          Developed By {" "}
          <a href="https://aajneeti.social/" target="_blank">
            Aajneeti Connect Ltd.
          </a>
        </div>
      </div>
      {/* Floating Button */}
      {/* <div
        className={`chatbot-fab ${vibrate ? "vibrate" : ""}`}
        onClick={() => {
          setOpen(true);
          setShowHint(false);
        }}
      >
        <SparkleIcon />
      </div> */}

      {/* Hint Box */}
      {/* {showHint && !open && (
        <div className={`chatbot-hint ${vibrate ? "vibrate" : ""}`}>
          <span className="hint-text">
            Welcome to <b>Jenika Ventures Private Limited</b>
            <br />
            How can I assist you today?
          </span>
          <button
            className="hint-close"
            onClick={() => {
              setShowHint(false);
              restartHintTimer();
            }}
          >
            ✕
          </button>
        </div>
      )} */}

      {/* Chatbot */}
      {/* <Chatbot isOpen={open} onClose={() => setOpen(false)} />
      {!hideButton && <CallandWhatsapp />} */}


      {/* Hide chatbot + call/whatsapp on selected pages */}
      {!hideButton && (
        <>
          {/* Floating Button */}
          <div
            className={`chatbot-fab ${vibrate ? "vibrate" : ""}`}
            onClick={() => {
              setOpen(true);
              setShowHint(false);
            }}
          >
            <SparkleIcon />
          </div>

          {/* Hint Box */}
          {showHint && !open && (
            <div className={`chatbot-hint ${vibrate ? "vibrate" : ""}`}>
              <span className="hint-text">
                Welcome to <b>Jenika Ventures Private Limited</b>
                <br />
                How can I assist you today?
              </span>

              <button
                className="hint-close"
                onClick={() => {
                  setShowHint(false);
                  restartHintTimer();
                }}
              >
                ✕
              </button>
            </div>
          )}

          {/* Chatbot */}
          <Chatbot isOpen={open} onClose={() => setOpen(false)} />

          {/* Call + WhatsApp */}
          <CallandWhatsapp />
          <ScrollToTop />
        </>
      )}
    </footer>
  );
}
