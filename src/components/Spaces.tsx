/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Check, Eye, ChevronRight, X, ChevronLeft } from "lucide-react";
import { spacesData } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function Spaces() {
  const [selectedSpaceId, setSelectedSpaceId] = useState<string | null>(spacesData[0].id);
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [activeTourIndex, setActiveTourIndex] = useState(0);

  const selectedSpace = spacesData.find((s) => s.id === selectedSpaceId) || spacesData[0];

  return (
    <section id="espacos" className="py-24 sm:py-32 bg-black relative border-t border-white/10">
      {/* Decors */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-yellow-400/5 rounded-none blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center space-y-4 mb-16 sm:mb-20"
        >
          <span className="font-sans text-xs font-black tracking-widest text-yellow-400 uppercase">
            ✦ NOSSAS INSTALAÇÕES
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-5xl text-white uppercase italic tracking-tighter">
            ESPAÇOS PLANEJADOS PARA A SUA <span className="text-yellow-400">EVOLUÇÃO</span>
          </h2>
          <p className="font-sans text-stone-400 text-sm sm:text-base max-w-2xl mx-auto">
            Esqueça o conceito de academias apertadas e barulhentas. Divirta-se treinando em zonas ergonômicas delimitadas cientificamente.
          </p>
          <div className="h-1.5 w-24 bg-yellow-400 rounded-none mx-auto mt-2" />
        </motion.div>

        {/* Dynamic Interactive Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start" id="spaces-interactive-grid">
          
          {/* Left Column: List of Facilities */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5 space-y-4 flex flex-col w-full"
            id="spaces-list"
          >
            {spacesData.map((space) => {
              const isSelected = space.id === selectedSpaceId;
              return (
                <motion.button
                  key={space.id}
                  onClick={() => setSelectedSpaceId(space.id)}
                  whileHover={{ scale: 1.015, x: isSelected ? 0 : 4 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className={`w-full text-left p-5 sm:p-6 rounded-none border transition-all duration-300 flex items-center justify-between group relative cursor-pointer overflow-hidden ${
                    isSelected
                      ? "bg-yellow-400 border-yellow-400 text-black shadow-2xl scale-[1.01]"
                      : "bg-[#050505] border-white/5 text-white hover:border-yellow-400 hover:bg-[#080808]"
                  }`}
                  id={`space-btn-${space.id}`}
                >
                  <div className="space-y-1 relative z-10 pr-4">
                    <h3 className="font-sans font-black text-lg sm:text-xl uppercase italic tracking-tight">
                      {space.name}
                    </h3>
                    <p
                      className={`font-sans text-xs sm:text-sm line-clamp-1 ${
                        isSelected ? "text-stone-900 font-medium" : "text-stone-400 group-hover:text-stone-300"
                      }`}
                    >
                      {space.description}
                    </p>
                  </div>
                  <div className="relative z-10 shrink-0">
                    <ChevronRight
                      className={`h-5 w-5 transition-transform duration-300 ${
                        isSelected ? "translate-x-1 text-black" : "group-hover:translate-x-1 text-stone-400"
                      }`}
                    />
                  </div>
                </motion.button>
              );
            })}

            {/* Virtual Tour Promotional CTA Button */}
            <motion.button
              onClick={() => {
                const initialIdx = spacesData.findIndex((s) => s.id === selectedSpaceId);
                setActiveTourIndex(initialIdx >= 0 ? initialIdx : 0);
                setIsTourOpen(true);
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 px-6 bg-transparent border border-yellow-400 hover:bg-yellow-400 hover:text-black transition-all duration-300 font-sans font-black text-xs uppercase tracking-widest text-yellow-400 flex items-center justify-center gap-2.5 group italic cursor-pointer shadow-md select-none mt-2"
            >
              <Eye className="h-4 w-4 animate-pulse group-hover:scale-110 transition-transform" />
              Iniciar Tour Virtual
            </motion.button>
          </motion.div>

          {/* Right Column: Immersive Showcase of Selected Facility */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="lg:col-span-7"
            id="spaces-showcase-panel"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSpace.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="bg-[#050505] border border-white/5 rounded-none overflow-hidden shadow-2xl relative"
              >
                {/* Space Image Frame */}
                <div className="relative h-[250px] sm:h-[380px] w-full overflow-hidden group">
                  <img
                    src={selectedSpace.image}
                    alt={selectedSpace.name}
                    className="w-full h-full object-cover filter grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent z-10" />
                  
                  {/* Status Indicator Badge */}
                  <div className="absolute top-4 right-4 bg-yellow-400 text-black font-mono text-[10px] font-bold px-3 py-1.5 rounded-none tracking-widest uppercase flex items-center gap-1.5 shadow-md z-20">
                    <Eye className="h-3 w-3 stroke-[3.5]" />
                    Área Ativa
                  </div>
                </div>

                {/* Sub-details */}
                <div className="p-6 sm:p-8 space-y-6">
                  <div className="space-y-2">
                    <h4 className="font-sans font-black text-2xl text-white uppercase italic tracking-tight">
                      Detalhes do {selectedSpace.name}
                    </h4>
                    <p className="font-sans text-stone-300 text-sm sm:text-base leading-relaxed">
                      {selectedSpace.description}
                    </p>
                  </div>

                  {/* Bullet Highlights */}
                  <div className="space-y-3 pt-2">
                    <h5 className="font-sans font-bold text-xs uppercase tracking-widest text-yellow-400">
                      ✦ Diferenciais Estruturais
                    </h5>
                    <div className="grid sm:grid-cols-2 gap-3" id="spaces-bullets-grid">
                      {selectedSpace.features.map((feat, i) => (
                        <motion.div
                          key={i}
                          whileHover={{ x: 4 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          className="flex items-center gap-2.5 text-stone-300 py-1 px-1.5 hover:bg-white/5 border border-transparent hover:border-white/5 transition-all duration-300 rounded-none cursor-default select-none"
                        >
                          <div className="bg-white/5 p-1 rounded-none text-yellow-400 border border-white/10 shrink-0">
                            <Check className="h-3.5 w-3.5 stroke-[3]" />
                          </div>
                          <span className="font-sans text-xs sm:text-sm">{feat}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

        </div>
      </div>

      {/* Virtual Tour Modal */}
      <AnimatePresence>
        {isTourOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/95 backdrop-blur-md overflow-y-auto py-12"
            onClick={() => setIsTourOpen(false)}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsTourOpen(false)}
              className="absolute top-4 right-4 z-50 p-3 text-stone-400 hover:text-yellow-400 hover:scale-110 transition-all duration-300 bg-black/80 border border-white/10 rounded-none cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-[#050505] border border-white/15 w-full max-w-5xl rounded-none overflow-hidden shadow-2xl flex flex-col lg:flex-row lg:h-[500px] relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Tour Images Panel */}
              <div className="w-full lg:w-2/3 relative aspect-video sm:h-[350px] lg:h-full bg-black overflow-hidden select-none flex-shrink-0">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeTourIndex}
                    src={spacesData[activeTourIndex].image}
                    alt={spacesData[activeTourIndex].name}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 0.9, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full object-cover filter brightness-90 saturate-110"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent pointer-events-none" />

                {/* Navigation Arrows */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveTourIndex((prev) => (prev === 0 ? spacesData.length - 1 : prev - 1));
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 bg-black/80 hover:bg-yellow-400 hover:text-black border border-white/10 hover:border-yellow-400 text-white rounded-none transition-all duration-300 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveTourIndex((prev) => (prev === spacesData.length - 1 ? 0 : prev + 1));
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 bg-black/80 hover:bg-yellow-400 hover:text-black border border-white/10 hover:border-yellow-400 text-white rounded-none transition-all duration-300 cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* Tour Status Steps pills (bottom-center) */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                  {spacesData.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveTourIndex(idx);
                      }}
                      className={`h-1.5 transition-all duration-300 rounded-none cursor-pointer ${
                        idx === activeTourIndex ? "w-8 bg-yellow-400" : "w-2 bg-stone-500 hover:bg-stone-300"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Tour Info Content Panel */}
              <div className="w-full lg:w-1/3 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/15 bg-[#050505] min-h-[300px] lg:min-h-0 flex-grow">
                <div className="space-y-4">
                  <span className="font-sans text-[10px] font-black tracking-widest text-yellow-400 uppercase">
                    ✦ TOUR VIRTUAL • ESPAÇO {activeTourIndex + 1}/{spacesData.length}
                  </span>
                  <h3 className="font-sans font-black text-2xl uppercase italic tracking-tight text-white leading-tight">
                    {spacesData[activeTourIndex].name}
                  </h3>
                  <p className="font-sans text-stone-300 text-xs sm:text-sm leading-relaxed">
                    {spacesData[activeTourIndex].description}
                  </p>

                  <div className="space-y-2 pt-2">
                    <h4 className="font-sans font-extrabold text-[10px] uppercase tracking-wider text-stone-500">
                      DESTAQUES DA ÁREA:
                    </h4>
                    <div className="space-y-1.5">
                      {spacesData[activeTourIndex].features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-stone-400">
                          <Check className="h-3 w-3 text-yellow-400 shrink-0" />
                          <span className="font-sans text-[11px] leading-tight">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 flex gap-2 shrink-0">
                  <button
                    onClick={() => {
                      setSelectedSpaceId(spacesData[activeTourIndex].id);
                      setIsTourOpen(false);
                    }}
                    className="flex-1 py-2.5 px-4 bg-yellow-400 hover:bg-yellow-500 text-black font-sans font-black text-[10px] uppercase tracking-wider transition-all duration-300 rounded-none italic text-center cursor-pointer"
                  >
                    Ver Detalhes deste Espaço
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
