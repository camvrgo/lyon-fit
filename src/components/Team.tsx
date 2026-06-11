/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Award, 
  Calendar, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  X, 
  User, 
  Mail, 
  Phone, 
  ShieldCheck, 
  MessageSquare,
  ChevronRight,
  Send,
  Instagram,
  Linkedin,
  ChevronDown
} from "lucide-react";
import { trainersData } from "../data";
import { Trainer } from "../types";
import CustomSelect from "./CustomSelect";

const trainerSocials: Record<string, { instagram: string; linkedin: string }> = {
  felipe: {
    instagram: "https://instagram.com/felipebecker_fit",
    linkedin: "https://linkedin.com/in/felipebecker-biomec"
  },
  renata: {
    instagram: "https://instagram.com/renatabrandao_hybrid",
    linkedin: "https://linkedin.com/in/renatabrandao-lpo"
  },
  marcus: {
    instagram: "https://instagram.com/marcusv_combat",
    linkedin: "https://linkedin.com/in/marcusv-muaythai"
  },
  clarissa: {
    instagram: "https://instagram.com/clarissadornelles_dance",
    linkedin: "https://linkedin.com/in/clarissadornelles-pilates"
  }
};

export default function Team() {
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState<"form" | "success">("form");
  
  // Form State
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [selectedSessionDate, setSelectedSessionDate] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("");
  const [clientGoal, setClientGoal] = useState("hipertrofia");
  const [formAttempted, setFormAttempted] = useState(false);

  const timeSlots = [
    { id: "slot-m", label: "08:30 - Período da Manhã", period: "Manhã" },
    { id: "slot-t", label: "14:30 - Período da Tarde", period: "Tarde" },
    { id: "slot-n", label: "19:00 - Período da Noite", period: "Noite" }
  ];

  const handleOpenBooking = (trainer: Trainer) => {
    setSelectedTrainer(trainer);
    setBookingStep("form");
    setIsModalOpen(true);
  };

  const handleCloseBooking = () => {
    setIsModalOpen(false);
    setSelectedTrainer(null);
    setFormAttempted(false);
    // Reset fields
    setClientName("");
    setClientEmail("");
    setClientPhone("");
    setSelectedSessionDate("");
    setSelectedTimeSlot("");
    setClientGoal("hipertrofia");
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setFormAttempted(true);
    if (!clientName || !clientEmail || !clientPhone || !selectedSessionDate || !selectedTimeSlot) {
      return;
    }
    // Set to success state
    setBookingStep("success");
  };

  const handleWhatsAppSync = () => {
    if (!selectedTrainer) return;
    
    const formattedGoal = 
      clientGoal === "hipertrofia" ? "Hipertrofia & Força" :
      clientGoal === "perda-peso" ? "Recomposição & Perda de Peso" :
      clientGoal === "mobilidade" ? "Mobilidade & Postura" : "Condicionamento Geral";

    const message = 
      `Olá! Gostaria de agendar uma sessão experimental experimental de elite na Lyon Fitness.\n\n` +
      `*Detalhes do Agendamento:*\n` +
      `• *Treinador:* ${selectedTrainer.name} (${selectedTrainer.role})\n` +
      `• *Data:* ${selectedSessionDate.split("-").reverse().join("/")}\n` +
      `• *Horário:* ${timeSlots.find(s => s.id === selectedTimeSlot)?.label || ""}\n` +
      `• *Cliente:* ${clientName}\n` +
      `• *E-mail:* ${clientEmail}\n` +
      `• *Telefone:* ${clientPhone}\n` +
      `• *Foco:* ${formattedGoal}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/5511999999999?text=${encodedMessage}`, "_blank");
  };

  return (
    <section className="relative py-20 bg-black overflow-hidden border-t border-white/5" id="team">
      {/* Background Graphic Accents */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-yellow-400/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center space-y-4 mb-16 sm:mb-20"
        >
          <span className="font-sans text-xs font-black tracking-widest text-yellow-400 uppercase">
            ✦ ALCATEIA DE ELITE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-black tracking-tighter text-white uppercase">
            NOSSO TEAM DE <span className="text-yellow-400">TREINADORES</span>
          </h2>
          <p className="text-stone-400 text-sm sm:text-base max-w-2xl mx-auto font-sans leading-relaxed">
            Profissionais rigorosamente habilitados, especializados em fisiologia, controle biomecânico e alta performance para impulsionar seus limites.
          </p>
          <div className="h-1.5 w-24 bg-yellow-400 rounded-none mx-auto mt-2" />
        </motion.div>

        {/* Trainers Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8" id="trainers-grid">
          {trainersData.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.1 }}
              className="group flex flex-col h-full bg-zinc-950/40 border border-white/5 backdrop-blur-md rounded-2xl hover:border-zinc-700/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)] transition-all duration-500 relative overflow-hidden p-3"
              id={`trainer-card-${trainer.id}`}
            >
              {/* Image Container with precise hover interactions */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-900 rounded-xl">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover filter grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-[1.03] transition-all duration-700 ease-out pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Cover Shadow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/10 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none" />

                {/* Trainer Professional Registration (CREF Credentials) badge at top corner */}
                <span className="absolute top-3 right-3 bg-black/75 backdrop-blur-md border border-white/5 px-2 py-1 rounded-md font-mono text-[8px] font-bold text-stone-400 select-none uppercase tracking-widest">
                  {trainer.certification}
                </span>

                {/* Specialties Badges float over image when hovered */}
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1 opacity-90 transition-all duration-300">
                  {trainer.specialties.slice(0, 2).map((spec, sIdx) => (
                    <span 
                      key={sIdx} 
                      className="bg-black/90 border border-white/10 text-stone-200 text-[8px] font-medium uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                    >
                      {spec}
                    </span>
                  ))}
                  {trainer.specialties.length > 2 && (
                    <span className="bg-black/90 border border-white/10 text-stone-400 text-[8px] font-mono tracking-widest px-2 py-0.5 rounded-full">
                      +{trainer.specialties.length - 2}
                    </span>
                  )}
                </div>
              </div>

              {/* Informational Profile details */}
              <div className="p-4 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans text-[9px] font-black tracking-widest text-yellow-400 uppercase">
                      ✦ {trainer.role}
                    </span>
                    {/* Social Media Connections */}
                    <div className="flex items-center gap-1.5 relative z-20 shrink-0">
                      <a
                        href={trainerSocials[trainer.id]?.instagram || "#"}
                        target="_blank"
                        rel="noreferrer"
                        className="w-7 h-7 flex items-center justify-center bg-zinc-900/50 border border-white/5 hover:border-yellow-400/50 text-stone-400 hover:text-black hover:bg-yellow-400 transition-all duration-300 rounded-full shrink-0"
                        title={`Instagram de ${trainer.name}`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Instagram className="h-3 w-3" />
                      </a>
                      <a
                        href={trainerSocials[trainer.id]?.linkedin || "#"}
                        target="_blank"
                        rel="noreferrer"
                        className="w-7 h-7 flex items-center justify-center bg-zinc-900/50 border border-white/5 hover:border-yellow-400/50 text-stone-400 hover:text-black hover:bg-yellow-400 transition-all duration-300 rounded-full shrink-0"
                        title={`LinkedIn de ${trainer.name}`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Linkedin className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                  <h3 className="text-lg font-sans font-black text-white tracking-tight uppercase group-hover:text-yellow-400 transition-colors duration-300">
                    {trainer.name}
                  </h3>
                  <p className="text-stone-400 text-[11px] font-sans leading-relaxed line-clamp-3">
                    {trainer.bio}
                  </p>
                </div>

                {/* Sleek CTA Button for custom scheduling per trainer */}
                <div className="pt-1">
                  <button
                    onClick={() => handleOpenBooking(trainer)}
                    className="w-full py-2 px-4 rounded-full bg-transparent border border-white/10 text-stone-300 hover:text-black hover:bg-white hover:border-white font-sans text-[10px] font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
                    id={`btn-book-${trainer.id}`}
                  >
                    Agendar Sessão
                    <ChevronRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Motivational Box at the bottom of the grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 p-6 sm:p-8 border border-yellow-400/10 bg-zinc-950/40 backdrop-blur-sm shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4 text-left">
            <div className="p-3 bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 hidden sm:block">
              <Award className="h-6 w-6 animate-pulse" />
            </div>
            <div>
              <h4 className="font-sans font-black text-white uppercase tracking-tight text-lg">
                Procurando assessoria 100% individualizada?
              </h4>
              <p className="text-stone-400 text-xs sm:text-sm font-sans mt-0.5">
                Agende uma conversa imediata e descubra qual profissional é ideal para sua reabilitação ou objetivo biomecânico.
              </p>
            </div>
          </div>
          <button 
            onClick={() => handleOpenBooking(trainersData[0])}
            className="w-full sm:w-auto py-3 px-6 bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-black uppercase tracking-widest transition-colors cursor-pointer"
          >
            Falar com nossa Coordenação
          </button>
        </motion.div>
      </div>

      {/* Interactive Booking Overlay Modal */}
      <AnimatePresence>
        {isModalOpen && selectedTrainer && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4" id="booking-modal-overlay">
            {/* Backdrop opacity filter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseBooking}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            {/* Modal Body Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-xl bg-zinc-950 border border-white/10 rounded-none shadow-2xl z-40 p-6 sm:p-8"
              id="booking-modal-container"
            >
              {/* Close Button in absolute corner */}
              <button
                onClick={handleCloseBooking}
                className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white hover:bg-white/5 transition-all duration-200 cursor-pointer focus:outline-none"
                aria-label="Fecar modal"
              >
                <X className="h-5 w-5" />
              </button>

              {bookingStep === "form" ? (
                <form onSubmit={handleSubmitBooking} className="space-y-6">
                  {/* Title & Trainer Mini Header */}
                  <div className="space-y-2">
                    <span className="font-sans font-black text-[10px] text-yellow-400 tracking-widest uppercase block">
                      PRÁTICA EXPERIMENTAL EXCLUSIVA
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-sans font-black text-white uppercase tracking-tight">
                      Sessão com <span className="text-yellow-400">{selectedTrainer.name.split(" ")[0]}</span>
                    </h3>
                    <p className="text-stone-400 text-xs sm:text-sm font-sans">
                      Preencha os campos abaixo para reservar um slot de bioimpedância e treino acompanhado com o coordenador.
                    </p>
                  </div>

                  {/* Selected Trainer Preview Row */}
                  <div className="flex items-center gap-4 p-3 bg-zinc-900 border border-white/5 rounded-none">
                    <img
                      src={selectedTrainer.image}
                      alt={selectedTrainer.name}
                      className="h-12 w-12 rounded-none object-cover border border-white/10"
                    />
                    <div>
                      <h4 className="font-sans font-bold text-white text-sm">{selectedTrainer.name}</h4>
                      <p className="font-sans text-[10px] text-stone-400 font-extrabold uppercase tracking-wider">{selectedTrainer.role}</p>
                    </div>
                  </div>

                  {/* Form fields layout GRID */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-sans font-black tracking-wider text-stone-400 uppercase">
                        Seu nome completo *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
                        <input
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Ex: Pedro Alvares"
                          className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-yellow-400 py-2.5 pl-10 pr-4 text-sm text-white rounded-none outline-none transition-colors font-sans"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-sans font-black tracking-wider text-stone-400 uppercase">
                        Endereço de E-mail *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
                        <input
                          type="email"
                          required
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="Ex: pedro@email.com"
                          className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-yellow-400 py-2.5 pl-10 pr-4 text-sm text-white rounded-none outline-none transition-colors font-sans"
                        />
                      </div>
                    </div>

                    {/* Phone/WhatsApp */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-sans font-black tracking-wider text-stone-400 uppercase">
                        Telefone / WhatsApp *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
                        <input
                          type="tel"
                          required
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="Ex: (11) 99999-9999"
                          className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-yellow-400 py-2.5 pl-10 pr-4 text-sm text-white rounded-none outline-none transition-colors font-sans"
                        />
                      </div>
                    </div>

                    {/* Primary Objective Selection */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-sans font-black tracking-wider text-stone-400 uppercase">
                        Objetivo Principal
                      </label>
                      <CustomSelect
                        value={clientGoal}
                        onChange={(val) => setClientGoal(val)}
                        options={[
                          { value: "hipertrofia", label: "Ganho de Massa / Hipertrofia" },
                          { value: "perda-peso", label: "Emagrecimento / Definição" },
                          { value: "mobilidade", label: "Mobilidade & Alívio de Dores" },
                          { value: "condicionamento", label: "Condicionamento Físico Extremo" },
                        ]}
                        id="team-goal-select"
                      />
                    </div>

                    {/* Date picker */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-sans font-black tracking-wider text-stone-400 uppercase">
                        Escolha uma Data *
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500 pointer-events-none" />
                        <input
                          type="date"
                          required
                          value={selectedSessionDate}
                          min={new Date().toISOString().split("T")[0]}
                          onChange={(e) => setSelectedSessionDate(e.target.value)}
                          onClick={(e) => { try { (e.target as any).showPicker(); } catch(err) {} }}
                          className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-yellow-400 py-2.5 pl-10 pr-4 text-sm text-stone-200 rounded-none outline-none transition-colors font-sans cursor-pointer focus:ring-1 focus:ring-yellow-400/20"
                        />
                      </div>
                    </div>

                    {/* Slots List Column */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-sans font-black tracking-wider text-stone-400 uppercase">
                        Período Sugerido *
                      </label>
                      <CustomSelect
                        value={selectedTimeSlot}
                        onChange={(val) => setSelectedTimeSlot(val)}
                        options={timeSlots.map(slot => ({ value: slot.id, label: slot.label }))}
                        placeholder="Selecione um Horário..."
                        id="team-timeslot-select"
                        position="top"
                      />
                      {formAttempted && !selectedTimeSlot && (
                        <p className="text-[10px] font-sans text-red-500 font-bold uppercase tracking-wider mt-1">
                          * Por favor, selecione um período de horário
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Action bottom section of the sheet form */}
                  <div className="pt-2 border-t border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-mono font-bold">
                      <ShieldCheck className="h-4 w-4" />
                      Privacidade Segura - LGPD
                    </div>
                    <button
                      type="submit"
                      className="w-full sm:w-auto py-3 px-6 bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      Solicitar Agendamento
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-2 space-y-6">
                  {/* Success celebration icon animation */}
                  <div className="flex justify-center">
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-none relative"
                    >
                      <CheckCircle2 className="h-10 w-10" />
                      <Sparkles className="absolute -top-1 -right-1 h-5 w-5 text-yellow-400 animate-pulse" />
                    </motion.div>
                  </div>

                  {/* Success Messages and Summary overview */}
                  <div className="space-y-2">
                    <span className="font-sans text-xs font-black text-yellow-400 uppercase tracking-widest block">
                      ✦ RESERVA ENVIADA COM SUCESSO!
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-sans font-black text-white uppercase tracking-tight">
                      AGENDAMENTO ENCAMINHADO
                    </h3>
                    <p className="text-stone-300 text-sm font-sans max-w-md mx-auto leading-relaxed">
                      Sua solicitação de sessão com o treinador <strong className="text-white">{selectedTrainer.name}</strong> foi registrada em nossos sistemas.
                    </p>
                  </div>

                  {/* Dynamic Structured receipt of selection */}
                  <div className="p-4 rounded-none bg-zinc-900 border border-white/5 space-y-2 text-left text-xs text-stone-300 font-sans max-w-sm mx-auto">
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-stone-500">Treinador Coordenador:</span>
                      <span className="font-bold text-white">{selectedTrainer.name}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-stone-500">Data Escolhida:</span>
                      <span className="font-bold text-white">{selectedSessionDate.split("-").reverse().join("/")}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-stone-500">Período Sugerido:</span>
                      <span className="font-bold text-white">
                        {timeSlots.find(s => s.id === selectedTimeSlot)?.label.split(" - ")[1] || ""}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">Atleta:</span>
                      <span className="font-bold text-white truncate max-w-[180px]">{clientName}</span>
                    </div>
                  </div>

                  {/* Next critical steps feedback card */}
                  <p className="text-stone-400 text-xs max-w-md mx-auto leading-relaxed">
                    Nossa assessoria técnica entrará em contato via WhatsApp/E-mail nas próximas horas confirmando o horário exato da sua sessão biomecânica.
                  </p>

                  <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={handleCloseBooking}
                      className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-black uppercase tracking-widest border border-white/5 transition-all rounded-none cursor-pointer"
                    >
                      Fechar Janela
                    </button>
                    <button
                      onClick={handleWhatsAppSync}
                      className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black uppercase tracking-widest transition-all rounded-none flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageSquare className="h-4 w-4 fill-white" />
                      Enviar via WhatsApp
                    </button>
                  </div>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
