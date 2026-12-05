import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Keyboard } from "swiper/modules";
import {
  RiArrowLeftLine,
  RiArrowRightSLine,
  RiArrowLeftSLine,
  RiCloseLine,
  RiFolder3Line,
} from "@remixicon/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const GRAPHICS_FOLDERS_API = "/api/graphics/folders";
const GRAPHICS_IMAGES_API = "/api/graphics/images";

const GraphicsSection = () => {
  const [folders, setFolders] = useState([]);
  const [foldersLoading, setFoldersLoading] = useState(true);
  const [foldersError, setFoldersError] = useState("");

  const [selectedFolder, setSelectedFolder] = useState(null);
  const [images, setImages] = useState([]);
  const [imagesLoading, setImagesLoading] = useState(false);
  const [imagesError, setImagesError] = useState("");

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Level 1: Fetch dynamic client folders
  useEffect(() => {
    const controller = new AbortController();

    const fetchFolders = async () => {
      try {
        setFoldersLoading(true);
        setFoldersError("");

        const res = await fetch(GRAPHICS_FOLDERS_API, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`Server error: ${res.status}`);
        }
        const data = await res.json();
        if (!data.success) {
          throw new Error(data.message || "Failed to load graphic folders.");
        }

        setFolders(Array.isArray(data.folders) ? data.folders : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setFoldersError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setFoldersLoading(false);
        }
      }
    };

    fetchFolders();
    return () => controller.abort();
  }, []);

  // Level 2: Fetch images inside selected client folder
  useEffect(() => {
    if (!selectedFolder) return;

    const controller = new AbortController();

    const fetchImages = async () => {
      try {
        setImagesLoading(true);
        setImagesError("");

        const url = `${GRAPHICS_IMAGES_API}?folder=${encodeURIComponent(
          selectedFolder.path
        )}`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) {
          throw new Error(`Server error: ${res.status}`);
        }
        const data = await res.json();
        if (!data.success) {
          throw new Error(data.message || "Failed to load client images.");
        }

        setImages(Array.isArray(data.images) ? data.images : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setImagesError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setImagesLoading(false);
        }
      }
    };

    fetchImages();
    return () => controller.abort();
  }, [selectedFolder]);

  // Escape key & body scroll lock for full-screen Swiper lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex]);

  const openLightbox = (index) => {
    setCurrentSlide(index);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  // ----------------------------------------
  // LEVEL 1 VIEW: CLIENT FOLDERS
  // ----------------------------------------
  if (!selectedFolder) {
    if (foldersLoading) {
      return (
        <p className="text-gray-400 text-center py-10">
          Loading graphic client folders...
        </p>
      );
    }

    if (foldersError) {
      return (
        <div className="text-red-400 text-center py-10">
          <p>{foldersError}</p>
        </div>
      );
    }

    if (folders.length === 0) {
      return (
        <p className="text-gray-400 text-center py-10">
          No client folders found in Graphics.
        </p>
      );
    }

    return (
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {folders.map((folder) => (
          <button
            key={folder.id}
            type="button"
            onClick={() => {
              setImages([]);
              setSelectedFolder(folder);
            }}
            className="
              group w-full text-left rounded-xl overflow-hidden
              border border-white/15 bg-[#09090b]
              transition-colors duration-300
              hover:border-white/40 cursor-pointer
            "
          >
            <div className="relative w-full aspect-[4/3] overflow-hidden bg-black flex items-center justify-center">
              {folder.cover ? (
                <img
                  src={folder.cover}
                  alt={folder.name}
                  loading="lazy"
                  className="
                    w-full h-full object-cover
                    transition-transform duration-500
                    group-hover:scale-[1.03]
                  "
                />
              ) : (
                <RiFolder3Line
                  size={44}
                  className="text-gray-500 group-hover:text-gray-300 transition-colors"
                />
              )}

              <div
                className="
                  pointer-events-none absolute inset-0
                  bg-gradient-to-t from-black/75 via-transparent to-black/25
                  opacity-80 group-hover:opacity-50 transition-opacity duration-300
                "
              />
            </div>

            <div className="p-4 sm:p-5 flex items-center justify-between gap-2">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {folder.name}
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">Client Gallery</p>
              </div>
              <span className="text-xs px-3 py-1 rounded-full border border-white/15 text-gray-300 group-hover:border-white/40 group-hover:text-white transition-colors">
                Open
              </span>
            </div>
          </button>
        ))}
      </div>
    );
  }

  // ----------------------------------------
  // LEVEL 2 VIEW: CLIENT IMAGE GALLERY
  // ----------------------------------------
  return (
    <div className="w-full flex flex-col gap-6">
      {/* Header / Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <button
          type="button"
          onClick={() => setSelectedFolder(null)}
          className="
            inline-flex items-center gap-2
            px-4 py-2 rounded-full text-xs sm:text-sm
            bg-black text-gray-300 border border-white/15
            hover:border-white/40 hover:text-white
            transition-colors cursor-pointer
          "
        >
          <RiArrowLeftLine size={16} />
          All Clients
        </button>

        <div className="text-right">
          <h3 className="text-lg sm:text-xl font-bold text-white">
            {selectedFolder.name}
          </h3>
          {!imagesLoading && !imagesError && (
            <p className="text-xs text-gray-400">
              {images.length} {images.length === 1 ? "work" : "works"}
            </p>
          )}
        </div>
      </div>

      {imagesLoading && (
        <p className="text-gray-400 text-center py-10">
          Loading {selectedFolder.name} gallery...
        </p>
      )}

      {!imagesLoading && imagesError && (
        <p className="text-red-400 text-center py-10">{imagesError}</p>
      )}

      {!imagesLoading && !imagesError && images.length === 0 && (
        <p className="text-gray-400 text-center py-10">
          No images found in {selectedFolder.name}.
        </p>
      )}

      {!imagesLoading && !imagesError && images.length > 0 && (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 w-full min-w-0">
          {images.map((img, index) => (
            <button
              key={img.id}
              type="button"
              onClick={() => openLightbox(index)}
              className="
                group block w-full min-w-0 max-w-full
                break-inside-avoid mb-6
                rounded-xl overflow-hidden
                border border-white/15 bg-[#09090b] text-left
                transition-colors duration-300
                hover:border-white/40 cursor-pointer
              "
            >
              <div className="w-full bg-black overflow-hidden">
                <img
                  src={img.thumbnail || img.mediaSrc}
                  alt={img.title}
                  loading="lazy"
                  className="
                    w-full h-auto block
                    transition-transform duration-500
                    group-hover:scale-[1.02]
                  "
                />
              </div>

              <div className="p-4">
                <h4 className="text-sm sm:text-base font-semibold text-white leading-snug break-words">
                  {img.title}
                </h4>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* FULL-SCREEN SWIPER LIGHTBOX */}
      {lightboxIndex !== null && images.length > 0 && (
        <div
          className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-md flex flex-col justify-between"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedFolder.name} gallery lightbox`}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-sm font-medium text-gray-200">
                {selectedFolder.name}
              </span>
              <span className="text-xs sm:text-sm text-gray-400">
                {currentSlide + 1} / {images.length}
              </span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery"
              className="
                inline-flex items-center justify-center
                h-10 w-10 rounded-full
                border border-white/20 bg-black/70 text-white
                hover:border-white/50 hover:bg-white/10
                transition-colors cursor-pointer
              "
            >
              <RiCloseLine size={22} />
            </button>
          </div>

          {/* Swiper Area */}
          <div className="relative flex-1 w-full min-h-0 flex items-center justify-center px-2 sm:px-12 py-4">
            <Swiper
              modules={[Navigation, Pagination, Keyboard]}
              initialSlide={lightboxIndex}
              slidesPerView={1}
              spaceBetween={24}
              keyboard={{ enabled: true }}
              pagination={{ clickable: true }}
              navigation={{
                prevEl: ".graphics-swiper-prev",
                nextEl: ".graphics-swiper-next",
              }}
              onSlideChange={(swiper) => setCurrentSlide(swiper.activeIndex)}
              style={{
                "--swiper-pagination-color": "#ffffff",
                "--swiper-pagination-bullet-inactive-color": "#9ca3af",
                "--swiper-pagination-bullet-inactive-opacity": "0.5",
              }}
              className="w-full h-full graphics-swiper"
            >
              {images.map((img) => (
                <SwiperSlide
                  key={img.id}
                  className="!flex flex-col items-center justify-center gap-3"
                >
                  <img
                    src={img.mediaSrc}
                    alt={img.title}
                    className="max-h-[76vh] max-w-[90vw] w-auto h-auto object-contain select-none"
                  />
                  <p className="text-xs sm:text-sm text-gray-300 text-center px-4 pb-6">
                    {img.title}
                  </p>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Prev / Next Arrows */}
            <button
              type="button"
              aria-label="Previous image"
              className="
                graphics-swiper-prev
                hidden sm:flex items-center justify-center
                absolute left-4 top-1/2 -translate-y-1/2 z-20
                h-11 w-11 rounded-full
                border border-white/20 bg-black/75 text-white
                hover:border-white/50 hover:bg-white/10
                disabled:opacity-30 disabled:pointer-events-none
                transition-colors cursor-pointer
              "
            >
              <RiArrowLeftSLine size={24} />
            </button>

            <button
              type="button"
              aria-label="Next image"
              className="
                graphics-swiper-next
                hidden sm:flex items-center justify-center
                absolute right-4 top-1/2 -translate-y-1/2 z-20
                h-11 w-11 rounded-full
                border border-white/20 bg-black/75 text-white
                hover:border-white/50 hover:bg-white/10
                disabled:opacity-30 disabled:pointer-events-none
                transition-colors cursor-pointer
              "
            >
              <RiArrowRightSLine size={24} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GraphicsSection;
