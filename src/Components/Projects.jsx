import React, { memo } from "react";

const PROJECTS = [
  {
    id: 1,
    title: "Ramneet Music Academy",
    description: "Modern responsive website for a music academy.",
    image: "/img/website/rma.png",
    url: "https://ramneetmusicacademy.com",
  },
  {
    id: 2,
    title: "Arena CP Landing Page",
    description: "Arena Animation CP Landing Page",
    image: "/img/website/arena-in.png",
    url: "https://arenaanimationcp.com",

  },
  {
    id: 3,
    title: "Lord Krishna Public School",
    description: "School website with structured layout.",
    image: "/img/website/lkps.png",
    url: "https://lkpsindia.in",
  },
  {
    id: 4,
    title: "Help First Foundation",
    description: "NGO Website with donation form.",
    image: "/img/website/heff.png",
    url: "https://helpfirstfoundation.org/",
  },
  {
    id: 5,
    title: "Arena Animation CP",
    description: "Creative institute website with smooth UI.",
    image: "/img/website/arena.png",
    url: "https://arenaanimationcp.in",
  },
  {
    id: 6,
    title: "Ayurveda Lab India",
    description: "Healthcare UI with clean design.",
    image: "/img/website/aylb.png",
    url: "https://ayurvedalab.in",
  },
  {
    id: 7,
    title: "Deroya Pvt Ltd",
    description: "NGO Website with donation form.",
    image: "/img/website/deroya.png",
    url: "https://deroya.co.in",
  },
  {
    id: 8,
    title: "RealWil India",
    description: "Corporate website with modern UI.",
    image: "/img/website/rlwl.png",
    url: "https://realwill.in",
  },
];

const ProjectCard = memo(function ProjectCard({ project }) {
  return (
    <div
      className="w-full md:w-[calc(50%-24px)] lg:w-[calc(33.333%-32px)] border border-gray-700 rounded-xl overflow-hidden flex flex-col items-center text-center transition-all duration-300 hover:bg-green-500 hover:text-black hover:-translate-y-2 hover:shadow-xl cursor-pointer" id="projects"
    >
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        decoding="async"
        className="w-full h-48 object-cover"
      />
      <div className="p-6 flex flex-col items-center">
        <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 px-1">
          {project.title}
        </h3>

        <p className="text-xs sm:text-sm md:text-base opacity-80 max-w-xs mb-6 sm:mb-8 leading-relaxed">
          {project.description}
        </p>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white px-5 py-3 sm:px-6 sm:py-4 rounded-full text-xs sm:text-sm hover:bg-green-600 transition"
        >
          View Live
        </a>
      </div>
    </div>
  );
});

const Projects = () => {
  return (
    <section className="w-full bg-black px-4 py-16 md:px-12">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-12 text-center">
        {/* Heading */}
        <h2 className="text-gray-200 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 px-2">
          My <span className="text-green-500">Recent Projects.</span>
        </h2>

        {/* Flex Layout */}
        <div className="flex flex-wrap gap-12 w-full">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;