import React from "react";
import { RiArrowRightLine } from "@remixicon/react";

const Nav = () => {
  return (
    <nav
      className=" w-full text-white font-semibold px-4 sm:px-6 pt-6 sm:pt-10 font-[CalSans] -tracking-tighter
    bg-black flex justify-center items-center "
    >
      <div className="flex justify-between items-center gap-3 h-full w-full max-w-360 font-normal">
        <h3 className="font-bold tracking-[2px] text-lg sm:text-xl md:text-2xl uppercase shrink-0">
          Paras
        </h3>

        <div id="list" className="flex items-center gap-3 sm:gap-6 md:gap-10">
          <button className=" border border-amber-50 text-white text-xs sm:text-sm px-3 sm:px-5 py-2 rounded-4xl text-center hidden lg:items-center gap-2 lg:flex animate-[freelanceAnim_.7s_ease-out_infinite] whitespace-nowrap">
            {" "}
            <div className="h-2 w-2 rounded-full bg-green-500 shrink-0"></div>
            Open to Work
          </button>
          <button className="bg-green-500 text-black text-xs sm:text-sm px-3 sm:px-5 py-2 rounded-4xl text-center flex items-center gap-2 shrink-0">
            <div>
              <a href="#contact">Let's Talk</a>
            </div>
            <RiArrowRightLine />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
