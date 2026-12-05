import React from "react";

const CreativeCta = () => {
  return (
    <div className="bg-black w-full max-w-[100vw] overflow-x-clip px-4 py-7 flex flex-col gap-10 justify-center items-center">
      <div className="flex flex-col items-center justify-center gap-2 sm:gap-3 text-center px-3">
        <h3 className="text-lg sm:text-xl md:text-2xl text-white/90">
          Have a brand story or footage ready?
        </h3>
        <h2 className="text-3xl min-[400px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.1] sm:leading-tight max-w-[95vw]">
          Let’s craft <br /> something{" "}
          <span className="text-green-500 font-black tracking-wide">
            Unforgettable.
          </span>
        </h2>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl w-full max-w-2xl mt-2 leading-relaxed text-white/80">
          Whether you need logo design, packaging, social media management,
          on-set shooting, commercial video editing, or motion graphics, I'm
          ready to bring your vision to life.
        </p>
      </div>
      <a href="#contact">
        <button className="bg-green-500 text-white font-bold px-5 py-3 sm:px-7 sm:py-4 rounded-4xl tracking-wide text-sm sm:text-lg md:text-xl max-w-[min(100%,28rem)] hover:bg-green-600 transition cursor-pointer">
          Book a Creative Project!
        </button>
      </a>
    </div>
  );
};

export default CreativeCta;
