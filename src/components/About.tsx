/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Dumbbell, ShieldCheck, Target } from "lucide-react";
import { motion } from "motion/react";
import { imagesConfig } from "../imagesConfig";

export default function About() {
  const stats = [
    {
      icon: <Dumbbell className="h-5 w-5 text-yellow-400" />,
      value: "+60",
      label: "MÁQUINAS IMPORTADAS",
      desc: "Equipamentos ergonômicos calibrados para biomecânica muscular perfeita de alto rendimento.",
    },
    {
      icon: <Target className="h-5 w-5 text-yellow-400" />,
      value: "1000m²",
      label: "ÁREA OPERACIONAL",
      desc: "Layout industrial inteligente planejado para evitar filas e otimizar cada segundo de treino.",
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-yellow-400" />,
      value: "100%",
      label: "FOCO OPERACIONAL",
      desc: "Ambiente blindado contra distrações, ideal para quem treina de verdade com intensidade.",
    },
  ];

  return (
    <section id="sobre" className="py-24 sm:py-32 bg-black border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-yellow-400/5 rounded-none blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-white/5 rounded-none blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Story & High-Contrast Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7 space-y-8"
            id="about-text-container"
          >
            <div className="space-y-4">
              <span className="font-sans text-xs font-black tracking-widest text-yellow-400 uppercase">
                ✦ QUEM SOMOS
              </span>
              <h2 className="font-sans font-black text-3xl sm:text-5xl text-white uppercase italic tracking-tighter leading-none">
                A FORÇA DA ALCATEIA: <br />
                <span className="text-yellow-400">LYON FITNESS</span>
              </h2>
              <div className="h-1.5 w-24 bg-yellow-400 rounded-none animate-pulse" />
            </div>

            <p className="font-sans text-stone-350 text-base sm:text-lg leading-relaxed">
              Diferente das academias convencionais que enchem salas sem qualquer propósito, a <strong className="text-white font-bold">Lyon Fitness</strong> nasceu como um manifesto de respeito ao atleta que existe em você.
            </p>

            {/* Quick-Scan Clean Highlights */}
            <div className="grid sm:grid-cols-3 gap-6 pt-4" id="about-stats-grid">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="p-5 bg-[#050505] border border-white/5 rounded-none space-y-2 hover:border-yellow-400/50 hover:bg-[#080808] transition-all duration-300"
                >
                  <div className="bg-black p-2.5 rounded-none inline-block border border-white/5 mb-1 text-yellow-400">
                    {stat.icon}
                  </div>
                  <div className="font-sans font-black text-white text-2xl tracking-tight leading-none">
                    {stat.value}
                  </div>
                  <div className="font-sans font-extrabold text-yellow-400 text-[10px] tracking-wider uppercase">
                    {stat.label}
                  </div>
                  <p className="font-sans text-stone-400 text-xs leading-relaxed">
                    {stat.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Immersive Card Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="lg:col-span-5 relative"
            id="about-image-column"
          >
            <div className="absolute inset-0 bg-yellow-400 rounded-none -rotate-2 transform scale-[1.02] opacity-15 pointer-events-none" />
            <div className="relative rounded-none overflow-hidden border border-white/5 bg-black shadow-2xl group">
              <img
                src={imagesConfig.about.url}
                alt="Lyon Fitness musculação pesada"
                className="w-full h-[350px] sm:h-[450px] object-cover filter grayscale opacity-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent z-10" />
              
              {/* Overlay Stat badge */}
              <div className="absolute bottom-6 left-6 right-6 p-5 bg-black/90 backdrop-blur-md rounded-none border border-white/5 z-20">
                <div className="font-sans font-black text-yellow-400 text-lg tracking-wide uppercase italic">
                  SEM COMPROMISSO COM A DESCULPA
                </div>
                <div className="font-mono text-stone-400 text-[11px] tracking-wide mt-1 uppercase italic">
                  Aqui, cada série conta. Cada treino é progresso.
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
