import React, { useRef } from 'react'
import { RiInstagramLine, RiBehanceFill, RiLinkedinFill } from "@remixicon/react";
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";

const calculateExperience = () => {
  const startDate = new Date(2022, 9, 1); // October 2022
  const today = new Date();
  
  let years = today.getFullYear() - startDate.getFullYear();
  let months = today.getMonth() - startDate.getMonth();
  
  // Adjust if months is negative
  if (months < 0) {
    years--;
    months += 12;
  }
  
  return `${years}. ${months} years`;
};

const Section = () => {
  const aboutRef = useRef();

  const experienceText = calculateExperience();

 useGSAP(() => {
  gsap.from(aboutRef.current, {
    y: 80,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: aboutRef.current,
      start: "top 100%",   // animation starts when top hits 80% of viewport
      end: "top 70%",
      scrub: true,       // set true if you want scroll-linked animation
      toggleActions: "play none none reverse",
    },
  });
}, { scope: aboutRef });
  return (
    <>

<div className="min-h-screen w-full bg-black flex items-center justify-center relative px-4 py-16 md:px-12">
        <div className="w-11/12 h-full flex flex-col lg:flex-row justify-between items-center gap-12 py-20 lg:py-0">
          <div className='w-full lg:w-1/3 flex h-full'>

          <img src="img/hero.jpg" 
            alt="Paras" 
            className="w-full max-w-md h-auto"
            loading='lazy'
          />
          </div>
          <div className="relative z-30 w-full lg:w-2/3 flex justify-start flex-col gap-8 items-start">
            <div className="flex gap-4 font-bold justify-start text-left items-center">
              <h2 className="text-gray-200 tracking-normal text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6" ref={aboutRef}>About Me</h2>
            </div>
       
            <p className="w-full text-base sm:text-lg md:text-xl lg:text-2xl font-normal text-gray-100 text-left leading-relaxed">
            With over  <span className='text-green-500 font-bold'> { experienceText}</span> of experience in Frontend Web Development, I create modern, responsive, and visually engaging websites. I mainly work with ReactJS and the latest web technologies to build smooth and scalable web interfaces.</p>
            <p className="w-full text-base sm:text-lg md:text-xl lg:text-2xl font-normal text-gray-100 text-left leading-relaxed">
            I focus on turning design concepts into functional websites with clean, maintainable code, while ensuring strong performance and a consistent experience across different devices and screen sizes.</p>
            
           <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
  
 <div className='flex flex-col sm:flex-row flex-wrap gap-6 sm:gap-8 md:gap-12 w-full sm:w-auto items-start sm:items-center'>
<div className="flex flex-col gap-2 sm:gap-4 min-w-0">
 <p className='uppercase text-lg sm:text-xl md:text-2xl'>Frontend Developer</p>
 <p className='uppercase text-base sm:text-lg md:text-xl'>Designer Based in India</p>
</div>
 <div className='flex gap-8'>
  <a href="https://www.instagram.com/_ig_paras" target='_blank' rel="noopener noreferrer"  className='hover:text-green-500 transition ease-in-out hover:scale-110 transform' >
  <RiInstagramLine size={32}  />
  </a>
  <a href="https://www.behance.net/parasarya72" target='_blank'  rel="noopener noreferrer" className='hover:text-green-500 transition ease-in-out hover:scale-110 transform' >
  <RiBehanceFill 
    size={32}/>
  </a>
  <a href="https://www.linkedin.com/in/parasarya72" target='_blank'  rel="noopener noreferrer" className='hover:text-green-500 transition ease-in-out hover:scale-110 transform' >
  <RiLinkedinFill 
    size={32}/>
  </a>
 </div>
 </div>




</div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Section;
