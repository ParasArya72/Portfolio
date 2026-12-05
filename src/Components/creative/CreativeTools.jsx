import React from "react";
import {
  RiPaletteLine,
  RiMovie2Line,
  RiCameraLensLine,
} from "@remixicon/react";

const TOOL_GROUPS = [
  {
    title: "Graphic Design",
    subtitle: "Branding, Logos, Packaging & Print",
    icon: RiPaletteLine,
    tools: [
      "Photoshop",
      "Illustrator",
      "CorelDraw",
      "Canva",
      "InDesign",
    ],
    summary:
      "Logo design, product packaging, posters, brochures, print-ready layouts, and high-converting social creatives.",
  },
  {
    title: "Video Editing & Motion",
    subtitle: "Cuts, Reels, VFX & Kinetic Type",
    icon: RiMovie2Line,
    tools: ["Premiere Pro", "After Effects"],
    summary:
      "Commercial video edits, high-retention social reels, rhythmic storytelling, motion graphics, and custom title animations.",
  },
  {
    title: "Shooting & Management",
    subtitle: "Production & Brand Growth",
    icon: RiCameraLensLine,
    tools: [
      "Video Shooting",
      "Logo Design",
      "Packaging",
      "Social Media Management",
    ],
    summary:
      "On-location camera shooting, lighting & framing, end-to-end brand identity systems, and full social media content management.",
  },
];

const CreativeTools = () => {
  return (
    <>
      <hr className="w-4/5 mx-auto border-gray-700" />

      <section className="w-full max-w-[100vw] overflow-x-clip bg-black text-white px-4 py-16 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-12 min-w-0">
          <div className="text-center flex flex-col items-center gap-3">
            <h2 className="text-gray-200 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold px-2">
              Software &amp; <span className="text-green-500">Expertise.</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl px-2">
              The creative tools and production skills I use daily across
              graphic design, video editing, shooting, and brand management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {TOOL_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="group border border-gray-700 rounded-2xl p-5 sm:p-8 bg-black flex flex-col justify-between gap-6 min-w-0 transition-all duration-300 hover:border-green-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-green-500/10"
                >
                  <div className="flex flex-col gap-4 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="h-12 w-12 shrink-0 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-500">
                        <Icon size={24} />
                      </div>
                      <span className="text-[10px] sm:text-xs uppercase tracking-wider text-gray-400 text-right leading-snug max-w-[70%]">
                        {group.subtitle}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-gray-100 group-hover:text-green-500 transition-colors">
                      {group.title}
                    </h3>

                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                      {group.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-800">
                    {group.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm bg-gray-900 border border-gray-700 text-gray-100 group-hover:border-green-500/60 transition-colors"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default CreativeTools;
