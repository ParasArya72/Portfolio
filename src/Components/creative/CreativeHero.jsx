import React, { useEffect, useRef } from "react";
import { RiSendPlaneFill } from "@remixicon/react";
import gsap from "gsap";

const CreativeHero = () => {
  const emojiRef = useRef(null);
  const mainRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    if (!emojiRef.current || !mainRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: mainRef.current,
        start: "top center",
        end: "bottom center",
        scrub: 1,
      },
    });

    tl.to(emojiRef.current, { rotation: 25, duration: 0.5 }, 0).to(
      emojiRef.current,
      { rotation: -25, duration: 0.5 },
      0.5
    );

    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        {
          rotateX: 90,
          opacity: 0,
          transformOrigin: "center center",
        },
        {
          rotateX: 0,
          opacity: 1,
          duration: 1.5,
          delay: 1,
          ease: "power3.out",
        }
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <main
      ref={mainRef}
      className="w-full max-w-[100vw] min-h-screen relative overflow-x-clip"
      style={{ perspective: "1000px" }}
    >
      <div className="min-h-screen w-full bg-black flex items-center justify-center relative px-4 py-16 md:px-12">
        <div className="w-full max-w-6xl h-full flex flex-col lg:flex-row justify-between items-center gap-8 sm:gap-12 py-16 sm:py-20 lg:py-0 min-w-0">
          {/* LEFT CONTENT */}
          <div className="relative z-30 w-full lg:w-2/5 flex flex-col gap-6 items-start">
            <div className="flex flex-wrap gap-2 font-bold items-center min-w-0">
              <h2 className="text-gray-200 text-3xl min-[400px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl break-words">
                Hi, I'm Paras
              </h2>
              <img
                ref={emojiRef}
                className="w-10 sm:w-12 md:w-16 object-contain shrink-0"
                src="/img/hi.webp"
                alt="waving hand emoji"
                decoding="async"
                fetchPriority="high"
                style={{ transformOrigin: "bottom right" }}
              />
            </div>

            <div className="flex items-center flex-wrap min-w-0">
              <h4 className="text-2xl sm:text-3xl md:text-4xl">I</h4>
              <span className="text-rotate duration-10000 ease-out text-2xl sm:text-3xl md:text-4xl leading-loose min-w-0">
                <span className="flex flex-col px-2">
                  <span>DESIGN</span>
                  <span>EDIT</span>
                  <span>ANIMATE</span>
                  <span>CRAFT VISUAL STORIES.</span>
                </span>
              </span>
            </div>

            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-100 leading-relaxed max-w-prose">
              Graphic Designer, Video Editor &amp; Shooter crafting logos,
              packaging, social media campaigns, motion graphics, and commercial
              edits that make brands stand out.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full">
              <a href="/resume/resume.pdf" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto bg-green-500 text-black text-sm sm:text-base px-5 py-3 sm:px-6 sm:py-4 md:py-5 rounded-full flex items-center justify-center hover:bg-green-600 transition hover:scale-105 cursor-pointer">
                  Download Resume
                </button>
              </a>

              <a href="#projects" className="flex items-center gap-2 w-full sm:w-auto">
                <button className="group w-full sm:w-auto justify-center border border-white text-white text-sm sm:text-base px-5 py-3 sm:px-6 sm:py-4 md:py-5 rounded-full flex items-center gap-2 cursor-pointer">
                  View My Work
                  <RiSendPlaneFill className="transition-transform duration-300 group-hover:-rotate-45" />
                </button>
              </a>
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative w-full lg:w-1/2 min-w-0">
            <img
              src="/videos/hero.gif"
              alt="Paras"
              className="w-full max-w-lg mx-auto h-auto max-h-72 sm:max-h-96 lg:max-h-[28rem] object-contain"
              decoding="async"
              fetchPriority="high"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black to-transparent" />
          </div>
        </div>

        {/* FLIP TEXT */}
        <div
          ref={titleRef}
          className="absolute bottom-3 sm:bottom-4 md:bottom-10 left-4 right-4 sm:left-auto sm:right-4 md:right-10 pointer-events-none"
          style={{
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
          }}
        >
          <h1 className="font-normal text-[clamp(1.75rem,8vw,8rem)] text-transparent [-webkit-text-stroke:1px_white] text-center sm:text-right leading-tight">
            Graphic &amp; <br /> Video Editor
          </h1>
        </div>
      </div>
    </main>
  );
};

export default CreativeHero;
