import React, { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const SKILLS = [
  { name: "Graphic Design" },
  { name: "Video Editing" },
  { name: "Motion Graphics" },
  { name: "Video Shooting" },
  { name: "Logo Design" },
  { name: "Packaging Design" },
  { name: "Social Media Management" },
];

const CreativeScroller = () => {
  const scrollerRef = useRef(null);

  useGSAP(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const scrollerWidth = scroller.scrollWidth / 2;
    if (!scrollerWidth) return;

    gsap.to(scroller, {
      x: -scrollerWidth,
      duration: 40,
      ease: "linear",
      repeat: -1,
    });
  }, []);

  return (
    <div className="relative">
      <div className="w-full h-16 sm:h-20 md:h-24 bg-black overflow-hidden relative z-10">
        <div className="absolute left-0 top-0 h-full w-16 sm:w-24 md:w-32 bg-linear-to-r from-black to-transparent z-20 pointer-events-none"></div>
        <div className="absolute right-0 top-0 h-full w-16 sm:w-24 md:w-32 bg-linear-to-l from-black to-transparent z-20 pointer-events-none"></div>

        <div
          ref={scrollerRef}
          className="flex absolute gap-12 sm:gap-20 md:gap-30 items-center h-full px-0 will-change-transform"
        >
          {SKILLS.map((skill, index) => (
            <div
              key={`first-${index}`}
              className="flex flex-col items-center justify-center shrink-0 text-white font-light"
            >
              <h4 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-medium mt-1 sm:mt-2 whitespace-nowrap">
                {skill.name}
              </h4>
            </div>
          ))}
          {SKILLS.map((skill, index) => (
            <div
              key={`second-${index}`}
              className="flex flex-col items-center justify-center shrink-0 text-white font-light"
            >
              <h4 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-medium mt-1 sm:mt-2 whitespace-nowrap">
                {skill.name}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CreativeScroller;
