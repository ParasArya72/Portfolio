import React, { memo } from "react";
import { RiArrowRightLine } from "@remixicon/react";

const SERVICES = [
  {
    title: "Website Development",
    desc: "Fast, scalable, and responsive websites built with modern technologies like React.",
  },
  {
    title: "Website Design",
    desc: "Clean and modern designs focused on usability, branding, and user engagement.",
  },
  {
    title: "UI/UX Design",
    desc: "User-centered interfaces that enhance experience and improve conversions.",
  },
  {
    title: "Graphic Design",
    desc: "Creative visuals including banners, social media posts, and branding assets.",
  },
  {
    title: "SEO Optimization",
    desc: "Optimized websites to rank better on search engines and drive organic traffic.",
  },
];

const ServiceCard = memo(function ServiceCard({ service, index }) {
  const handleContactClick = () => {
    // Scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="h-screen flex items-center justify-center sticky top-24 md:top-28"
      style={{ zIndex: index + 1 }}
    >
      <div
        className="w-full max-w-5xl rounded-2xl overflow-hidden relative transition-transform duration-500 bg-black border border-gray-700 p-8 md:p-12 flex flex-col justify-between hover:border-green-500 hover:shadow-2xl hover:shadow-green-500/20"
        style={{
          minHeight: `${420 - index * 1}px`,
          transform: `translateY(${index * 40}px)`
        }}
      >
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-200 mb-4 sm:mb-6">
            {service.title}
          </h2>

          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed">
            {service.desc}
          </p>
        </div>

<a href="#contact">
        <button
          onClick={handleContactClick}
          className="mt-8 inline-flex items-center gap-2 bg-green-500 text-black px-5 py-3 sm:px-6 sm:py-4 rounded-full font-bold text-sm sm:text-base hover:bg-green-600 transition-all duration-300 hover:scale-105 w-fit"
          >
          Get Started
          <RiArrowRightLine />
        </button>
          </a>
      </div>
    </div>
  );
});

const Service = () => {
  return (
    <>
      {/* Divider */}
      <hr className="w-4/5 mx-auto border-gray-700" />

      <section className="bg-black/90 text-white w-full px-4 py-16 md:px-12">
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

export default Service;