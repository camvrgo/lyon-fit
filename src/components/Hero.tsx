/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Flame, ShieldCheck, Trophy, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { imagesConfig } from "../imagesConfig";

export default function Hero() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const elem = document.querySelector(href);
    if (elem) {
      const offsetTop = elem.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden pt-20"
    >
      {/* Background Graphic and Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${imagesConfig.hero.url}')`,
        }}
      >
        {/* Radical dark grading to enforce absolute readability and dark/yellow contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent z-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50 z-0" />
      </div>

      {/* Skewed Yellow Background Element from Artistic Flair Theme */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-yellow-400 z-0 transform skew-x-[-12deg] translate-x-32 hidden md:block select-none pointer-events-none opacity-90" />

      {/* Main Container */}
      <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32 flex flex-col justify-center min-h-[calc(100vh-80px)] lg:justify-between z-10 gap-12 lg:gap-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col w-full"
        >
          {/* Content Group (Max 3xl for balanced editorial spacing) */}
          <div className="max-w-3xl">
            {/* Tagline Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-none border border-yellow-400/30 bg-yellow-400/10 backdrop-blur-sm mb-6"
            >
              <Sparkles className="h-4 w-4 text-yellow-400 animate-spin duration-[4000ms]" />
              <span className="font-mono text-xs font-bold tracking-widest text-yellow-400 uppercase">
                O principal centro de alta performance da região • 100% equipado
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="font-sans font-black text-5xl sm:text-7xl lg:text-[105px] leading-[0.85] uppercase italic tracking-tighter text-white mb-6"
            >
              TREINE <br />
              COM A <br />
              <span className="text-yellow-400">ALCATEIA</span>.
            </motion.h1>

            {/* Body Paragraph */}
            <motion.p
              variants={itemVariants}
              className="font-sans text-sm sm:text-base text-gray-300 leading-relaxed max-w-md border-l-2 border-yellow-400 pl-4 mb-8"
            >
              A Lyon Fitness não é apenas uma academia, é o seu novo território. Tecnologia de ponta, ambiente exclusivo de elite e os melhores profissionais para elevar seu treino ao nível lendário.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8"
            >
              <a
                href="#planos"
                onClick={(e) => handleScrollTo(e, "#planos")}
                className="py-4 px-8 bg-white hover:bg-yellow-400 text-black font-sans font-black text-sm tracking-widest uppercase rounded-none shadow-2xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] cursor-pointer"
              >
                Matricule-se Agora
                <ArrowRight className="h-4 w-4 text-black" />
              </a>
              <a
                href="#simulador"
                onClick={(e) => handleScrollTo(e, "#simulador")}
                className="py-4 px-8 border border-white/20 hover:border-yellow-400 bg-black/80 hover:bg-yellow-400/10 text-white hover:text-yellow-400 font-sans font-bold text-sm tracking-widest uppercase rounded-none text-center transition-all cursor-pointer"
              >
                Simulador de Objetivo
              </a>
            </motion.div>
          </div>

          {/* Compact, Highly Optimized Stats Grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 sm:p-5 bg-zinc-950/85 backdrop-blur-md rounded-none border border-white/5 shadow-[0_15px_45px_-10px_rgba(0,0,0,0.9)] w-full block mt-3 sm:mt-6 self-end"
          >
            <div className="flex gap-3 items-center">
              <div className="text-yellow-400 bg-white/5 p-2 rounded-none border border-white/10 shrink-0">
                <Trophy className="h-5 w-5 stroke-[2]" />
              </div>
              <div>
                <div className="font-sans font-black text-lg sm:text-xl text-white italic tracking-tight leading-none mb-1">1.500m²</div>
                <div className="font-sans text-[9px] font-black text-stone-400 tracking-wider uppercase leading-none">Área Climatizada</div>
              </div>
            </div>

            <div className="flex gap-3 items-center border-l-0 sm:border-l sm:border-white/5 sm:pl-4 lg:pl-6">
              <div className="text-yellow-400 bg-white/5 p-2 rounded-none border border-white/10 shrink-0">
                <Flame className="h-5 w-5 stroke-[2]" />
              </div>
              <div>
                <div className="font-sans font-black text-lg sm:text-xl text-white italic tracking-tight leading-none mb-1">+120</div>
                <div className="font-sans text-[9px] font-black text-stone-400 tracking-wider uppercase leading-none">Máquinas Elite</div>
              </div>
            </div>

            <div className="flex gap-3 items-center lg:border-l lg:border-white/5 lg:pl-6">
              <div className="text-yellow-400 bg-white/5 p-2 rounded-none border border-white/10 shrink-0">
                <ShieldCheck className="h-5 w-5 stroke-[2]" />
              </div>
              <div>
                <div className="font-sans font-black text-lg sm:text-xl text-white italic tracking-tight leading-none mb-1">Recovery</div>
                <div className="font-sans text-[9px] font-black text-stone-400 tracking-wider uppercase leading-none">Cros & Compressões</div>
              </div>
            </div>

            <div className="flex gap-3 items-center border-l-0 sm:border-l sm:border-white/5 sm:pl-4 lg:pl-6">
              <div className="text-yellow-400 bg-white/5 p-2 rounded-none border border-white/10 shrink-0">
                <Sparkles className="h-5 w-5 stroke-[2]" />
              </div>
              <div>
                <div className="font-sans font-black text-lg sm:text-xl text-white italic tracking-tight leading-none mb-1">Estacionamento</div>
                <div className="font-sans text-[9px] font-black text-stone-400 tracking-wider uppercase leading-none">Valet VIP Grátis</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Grand Title Watermark in Background */}
      <div className="absolute bottom-10 left-[-50px] text-[130px] sm:text-[200px] font-black text-white/[0.02] leading-none select-none z-0 pointer-events-none uppercase italic">
        STRENGTH
      </div>

      {/* Decorative vertical separator or divider */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
