import React, { useEffect, useState, Suspense, lazy } from "react";
import Lenis from "@studio-freight/lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Nav from "./Components/Nav";
import Home from "./Components/Home";

const InfiniteScroller = lazy(() => import("./Components/InfiniteScroller"));
const Section = lazy(() => import("./Components/Section"));
const Service = lazy(() => import("./Components/Service"));
const Projects = lazy(() => import("./Components/Projects"));
const Cta = lazy(() => import("./Components/Cta"));
const Testimonials = lazy(() => import("./Components/Testimonials"));
const Contact = lazy(() => import("./Components/Contact"));

const BelowFold = () => (
  <>
    <InfiniteScroller />
    <Section />
    <Service />
    <Projects />
    <Cta />
    <Testimonials />
    <Contact />
  </>
);

const App = () => {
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
    <>
      <Nav />
      <Home />
      {mountBelowFold && (
        <Suspense fallback={null}>
          <BelowFold />
        </Suspense>
      )}
    </>
  );
};

export default App;
