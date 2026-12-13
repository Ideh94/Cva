import React, { useState, useEffect, useCallback, useMemo } from "react";
import { FiArrowLeft, FiArrowRight, FiMaximize2, FiPlay, FiX } from "react-icons/fi";
import { GALLERY_ITEMS } from "../data/cvaData";
import "./GallerySection.css";

const GALLERY_FILTERS = [
  { id: "All", label: "All Media" },
  { id: "Videos", label: "Field Videos" },
  { id: "Aquaculture", label: "Aquaculture & Fisheries" },
  { id: "CropsLivestock", label: "Crops & Livestock" },
  { id: "ProjectsSupply", label: "Projects & Supply" }
];

function matchesFilter(item, filterId) {
  if (filterId === "All") return true;
  if (filterId === "Videos") return item.mediaType === "video";
  if (filterId === "Aquaculture") {
    return item.category === "Production Systems" || item.category === "Farm Operations";
  }
  if (filterId === "CropsLivestock") {
    return item.category === "Crop Development" || item.category === "Livestock Operations";
  }
  if (filterId === "ProjectsSupply") {
    return (
      item.category === "Agricultural Projects" ||
      item.category === "Value Addition" ||
      item.category === "Market Access"
    );
  }
  return true;
}

function GallerySection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredItems = useMemo(
    () => GALLERY_ITEMS.filter((item) => matchesFilter(item, activeFilter)),
    [activeFilter]
  );

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    setSelectedIndex(null);
  };

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    selectedIndex !== null && filteredItems[selectedIndex]
      ? filteredItems[selectedIndex]
      : null;

  return (
    <section
      id="gallery"
      className="section-block section-surface-white cva-gallery-section"
      aria-labelledby="gallery-heading"
    >
      <div className="cva-container">
        <div className="cva-gallery-header">
          <div>
            <span className="section-kicker">Operations &amp; Field Activity</span>
            <h2 id="gallery-heading" className="section-heading">
              Agribusiness Gallery
            </h2>
          </div>
          <p className="section-lead cva-gallery-lead">
            Visual documentation across agricultural project development, commercial
            aquaculture, irrigated crop cultivation, livestock units, value addition, and
            field clips. Select any photograph or video to view or play.
          </p>
        </div>

        <div
          className="cva-gallery-filters"
          role="tablist"
          aria-label="Filter gallery by category or media type"
        >
          {GALLERY_FILTERS.map((tab) => {
            const count = GALLERY_ITEMS.filter((item) => matchesFilter(item, tab.id)).length;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.id}
                className={`cva-gallery-filter-btn ${
                  activeFilter === tab.id ? "is-active" : ""
                }`}
                onClick={() => handleFilterChange(tab.id)}
              >
                <span>{tab.label}</span>
                <span className="cva-gallery-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="cva-gallery-grid">
          {filteredItems.map((item, idx) => {
            const isVideo = item.mediaType === "video";
            return (
              <button
                key={item.id}
                type="button"
                className="cva-gallery-card"
                onClick={() => setSelectedIndex(idx)}
                aria-label={
                  isVideo
                    ? `Play video: ${item.title}`
                    : `Enlarge photograph: ${item.title}`
                }
              >
                <div className="cva-gallery-thumb image-fallback-frame">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className={item.imageClass || undefined}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  {isVideo && (
                    <span className="cva-gallery-video-tag" aria-hidden="true">
                      <FiPlay />
                      <span>Video{item.duration ? ` · ${item.duration}` : ""}</span>
                    </span>
                  )}
                  <span className="cva-gallery-zoom-hint" aria-hidden="true">
                    {isVideo ? <FiPlay /> : <FiMaximize2 />}
                  </span>
                </div>
                <div className="cva-gallery-meta">
                  <span className="cva-gallery-category">{item.category}</span>
                  <h3 className="cva-gallery-title">{item.title}</h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activeItem && (
        <div
          className="cva-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
        >
          <div
            className="cva-lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cva-lightbox-topbar">
              <span className="cva-lightbox-counter">
                {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                {String(filteredItems.length).padStart(2, "0")} · {activeItem.category}
                {activeItem.mediaType === "video" ? " · Video" : ""}
              </span>
              <button
                type="button"
                className="cva-lightbox-close"
                onClick={closeLightbox}
                aria-label="Close media viewer"
              >
                <FiX />
              </button>
            </div>

            <div className="cva-lightbox-media">
              {activeItem.mediaType === "video" ? (
                <video
                  key={activeItem.id}
                  src={activeItem.video}
                  poster={activeItem.image}
                  controls
                  autoPlay
                  playsInline
                  className="cva-lightbox-video"
                />
              ) : (
                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  referrerPolicy="no-referrer"
                />
              )}
            </div>

            <div className="cva-lightbox-footer">
              <div>
                <h3 className="cva-lightbox-title">{activeItem.title}</h3>
                <p className="cva-lightbox-caption">{activeItem.caption}</p>
              </div>
              <div className="cva-lightbox-nav">
                <button
                  type="button"
                  className="cva-lightbox-nav-btn"
                  onClick={showPrev}
                  aria-label="Previous media item"
                >
                  <FiArrowLeft />
                </button>
                <button
                  type="button"
                  className="cva-lightbox-nav-btn"
                  onClick={showNext}
                  aria-label="Next media item"
                >
                  <FiArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default GallerySection;
