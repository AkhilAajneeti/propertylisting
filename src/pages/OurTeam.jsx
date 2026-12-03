import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import AOS from "aos";
import "aos/dist/aos.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchTeam } from "../redux/slices/teamSlice";
gsap.registerPlugin(ScrollTrigger);
import Loader from "../components/Loader";
import SEO from "../components/seo/SEO";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";

// Banner slides
const teamBanners = [
  { src: "/ourTeam/team-banner-1.jpeg", alt: "Jenika Ventures Team" },
  { src: "/ourTeam/team-banner-2.jpeg", alt: "Jenika Ventures Leadership Team" },
  { src: "/ourTeam/team-banner-3.jpeg", alt: "Jenika Ventures Management Team" },
  {
    src: "/ourTeam/team-banner-4.jpeg",
    alt: "Jenika Ventures Real Estate Experts",
  },
];

const OurTeam = () => {
  const dispatch = useDispatch();
  const { members, loading } = useSelector((state) => state.team);

  useEffect(() => {
    dispatch(fetchTeam());
  }, [dispatch]);

  const leadershipTeam = members.filter(
    (m) => m.category === "Leadership Team",
  );
  const managementTeam = members.filter(
    (m) => m.category === "Management Team",
  );
  const nationwideleadershipTeam = members.filter(
    (m) => m.category === "Nationwide Leadership Team",
  );

  useEffect(() => {
    // --- TEXT ANIMATION ---
    gsap.utils.toArray(".text-drop__line").forEach((line, i) => {
      gsap.fromTo(
        line,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          delay: i * 0.1, // slight stagger
          scrollTrigger: {
            trigger: line,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });

    // --- IMAGE REVEAL ---
    gsap.utils.toArray(".text-drop__img-box").forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 1.2, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: img,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });

    // --- PARALLAX EFFECT ---
    gsap.utils.toArray(".has-prlx").forEach((el) => {
      gsap.to(el, {
        yPercent: 0,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
  useEffect(() => {
    // Wait for fonts to load before animation
    document.fonts.ready.then(() => {
      gsap.set(".split2", { opacity: 1 });

      const elements = document.querySelectorAll(".split2");

      elements.forEach((el, i) => {
        // Split text into words
        const split = new SplitType(el, { types: "words", tagName: "span" });

        // Animate words
        gsap.from(split.words, {
          opacity: 0,
          y: 50, // slide up
          duration: 1,
          ease: "sine.out",
          stagger: 0.2,
          delay: i * 0.3,
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          },
        });
      });
    });
  }, []);

  useEffect(() => {
    AOS.init({
      duration: 1200, // default duration
      once: true, // whether animation should happen only once
      easing: "ease-in-out",
    });
  }, []);
  if (loading) return <Loader />;
  return (
    <div>
      <SEO
        title="Our Team | Jenika Ventures Private Limited - Real Estate Experts in Delhi NCR"
        description="Meet the expert team at Jenika Ventures Private Limited. Our experienced real estate professionals help you find the best residential and commercial properties in Noida, Gurgaon, and Delhi NCR."
      />
      <div className="OurTeambanner has-prlx">
        <Swiper
          spaceBetween={0}
          effect="fade"
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          modules={[Autoplay, EffectFade]}
          className="team-banner-swiper"
          loop={true}
          speed={1200}
        >
          {teamBanners.map((banner, i) => (
            <SwiperSlide key={banner.src}>
              <img
                src={banner.src}
                alt={banner.alt}
                className="slide-img"
                width="1920"
                height="600"
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* <h2 className=" fw-bold split2  ">Our Team</h2> */}
      </div>

      {/* Founders Section */}
      <div className="founder container py-5">
        <h2 className="text-drop__line fs-1 fw-bold text-center py-4 ourFounder">
          Our Promoters
        </h2>

        <div className="row align-items-center gy-5">
          <div className="col-12 col-sm-6 ">
            <img
              src="/ourTeam/boss1.png"
              alt="Team Img"
              loading="lazy"
              className="img-fluid text-drop__img-box"
              style={{ borderRadius: "10px" }}
            />
          </div>
          <div className="col-12 col-sm-6 d-flex flex-column justify-content-center p-2">
            <div className="maintext">
              <p className="text-start text-drop__line fw-bold fs-4">
                Abhishek Raj
              </p>
              <a
                href="https://www.linkedin.com/in/abhishek-raj-42490b21/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/linkedin2.png"
                  alt="Abhishek Raj on LinkedIn"
                  loading="lazy"
                  className="links text-drop__line"
                />
              </a>
            </div>
            <p className="text-start text-drop__line text-muted">Founder & CEO</p>
            <p className="text-drop__line" style={{ textAlign: "justify" }}>
              Abhishek Raj is the CEO of Jenika Ventures Private Limited, a real estate
              consultancy he established in 2020 with a vision to bring trust,
              transparency and innovation to the Indian property market. With
              more than a decade of experience in the Delhi/NCR real estate
              sector, he is widely respected for his proven track record,
              strategic foresight and client-first approach. Abhishek is an
              advocate by profession with a management degree from the United
              Kingdom, combines legal expertise with business acumen to deliver
              long-term value for clients, investors and developers. Under his
              leadership, Jenika Ventures Private Limited became operational in 2021 and quickly
              achieved ₹100 crore in first-year sales while forging partnerships
              with leading developers including Tata, DLF, Godrej and Elan.
              Beyond business, Abhishek is also an accomplished
              international-level snooker player.
            </p>
          </div>

          <div className="col-12 col-sm-6 d-flex flex-column justify-content-center p-2 order-sm-1 order-2">
            <div className="maintext">
              <p className="text-drop__line fw-bold fs-4">Priyanka Marwha</p>
              <a
                href="https://www.linkedin.com/in/priyanka-marwha-61290948/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/linkedin2.png"
                  alt="Priyanka Marwha on LinkedIn"
                  loading="lazy"
                  className="links text-drop__line"
                />
              </a>
            </div>
            <p className="text-drop__line text-muted">Founder and MD</p>
            <p className="text-drop__line" style={{ textAlign: "justify" }}>
              Priyanka Marwha is the Managing Director of Jenika Ventures Private Limited. She
              has played a pivotal role in shaping the company’s growth and
              success. With more than a decade of experience in the Delhi-NCR
              Real Estate Market, she brings a wealth of knowledge, innovation
              and creativity to the business. Originally from the hospitality
              sector, Priyanka transitioned into real estate and quickly built
              strong industry expertise by working directly with some of the
              most prominent developers in the country. Her unique ability to
              combine client service excellence with a deep understanding of
              real estate dynamics has been instrumental in establishing Jenika
              Ventures as a trusted consultancy.
            </p>
          </div>

          <div className="col-12 col-sm-6 order-sm-2 order-1">
            <img
              src="/ourTeam/boss2.png"
              alt="teamImg"
              loading="lazy"
              className="img-fluid text-drop__img-box"
              style={{ borderRadius: "10px" }}
            />
          </div>
        </div>
      </div>

      {/* leadership Team rough */}
      <div className="leadershipTeam container pb-md-1 pt-md-4">
        <div className="row gy-4 justify-content-center">
          <div className="col-12">
            <h2
              className="text-drop__line fs-1 fw-bold text-center ourFounder"
              data-aos="fade-down"
            >
              Our Founding Members
            </h2>
          </div>
          {managementTeam.map((member) => (
            <div className="col-12 col-lg-4 col-md-4 col-sm-6" key={member.id}>
              <div
                className="team-card shine-animate-item p-3 text-center"
                data-aos="fade-up"
              >
                {/* Image Section */}
                <div className="shine-animate position-relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="img-size team-image"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="card-overlay"></div>

                  {/* Name Overlay ONLY */}
                  <div className="content-2">
                    <h5 className="text-white mb-0 fw-bold">{member.name}</h5>
                  </div>
                </div>

                {/* Bottom Section */}
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <div className="text-start">
                    <p className="mb-0 fw-semibold designation">
                      {member.designation}
                    </p>

                    {member.sub_designation && (
                      <p className="mb-0 text-muted subdest">
                        {member.sub_designation}
                      </p>
                    )}
                  </div>

                  {member.linkedin_profile && (
                    <a
                      href={member.linkedin_profile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="linkedin-icon"
                    >
                      <img
                        src="/linkedin2.png"
                        alt={`${member.name} LinkedIn`}
                        width="32"
                        height="32"
                      />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* leadershipt Team */}
      <div className="managementTeam container py-5">
        <div className="row gy-sm-5 justify-content-center">
          <div className="col-12">
            <h2
              className="text-drop__line fs-1 fw-bold text-center py-4 ourFounder"
              data-aos="fade-up"
            >
              Core Leadership Team
            </h2>
          </div>

          {leadershipTeam.map((member) => (
            <div className="col-12 col-lg-3 col-md-4 col-sm-6" key={member.id}>
              <div
                className="team-card shine-animate-item p-3 text-center"
                data-aos="fade-up"
              >
                {/* Image Section */}
                <div className="shine-animate position-relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="img-fluid w-100"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="card-overlay"></div>

                  {/* Name Overlay ONLY */}
                  <div className="content-2">
                    <h5 className="text-white mb-0 fw-bold">{member.name}</h5>
                  </div>
                </div>

                {/* Bottom Content (Outside Image) */}
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <div className="text-start">
                    <p className="mb-0 fw-semibold">{member.designation}</p>

                    {member.sub_designation && (
                      <p className="mb-0 text-muted">
                        {member.sub_designation}
                      </p>
                    )}
                  </div>

                  {member.linkedin_profile && (
                    <a
                      href={member.linkedin_profile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="linkedin-icon"
                    >
                      <img
                        src="/linkedin2.png"
                        alt={`${member.name} LinkedIn`}
                        width="32"
                        height="32"
                      />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* lead Capture */}
      </div>

      {/* Our Nationwide Leadership Team */}
      <div className="managementTeam container pb-5">
        <div className="row gy-sm-5 justify-content-center">
          <div className="col-12">
            <h2
              className="text-drop__line fs-1 fw-bold text-center pt-4 ourFounder"
              data-aos="fade-up"
            >
              Our Nationwide Leadership Team
            </h2>
          </div>

          {nationwideleadershipTeam.map((member) => (
            <div className="col-12 col-lg-3 col-md-4 col-sm-6">
              <div
                className="team-card shine-animate-item p-3 text-center"
                data-aos="fade-up"
              >
                {/* City */}
                <h5 className="city-title mb-3">{member.city}</h5>

                {/* Image Section */}
                <div className="shine-animate position-relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="img-fluid w-100"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="card-overlay"></div>

                  {/* Name Overlay ONLY */}
                  <div className="content-2 text-start ms-2">
                    <h5 className="text-white mb-0 fw-bold">{member.name}</h5>
                  </div>
                </div>

                {/* Bottom Content (Same as Old Layout) */}
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <div className="text-start">
                    <p className="mb-0 fw-semibold">{member.designation}</p>

                    {member.sub_designation && (
                      <p className="mb-0 text-muted">
                        {member.sub_designation}
                      </p>
                    )}
                  </div>

                  {member.linkedin_profile && (
                    <a
                      href={member.linkedin_profile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="linkedin-icon"
                    >
                      <img
                        src="/linkedin2.png"
                        alt={`${member.name} LinkedIn`}
                        width="32"
                        height="32"
                      />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/*  */}
      <div
        style={{
          background: "linear-gradient(327deg, #c80a17 20%, #000000) 45%",
        }}
      >
        <div className="container">
          <div class="footer__cta-wrap py-5">
            <h2 class="footer__cta-wrap-title">
              <p class="link-btn text-white text-center text-drop__line py-2 mb-0">
                Meet the Leaders Behind Our Vision
                <i class="icon-arrow-top-left"></i>
              </p>
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurTeam;
