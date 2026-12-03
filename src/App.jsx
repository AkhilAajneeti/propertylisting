import "./App.css";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import RefreshFromTop from "./components/RefreshFromTop";
import Loader from "./components/Loader";
import { lazy, Suspense, useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
gsap.registerPlugin(ScrollTrigger); // 👈 REQUIRED

// Every page except Home is loaded only when someone actually opens it.
// Home stays a normal import: it is the most visited page and the one
// Lighthouse measures, so it must not wait on a second request.
const Blog = lazy(() => import("./pages/Blog"));
const Whoweare = lazy(() => import("./pages/Whoweare"));
const OurTeam = lazy(() => import("./pages/OurTeam"));
const NewMedia = lazy(() => import("./pages/NewMedia"));
const ClientTestimonials = lazy(() => import("./pages/ClientTestimonials"));
const Contact = lazy(() => import("./pages/Contact"));
const Career = lazy(() => import("./pages/Career"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));
const BlogDetailPage = lazy(() => import("./pages/BlogDetailPage"));
const Awards = lazy(() => import("./pages/Awards"));
const Thankyou = lazy(() => import("./pages/Thankyou"));
const JobDescription = lazy(() => import("./pages/JobDescription"));
const NewsDetailPage = lazy(() => import("./pages/NewsDetailPage"));
const SearchedProject = lazy(() => import("./pages/SearchedProject"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsCondition = lazy(() => import("./pages/TermsCondition"));
const IpoAdvisory = lazy(() => import("./pages/IpoAdvisory"));
const DoorstepPropertyAccess = lazy(() => import("./pages/DoorstepPropertyAccess"));
const ClientRegistration = lazy(() => import("./pages/ClientRegistration"));
const PaymentStatus = lazy(() => import("./pages/PaymentStatus"));
const BillionairesPropertyFestival = lazy(() => import("./pages/BillionairesPropertyFestival"));
const NotFound = lazy(() => import("./pages/NotFound"));
function App() {
  useEffect(() => {
    // A phone's address bar sliding in and out fires resize. The old
    // manual ScrollTrigger.refresh() on every resize therefore re-measured
    // every trigger mid-scroll, which is what made the page jump.
    // ScrollTrigger refreshes itself; it just needs telling to ignore this.
    ScrollTrigger.config({ ignoreMobileResize: true });

    // Native scrolling on touch. Lenis easing layered on top of the phone's
    // own momentum means the two disagree about scroll position frame to
    // frame - that disagreement was the shaking.
    const coarsePointer =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(pointer: coarse)").matches;
    if (coarsePointer || ScrollTrigger.isTouch === 1) return undefined;

    // smoothWheel is the real option name in Lenis 1.x - the old
    // `smooth: true` was silently ignored. syncTouch stays off so touch
    // input is never intercepted.
    const lenis = new Lenis({
      smoothWheel: true,
      syncTouch: false,
      lerp: 0.08,
    });

    lenis.on("scroll", ScrollTrigger.update);

    // Driven off GSAP's ticker rather than a second requestAnimationFrame
    // loop, so there is one clock instead of two racing each other.
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return (
    <>
      <Navbar />
      <RefreshFromTop />
      {/* Landmark for screen readers - lets them skip the nav
          straight to the page content. Plain wrapper, no styles. */}
      <main>
        {/* Shown only while a lazily-loaded page is still arriving.
            min-height keeps the footer from jumping up for that moment,
            which would otherwise show up as layout shift. */}
        <Suspense
          fallback={
            <div style={{ minHeight: "100vh" }} aria-busy="true">
              <Loader />
            </div>
          }
        >
          <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/whoweare" element={<Whoweare />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:blogslug" element={<BlogDetailPage />} />
        <Route path="/our-team" element={<OurTeam />} />
        <Route path="/our-team/ipo-advisory" element={<IpoAdvisory />} />
        <Route path="/client-testimonial" element={<ClientTestimonials />} />
        <Route path="/insight/news&media" element={<NewMedia />} />
        <Route
          path="/insight/news&media/:newsslug"
          element={<NewsDetailPage />}
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="/career" element={<Career />} />
        <Route path="/aboutus/awards" element={<Awards />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:project_slug" element={<ProjectDetailPage />} />
        <Route path="/thankyou" element={<Thankyou />} />
        <Route path="/job/:job_slug" element={<JobDescription />} />
        <Route path="/search-projects" element={<SearchedProject />} />
        <Route path="/privacypolicy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsCondition />} />
        <Route
          path="/doorstep-property-access"
          element={<DoorstepPropertyAccess />}
        />
        <Route path="/client-registration" element={<ClientRegistration />} />
        <Route path="/payment-status" element={<PaymentStatus />} />
        <Route
          path="/billionaires-property-festival"
          element={<BillionairesPropertyFestival />}
        />
        {/* Last, so it only catches what nothing above matched. */}
        <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default App;
