import React, { useRef } from "react";
import {
  RiInstagramLine,
  RiBehanceFill,
  RiLinkedinFill,
} from "@remixicon/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const calculateExperience = () => {
  const startDate = new Date(2022, 9, 1);
  const today = new Date();

  let years = today.getFullYear() - startDate.getFullYear();
  let months = today.getMonth() - startDate.getMonth();

  if (months < 0) {
    years--;
    months += 12;
  }

  return `${years}. ${months} years`;
};

const CreativeAbout = () => {
  const aboutRef = useRef();
  const experienceText = calculateExperience();

  useGSAP(
    () => {
      gsap.from(aboutRef.current, {
        y: 80,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 100%",
          end: "top 70%",
          scrub: true,
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: aboutRef }
  );

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip bg-black flex items-center justify-center relative px-4 py-16 md:px-12">
      <div className="w-full max-w-6xl h-full flex flex-col lg:flex-row justify-between items-center gap-8 sm:gap-12 py-16 sm:py-20 lg:py-0 min-w-0">
        <div className="w-full lg:w-1/3 flex h-full min-w-0">
          <img
            src="/img/hero.jpg"
            alt="Paras"
            className="w-full max-w-md mx-auto h-auto object-contain"
            loading="lazy"
          />
        </div>

        <div className="relative z-30 w-full lg:w-2/3 flex justify-start flex-col gap-8 items-start min-w-0">
          <div className="flex gap-4 font-bold justify-start text-left items-center">
            <h2
              className="text-gray-200 tracking-normal text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6"
              ref={aboutRef}
            >
              About Me
            </h2>
          </div>

          <p className="w-full text-base sm:text-lg md:text-xl lg:text-2xl font-normal text-gray-100 text-left leading-relaxed">
            With over{" "}
            <span className="text-green-500 font-bold">{experienceText}</span>{" "}
            of experience in Graphic Design, Video Editing, Motion Graphics, and
            on-set Shooting, I work across Photoshop, Illustrator, CorelDraw,
            Canva, InDesign, Premiere Pro, and After Effects to craft impactful
            brand visuals.
          </p>

          <p className="w-full text-base sm:text-lg md:text-xl lg:text-2xl font-normal text-gray-100 text-left leading-relaxed">
            From Logo Design, Packaging, and print-ready layouts to Social Media
            Management, reels, commercial shoots, and motion storytelling, I
            handle the complete visual pipeline from concept and shoot to final
            export.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
            <div className="flex flex-col sm:flex-row flex-wrap gap-6 sm:gap-8 md:gap-12 w-full sm:w-auto items-start sm:items-center">
              <div className="flex flex-col gap-2 sm:gap-4 min-w-0">
                <p className="uppercase text-lg sm:text-xl md:text-2xl">
                  Graphic &amp; Video Editor
                </p>
                <p className="uppercase text-base sm:text-lg md:text-xl">
                  Shooting &amp; Brand Designer • India
                </p>
              </div>
              <div className="flex gap-8">
                <a
                  href="https://www.instagram.com/_ig_paras"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-500 transition ease-in-out hover:scale-110 transform"
                >
                  <RiInstagramLine size={32} />
                </a>
                <a
                  href="https://www.behance.net/parasarya72"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-500 transition ease-in-out hover:scale-110 transform"
                >
                  <RiBehanceFill size={32} />
                </a>
                <a
                  href="https://www.linkedin.com/in/parasarya72"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-500 transition ease-in-out hover:scale-110 transform"
                >
                  <RiLinkedinFill size={32} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreativeAbout;
