/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Dumbbell, 
  Zap, 
  Flame, 
  Activity, 
  Music, 
  Sparkles 
} from "lucide-react";
import { modalitiesData } from "../data";
import { motion, AnimatePresence } from "motion/react";

function getModalityIcon(id: string) {
  switch (id) {
    case "musculacao":
      return Dumbbell;
    case "hibrido":
      return Zap;
    case "combate":
      return Flame;
    case "fitness":
      return Activity;
    case "dancas-sociais":
      return Music;
    case "personal-dance":
      return Sparkles;
    default:
      return Dumbbell;
  }
}

export default function Modalities() {
  const [activeTab, setActiveTab] = useState<string>(modalitiesData[0].id);

  const selectedModality = modalitiesData.find((m) => m.id === activeTab) || modalitiesData[0];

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

  return (
    <section id="modalidades" className="py-24 sm:py-32 bg-black border-t border-white/10 relative">
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-yellow-400/5 rounded-none blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center space-y-4 mb-16 sm:mb-20"
        >
          <span className="font-sans text-xs font-black tracking-widest text-yellow-400 uppercase">
            ✦ MODALIDADES DISPONÍVEIS
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-5xl text-white uppercase italic tracking-tighter">
            ESCOLHA O SEU <span className="text-yellow-400">DESAFIO</span>
          </h2>
          <p className="font-sans text-stone-400 text-sm sm:text-base max-w-2xl mx-auto">
            Da musculação de alta intensidade ao relaxamento articulado. Treinos desenhados cientificamente para qualquer nível de prática esportiva.
          </p>
          <div className="h-1.5 w-24 bg-yellow-400 rounded-none mx-auto mt-2" />
        </motion.div>

        {/* Categories Tab Navigation - Redesigned with custom fluid sliding indicators and native swipeable feel */}
        <div className="relative mb-12 sm:mb-16" id="modalities-tabs-container">
          {/* Subtle mobile gesture indicator */}
          <div className="flex lg:hidden items-center justify-between px-1 mb-2">
            <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest italic">
              ← Deslize para explorar modalidades →
            </span>
            <span className="font-mono text-[9px] text-yellow-400 capitalize bg-yellow-400/10 px-2 py-0.5 border border-yellow-400/10">
              {modalitiesData.indexOf(selectedModality) + 1} de {modalitiesData.length}
            </span>
          </div>

          <div 
            className="flex gap-3 overflow-x-auto pb-4 px-1 scrollbar-none snap-x snap-mandatory lg:grid lg:grid-cols-6 lg:gap-4 lg:pb-0 lg:overflow-visible" 
            id="modalities-tabs"
          >
            {modalitiesData.map((mod, idx) => {
              const Icon = getModalityIcon(mod.id);
              const isActive = activeTab === mod.id;
              
              return (
                <motion.button
                  key={mod.id}
                  onClick={() => setActiveTab(mod.id)}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: "easeOut" }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative flex flex-col items-start justify-between p-5 min-h-[115px] sm:min-h-[135px] w-[145px] sm:w-[170px] lg:w-auto shrink-0 snap-center rounded-2xl font-sans border transition-all duration-300 cursor-pointer select-none overflow-hidden group ${
                    isActive
                      ? "border-yellow-400 text-black shadow-[0_20px_40px_rgba(253,199,0,0.15)]"
                      : "bg-zinc-950/60 border-white/5 text-stone-300 hover:border-white/20 hover:bg-zinc-900"
                  }`}
                >
                  {/* Shared Fluid sliding background indicator - inherits rounded-2xl */}
                  {isActive && (
                    <motion.div
                      layoutId="activeModalityBackdrop"
                      className="absolute inset-0 bg-yellow-400 z-0 rounded-2xl"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    />
                  )}

                  {/* Top row: Beautiful Rounded Icon Frame */}
                  <div className="flex items-center justify-between w-full relative z-10">
                    <div className={`p-2.5 rounded-xl transition-all duration-300 ${
                      isActive 
                        ? "bg-black text-yellow-400" 
                        : "bg-zinc-900 text-yellow-400 border border-white/5 group-hover:scale-110 group-hover:bg-zinc-800"
                    }`}>
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Bottom row: Modality Label */}
                  <div className="relative z-10 w-full text-left pt-5">
                    <span className={`text-xs sm:text-[13px] font-black tracking-wider uppercase leading-tight block ${
                      isActive ? "text-black" : "text-white group-hover:text-yellow-400 transition-colors"
                    }`}>
                      {mod.name.split(" & ")[0]}
                    </span>
                    
                    {/* Minimalist premium status indicator */}
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <div className={`h-1 w-1 rounded-full ${
                        isActive ? "bg-black" : "bg-zinc-600 group-hover:bg-yellow-400"
                      }`} />
                      <span className={`text-[9px] font-bold tracking-wider uppercase ${
                        isActive ? "text-black/70" : "text-stone-500 group-hover:text-stone-300"
                      }`}>
                        {isActive ? "Selecionado" : "Ver detalhes"}
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Content Display */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        >
          <AnimatePresence mode="wait">
          <motion.div
            key={selectedModality.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
            id="modality-content-grid"
          >
            {/* Left: Imagery Frame */}
            <div className="relative rounded-2xl overflow-hidden border border-white/5 bg-black shadow-2xl group">
              <img
                src={selectedModality.image}
                alt={selectedModality.name}
                className="w-full h-[300px] sm:h-[420px] object-cover filter grayscale group-hover:scale-102 group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
              
              {/* Dynamic tag banner */}
              <div className="absolute top-4 left-4 bg-yellow-400 text-black font-sans text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest italic z-20 shadow-lg">
                #AlcateiaLyon
              </div>
            </div>

            {/* Right: Explanations and hours */}
            <div className="space-y-6 sm:space-y-8">
              <div className="space-y-3">
                <span className="font-sans text-xs font-extrabold tracking-widest text-yellow-400/90 uppercase italic">
                  {selectedModality.tagline}
                </span>
                <h3 className="font-sans font-black text-3xl sm:text-4xl text-white uppercase italic tracking-tight leading-none">
                  {selectedModality.name}
                </h3>
                <p className="font-sans text-stone-300 text-base sm:text-lg leading-relaxed pt-2">
                  {selectedModality.description}
                </p>
              </div>

              {/* Benefits checklist */}
              <div className="space-y-3">
                <h4 className="font-sans font-black text-xs sm:text-sm text-yellow-400 tracking-widest uppercase italic flex items-center gap-2">
                  <Sparkles className="h-4 w-4 animate-pulse shrink-0" />
                  Benefícios Fisiológicos e Resultados
                </h4>
                <div className="grid sm:grid-cols-2 gap-3" id="modality-benefits">
                  {selectedModality.benefits.map((benefit, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ x: 4 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="flex items-start gap-2.5 text-stone-300 py-2.5 px-3 bg-zinc-900/20 hover:bg-white/5 border border-white/5 transition-all duration-300 rounded-xl cursor-default select-none"
                    >
                      <CheckCircle2 className="h-5 w-5 text-yellow-400 shrink-0 mt-0.5" />
                      <span className="font-sans text-xs sm:text-sm leading-snug">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Schedule and CTA Row */}
              <div className="pt-6 border-t border-white/10 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-zinc-950 p-4 rounded-2xl border border-white/5">
                  <div className="bg-yellow-400/10 p-3 border border-yellow-400/20 rounded-xl text-yellow-400 inline-block shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-sans font-bold text-xs uppercase tracking-widest text-stone-400 italic">
                      Grade de Horários Disponíveis
                    </div>
                    <div className="font-sans text-xs sm:text-sm text-stone-200 font-semibold mt-1">
                      {selectedModality.schedule}
                    </div>
                  </div>
                </div>

                <div className="flex pt-2">
                  <a
                    href="#planos"
                    onClick={(e) => handleScrollTo(e, "#planos")}
                    className="group py-3.5 px-6 bg-yellow-400 hover:bg-white text-black font-sans font-black text-xs tracking-widest uppercase rounded-full flex items-center gap-2 transition-all cursor-pointer shadow-lg hover:shadow-[0_8px_24px_rgba(253,199,0,0.2)]"
                  >
                    Ver Planos Disponíveis
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
