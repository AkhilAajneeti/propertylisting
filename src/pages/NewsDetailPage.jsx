import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader";

import {
  FaRegUser,
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import { FaRegNewspaper } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import {  fetchNewsBySlug } from "../redux/slices/newsSlice";
import SEO from "../components/seo/SEO";
const NewsDetailPage = () => {
  const { newsslug } = useParams();
  const dispatch = useDispatch();
  const {
    currentNews: news,
    loading,
    error,
  } = useSelector((state) => state.news);

  useEffect(() => {
    dispatch(fetchNewsBySlug({ newsslug }));
  }, [newsslug, dispatch]);

  if (loading) return <Loader />;
  if (error) return <p className="text-danger text-center">{error}</p>;
  if (!news) return null;

  const shareUrl = encodeURIComponent(window.location.href);
  const shareTitle = encodeURIComponent(news.title || "");

  return (
    <div>
      <SEO
        title={`${news.title} | Jenika Ventures Private Limited Insights`}
        description={`Read ${news.title}. Discover expert tips on choosing the best residential property including budget planning, location selection, and investment insights in Delhi NCR.`}
      />
      {/* Banner */}
      <div
        className="blog-detailBanner position-relative d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${news.banner || news.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "60vh",
        }}
      >
        <div className="overlay"></div>
        <div className="banner-content text-center text-white position-relative container">
          <h1 className="display-5 fw-bold">{news.title}</h1>
          <p className="fs-5 text-light text-center">{news.newscategory}</p>
        </div>
      </div>

      {/* News Content */}
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-12">
            <div className="glass-card p-5 rounded-4 shadow-lg">
              {/* Meta Info */}
              <div className="d-flex gap-4 text-muted small mb-4">
                <span>
                  <FaRegUser /> By {news.author}
                </span>
                <span>
                  <SlCalender />{" "}
                  {news.date
                    ? new Date(news.date).toLocaleDateString("en-US")
                    : "Date N/A"}
                </span>
                <span>
                  <FaRegNewspaper /> {news.newscategory}
                </span>
              </div>

              {/* HTML Content */}
              <div
                className="blog-content"
                dangerouslySetInnerHTML={{ __html: news.content }}
              ></div>

              {/* Banner 2 */}
              {news.banner2 && (
                <div
                  className="post-featured-thumb bg-cover pt-3"
                  style={{
                    backgroundImage: `url(${news.banner2})`,
                    height: "350px",
                  }}
                ></div>
              )}

              {/* Share */}
              <div className="share-box mt-5 d-flex align-items-center gap-3">
                <h5 className="fw-bold">Share:</h5>
                {/* These had no href at all, so they were not links and did
                    nothing when clicked. They now open the real share dialog. */}
                <a
                  className="share-btn"
                  href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Facebook"
                >
                  <FaFacebookF />
                </a>
                <a
                  className="share-btn"
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                >
                  <FaLinkedinIn />
                </a>
                <a
                  className="share-btn"
                  href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on X"
                >
                  <FaTwitter />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetailPage;
