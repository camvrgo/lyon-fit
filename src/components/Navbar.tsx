/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, ShieldAlert, Award, Star, Compass, Flame, Zap, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [gymStatus, setGymStatus] = useState({ isOpen: true, text: "Aberto agora • Até 23h" });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Calculate exact scroll progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Live Gym Status Calculator (São Paulo BRT UTC-3)
  useEffect(() => {
    const updateGymStatus = () => {
      const utcDate = new Date();
      const brHour = (utcDate.getUTCHours() - 3 + 24) % 24;
      const brDay = utcDate.getUTCDay(); // 0: Sun, 1: Mon, ..., 6: Sat

      let isOpen = false;
      let text = "Fechado agora";

      if (brDay >= 1 && brDay <= 5) {
        if (brHour >= 5 && brHour < 23) {
          isOpen = true;
          text = "Aberto até às 23h";
        } else {
          text = "Abre às 05h";
        }
      } else if (brDay === 6) {
        if (brHour >= 7 && brHour < 20) {
          isOpen = true;
          text = "Aberto até às 20h";
        } else {
          text = "Abre Sábado às 07h";
        }
      } else {
        if (brHour >= 8 && brHour < 12) {
          isOpen = true;
          text = "Aberto até às 12h";
        } else {
          text = "Abre Domingo às 08h";
        }
      }

      setGymStatus({ isOpen, text });
    };

    updateGymStatus();
    const interval = setInterval(updateGymStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const menuItems = [
    { label: "A Academia", href: "#sobre", index: 0, icon: Compass },
    { label: "Aulas", href: "#modalidades", index: 1, icon: Flame },
    { label: "Planos", href: "#planos", index: 2, icon: Award },
    { label: "Acelerador", href: "#acelerador", index: 3, icon: Zap },
    { label: "FAQ", href: "#faq", index: 4, icon: HelpCircle },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const elem = document.querySelector(href);
    if (elem) {
      const offsetTop = elem.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: offsetTop - 90,
        behavior: "smooth",
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* 
        EXCLUSIVE HIGH-END NAV CONCEPT: "THE SEGMENTED KINETIC DOCK"
        At the top (unscrolled), the navbar exists as 3 distinct modular floating glass capsules in space.
        When you scroll, they seamlessly slide towards the center and snap together into a single 
        dynamic integrated command bar. It is tactile, premium and represents absolute master craftsmanship.
      */}
      <nav
        id="navbar-exclusive-dock"
        className="fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-700 w-full px-4 sm:px-6 pointer-events-none select-none"
        style={{
          top: isScrolled ? "14px" : "24px",
          maxWidth: isScrolled ? "940px" : "1152px" // max-w-4xl (896px + padding) when scrolled, max-w-6xl (1152px) at top
        }}
      >
        {/* Main Unified Dock Enclosure - transitioning from a spacious bar to a sleek compact pill */}
        <div 
          className={`w-full flex items-center transition-all duration-700 ease-out justify-between pointer-events-auto ${
            isScrolled 
              ? "bg-zinc-950/90 backdrop-blur-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] p-1.5 px-4 rounded-full"
              : "bg-zinc-950/50 backdrop-blur-md border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-3 px-6 rounded-2xl"
          }`}
        >

          {/* ----------------- MODULE 1: THE BADGE & CORE EMBLEM (LEFT) ----------------- */}
          <div className="flex items-center">
            <a
              href="#hero"
              onClick={(e) => handleScrollTo(e, "#hero")}
              className="relative flex items-center gap-3 group/logo cursor-pointer"
              id="excl-logo"
            >
              <div className="relative flex items-center justify-center">
                {/* Status beacon rotating around the logo badge */}
                <span className={`absolute -inset-1 rounded-full border border-dashed transition-opacity duration-500 opacity-60 group-hover/logo:opacity-100 ${
                  gymStatus.isOpen ? "border-emerald-500/20 animate-[spin_12s_linear_infinite]" : "border-red-500/10"
                }`} />
                
                {/* Premium Golden Core Shield */}
                <div className="w-[38px] h-[38px] rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center shadow-inner group-hover/logo:border-yellow-400/50 transition-colors duration-300">
                  <svg 
                    viewBox="0 0 146 206" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-[22px] w-auto shrink-0 transition-transform duration-500 group-hover/logo:scale-110 group-hover/logo:rotate-3"
                  >
                    <path d="M72.5031 205.407L61.9744 193.042L48.1973 198.094L48.1807 180.57C55.0958 175.286 63.8576 172.456 72.5131 170.838C77.9436 171.808 82.9987 173.319 88.0904 175.422C91.1792 176.863 93.9526 178.444 96.8355 180.477L96.8422 198.107L83.0784 193.038L72.5098 205.411L72.5031 205.407Z" fill="white"/>
                    <path d="M109.397 17.1516L106.082 8.70865C110.516 5.92534 114.98 3.52398 119.726 1.40494C121.699 0.710775 123.493 0.159426 125.735 0.00332138C135.722 14.4845 142.122 30.9851 144.79 48.6947C128.186 60.1136 110.413 69.6758 91.5944 76.8301L86.0543 125.917L58.9818 125.93L53.4251 76.8234C34.6759 69.7157 17.0926 60.2265 0.263153 48.7445C2.78408 31.2708 9.26408 14.5476 19.288 0C21.7126 0.156105 23.6456 0.813737 25.7713 1.59758C30.3415 3.69005 34.656 6.02166 38.9406 8.69869L35.6524 17.1217L27.5881 17.1516C28.8768 23.326 29.0595 29.2314 27.5848 35.2498C37.4294 41.2548 48.0146 45.3468 59.3039 47.3927C79.6274 51.0761 99.8945 45.8317 117.441 35.2498C115.973 29.2215 116.149 23.3393 117.441 17.1416L109.4 17.1483L109.397 17.1516Z" fill="#FDC700"/>
                    <path d="M68.4743 148.645C67.3317 159.194 60.7122 168.248 49.5723 168.56C43.3082 168.733 37.4393 166.458 32.6566 162.455C21.3705 153.013 21.603 136.24 32.0056 125.545C19.3478 122.566 10.3369 116.229 4.64075 104.793C3.16606 100.877 2.38554 97.114 1.86408 92.9324C0.489029 81.9386 -0.347958 71.081 0.140284 60.1537L15.7508 70.0315C15.691 77.0927 19.3146 83.0081 25.2399 86.5587C30.4545 89.6874 36.4363 90.8864 42.8366 90.6506L43.8562 127.119C43.9326 129.879 46.045 132.46 47.6327 134.503C52.4852 140.747 61.0743 145.463 68.4743 148.648V148.645Z" fill="white"/>
                    <path d="M112.37 162.455C102.608 170.603 88.0372 171.287 80.7568 160.516C78.3421 156.942 76.9936 152.906 76.522 148.632C86.2736 144.457 98.1475 137.711 101.243 127.391L102.176 90.6537C108.248 90.8729 114.303 89.7868 119.574 86.678C125.612 83.1474 129.329 77.1789 129.272 70.0313L144.919 60.1236C145.348 72.6817 144.374 84.8944 142.538 97.1968C141.85 100.568 140.957 103.507 139.502 106.57C133.474 117.082 125.037 122.685 113.017 125.541C123.42 136.24 123.649 153.036 112.363 162.455H112.37Z" fill="white"/>
                    <path d="M72.5131 40.3515C81.9563 40.3515 89.6115 32.6962 89.6115 23.253C89.6115 13.8098 81.9563 6.15457 72.5131 6.15457C63.0699 6.15457 55.4146 13.8098 55.4146 23.253C55.4146 32.6962 63.0699 40.3515 72.5131 40.3515Z" fill="white"/>
                  </svg>
                </div>
              </div>

              {/* Dynamic Sliding Text - exclusive brand appearance */}
              <div className="flex flex-col justify-center overflow-hidden">
                <span className="font-sans font-black text-[13.5px] tracking-widest text-white block leading-none">
                  LYON
                </span>
                <span className="font-sans font-medium text-[8px] tracking-[0.2em] text-yellow-400 block mt-0.5 whitespace-nowrap">
                  FITNESS
                </span>
              </div>

              {/* High-Fidelity Hover Tooltip Capsule */}
              <span className="absolute top-[150%] left-0 pointer-events-none whitespace-nowrap bg-zinc-950 border border-yellow-400/30 text-yellow-400 text-[8px] font-black tracking-[0.3em] uppercase px-4 py-2.5 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.9)] opacity-0 -translate-y-2 scale-90 group-hover/logo:opacity-100 group-hover/logo:translate-y-0 group-hover/logo:scale-100 transition-all duration-300 ease-out z-50">
                Academia Lyon Fitness
              </span>
            </a>
          </div>

          {/* ----------------- MODULE 2: THE KINETIC PORTAL PATH (CENTER LINKS) ----------------- */}
          <div className="hidden lg:flex items-center animate-fadeIn">
            <motion.div layout className="flex items-center gap-1.5 relative">
              {menuItems.map((item, idx) => {
                const Icon = item.icon;
                const isHovered = hoveredIndex === item.index;
                const showText = !isScrolled || isHovered;

                return (
                  <div key={item.href} className="flex items-center">
                    <motion.a
                      layout
                      href={item.href}
                      onClick={(e) => handleScrollTo(e, item.href)}
                      onMouseEnter={() => setHoveredIndex(item.index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      className="relative px-3 py-1.5 text-stone-300 hover:text-white transition-all duration-300 uppercase text-[10.5px] font-black tracking-[0.15em] rounded-full cursor-pointer flex items-center justify-center overflow-hidden"
                      style={{
                        minWidth: isScrolled ? "36px" : "auto",
                        height: "36px",
                      }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    >
                      <motion.div
                        layout="position"
                        className="flex items-center gap-1.5 relative z-10"
                      >
                        {isScrolled && Icon && (
                          <Icon className={`h-4 w-4 shrink-0 transition-colors duration-300 ${isHovered ? "text-yellow-400" : "text-stone-400"}`} />
                        )}
                        
                        <AnimatePresence initial={false} mode="popLayout">
                          {showText && (
                            <motion.span
                              layout="size"
                              initial={{ opacity: 0, width: 0, x: -5 }}
                              animate={{ opacity: 1, width: "auto", x: 0 }}
                              exit={{ opacity: 0, width: 0, x: -5 }}
                              transition={{ duration: 0.22, ease: "easeOut" }}
                              className="whitespace-nowrap inline-block overflow-hidden"
                            >
                              {item.label}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      {/* Magnetic liquid pill behind the hovered item */}
                      {isHovered && (
                        <motion.span
                          layoutId="exclusiveNavBubble"
                          className="absolute inset-0 bg-white/5 border border-white/10 rounded-full z-0"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ type: "spring", stiffness: 385, damping: 28 }}
                        />
                      )}
                    </motion.a>

                    {/* Elegant Golden Divider Dots (hidden on last item and when scrolled) */}
                    {idx < menuItems.length - 1 && !isScrolled && (
                      <span className="text-[7px] text-yellow-400/30 font-bold select-none px-0.5">•</span>
                    )}
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* ----------------- MODULE 3: LIVE SECURE SYNC & VIP CONVOCATION (RIGHT) ----------------- */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Real-time Status Bead */}
            <div 
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-[8.5px] font-black uppercase tracking-widest select-none bg-white/[0.02] ${
                gymStatus.isOpen 
                  ? "border-emerald-500/20 text-emerald-400" 
                  : "border-red-500/20 text-red-400"
              }`}
              title={gymStatus.text}
            >
              <span className="relative flex h-1.5 w-1.5">
                {gymStatus.isOpen && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                )}
                <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${
                  gymStatus.isOpen ? "bg-emerald-400" : "bg-red-400"
                }`}></span>
              </span>
              <span className="font-mono text-[8px] whitespace-nowrap">{gymStatus.isOpen ? "Academia Aberta" : "Fechada"}</span>
            </div>

            {/* Glowing Golden Shimmer VIP Trigger to establish dynamic tension and high aesthetics */}
            <a
              href="#planos"
              onClick={(e) => handleScrollTo(e, "#planos")}
              className="relative px-5 py-2.5 bg-yellow-400 hover:bg-white text-black font-black uppercase text-[10px] tracking-[0.16em] transition-all duration-300 rounded-full flex items-center gap-1.5 cursor-pointer shadow-[0_4px_16px_rgba(253,199,0,0.2)] overflow-hidden group/vip"
            >
              {/* Internal Sweep Shimmer Glow effect */}
              <span className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover/vip:animate-[shimmer_0.7s_infinite] -z-0" />
              
              <span className="relative z-10 flex items-center gap-1.5">
                Matrícula VIP
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5] relative top-[-0.5px]" />
              </span>
            </a>
          </div>

          {/* ----------------- MOBILE TRIGGERS (ALWAYS ALIGNED) ----------------- */}
          <div className="flex lg:hidden items-center gap-3 pointer-events-auto">
            {/* Compact Gym Live bead on mobile */}
            <span className={`flex items-center gap-1.5 px-2.5 py-1 text-[8.5px] font-black uppercase tracking-wider rounded-md border ${
              gymStatus.isOpen 
                ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-400" 
                : "bg-red-500/5 border-red-500/20 text-red-400"
            }`}>
              <span className={`w-1 h-1 rounded-full ${gymStatus.isOpen ? "bg-emerald-400 animate-pulse" : "bg-red-400"}`} />
              {gymStatus.isOpen ? "Aberto" : "Fechado"}
            </span>

            {/* Compact Hamburger button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-stone-300 hover:text-yellow-400 hover:bg-white/5 rounded-full transition-colors border border-white/10"
              aria-label="Alternar menu exclusivo"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>

        </div>

        {/* Dynamic scroll indicator thread attached nicely underneath */}
        <div className="w-full px-8 mt-2.5">
          <div className="h-[1.5px] bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-yellow-500/40 via-yellow-400 to-yellow-300"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        </div>
      </nav>

      {/* ----------------- EXCLUSIVE MOBILE RADIAL/SLIDING PANEL ----------------- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.96 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={`fixed left-4 right-4 z-40 lg:hidden overflow-hidden shadow-[0_24px_50px_rgba(0,0,0,0.95)] border border-white/10 bg-zinc-950/98 backdrop-blur-xl p-5 pt-7 rounded-2xl flex flex-col gap-4 ${
              isScrolled ? "top-[68px]" : "top-[78px]"
            }`}
          >
            {/* Live São Paulo details displayed beautifully in the menu drawer */}
            <div className={`p-3.5 rounded-xl border flex flex-col gap-1 ${
              gymStatus.isOpen 
                ? "bg-emerald-500/5 border-emerald-500/15 text-emerald-400" 
                : "bg-red-500/5 border-red-500/15 text-red-400"
            }`}>
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-black tracking-widest uppercase">Unidade Lyon São Paulo</span>
                <span className={`w-2 h-2 rounded-full ${gymStatus.isOpen ? "bg-emerald-400 animate-pulse" : "bg-red-400"}`} />
              </div>
              <span className="font-sans text-[11px] text-stone-200 mt-1 font-bold">
                {gymStatus.isOpen ? "Acesso Livre neste momento" : "Unidade Temporariamente Fechada"}
              </span>
              <span className="font-mono text-[9px] text-stone-400 block mt-0.5">
                ● Horário hoje: {gymStatus.text}
              </span>
            </div>

            <div className="space-y-1">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  className="block px-4 py-3 font-sans font-black text-[10px] text-stone-300 hover:text-black hover:bg-yellow-400 transition-all uppercase tracking-widest rounded-lg cursor-pointer border border-transparent hover:border-yellow-400/20"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="pt-4 border-t border-white/5 mt-1">
              <a
                href="#planos"
                onClick={(e) => handleScrollTo(e, "#planos")}
                className="w-full flex items-center justify-center gap-1.5 py-3.5 bg-yellow-400 text-black hover:bg-white font-sans font-black text-[10px] tracking-widest uppercase rounded-full shadow-lg transition-colors cursor-pointer"
              >
                Garantir Matrícula VIP
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
