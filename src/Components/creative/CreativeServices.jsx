import React, { memo } from "react";
import { RiArrowRightLine } from "@remixicon/react";

const SERVICES = [
  {
    title: "Logo Design & Branding",
    desc: "Memorable logos, brand marks, and full visual identity systems crafted in Illustrator, CorelDraw, and Photoshop.",
  },
  {
    title: "Packaging & Print Design",
    desc: "Retail-ready box packaging, product labels, brochures, and print layouts engineered in CorelDraw, Illustrator, and InDesign.",
  },
  {
    title: "Video Editing & Motion Graphics",
    desc: "High-retention reels, commercial cuts, kinetic typography, and visual effects crafted in Premiere Pro and After Effects.",
  },
  {
    title: "Shooting & Production",
    desc: "On-set camera shooting, lighting, framing, and brand shoot direction tailored for products, creators, and campaigns.",
  },
  {
    title: "Social Media Management",
    desc: "End-to-end social media creatives, Canva templates, reels scheduling, feed consistency, and campaign visuals that grow brands.",
  },
];

const ServiceCard = memo(function ServiceCard({ service, index }) {
  const handleContactClick = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="min-h-[85svh] md:h-screen flex items-center justify-center sticky top-16 sm:top-24 md:top-28"
      style={{ zIndex: index + 1 }}
    >
      <div
        className="w-full max-w-5xl rounded-2xl overflow-hidden relative transition-transform duration-500 bg-black border border-gray-700 p-5 sm:p-8 md:p-12 flex flex-col justify-between min-w-0 hover:border-green-500 hover:shadow-2xl hover:shadow-green-500/20"
        style={{
          minHeight: `${Math.max(320, 420 - index)}px`,
          transform: `translateY(${index * 28}px)`,
        }}
      >
        <div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-200 mb-4 sm:mb-6 break-words">
            {service.title}
          </h2>

          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed">
            {service.desc}
          </p>
        </div>

        <a href="#contact">
          <button
            onClick={handleContactClick}
            className="mt-8 inline-flex items-center gap-2 bg-green-500 text-black px-5 py-3 sm:px-6 sm:py-4 rounded-full font-bold text-sm sm:text-base hover:bg-green-600 transition-all duration-300 hover:scale-105 w-fit cursor-pointer"
          >
            Get Started
            <RiArrowRightLine />
          </button>
        </a>
      </div>
    </div>
  );
});

const CreativeServices = () => {
  return (
    <>
      <hr className="w-4/5 mx-auto border-gray-700" />

      <section className="bg-black/90 text-white w-full max-w-[100vw] overflow-x-clip px-4 py-16 pb-32 md:px-12">
        <div className="relative w-full">
          <div className="sticky top-10 z-50 py-6 text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-200 px-2">
              Services I <span className="text-green-500">Provide.</span>
            </h2>
          </div>
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
            />
          ))}
        </div>
      </section>
    </>
  );
};

export default CreativeServices;
