/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Spaces from "./components/Spaces";
import Modalities from "./components/Modalities";
import Team from "./components/Team";
import InstagramFeed from "./components/InstagramFeed";
import Plans from "./components/Plans";
import CalculatorSection from "./components/Calculator";
import WorkoutAccelerator from "./components/WorkoutAccelerator";
import FAQ from "./components/FAQ";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import SocialProofToast from "./components/SocialProofToast";
import ScrollToTop from "./components/ScrollToTop";
import NotFound from "./components/NotFound";
import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener("popstate", handleLocationChange);
    window.addEventListener("lyon_navigation_change", handleLocationChange);

    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("lyon_navigation_change", handleLocationChange);
    };
  }, []);

  const handleGoHome = () => {
    window.history.pushState({}, "", "/");
    setCurrentPath("/");
    // Trigger scroll support
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.dispatchEvent(new Event("lyon_navigation_change"));
  };

  const isNotFound = currentPath !== "/" && currentPath !== "/index.html";

  if (isNotFound) {
    return <NotFound onGoHome={handleGoHome} />;
  }

  return (
    <div className="min-h-screen bg-black text-stone-100 flex flex-col justify-between" id="app-wrapper">
      {/* High-Performance Viewport Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-yellow-400 origin-[0%] z-[9999]"
        style={{ scaleX }}
        id="scroll-progress-bar"
      />

      {/* Immersive Fixed Header */}
      <Navbar />

      <main className="flex-grow">
        {/* Hero Banner Area */}
        <Hero />

        {/* About Lyon */}
        <About />

        {/* Facility Spaces with Interactive Detail Eye */}
        <Spaces />

        {/* Modalities Tab System with active benefits list */}
        <Modalities />

        {/* Meet Our Team */}
        <Team />

        {/* Live Instagram Feed Simulation with likes & comments */}
        <InstagramFeed />

        {/* Recalculating Membership plans & Interactive checkout modal */}
        <Plans />

        {/* Objective Split Simulator */}
        <CalculatorSection />

        {/* High-Intensity Dynamic Workout Companion */}
        <WorkoutAccelerator />

        {/* Collapsible Accordion Support */}
        <FAQ />

        {/* Exquisite Fitness Tips Newsletter */}
        <Newsletter />
      </main>

      {/* Dynamic footer registration desk & vector maps locator */}
      <Footer />

      {/* Sticky floating conversion action button */}
      <WhatsAppButton />

      {/* Circular smooth scroll-to-top feature */}
      <ScrollToTop />

      {/* Social proof urgency notification popup */}
      <SocialProofToast />
    </div>
  );
}
