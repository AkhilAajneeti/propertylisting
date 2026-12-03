import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBriefcase, FaRegBuilding } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { FaLocationDot } from "react-icons/fa6";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SplitType from "split-type";
import Loader from "../components/Loader";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects } from "../redux/slices/propertySlice";
import ProjectCard from "../components/ProjectCard";
import SEO from "../components/seo/SEO";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const dispatch = useDispatch();
  const {
    data: projects,
    loading,
    projectsError:error,
  } = useSelector((state) => state.projects);

  // ---------- state ----------
  const formatCategoryName = (slug) => {
    if (!slug) return "Our";

    return slug
      .replace(/-/g, " ") // only replace dash
      .replace(/\b\w/g, (c) => c.toUpperCase()); // capitalize
  };
  const [filteredProjects, setFilteredProjects] = useState([]); // shown projects

  const [currentPage, setCurrentPage] = useState(1);
  const projectPerPage = 9;
  const indexOfLast = currentPage * projectPerPage;
  const indexOfFirst = indexOfLast - projectPerPage;
  const currentNews = filteredProjects.slice(indexOfFirst, indexOfLast);
  // filters state (controlled)
  const [filters, setFilters] = useState({
    city: "",
    location: "",
    configuration: "",
  });

  // const bannerRef = useRef(null);

  // ---------- read query params ----------
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const category = params.get("category"); // e.g. "Commercial"
  const urlCity = params.get("city") || "";
  const brand = params.get("brand"); // e.g. "godrej" - matched against projectbrand

  // ✅ Fetch data once when component mounts
  useEffect(() => {
    if (!projects || projects.length === 0) {
      dispatch(fetchProjects());
    }
  }, [dispatch, projects, projects?.length]);

  // ---------- apply filters ----------
  useEffect(() => {
    let result = Array.isArray(projects) ? [...projects] : [];

    // Filter by propertyType (category/subcategory)
    if (category) {
      result = result.filter((p) => {
        const slug = (p.category || "").toLowerCase().replace(/\s+/g, "-");
        return slug === category;
      });
    }

    // Filter by developer - slug back to words, then substring match so
    // "godrej" also catches "Godrej Arden"
    if (brand) {
      const b = brand.replace(/-/g, " ").toLowerCase();
      result = result.filter((p) =>
        (p.projectbrand || "").toLowerCase().includes(b),
      );
    }

    // Filter by city
    if (filters.city) {
      result = result.filter(
        (p) => (p.City || "").toLowerCase() === filters.city.toLowerCase(),
      );
    }

    // Filter by location
    if (filters.location) {
      const loc = filters.location.toLowerCase();
      result = result.filter(
        (p) =>
          (p.Project_Location || "").toLowerCase().includes(loc) ||
          (p.City || "").toLowerCase().includes(loc),
      );
    }

    // Filter by configuration
    if (filters.configuration) {
      const cfg = filters.configuration.toLowerCase();
      result = result.filter((p) =>
        Array.isArray(p.Configuration)
          ? p.Configuration.some((c) => (c || "").toLowerCase() === cfg)
          : false,
      );
    }

    setFilteredProjects(result);
    setCurrentPage(1);
  }, [projects, category, brand, filters]);

  // initialize city filter from url if provided
  useEffect(() => {
    if (urlCity) {
      setFilters((s) => ({ ...s, city: urlCity }));
    }
  }, [urlCity]);
  // ---------- helper: unique lists for selects ----------
  const uniqueCities = [
    ...new Set(projects.map((p) => p.City).filter(Boolean)),
  ];
  const uniqueLocation = [
    ...new Set(projects.map((p) => p.Project_Location).filter(Boolean)),
  ];
  const uniqueConfigurations = [
    ...new Set(projects.flatMap((p) => p.Configuration || []).filter(Boolean)),
  ];

  // ---------- handlers ----------
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((s) => ({ ...s, [name]: value }));
  };

  const handleResetFilters = () => {
    setFilters({ city: "", location: "", configuration: "" });
  };

  // ---------- banner logic ----------
  const activeBannerProject =
    projects.find((p) => {
      const slug = (p.category || "").toLowerCase().replace(/\s+/g, "-");

      return category && slug === category;
    }) || null;

  const activeBanner = {
    bannerImage: activeBannerProject?.Bann1 || "/banner-9.jpeg",
    bannerVideo: activeBannerProject?.bannerVideo || "",
    category: activeBannerProject?.category || "Our",
    content: activeBannerProject?.Highlights || "",
  };

  // split text animation (when fonts ready)
  useEffect(() => {
    if (!filteredProjects.length) return;

    ScrollTrigger.getAll().forEach((t) => t.kill());
    gsap.set(".split2", { clearProps: "all" });

    document.fonts.ready.then(() => {
      const elements = document.querySelectorAll(".split2");

      elements.forEach((el) => {
        const split = new SplitType(el, { types: "words" });

        gsap.from(split.words, {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        });
      });
    });
  }, [filteredProjects]);

  useEffect(() => {
  window.scrollTo({ top: 0, behavior: "smooth" });
}, [currentPage]);

  // ---------- loading fallback ----------
  if (loading) return <Loader />;

  if (error) return <p className="text-danger text-center">Error: {error}</p>;

  return (
    <div>
      <SEO
        title="Projects in Delhi NCR | Luxury & Commercial Properties - Jenika Ventures"
        description="Explore top real estate projects in Delhi NCR including luxury apartments, commercial spaces, office units, and retail shops in Noida, Gurgaon, and Greater Noida. Invest in RERA-approved properties with high returns."
      />
      {/* Banner */}
      <div className="projectBanner position-relative">
        {activeBanner.bannerVideo ? (
          <video
            src={activeBanner.bannerVideo}
            autoPlay
            loop
            muted
            playsInline
            className="w-100"
          />
        ) : (
          <img
            src={activeBanner.bannerImage}
            alt={`${activeBanner.category} Banner`}
            className="w-100"
            loading="lazy"
            style={{ height: "70vh", objectFit: "cover" }}
          />
        )}

        <div className="banner-content position-absolute top-50 start-50 translate-middle text-white text-center">
          <h1>{category ? formatCategoryName(category) : "Our Projects"} </h1>
          <p className="text-drop__line split2 text-center">
            {"Browse through our diverse portfolio"}
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="container">
        <div className="filter-bar">
          <h3 className="filter-title text-gradient2">Filter By</h3>

          <div className="filter-controls">
            {/* City */}
            <div className="filter-select">
              <select
                name="city"
                aria-label="Filter projects by city"
                value={filters.city}
                onChange={handleFilterChange}
              >
                <option value="">City</option>
                {uniqueCities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              <FaLocationDot className="select-icon" />
            </div>

            {/* Location (free text) */}
            <div className="filter-select">
              <select
                name="location"
                aria-label="Filter projects by location"
                value={filters.location}
                onChange={handleFilterChange}
              >
                <option value="">Location</option>
                {uniqueLocation.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>

              <FaRegBuilding className="select-icon" />
            </div>

            {/* Configuration */}
            <div className="filter-select">
              <select
                name="configuration"
                aria-label="Filter projects by configuration"
                value={filters.configuration}
                onChange={handleFilterChange}
              >
                <option value="">Configuration</option>
                {uniqueConfigurations.map((cfg) => (
                  <option key={cfg} value={cfg}>
                    {cfg}
                  </option>
                ))}
              </select>
              <FaBriefcase className="select-icon" />
            </div>
          </div>

          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            {/* <button className="search-btn" onClick={handleSearch}>
              Search &nbsp; <CiSearch />
            </button> */}

            <button className="search-btn" onClick={handleResetFilters}>
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="container py-5">
        <div className="row gy-5">
          {currentNews.length > 0 ? (
            currentNews.map((project) => (
              <div className="col-sm-4" key={project.id}>
                <ProjectCard project={project} />
              </div>
            ))
          ) : (
            <p className="text-center">No projects found</p>
          )}
        </div>
        {/* pagination */}
        {filteredProjects.length > projectPerPage && (
          <div className="pagination justify-content-center pt-5 gap-2">
            <button
              disabled={currentPage === 1}
              className={`next-btn ${
                currentPage === 1 ? "disabled" : "active-nav-btn"
              }`}
              onClick={() => setCurrentPage((p) => p - 1)}
            >
              Prev
            </button>

            {Array.from(
              { length: Math.ceil(filteredProjects.length / projectPerPage) },
              (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`numberbutton ${
                    currentPage === i + 1 ? "active-page" : ""
                  }`}
                >
                  {i + 1}
                </button>
              ),
            )}

            <button
              disabled={
                currentPage ===
                Math.ceil(filteredProjects.length / projectPerPage)
              }
              className={`next-btn ${
                currentPage ===
                Math.ceil(filteredProjects.length / projectPerPage)
                  ? "disabled"
                  : "active-nav-btn"
              }`}
              onClick={() => setCurrentPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
