import React, { useEffect, useRef } from "react";
import { RiSendPlaneFill } from "@remixicon/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Home = () => {
  const emojiRef = useRef(null);
  const mainRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    if (!emojiRef.current || !mainRef.current) return;

    // Emoji scroll animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: mainRef.current,
        start: "top center",
        end: "bottom center",
        scrub: 1,
      },
    });

    tl.to(
      emojiRef.current,
      { rotation: 25, duration: 0.5 },
      0
    ).to(
      emojiRef.current,
      { rotation: -25, duration: 0.5 },
      0.5
    );

    // X-axis center flip animation (on load)
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        {
          rotateX: 90,
          opacity: 0,
          transformOrigin: "center center", // ✅ center flip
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
      className="w-full min-h-screen relative"
      style={{ perspective: "1000px" }} // required for 3D
    >
      <div className="min-h-screen w-full bg-black flex items-center justify-center relative px-4 py-16 md:px-12">
        
        <div className="w-11/12 h-full flex flex-col lg:flex-row justify-between items-center gap-12 py-20 lg:py-0">
          
          {/* LEFT CONTENT */}
          <div className="relative z-30 w-full lg:w-2/5 flex flex-col gap-6 items-start">
            
            <div className="flex flex-wrap gap-2 font-bold items-center">
              <h2 className="text-gray-200 text-3xl min-[400px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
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

            <div className="flex items-center flex-wrap">
              <h4 className="text-2xl sm:text-3xl md:text-4xl">I</h4>
              <span className="text-rotate duration-10000 ease-out text-2xl sm:text-3xl md:text-4xl leading-loose">
                <span className="flex flex-col px-2">
                  <span>DESIGN</span>
                  <span>DEVELOP</span>
                  <span>SCALE</span>
                  <span>SHIP DIGITAL EXPERIENCES.</span>
                </span>
              </span>
            </div>

            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-100 leading-relaxed max-w-prose">
              Web Developer focused on building modern, responsive digital experiences. I combine thoughtful design, clean development, and performance to create websites that look great and work seamlessly. 
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
                <a href="resume/resume.pdf">
              <button className="bg-green-500 text-black text-sm sm:text-base px-5 py-3 sm:px-6 sm:py-4 md:py-5 rounded-full flex items-center justify-center hover:bg-green-600 transition hover:scale-105">
                  Download Resume
              </button>
                  </a>

                <a href="#projects" className="flex items-center gap-2">
              <button className="group border border-white text-white text-sm sm:text-base px-5 py-3 sm:px-6 sm:py-4 md:py-5 rounded-full flex items-center gap-2">
                  View My Work
                  <RiSendPlaneFill className="transition-transform duration-300 group-hover:-rotate-45" />
              </button>
                </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          {/* <img
            src="https://placehold.co/600X700"
            alt="Paras"
            className="w-full max-w-md lg:w-auto"
          /> */}
          <div className="relative lg:w-1/2">
            <img
              src="videos/hero.gif"
              alt="Paras "
              className="h-full max-h-md object-contain"
              decoding="async"
              fetchPriority="high"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black to-transparent" />
          </div>
          {/* <video src="/videos/paras.mp4" autoPlay muted loop className="w-full max-w-md lg:w-auto" /> */}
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
          <h1 className="font-normal text-3xl min-[400px]:text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl text-transparent [-webkit-text-stroke:1px_white] text-center sm:text-right leading-tight">
            Web <br /> Developer
          </h1>
        </div>

      </div>
    </main>
  );
};

export default Home;