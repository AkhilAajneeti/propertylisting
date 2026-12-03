import React, { useEffect, useMemo, useState } from "react";
import { FaBriefcase, FaRegBuilding, FaSearch } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { getJobs } from "../api/jobApi";

// The API has no `type` field - the job type is only written inside the
// rich-text `description` HTML (e.g. "<p>Full time&nbsp;</p>"). These
// patterns pull it back out. Order matters: the most specific type wins,
// so "full time internship" is read as an Internship.
const JOB_TYPE_PATTERNS = [
  { label: "Internship", re: /intern(ship)?\b/i },
  { label: "Part Time", re: /part[\s-]?time/i },
  { label: "Contract", re: /contract(ual)?\b/i },
  { label: "Freelance", re: /freelanc(e|er|ing)/i },
  { label: "Full Time", re: /full[\s-]?time/i },
];

// Rich text from the CMS, flattened to plain words we can match against.
const stripHtml = (html) =>
  String(html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();

// `job.type` is checked first so this keeps working if the backend ever
// starts sending a real field.
const detectJobType = (job) => {
  const haystack = [job.type, job.title, job.description, job.requirements]
    .map(stripHtml)
    .join(" ");
  const match = JOB_TYPE_PATTERNS.find(({ re }) => re.test(haystack));
  return match ? match.label : "";
};

const DEFAULT_FILTERS = {
  location: "All Locations",
  jobType: "All Job Types",
};

const JobSection = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 6;
  const indexOfLast = currentPage * jobsPerPage;
  const indexOfFirst = indexOfLast - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirst, indexOfLast);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  // Filters as you type, like the two dropdowns - there is no Search button
  // to press any more, so nothing should be waiting on one.
  const [keyword, setKeyword] = useState("");

  // Drives both the reset and whether Clear Filters is worth pressing.
  const hasActiveFilters =
    keyword.trim() !== "" ||
    filters.location !== DEFAULT_FILTERS.location ||
    filters.jobType !== DEFAULT_FILTERS.jobType;

  const clearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setKeyword("");
  };

  useEffect(() => {
    getJobs()
      .then((data) => {
        setJobs(data);
      })
      .catch((err) => console.log("Error fetching jobs:", err));
  }, []);

  // Resolve each job's type once, so filtering and rendering agree.
  const jobsWithType = useMemo(
    () => jobs.map((job) => ({ ...job, jobType: detectJobType(job) })),
    [jobs],
  );

  // Create dynamic dropdown values. The CMS data is not consistently cased
  // ("Pune" and "pune" both occur), which listed the same city twice, so
  // locations are de-duplicated case-insensitively and shown title-cased.
  const Location = useMemo(() => {
    const seen = new Map();
    jobs.forEach((job) => {
      const name = (job.location || "").trim();
      if (!name) return;
      const key = name.toLowerCase();
      if (!seen.has(key)) {
        seen.set(
          key,
          name.replace(/\S+/g, (w) => w[0].toUpperCase() + w.slice(1)),
        );
      }
    });
    return ["All Locations", ...seen.values()];
  }, [jobs]);

  // Only offer the types that actually exist in the current openings,
  // listed in the canonical order rather than whatever order jobs arrive in.
  const JobTypes = useMemo(() => {
    const present = new Set(jobsWithType.map((job) => job.jobType));
    return [
      "All Job Types",
      ...JOB_TYPE_PATTERNS.map(({ label }) => label).filter((label) =>
        present.has(label),
      ),
    ];
  }, [jobsWithType]);

  // Apply filters
  useEffect(() => {
    const result = jobsWithType.filter((job) => {
      const matchLocation =
        filters.location === "All Locations" ||
        (job.location || "")
          .toLowerCase()
          .includes(filters.location.toLowerCase());

      const matchType =
        filters.jobType === "All Job Types" ||
        job.jobType === filters.jobType;

      // Searches the title, city and the posting text itself, so "sales",
      // "pune" and "tele caller" all find something.
      const matchKeyword =
        !keyword.trim() ||
        [job.title, job.location, job.jobType, stripHtml(job.description)]
          .join(" ")
          .toLowerCase()
          .includes(keyword.trim().toLowerCase());

      return matchLocation && matchType && matchKeyword;
    });

    setFilteredJobs(result);
    setCurrentPage(1);
  }, [filters, keyword, jobsWithType]);
  // If the openings change and the chosen type is no longer offered, the
  // select would show a value the list does not contain and match nothing.
  useEffect(() => {
    if (!JobTypes.includes(filters.jobType)) {
      setFilters((prev) => ({ ...prev, jobType: DEFAULT_FILTERS.jobType }));
    }
  }, [JobTypes, filters.jobType]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  return (
    <section className="job-section">
      <div className="filter-bar">
        <h2 className="filter-title">Filter By</h2>

        <div className="filter-controls">
          <div className="filter-search">
            <FaSearch className="search-input-icon" />
            <input
              type="text"
              className="filter-search-input"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search job title"
              aria-label="Search jobs by job title"
            />
          </div>

          <div className="filter-select">
            <select
              aria-label="Filter jobs by location"
              value={filters.location}
              onChange={(e) =>
                setFilters({ ...filters, location: e.target.value })
              }
            >
              {Location.map((loc, i) => (
                <option key={i}>{loc}</option>
              ))}
            </select>
            <FaLocationDot className="select-icon" />
          </div>

          <div className="filter-select">
            <select
              aria-label="Filter jobs by job type"
              value={filters.jobType}
              onChange={(e) =>
                setFilters({ ...filters, jobType: e.target.value })
              }
            >
              {JobTypes.map((type, i) => (
                <option key={i}>{type}</option>
              ))}
            </select>
            <FaBriefcase className="select-icon" />
          </div>
        </div>

        {/* Always rendered rather than shown on demand, so the bar does
            not change height the moment someone picks a filter. */}
        <button
          type="button"
          className="clear-filter-btn"
          onClick={clearFilters}
          disabled={!hasActiveFilters}
        >
          Clear Filters
        </button>
      </div>

      <h3 className="job-count">
        {filteredJobs.length} Open Position
        {filteredJobs.length !== 1 ? "s" : ""}
      </h3>

      <div className="job-list">
        {filteredJobs.length > 0 ? (
          currentJobs.map((job, i) => (
            <div key={i} className="job-item">
              <div className="job-info">
                <h4 className="job-title">{job.title}</h4>
                <p className="job-meta">
                  {job.salary && <span>◆ Rs. {job.salary}</span>}

                  {job.salary && (job.location || job.jobType) && <br />}

                  {job.location && <span>◆ {job.location}</span>}

                  {job.location && job.jobType && <span>&nbsp;&nbsp;</span>}

                  {job.jobType && <span>◆ {job.jobType}</span>}
                </p>
              </div>
              <Link className="apply-btn" to={`/job/${job.job_slug}`}>
                Apply Now
              </Link>
            </div>
          ))
        ) : (
          <p className="no-results text-center pt-5">
            {jobs.length > 0 ? (
              /* There ARE openings - the filters just excluded them all. The
                 old copy claimed there were none, which read as "don't
                 bother applying". */
              <>
                No openings match your search. <br /> Try a different keyword
                or location.
              </>
            ) : (
              <>
                No job openings available at the moment. <br /> Please check
                back later for new opportunities.
              </>
            )}
          </p>
        )}
      </div>

      {/* pagination */}
      {filteredJobs.length > jobsPerPage && (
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
            { length: Math.ceil(filteredJobs.length / jobsPerPage) },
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
              currentPage === Math.ceil(filteredJobs.length / jobsPerPage)
            }
            className={`next-btn ${
              currentPage === Math.ceil(filteredJobs.length / jobsPerPage)
                ? "disabled"
                : "active-nav-btn"
            }`}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
};

export default JobSection;
