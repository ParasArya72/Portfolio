
import React, {
  memo,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import GLightbox from "glightbox";
import GraphicsSection from "./GraphicsSection";

import {
  RiPlayFill,
  RiFilmLine,
  RiImageLine,
  RiVolumeMuteLine,
} from "@remixicon/react";

import "glightbox/dist/css/glightbox.min.css";

// Backend API
const API_URL = "/api/creative-works";

// Aspect ratio classes
const ASPECT_CLASS_MAP = {
  "9/16": "aspect-[9/16]",
  "16/9": "aspect-video",
  "3/2": "aspect-[3/2]",
  other: "aspect-video",
};

// Filters
const FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "video", label: "Video & Reels" },
  { id: "graphic", label: "Graphic Design" },
];

// ------------------------------------------
// VIDEO CARD
// ------------------------------------------

const WorkCard = memo(function WorkCard({ work }) {
  const videoRef = useRef(null);
  const isVideo = work.type !== "image";

  const [isHoverPlaying, setIsHoverPlaying] =
    useState(false);

  const aspectClass =
    ASPECT_CLASS_MAP[work.aspect] || "aspect-video";

  // Hover preview
  const handleMouseEnter = () => {
    const video = videoRef.current;

    if (!video) return;

    video.muted = true;

    const playPromise = video.play();

    if (playPromise) {
      playPromise
        .then(() => setIsHoverPlaying(true))
        .catch(() => setIsHoverPlaying(false));
    }
  };

  // Stop preview
  const handleMouseLeave = () => {
    const video = videoRef.current;

    if (!video) return;

    video.pause();
    video.currentTime = 0;

    setIsHoverPlaying(false);
  };

  // Stop card preview before opening lightbox
  const handleClick = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsHoverPlaying(false);
    }
  };

  return (
    <a
      href={work.mediaSrc}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className="
        glightbox-creative
        group block w-full min-w-0
        max-w-full break-inside-avoid mb-6
        rounded-xl overflow-hidden
        border border-white/15
        bg-[#09090b] text-left
        transition-colors duration-300
        hover:border-white/40 cursor-pointer
      "
      data-gallery="creative-portfolio"
      data-type={isVideo ? "video" : "image"}
      data-aspect={work.aspect}
      data-width={
        work.aspect === "9/16" ? "420px" : "92vw"
      }
      data-title={work.title}
      data-description={`${work.tag} — ${work.description}`}
    >

      {/* VIDEO CONTAINER */}

      <div
        className={`
          relative w-full ${aspectClass}
          overflow-hidden bg-black
        `}
      >

        {isVideo ? (
          <video
            ref={videoRef}
            src={work.mediaSrc}
            poster={work.thumbnail}
            muted
            loop
            playsInline
            preload="metadata"
            className="
              w-full h-full object-cover
              transition-transform duration-500
              group-hover:scale-[1.03]
            "
          />
        ) : (
          <img
            src={work.thumbnail || work.mediaSrc}
            alt={work.title}
            loading="lazy"
            className="
              w-full h-full object-cover
              transition-transform duration-500
              group-hover:scale-[1.03]
            "
          />
        )}

        {/* Gradient */}

        <div
          className="
            pointer-events-none absolute inset-0
            bg-gradient-to-t from-black/75
            via-transparent to-black/35
            opacity-80 group-hover:opacity-50
            transition-opacity duration-300
          "
        />

        {/* Type Pill */}

        <span
          className="
            absolute top-2 left-2 sm:top-3 sm:left-3
            inline-flex items-center gap-1.5
            rounded-full bg-black/80 backdrop-blur-sm
            border border-white/20
            px-2 py-1 sm:px-3
            text-[10px] sm:text-[11px]
            uppercase tracking-wider text-white
          "
        >
          {isVideo ? (
            <>
              <RiFilmLine size={13} />
              Video
            </>
          ) : (
            <>
              <RiImageLine size={13} />
              Graphic
            </>
          )}
        </span>

        {/* Aspect Ratio Pill */}

        <span
          className="
            absolute top-2 right-2 sm:top-3 sm:right-3
            max-w-[52%] truncate
            rounded-full bg-black/80
            border border-white/20
            px-2 py-1 sm:px-3
            text-[10px] sm:text-[11px]
            text-gray-200
          "
        >
          {work.tag}
        </span>

        {/* Play Indicator */}

        {isVideo &&
          (isHoverPlaying ? (
            <span
              className="
                absolute bottom-2 right-2
                inline-flex items-center gap-1.5
                rounded-full bg-black/80
                border border-white/25
                px-2 py-1 text-[10px] text-white
              "
            >
              <RiVolumeMuteLine size={13} />
              Muted Preview
            </span>
          ) : (
            <div
              className="
                absolute inset-0 flex items-center
                justify-center
              "
            >
              <div
                className="
                  flex h-12 w-12 items-center
                  justify-center rounded-full
                  bg-black/75 border border-white/35
                  text-white backdrop-blur-sm
                  transition-transform duration-300
                  group-hover:scale-110
                "
              >
                <RiPlayFill
                  size={24}
                  className="translate-x-0.5"
                />
              </div>
            </div>
          ))}

      </div>

      {/* CAPTION */}

      <div className="p-4 sm:p-5 flex flex-col gap-3 min-w-0">

        <div className="flex items-start justify-between gap-2">

          <h3
            className="
              text-base sm:text-lg md:text-xl
              font-bold text-white leading-snug
              break-words
            "
          >
            {work.title}
          </h3>

        </div>

        <p className="
          text-xs sm:text-sm
          text-gray-400 leading-relaxed
        ">
          {work.description}
        </p>

        {/* Tools */}

        <div className="flex flex-wrap gap-1.5 pt-1">

          {(work.tools || []).map((tool) => (
            <span
              key={tool}
              className="
                text-[11px] px-2.5 py-1
                rounded-full border border-white/15
                text-gray-300
              "
            >
              {tool}
            </span>
          ))}

        </div>

      </div>

    </a>
  );
});

// ------------------------------------------
// MAIN COMPONENT
// ------------------------------------------

const CreativeWorks = () => {

  const [activeFilter, setActiveFilter] =
    useState("all");

  const [creativeWorks, setCreativeWorks] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  // ----------------------------------------
  // FETCH CLOUDINARY VIDEOS
  // ----------------------------------------

  useEffect(() => {

    const controller = new AbortController();

    const fetchWorks = async () => {

      try {

        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `Server error: ${response.status}`
          );
        }

        const data = await response.json();

        // IMPORTANT:
        // Backend response is:
        // { success: true, total: 1, works: [] }

        if (!data.success) {
          throw new Error(
            data.message ||
            "Failed to fetch creative works."
          );
        }

        // Correctly extract works array
        const works = Array.isArray(data.works)
          ? data.works
          : [];

        setCreativeWorks(works);

        console.log(
          "Cloudinary videos loaded:",
          works.length
        );

      } catch (err) {

        if (err.name !== "AbortError") {

          console.error(
            "Fetch error:",
            err
          );

          setError(err.message);
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    };

    fetchWorks();

    return () => {
      controller.abort();
    };

  }, []);

  // ----------------------------------------
  // FILTER PROJECTS
  // ----------------------------------------

  const filteredWorks = useMemo(() => {

    if (activeFilter === "all") {
      return creativeWorks;
    }

    return creativeWorks.filter(
      (item) => item.category === activeFilter
    );

  }, [activeFilter, creativeWorks]);

  // ----------------------------------------
  // INITIALIZE GLIGHTBOX
  // ----------------------------------------

  useEffect(() => {

    if (activeFilter === "graphic" || loading || filteredWorks.length === 0) {
      return;
    }

    const lightbox = GLightbox({

      selector: ".glightbox-creative",

      touchNavigation: true,
      keyboardNavigation: true,

      closeButton: true,
      loop: true,

      autoplayVideos: true,

      zoomable: true,
      draggable: true,

      openEffect: "zoom",
      closeEffect: "zoom",
      slideEffect: "slide",

      descPosition: "bottom",

      videosWidth: "92vw",

    });

    return () => {
      lightbox.destroy();
    };

  }, [activeFilter, loading, filteredWorks]);

  // ----------------------------------------
  // MAIN UI
  // ----------------------------------------

  return (

    <section
      id="projects"
      className="
        relative z-20 w-full max-w-[100vw]
        overflow-x-clip bg-black
        px-4 pt-20 pb-16
        sm:pt-24 sm:pb-20 md:px-12
      "
    >

      <div
        className="
          max-w-6xl mx-auto w-full min-w-0
          flex flex-col items-center
          gap-8 sm:gap-10
        "
      >

        {/* HEADING */}

        <div
          className="
            flex flex-col items-center gap-3
            text-center w-full min-w-0
          "
        >

          <h2
            className="
              text-gray-100 text-3xl sm:text-4xl
              md:text-5xl lg:text-6xl
              font-bold
            "
          >
            My Creative{" "}

            <span className="text-gray-400">
              Projects.
            </span>

          </h2>

          <p
            className="
              text-gray-400
              text-sm sm:text-base md:text-lg
              max-w-2xl
            "
          >
            Hover any reel to preview on mute —
            click any video to open fullscreen.
          </p>

        </div>

        {/* FILTERS */}

        <div
          className="
            flex flex-wrap items-center
            justify-center gap-2 sm:gap-3 w-full
          "
        >

          {FILTERS.map((filter) => {

            const isActive =
              activeFilter === filter.id;

            return (

              <button
                key={filter.id}
                type="button"
                onClick={() =>
                  setActiveFilter(filter.id)
                }
                className={`
                  px-3.5 py-2
                  sm:px-5 sm:py-2.5
                  rounded-full text-xs sm:text-sm
                  border whitespace-nowrap
                  transition-colors duration-200
                  cursor-pointer

                  ${
                    isActive
                      ? "bg-white text-black border-white font-bold"
                      : "bg-black text-gray-300 border-white/15 hover:border-white/40 hover:text-white"
                  }
                `}
              >
                {filter.label}
              </button>

            );
          })}

        </div>

        {/* GRAPHICS 2-LEVEL NAVIGATION */}

        {activeFilter === "graphic" && <GraphicsSection />}

        {/* LOADING */}

        {activeFilter !== "graphic" && loading && (

          <p className="
            text-gray-400
            text-center py-10
          ">
            Loading creative projects...
          </p>

        )}

        {/* ERROR */}

        {activeFilter !== "graphic" && !loading && error && (

          <div className="
            text-red-400
            text-center py-10
          ">

            <p>{error}</p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="
                mt-4 text-white underline
                cursor-pointer
              "
            >
              Try Again
            </button>

          </div>

        )}

        {/* EMPTY STATE */}

        {activeFilter !== "graphic" &&
          !loading &&
          !error &&
          filteredWorks.length === 0 && (

            <p className="
              text-gray-400
              text-center py-10
            ">
              No creative projects found.
            </p>

          )}

        {/* MASONRY GRID */}

        {activeFilter !== "graphic" &&
          !loading &&
          !error &&
          filteredWorks.length > 0 && (

            <div
              className="
                columns-1 sm:columns-2 lg:columns-3
                gap-4 sm:gap-6
                w-full min-w-0
              "
            >

              {filteredWorks.map((work) => (

                <WorkCard
                  key={work.id}
                  work={work}
                />

              ))}

            </div>

          )}

      </div>

    </section>

  );
};

export default CreativeWorks;
