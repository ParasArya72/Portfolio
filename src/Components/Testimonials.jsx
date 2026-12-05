import React, { useLayoutEffect, useRef, useState, useCallback, memo } from 'react';
import { RiStarFill } from '@remixicon/react';
import gsap from 'gsap';

const ANIMATION_SPEED = 6;

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Vikas Shrivastava',
    image: 'https://api.dicebear.com/9.x/fun-emoji/svg?flip=false',
    rating: 5,
    designation: 'Ex Arena Animation Head',
    comment:
      'Paras delivered an exceptional website that exceeded all our expectations. His attention to detail and modern design approach truly sets him apart.',
  },
  {
    id: 2,
    name: 'Madhu Prajapati',
    image: 'https://api.dicebear.com/9.x/fun-emoji/svg?flip=false',
    rating: 5,
    designation: 'Director, LKPS India',
    comment:
      'Working with Paras was a breeze. He understood our vision perfectly and created a responsive, user-friendly platform that boosted our engagement.',
  },
  {
    id: 3,
    name: 'Bawa Dheer Singh',
    image: 'https://api.dicebear.com/9.x/fun-emoji/svg?flip=false',
    rating: 5,
    designation: 'Founder, Ramneet Music Academy',
    comment:
      'The quality of code and design is outstanding. Paras is professional, communicative, and delivers on time. Highly recommended!',
  },
  {
    id: 4,
    name: 'Alok Poddar ',
    image: 'https://api.dicebear.com/9.x/fun-emoji/svg?flip=false',
    rating: 5,
    designation: 'Founder, Health First Foundation',
    comment:
      'Best developer I have worked with. Paras brings creativity and technical expertise together seamlessly. A true professional!',
  },
];

const duplicatedStatic = [...TESTIMONIALS, ...TESTIMONIALS];

const StarRating = memo(function StarRating({ rating }) {
  return (
    <div className="flex origin-left scale-90 gap-0.5 sm:scale-100 sm:gap-1">
      {Array.from({ length: rating }, (_, i) => (
        <RiStarFill key={i} className="shrink-0 text-yellow-400" size={18} />
      ))}
    </div>
  );
});

const TestimonialCard = memo(function TestimonialCard({
  testimonial,
  isActive,
  onPointerEnter,
  onPointerLeave,
}) {
  return (
    <article
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      className={`box-border flex max-w-full min-h-0 min-w-0 shrink-0 flex-col items-stretch text-left
      w-[min(28rem,calc(100dvw-2rem))]
      sm:w-[min(31.125rem,calc(100dvw-2.5rem))]
      cursor-pointer overflow-visible rounded-xl border border-gray-700 p-3.5 transition-all duration-300 sm:p-6 md:p-8
      ${isActive ? '-translate-y-2 bg-green-500 text-black shadow-xl' : ''}`}
    >
      {/* Rating */}
      <div className="mb-2.5 sm:mb-4">
        <StarRating rating={testimonial.rating} />
      </div>

      {/* Comment — wrap long words; no fixed min-height on small screens */}
      <p className="mb-3 grow text-[0.8125rem] leading-relaxed wrap-break-words text-pretty sm:mb-6 sm:min-h-20 sm:text-base md:text-lg md:min-h-20">
        {testimonial.comment}
      </p>

      {/* Divider */}
      <div
        className={`mb-3 h-px w-full transition sm:mb-4 ${isActive ? 'bg-black/20' : 'bg-gray-700'}`}
      />

      {/* User Info — stack-friendly on narrow widths */}
      <div className="flex w-full min-w-0 items-start gap-2.5 sm:items-center sm:gap-3">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className={`size-9 shrink-0 rounded-full border object-cover transition sm:size-10 ${isActive ? 'border-black/20' : 'border-gray-700'}`}
          loading="lazy"
        />
        <div className="min-w-0 flex-1 flex flex-col gap-0.5">
          <h4 className="text-sm font-bold leading-snug wrap-break-words sm:text-base">
            {testimonial.name}
          </h4>
          <p
            className={`text-[0.6875rem] leading-snug wrap-break-words sm:text-sm ${isActive ? 'text-black/80' : 'text-white/80'}`}
          >
            {testimonial.designation}
          </p>
        </div>
      </div>
    </article>
  );
});

const Testimonials = () => {
  const sliderRef = useRef(null);
  const containerRef = useRef(null);
  const timelineRef = useRef(null);
  const [activeCardIndex, setActiveCardIndex] = useState(null);

  const handleMouseEnter = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.pause();
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.resume();
    }
  }, []);

  useLayoutEffect(() => {
    const slider = sliderRef.current;
    const container = containerRef.current;
    if (!slider || !container) return;

    let tl = null;
    let roRaf = 0;

    const buildTimeline = () => {
      if (tl) {
        tl.kill();
        tl = null;
      }
      gsap.set(slider, { x: 0 });
      const halfWidth = slider.scrollWidth / 2;
      if (!halfWidth || halfWidth < 8) return;

      tl = gsap.timeline({ repeat: -1, paused: false });
      tl.to(slider, {
        x: -halfWidth,
        duration: TESTIMONIALS.length * ANIMATION_SPEED,
        ease: 'none',
      });

      timelineRef.current = tl;
    };

    const rafId = requestAnimationFrame(() => {
      requestAnimationFrame(buildTimeline);
    });

    const ro = new ResizeObserver(() => {
      if (roRaf) cancelAnimationFrame(roRaf);
      roRaf = requestAnimationFrame(() => {
        roRaf = 0;
        buildTimeline();
      });
    });
    ro.observe(slider);

    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      if (roRaf) cancelAnimationFrame(roRaf);
      ro.disconnect();
      if (tl) tl.kill();
      timelineRef.current = null;
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [handleMouseEnter, handleMouseLeave]);

  return (
    <>
      {/* Divider */}
      <hr className='w-4/5 mx-auto bg-black/40 text-slate-600'/>

      <section className="w-full bg-black text-white py-8 sm:py-12 md:py-16">
        <div className="flex flex-col gap-6 sm:gap-10 md:gap-12 px-3 sm:px-4 md:px-12">
          {/* Heading */}
          <h2 className="text-2xl min-[400px]:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-200 text-center px-1 sm:px-3">
            What Clients <span className="text-green-500">Say.</span>
          </h2>
        </div>

        {/* Infinite Scroll Container */}
        <div
          ref={containerRef}
          className="relative w-full max-w-full overflow-x-clip overflow-y-visible py-2 sm:py-3 md:py-4"
        >
          {/* Fade edges — hidden on small screens so cards use full width cleanly */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-20 hidden w-24 bg-linear-to-r from-black via-black/90 to-transparent md:block md:w-32 lg:w-40" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-20 hidden w-24 bg-linear-to-l from-black via-black/90 to-transparent md:block md:w-32 lg:w-40" />

          {/* Slider track — horizontal padding keeps full card inside viewport (no edge clip) */}
          <div
            ref={sliderRef}
            className="flex w-max gap-3 px-3 will-change-transform sm:gap-4 sm:px-4 md:gap-8 md:px-12"
          >
            {duplicatedStatic.map((testimonial, index) => (
              <TestimonialCard
                key={`${testimonial.id}-${index}`}
                testimonial={testimonial}
                isActive={activeCardIndex === index}
                onPointerEnter={() => setActiveCardIndex(index)}
                onPointerLeave={() =>
                  setActiveCardIndex((current) => (current === index ? null : current))
                }
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonials;
