import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  FaRegUser,
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import { FaRegNewspaper } from "react-icons/fa6";
import Loader from "../components/Loader";
import { useDispatch, useSelector } from "react-redux";
import { fetchBlogBySlug } from "../redux/slices/blogSlice";
import AOS from "aos";
import "aos/dist/aos.css";
import SEO from "../components/seo/SEO";
const BlogDetailPage = () => {
  const { blogslug } = useParams();
  const dispatch = useDispatch();

  const { blogDetail: blog, loading } = useSelector((state) => state.blogs);

  useEffect(() => {
    window.scrollTo(0, 0);
    dispatch(fetchBlogBySlug(blogslug));
  }, [blogslug, dispatch]);

  useEffect(() => {
    if (blog?.title) {
      document.title = blog.title + " — Blog";
    }
  }, [blog]);
  useEffect(() => {
    AOS.init({
      duration: 1200, // default duration
      once: true, // whether animation should happen only once
      easing: "ease-in-out",
    });
  }, []);
  if (loading || !blog) return <Loader />;

  const shareUrl = encodeURIComponent(window.location.href);
  const shareTitle = encodeURIComponent(blog.title || "");

  return (
    <div>
      <SEO
        title={`${blog.title} | Real Estate Blog`}
        description={`Read ${blog.title}. Get expert insights on real estate, property investment, and buying decisions in Delhi NCR.`}
      />

      {/* Banner */}
      <div
        className="blog-detailBanner position-relative d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${blog.banner || blog.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "60vh",
        }}
      >
        <div className="overlay"></div>

        <div className="banner-content text-center text-white position-relative container">
          <h1 className="display-5 fw-bold" data-aos="fade-up">
            {blog.title}
          </h1>
          <p className="fs-5 text-light text-center" data-aos="fade-up">
            {blog.blogcategory}
          </p>
        </div>
      </div>

      {/* Blog container */}
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            {/* Meta */}
            <div className="d-flex gap-4 text-muted small mb-4">
              <span>
                <FaRegUser /> By {blog.author}
              </span>
              <span>
                <SlCalender /> {new Date(blog.date).toLocaleDateString("en-US")}
              </span>
              <span>
                <FaRegNewspaper /> {blog.blogcategory}
              </span>
            </div>

            {/* Content */}
            <div
              className="blog-content"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            ></div>

            {blog.banner2 && (
              <img
                src={blog.banner2}
                className="img-fluid rounded-3 my-4"
                alt="featured"
              />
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
  );
};

export default BlogDetailPage;
