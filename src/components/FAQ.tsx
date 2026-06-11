/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  Clock, 
  MessageCircle,
  HeartHandshake,
  Sparkles,
  UserCheck,
  Calendar,
  Shield,
  Unlock,
  Users,
  Zap
} from "lucide-react";
import { faqData } from "../data";
import { motion, AnimatePresence } from "motion/react";

// Rich metadata map to populate each FAQ's left column with high-fidelity side panels
const faqDetailsMap: Record<string, {
  category: string;
  title: string;
  caption: string;
  iconType: "calendar" | "shield" | "unlock" | "sparkles" | "users" | "zap";
}> = {
  "faq-1": {
    category: "DISPONIBILIDADE",
    title: "Acesso Total",
    caption: "Foco integral sem dias de folga para os seus treinos.",
    iconType: "calendar"
  },
  "faq-2": {
    category: "TRANSPARÊNCIA",
    title: "Sem Taxas",
    caption: "Contrato direto, sem tarifas ocultas e sem taxas surpresa.",
    iconType: "shield"
  },
  "faq-3": {
    category: "FLEXIBILIDADE",
    title: "Trancamento",
    caption: "Congele o plano por até 30 dias sem taxas extras.",
    iconType: "unlock"
  },
  "faq-4": {
    category: "COLETIVAS",
    title: "Aulas Inclusas",
    caption: "Lutas, Pilates e mobilidade inclusos a partir do Gold.",
    iconType: "sparkles"
  },
  "faq-5": {
    category: "SUPORTE TOTAL",
    title: "Apoio Postural",
    caption: "Ficha individualizada e acompanhamento técnico contínuo.",
    iconType: "users"
  },
  "faq-6": {
    category: "RECOVERY",
    title: "Recovery Pro",
    caption: "Crioterapia e botas pneumáticas de nível olímpico.",
    iconType: "zap"
  }
};

const getDetailIcon = (type: string) => {
  switch (type) {
    case "calendar":
      return <Calendar className="h-4 w-4 text-yellow-400" />;
    case "shield":
      return <Shield className="h-4 w-4 text-yellow-400" />;
    case "unlock":
      return <Unlock className="h-4 w-4 text-yellow-400" />;
    case "sparkles":
      return <Sparkles className="h-4 w-4 text-yellow-400" />;
    case "users":
      return <Users className="h-4 w-4 text-yellow-400" />;
    case "zap":
      return <Zap className="h-4 w-4 text-yellow-400" />;
    default:
      return <Sparkles className="h-4 w-4 text-yellow-400" />;
  }
};

// Premium dynamic micro-labels highlighting the key core value for each FAQ
const faqTakeaways: Record<string, string> = {
  "faq-1": "Compromisso 365 Dias",
  "faq-2": "Zero Letras Miúdas",
  "faq-3": "Trancamento Sem Fricção",
  "faq-4": "Acesso Coletivo Integral",
  "faq-5": "Orientação Humana Real",
  "faq-6": "Regeneração de Elite"
};

export default function FAQ() {
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-1");

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 sm:py-32 bg-stone-950 border-t border-white/5 relative overflow-hidden">
      {/* Exquisite atmospheric backdrop glow - warm amber and bronze premium athletic feels */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 w-[550px] h-[550px] bg-yellow-400/[0.012] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-20 right-10 w-[450px] h-[450px] bg-yellow-500/[0.012] rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-20">
          <span className="font-sans text-xs font-black tracking-[0.25em] text-yellow-400 uppercase block">
            ✦ TRANSPARÊNCIA DA ALCATEIA
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-5xl text-white uppercase italic tracking-tighter leading-none">
            PERGUNTAS <span className="text-yellow-400">FREQUENTES</span>
          </h2>
          <p className="font-sans text-stone-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Esclareça suas principais dúvidas sobre adesão, regras de uso, Recovery Lounge e a grade de aulas coletivas do nosso clube de excelência.
          </p>
          <div className="h-0.5 w-20 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mt-4" />
        </div>

        {/* High-Fidelity Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-stretch" id="premium-faq-split-grid">
          
          {/* Left Column: Gym Operations Card & Assistance Desk */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            {/* Gym Hours Card */}
            <div className="bg-zinc-950/40 border border-white/5 backdrop-blur-md rounded-2xl p-6 sm:p-8 flex-grow flex flex-col justify-between hover:border-zinc-800/40 hover:shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-all duration-500 relative group overflow-hidden">
              {/* Vertical side glow accent */}
              <div className="absolute top-0 left-0 w-[3px] h-full bg-gradient-to-b from-yellow-500 to-yellow-400 opacity-70 group-hover:opacity-100 transition-opacity" />
              
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-zinc-900 border border-white/10 rounded-xl text-yellow-400 group-hover:border-yellow-400/20 transition-all duration-300">
                    <Clock className="h-5 w-5 stroke-[2]" />
                  </div>
                  <div>
                    <h3 className="font-sans font-black text-sm text-white uppercase tracking-wider">
                      Horários de Funcionamento
                    </h3>
                    <p className="font-sans text-[11px] text-stone-400">
                      Disponibilidade estendida para a sua rotina de alta performance
                    </p>
                  </div>
                </div>

                <div className="space-y-3.5 pt-2">
                  <div className="flex justify-between items-center py-2.5 border-b border-white/5">
                    <span className="font-sans text-[11px] font-medium text-stone-300">Segunda a Sexta</span>
                    <span className="font-sans text-[11px] font-black text-white bg-white/5 px-2.5 py-0.5 rounded-full border border-white/5">05:00h às 23:00h</span>
                  </div>
                  <div className="flex justify-between items-center py-2.5 border-b border-white/5">
                    <span className="font-sans text-[11px] font-medium text-stone-300">Sábados</span>
                    <span className="font-sans text-[11px] font-black text-white bg-white/5 px-2.5 py-0.5 rounded-full border border-white/5">07:00h às 20:00h</span>
                  </div>
                  <div className="flex justify-between items-center py-2.5">
                    <span className="font-sans text-[11px] font-medium text-stone-300">Domingos e Feriados</span>
                    <span className="font-sans text-[11px] font-black text-yellow-400 bg-yellow-400/5 px-2.5 py-0.5 rounded-full border border-yellow-400/15">08:00h às 12:00h</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-1.5 shrink-0" />
                  <p className="font-sans text-xs text-stone-400 leading-relaxed">
                    Todas as aulas coletivas estipuladas no quadro oficial estão inclusas no seu plano gold ou superior.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-1.5 shrink-0" />
                  <p className="font-sans text-xs text-stone-400 leading-relaxed">
                    Localização privilegiada com infraestrutura de vestiários privativos e estacionamento com manobrista grátis para alunos Black Imperial.
                  </p>
                </div>
              </div>
            </div>

            {/* HIGH-END HUMAN ASSISTANCE CARD (RECEPTION DESK) */}
            <div className="bg-gradient-to-br from-zinc-900/80 to-zinc-950/95 border border-yellow-400/10 backdrop-blur-md rounded-2xl p-6 sm:p-7 space-y-5 hover:border-yellow-400/30 hover:shadow-[0_20px_40px_rgba(253,199,0,0.05)] transition-all duration-500 relative overflow-hidden group/human">
              
              <div className="absolute -right-16 -top-16 w-32 h-32 bg-yellow-400/10 rounded-full blur-2xl group-hover/human:bg-yellow-400/20 transition-all duration-700 pointer-events-none" />
              
              <div className="flex items-start justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-400"></span>
                    </span>
                    <span className="font-sans font-black text-[9px] text-yellow-400 uppercase tracking-[0.2em]">
                      Atendimento Humano VIP
                    </span>
                  </div>
                  
                  <h4 className="font-sans font-black text-lg text-white uppercase italic tracking-tight leading-tight">
                    Precisa de Ajuda <span className="text-yellow-400">Direta</span>?
                  </h4>
                </div>

                <div className="w-10 h-10 rounded-full bg-zinc-900/80 border border-white/10 flex items-center justify-center text-yellow-400 shrink-0 group-hover/human:scale-110 transition-transform duration-300">
                  <HeartHandshake className="h-5 w-5 stroke-[1.5]" />
                </div>
              </div>

              <p className="font-sans text-xs text-stone-300 leading-relaxed">
                Tem dúvidas específicas sobre grade horária, personal trainer ou planos customizados? Conecte-se instantaneamente com nossa equipe técnica de plantão.
              </p>

              <div className="space-y-2 py-1">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-yellow-500 shrink-0" />
                  <span className="font-sans text-[11px] text-stone-200">
                    <strong className="text-white">Sem Robôs:</strong> Diálogo 100% humanizado e acolhedor.
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <UserCheck className="h-3.5 w-3.5 text-yellow-500 shrink-0" />
                  <span className="font-sans text-[11px] text-stone-200">
                    <strong className="text-white">Retorno Imediato:</strong> Tempo médio de resposta sob 3 minutos.
                  </span>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-yellow-400 hover:bg-white text-black font-sans text-xs font-black uppercase tracking-widest rounded-full transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                  id="btn-whatsapp-faq-support"
                >
                  <MessageCircle className="h-4 w-4 fill-black/10 stroke-[2.2]" />
                  Whatsapp Coordenação
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: "The Architectural Kinetic Slate Board" (Super Clean Horizontal Tracks instead of bulky boxes) */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-white/5" id="faq-architectural-slates">
            {faqData.map((faq, index) => {
              const isOpen = faq.id === openFaqId;
              const displayIndex = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;
              const takeaway = faqTakeaways[faq.id] || "Dúvida Geral";
              
              return (
                <div
                  key={faq.id}
                  className="relative py-6 sm:py-8 px-4 sm:px-6 group transition-all duration-500 rounded-xl"
                  id={`faq-slate-${faq.id}`}
                >
                  {/* Background atmospheric kinetic wash on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/[0.015] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl" />
                  
                  {/* Dynamic interactive slide underline line */}
                  <div className="absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-yellow-400/40 via-yellow-400 to-transparent w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out pointer-events-none" />

                  {/* Trigger Header Area */}
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left flex items-start justify-between gap-6 cursor-pointer select-none group/trigger relative z-10"
                  >
                    <div className="flex gap-4 sm:gap-6 items-start flex-grow">
                      
                      {/* Typographic Index Column */}
                      <span className={`font-mono text-[11px] font-black sm:text-xs min-w-[24px] pt-1.5 transition-colors duration-450 select-none ${
                        isOpen ? "text-yellow-400" : "text-stone-600 group-hover:text-stone-400"
                      }`}>
                        {displayIndex}
                      </span>
                      
                      {/* Core Question & Interactive Text Layout */}
                      <div className="space-y-1.5 flex-grow transform group-hover:translate-x-1.5 transition-transform duration-300">
                        <span className={`block font-sans font-black text-sm sm:text-base leading-snug uppercase tracking-tight transition-all duration-300 ${
                          isOpen ? "text-yellow-400" : "text-stone-200 group-hover:text-white"
                        }`}>
                          {faq.question}
                        </span>
                        
                        {/* Interactive dynamic takeaway badge displayed softly under the question even before click */}
                        <span className="block font-sans text-[9px] uppercase tracking-widest text-stone-500 group-hover:text-stone-400 font-bold transition-all">
                          ✦ {takeaway}
                        </span>
                      </div>

                    </div>
 
                    {/* Exclusive Mechanical rotating wireframe Plus icon (+) */}
                    <div className="pt-1.5 shrink-0 select-none">
                      <div className={`relative w-5 h-5 flex items-center justify-center transition-all duration-500 ${
                        isOpen ? "scale-110" : "opacity-65 group-hover:opacity-100"
                      }`}>
                        {/* Horizontal Line of Plus */}
                        <span className={`absolute h-[1.5px] w-4 rounded-full transition-all duration-500 ${
                          isOpen ? "bg-yellow-400 rotate-[135deg]" : "bg-stone-400"
                        }`} />
                        {/* Vertical Line of Plus */}
                        <span className={`absolute w-[1.5px] h-4 rounded-full transition-all duration-500 ${
                          isOpen ? "bg-yellow-400/0 scale-0 rotate-[135deg]" : "bg-stone-400"
                        }`} />
                      </div>
                    </div>
                  </button>
  
                  {/* Architectural Panel Reveal containing dual split context */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} // smooth easeOut
                        className="overflow-hidden"
                      >
                        {/* Inner layout split */}
                        <div className="pt-4 pb-1 pl-10 sm:pl-12 grid grid-cols-1 md:grid-cols-12 gap-4 relative">
                          
                          {/* Aesthetic Takeaway Sidebar Card (Left Column of Inner Reveal) */}
                          <div className="md:col-span-4 items-start pt-1 hidden md:flex">
                            {(() => {
                              const detail = faqDetailsMap[faq.id] || {
                                category: "DIRETRIZ",
                                title: "Regulamento",
                                caption: "Padrão Lyon elevado de compromisso.",
                                iconType: "sparkles"
                              };
                              return (
                                <div className="w-full bg-zinc-900/60 border border-white/5 rounded-xl p-3 flex flex-col justify-between hover:border-yellow-400/20 hover:shadow-lg transition-all duration-300 relative group/badge overflow-hidden">
                                  {/* Top header containing small icon & capsule dynamic category label */}
                                  <div className="flex items-center gap-2 mb-2">
                                    <div className="p-1.5 bg-zinc-950/80 rounded-lg border border-white/5 text-yellow-400 flex items-center justify-center shrink-0">
                                      {getDetailIcon(detail.iconType)}
                                    </div>
                                    <span className="font-mono text-[8.5px] text-yellow-400 font-extrabold tracking-widest uppercase">
                                      {detail.category}
                                    </span>
                                  </div>

                                  {/* Main takeaway statement and small explanation */}
                                  <div className="space-y-0.5">
                                    <h5 className="font-sans font-black text-[11px] text-white uppercase tracking-tight">
                                      {detail.title}
                                    </h5>
                                    <p className="font-sans text-[10px] text-stone-400 leading-normal">
                                      {detail.caption}
                                    </p>
                                  </div>

                                  {/* A small bottom confirmation label */}
                                  <div className="flex items-center gap-1.5 mt-2.5 pt-2 border-t border-white/5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                                    <span className="font-mono text-[7px] text-stone-500 font-extrabold uppercase tracking-widest">
                                      Diretriz Oficial Lyon
                                    </span>
                                  </div>
                                </div>
                              );
                            })()}
                          </div>

                          {/* Detail Content (Right Column of Inner Reveal) */}
                          <div className="md:col-span-8 pl-4 border-l-2 border-yellow-500/20 pr-4 flex items-center">
                            <p className="font-sans text-stone-300 text-xs sm:text-[13px] leading-relaxed antialiased">
                              {faq.answer}
                            </p>
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
