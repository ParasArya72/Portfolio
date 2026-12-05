import React, { useEffect, useState, Suspense, lazy } from "react";
import Lenis from "@studio-freight/lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Plyr from "plyr";
import "plyr/dist/plyr.css";
import "glightbox/dist/css/glightbox.min.css";
import "./creative-lightbox.css";
import CreativeNav from "./Components/creative/CreativeNav";
import CreativeHero from "./Components/creative/CreativeHero";

window.Plyr = Plyr;

const CreativeScroller = lazy(() =>
  import("./Components/creative/CreativeScroller")
);
const CreativeAbout = lazy(() => import("./Components/creative/CreativeAbout"));
const CreativeTools = lazy(() => import("./Components/creative/CreativeTools"));
const CreativeServices = lazy(() =>
  import("./Components/creative/CreativeServices")
);
const CreativeWorks = lazy(() => import("./Components/creative/CreativeWorks"));
const CreativeCta = lazy(() => import("./Components/creative/CreativeCta"));
const CreativeTestimonials = lazy(() =>
  import("./Components/creative/CreativeTestimonials")
);
const CreativeContact = lazy(() =>
  import("./Components/creative/CreativeContact")
);

const BelowFold = () => (
  <>
    <CreativeScroller />
    <CreativeAbout />
    <CreativeTools />
    <CreativeServices />
    <CreativeWorks />
    <CreativeCta />
    <CreativeTestimonials />
    <CreativeContact />
  </>
);

const GraphicVideoApp = () => {
  const [mountBelowFold, setMountBelowFold] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!cancelled) setMountBelowFold(true);
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const handleAnchorClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      event.preventDefault();

      if (href === "#") {
        lenis.scrollTo(0);
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        lenis.scrollTo(target);
      }
    };

    const raf = (time) => {
      lenis.raf(time * 1000);
    };

    document.addEventListener("click", handleAnchorClick);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
      gsap.ticker.remove(raf);
    };
  }, []);

  useEffect(() => {
    if (!mountBelowFold) return;
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [mountBelowFold]);

  return (
    <div className="w-full max-w-[100vw] overflow-x-clip bg-black">
      <CreativeNav />
      <CreativeHero />
      {mountBelowFold && (
        <Suspense fallback={null}>
          <BelowFold />
        </Suspense>
      )}
    </div>
  );
};

export default GraphicVideoApp;
