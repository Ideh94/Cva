import React, { useEffect, useState, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiMaximize2,
  FiPlay,
  FiX
} from "react-icons/fi";
import {
  ACADEMY_AUDIENCES,
  ACADEMY_FORMATS,
  ACADEMY_MEDIA,
  ACADEMY_TRACKS,
  IMAGES
} from "../data/cvaData";
import "./Academy.css";

const ACADEMY_FILTERS = [
  { id: "All", label: "All Programmes" },
  { id: "Aquaculture", label: "Aquaculture & Hatchery" },
  { id: "CropsLivestock", label: "Crops & Livestock" },
  { id: "Enterprise", label: "Value Chain & Enterprise" }
];

function Academy() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredTracks = useMemo(() => {
    if (activeFilter === "All") return ACADEMY_TRACKS;
    return ACADEMY_TRACKS.filter((track) => track.filterGroup === activeFilter);
  }, [activeFilter]);

  const closeLightbox = useCallback(() => {
    setSelectedMediaIndex(null);
  }, []);

  const showPrevMedia = useCallback(() => {
    setSelectedMediaIndex((prev) =>
      prev === null ? null : (prev - 1 + ACADEMY_MEDIA.length) % ACADEMY_MEDIA.length
    );
  }, []);

  const showNextMedia = useCallback(() => {
    setSelectedMediaIndex((prev) =>
      prev === null ? null : (prev + 1) % ACADEMY_MEDIA.length
    );
  }, []);

  useEffect(() => {
    if (selectedMediaIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrevMedia();
      if (e.key === "ArrowRight") showNextMedia();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedMediaIndex, closeLightbox, showPrevMedia, showNextMedia]);

  const activeMedia =
    selectedMediaIndex !== null && ACADEMY_MEDIA[selectedMediaIndex]
      ? ACADEMY_MEDIA[selectedMediaIndex]
      : null;

  return (
    <div className="academy-page">
      {/* Header Band */}
      <section className="page-header-band">
        <div className="cva-container">
          <span className="section-kicker">
            CVA Academy · Capacity Building &amp; Workforce Readiness
          </span>
          <h1>Practical Agribusiness &amp; Farm Operations Training</h1>
          <p>
            Equipping farm supervisors, project teams, agro-entrepreneurs, and
            institutional cohorts with repeatable production systems, commercial
            record-keeping, and value-chain execution across Nigeria and wider African
            markets.
          </p>

          <div className="cva-academy-header-actions">
            <Link
              to="/contact?subject=CVA%20Academy%20Training%20%26%20Programmes"
              className="btn-light-cva"
            >
              <span>Enquire About Training</span>
              <span className="btn-circle-arrow" aria-hidden="true">
                <FiArrowUpRight />
              </span>
            </Link>
          </div>

          <nav className="cva-academy-jump-nav" aria-label="Academy curriculum tracks">
            {ACADEMY_TRACKS.map((track) => (
              <a
                key={track.id}
                href={`#${track.id}`}
                className="cva-academy-jump-link"
              >
                {track.number}. {track.shortTitle}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Mandate Overview */}
      <section className="section-block section-surface-white">
        <div className="cva-container">
          <div className="cva-academy-overview-grid">
            <div className="cva-academy-overview-text">
              <span className="section-kicker">Training Mandate</span>
              <h2 className="section-heading">
                Field-Tested Capability Over Classroom Theory
              </h2>
              <p>
                Strong agricultural infrastructure and capital allocation only deliver
                consistent returns when the people managing ponds, crop plots, livestock
                pens, and post-harvest handling follow disciplined daily workflows.
              </p>
              <p>
                CVA Academy translates real operational experience from CVA Farms and CVA
                Agricultural Projects into structured learning tracks. Participants work
                directly through stocking routines, feed and input costing, irrigation
                management, product grading, and commercial farm accountability so teams
                leave ready for active deployment.
              </p>
              <Link
                to="/contact?subject=CVA%20Academy%20Training%20%26%20Programmes"
                className="btn-secondary-cva"
              >
                <span>Request Cohort Schedule</span>
                <FiArrowUpRight aria-hidden="true" />
              </Link>
            </div>

            <div className="cva-academy-overview-media image-fallback-frame">
              <img
                src={IMAGES.cvaTeam}
                alt="CVA Group specialists and operations team standing on site at an aquaculture facility"
                className="cva-img-team"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Training Sessions & Cohort Highlights */}
      <section
        className="section-block section-surface-tint"
        aria-labelledby="academy-media-heading"
      >
        <div className="cva-container">
          <div className="cva-academy-tracks-header">
            <div>
              <span className="section-kicker">Cohorts in Action</span>
              <h2 id="academy-media-heading" className="section-heading">
                Training Sessions &amp; Field Demonstrations
              </h2>
            </div>
            <p className="section-lead cva-academy-tracks-lead">
              Documentation from practical workshops, aquaculture tank demonstrations, and
              institutional training collaborations delivered in Port Harcourt.
            </p>
          </div>

          <div className="cva-academy-media-grid">
            {ACADEMY_MEDIA.map((item, idx) => {
              const isVideo = item.mediaType === "video";
              return (
                <button
                  key={item.id}
                  type="button"
                  className="cva-academy-media-card"
                  onClick={() => setSelectedMediaIndex(idx)}
                  aria-label={
                    isVideo
                      ? `Play training video: ${item.title}`
                      : `View training photograph: ${item.title}`
                  }
                >
                  <div className="cva-academy-media-thumb image-fallback-frame">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className={item.imageClass || undefined}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    {isVideo && (
                      <span className="cva-academy-video-tag" aria-hidden="true">
                        <FiPlay />
                        <span>Video · {item.duration}</span>
                      </span>
                    )}
                    <span className="cva-academy-zoom-hint" aria-hidden="true">
                      {isVideo ? <FiPlay /> : <FiMaximize2 />}
                    </span>
                  </div>
                  <div className="cva-academy-media-body">
                    <span className="cva-academy-media-cat">{item.category}</span>
                    <h3 className="cva-academy-media-title">{item.title}</h3>
                    <p className="cva-academy-media-caption">{item.caption}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curriculum Tracks */}
      <section
        className="section-block section-surface-white"
        aria-labelledby="academy-tracks-heading"
      >
        <div className="cva-container">
          <div className="cva-academy-tracks-header">
            <div>
              <span className="section-kicker">Core Curriculum</span>
              <h2 id="academy-tracks-heading" className="section-heading">
                Five Practical Training Tracks
              </h2>
            </div>
            <p className="section-lead cva-academy-tracks-lead">
              Modular training programmes tailored for hands-on technical operators,
              emerging agro-entrepreneurs, and enterprise management teams.
            </p>
          </div>

          <div
            className="cva-academy-filters"
            role="tablist"
            aria-label="Filter academy tracks"
          >
            {ACADEMY_FILTERS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.id}
                className={`cva-academy-filter-btn ${
                  activeFilter === tab.id ? "is-active" : ""
                }`}
                onClick={() => setActiveFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="cva-academy-track-list">
            {filteredTracks.map((track) => (
              <article
                key={track.id}
                id={track.id}
                className="cva-academy-track-row cva-academy-track-row-tinted"
              >
                <div className="cva-academy-track-media image-fallback-frame">
                  <img
                    src={track.image}
                    alt={track.alt}
                    className={track.imageClass || undefined}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="cva-academy-track-body">
                  <div className="cva-academy-track-meta">
                    <span className="cva-academy-track-num">
                      {track.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{track.focusLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{track.formatNote}</span>
                  </div>

                  <h3 className="cva-academy-track-title">{track.title}</h3>
                  <p className="cva-academy-track-summary">{track.summary}</p>

                  <ul className="cva-academy-modules">
                    {track.modules.map((mod) => (
                      <li key={mod}>{mod}</li>
                    ))}
                  </ul>

                  <Link
                    to="/contact?subject=CVA%20Academy%20Training%20%26%20Programmes"
                    className="editorial-link"
                  >
                    Enquire About {track.shortTitle}
                    <FiArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Formats & Who Should Attend */}
      <section className="section-block section-surface-tint">
        <div className="cva-container">
          <div className="cva-academy-split-columns">
            <div className="cva-academy-col">
              <span className="section-kicker">How Training Is Delivered</span>
              <h2 className="section-heading">Practical Delivery Formats</h2>
              <p className="section-lead cva-academy-col-lead">
                Programmes are structured around site demonstrations, real operational
                workflows, and actionable checklists tailored to partner needs.
              </p>
              <div className="cva-academy-numbered-list">
                {ACADEMY_FORMATS.map((item) => (
                  <div key={item.number} className="cva-academy-numbered-item">
                    <span className="cva-academy-item-num">{item.number}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="cva-academy-col">
              <span className="section-kicker">Participant Profiles</span>
              <h2 className="section-heading">Who CVA Academy Serves</h2>
              <p className="section-lead cva-academy-col-lead">
                Designed for individuals and organizations building serious commercial
                capability across primary production and value chains.
              </p>
              <div className="cva-academy-audience-list">
                {ACADEMY_AUDIENCES.map((audience) => (
                  <div key={audience.title} className="cva-academy-audience-item">
                    <h3>{audience.title}</h3>
                    <p>{audience.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="section-block section-surface-dark">
        <div className="cva-container cva-academy-cta-inner">
          <div>
            <span className="section-kicker">Training &amp; Institutional Cohorts</span>
            <h2 className="section-heading">
              Build Operational Discipline Across Your Agribusiness Team
            </h2>
            <p className="section-lead">
              Contact our Port Harcourt office to discuss upcoming practical workshops,
              custom staff onboarding, or institutional agribusiness training cohorts.
            </p>
          </div>
          <Link
            to="/contact?subject=CVA%20Academy%20Training%20%26%20Programmes"
            className="btn-light-cva"
          >
            <span>Enquire About Academy</span>
            <span className="btn-circle-arrow" aria-hidden="true">
              <FiArrowUpRight />
            </span>
          </Link>
        </div>
      </section>

      {activeMedia && (
        <div
          className="cva-academy-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeMedia.title}
          onClick={closeLightbox}
        >
          <div
            className="cva-academy-lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cva-academy-lightbox-topbar">
              <span className="cva-academy-lightbox-counter">
                {String(selectedMediaIndex + 1).padStart(2, "0")} /{" "}
                {String(ACADEMY_MEDIA.length).padStart(2, "0")} · {activeMedia.category}
                {activeMedia.mediaType === "video" ? " · Video" : ""}
              </span>
              <button
                type="button"
                className="cva-academy-lightbox-close"
                onClick={closeLightbox}
                aria-label="Close media viewer"
              >
                <FiX />
              </button>
            </div>

            <div className="cva-academy-lightbox-media">
              {activeMedia.mediaType === "video" ? (
                <video
                  key={activeMedia.id}
                  src={activeMedia.video}
                  poster={activeMedia.image}
                  controls
                  autoPlay
                  playsInline
                  className="cva-academy-lightbox-video"
                />
              ) : (
                <img
                  src={activeMedia.image}
                  alt={activeMedia.alt}
                  referrerPolicy="no-referrer"
                />
              )}
            </div>

            <div className="cva-academy-lightbox-footer">
              <div>
                <h3 className="cva-academy-lightbox-title">{activeMedia.title}</h3>
                <p className="cva-academy-lightbox-caption">{activeMedia.caption}</p>
              </div>
              <div className="cva-academy-lightbox-nav">
                <button
                  type="button"
                  className="cva-academy-lightbox-nav-btn"
                  onClick={showPrevMedia}
                  aria-label="Previous training item"
                >
                  <FiArrowLeft />
                </button>
                <button
                  type="button"
                  className="cva-academy-lightbox-nav-btn"
                  onClick={showNextMedia}
                  aria-label="Next training item"
                >
                  <FiArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Academy;
