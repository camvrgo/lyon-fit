/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Check, X, ShieldCheck, CreditCard, Sparkles, AlertCircle, Copy, CheckCircle2, MessageCircle, Flame, Clock } from "lucide-react";
import { plansData } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { Plan } from "../types";
import CustomSelect from "./CustomSelect";

export default function Plans() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "semiannual" | "annual">("annual");
  const [checkoutPlan, setCheckoutPlan] = useState<Plan | null>(null);
  
  // WhatsApp Funnel States
  const [funnelStep, setFunnelStep] = useState<1 | 2>(1);
  const [athleteName, setAthleteName] = useState("");
  const [athletePhone, setAthletePhone] = useState("");
  const [athleteObjective, setAthleteObjective] = useState("hypertrophy");
  const [athleteShift, setAthleteShift] = useState("noite");
  const [voucherCode, setVoucherCode] = useState("");

  const getPrice = (plan: Plan) => {
    if (billingCycle === "monthly") return plan.priceMonthly;
    if (billingCycle === "semiannual") return plan.priceSemiannual;
    return plan.priceAnnual;
  };

  const getTermLabel = () => {
    if (billingCycle === "monthly") return "mês";
    if (billingCycle === "semiannual") return "mês no semestral";
    return "mês no anual";
  };

  const currentTotalAmount = (plan: Plan) => {
    const price = getPrice(plan);
    if (billingCycle === "monthly") return price;
    if (billingCycle === "semiannual") return price * 6;
    return price * 12;
  };

  const handleCheckoutInit = (plan: Plan) => {
    setCheckoutPlan(plan);
    setFunnelStep(1);
    setVoucherCode(`LY-${plan.id.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (athleteName.trim() && athletePhone.trim()) {
      setFunnelStep(2);
    }
  };

  const formatWhatsAppMessage = () => {
    if (!checkoutPlan) return "#";
    const planName = checkoutPlan.name || "";
    const cycleName = billingCycle === "monthly" ? "Mensal" : billingCycle === "semiannual" ? "Semestral" : "Anual";
    const planPrice = getPrice(checkoutPlan);
    const currentTotal = currentTotalAmount(checkoutPlan);
    
    const objMap: Record<string, string> = {
      hypertrophy: "Hipertrofia & Força 💪",
      fatloss: "Definição & Emagrecimento 🔥",
      health: "Saúde & Condicionamento Vivaz ⚡",
    };
    const objectiveText = objMap[athleteObjective] || "Treino Geral";

    const shiftMap: Record<string, string> = {
      manha: "Manhã 🌅",
      tarde: "Tarde ☀️",
      noite: "Noite 🌙",
    };
    const shiftText = shiftMap[athleteShift] || "Flexível";

    const text = `Olá, Lyon Fitness! Venho do site da academia e acabo de gerar meu interesse na reserva de inscrição:

🐺 *RESERVA DE VAGA EXCLUSIVA - LYON FITNESS* 🐺
----------------------------------
👤 *Nome:* ${athleteName}
📞 *WhatsApp:* ${athletePhone}
🎯 *Objetivo:* ${objectiveText}
⏰ *Turno Preferido:* ${shiftText}
🎫 *Código Voucher:* ${voucherCode}

💎 *Plano Escolhido:* ${planName}
📅 *Ciclo:* ${cycleName}
💰 *Mensalidade Equivalente:* R$ ${planPrice}
💵 *Investimento Total:* R$ ${currentTotal}
----------------------------------
*Gostaria de agendar minha visita e finalizar minha ativação!*`;

    return `https://wa.me/5522996155157?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="planos" className="py-24 sm:py-32 bg-black border-t border-white/10 relative">
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-yellow-400/5 rounded-none blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[350px] h-[350px] bg-white/5 rounded-none blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16 sm:mb-20">
          <span className="font-sans text-xs font-black tracking-widest text-yellow-400 uppercase">
            ✦ ESCOLHA SEU LEGADO
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-5xl text-white uppercase italic tracking-tighter">
            PLANOS EXCLUSIVOS PARA A <span className="text-yellow-400">ALCATEIA</span>
          </h2>
          <p className="font-sans text-stone-400 text-sm sm:text-base max-w-2xl mx-auto">
            Sem pegadinhas ou cobranças ocultas. Escolha o plano que melhor se alinha com o seu nível de intensidade e disciplina.
          </p>
          <div className="h-1.5 w-24 bg-yellow-400 rounded-none mx-auto mt-2" />
        </div>

        {/* Dynamic Billing Cycle Selector */}
        <div className="flex justify-center mb-16" id="billing-cycle-selector">
          <div className="bg-black p-1.5 rounded-none border border-white/5 flex gap-1 relative shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 sm:px-6 py-2.5 rounded-none font-sans font-black text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-yellow-400 text-black shadow-md"
                  : "text-stone-400 hover:text-stone-250 hover:bg-white/5"
              }`}
            >
              Mensal
            </button>
            <button
              onClick={() => setBillingCycle("semiannual")}
              className={`px-4 sm:px-6 py-2.5 rounded-none font-sans font-black text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer relative ${
                billingCycle === "semiannual"
                  ? "bg-yellow-400 text-black shadow-md"
                  : "text-stone-400 hover:text-stone-250 hover:bg-white/5"
              }`}
            >
              Semestral
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black font-mono text-[7px] font-black tracking-widest px-1.5 py-0.5 rounded-none uppercase border border-black z-20 shadow-md">
                -10% Off
              </span>
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-4 sm:px-6 py-2.5 rounded-none font-sans font-black text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer relative ${
                billingCycle === "annual"
                  ? "bg-yellow-400 text-black shadow-md"
                  : "text-stone-400 hover:text-stone-250 hover:bg-white/5"
              }`}
            >
              Anual
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-black font-mono text-[7px] font-black tracking-widest px-1.5 py-0.5 rounded-none uppercase border border-black z-20 shadow-md">
                Melhor Valor
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch" id="pricing-grid">
          {plansData.map((plan) => {
            const isPopular = plan.popular;
            const price = getPrice(plan);
            const termText = getTermLabel();

            return (
              <motion.div
                key={plan.id}
                whileHover={{ y: -8 }}
                className={`flex flex-col justify-between p-6 sm:p-8 rounded-none border transition-all duration-500 relative ${
                  isPopular
                    ? "bg-[#050505] border-2 border-yellow-400 shadow-[0_15px_45px_rgba(250,204,21,0.15)] scale-[1.03] z-10"
                    : "bg-zinc-950/80 border-white/5 hover:border-yellow-400/50 hover:bg-[#070707]"
                }`}
                id={`plan-card-${plan.id}`}
              >
                {/* Popularity Badge Overlay */}
                {plan.badge && (
                  <span className="absolute top-0 right-6 -translate-y-1/2 bg-yellow-400 text-black font-mono text-[9px] font-black tracking-widest px-3 py-1 rounded-none uppercase italic border border-black shadow-md">
                    {plan.badge}
                  </span>
                )}

                {/* Header info */}
                <div className="space-y-4">
                  <h3 className="font-sans font-black text-2xl text-white uppercase italic tracking-tight">
                    {plan.name}
                  </h3>
                  <p className="font-sans text-stone-400 text-xs sm:text-sm leading-relaxed">
                    {plan.description}
                  </p>

                  {/* Price display wrapper */}
                  <div className="py-4 border-y border-white/10 flex items-baseline gap-1">
                    <span className="font-sans font-black text-stone-400 text-sm">R$</span>
                    <span className="font-sans font-black text-4xl sm:text-5xl text-yellow-400 tracking-tighter">
                      {price}
                    </span>
                    <span className="font-mono text-[10px] text-stone-500 font-bold uppercase tracking-wider pl-1 italic">
                      / {termText}
                    </span>
                  </div>

                  {/* Included benefits list */}
                  <div className="space-y-3.5 pt-4">
                    <h4 className="font-sans font-black text-xs uppercase tracking-widest text-stone-400 italic">
                      // O Que Está Incluso:
                    </h4>
                    <div className="space-y-2.5">
                      {plan.benefits.map((benefit, i) => (
                        <motion.div
                          key={i}
                          whileHover={{ x: 4 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          className="flex items-start gap-2 text-stone-200 py-0.5 px-1 hover:bg-white/5 border border-transparent hover:border-white/5 transition-all duration-300 rounded-none cursor-default select-none"
                        >
                          <Check className="h-4.5 w-4.5 text-yellow-400 shrink-0 mt-0.5" />
                          <span className="font-sans text-xs sm:text-sm leading-relaxed">{benefit}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Excluded benefits lists */}
                  {plan.notIncluded && plan.notIncluded.length > 0 && (
                    <div className="space-y-3 pt-6 border-t border-white/10 opacity-55">
                      <h4 className="font-sans font-black text-xs uppercase tracking-widest text-stone-500 italic">
                        // Não Incluso:
                      </h4>
                      <div className="space-y-2">
                        {plan.notIncluded.map((notBen, i) => (
                          <motion.div
                            key={i}
                            whileHover={{ x: 4 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="flex items-start gap-2 text-stone-500 py-0.5 px-1 hover:bg-white/5 border border-transparent hover:border-white/5 transition-all duration-300 rounded-none cursor-default select-none"
                          >
                            <X className="h-4 w-4 text-stone-600 shrink-0 mt-0.5" />
                            <span className="font-sans text-xs sm:text-sm leading-relaxed line-through">{notBen}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Core Contract Button */}
                <div className="pt-8 mt-auto">
                  <button
                    onClick={() => handleCheckoutInit(plan)}
                    className={`w-full py-4 px-6 rounded-none font-sans font-black text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                      isPopular
                        ? "bg-yellow-400 text-black hover:bg-yellow-350"
                        : "bg-black text-white hover:bg-white hover:text-black border border-white/20"
                    }`}
                  >
                    Contratar {plan.name.split(" ")[1] || "Plano"}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Interactive Enrollment / Checkout Slider Modal */}
      <AnimatePresence>
        {checkoutPlan && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4" id="checkout-modal-container">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCheckoutPlan(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-sm shadow-2xl"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              transition={{ duration: 0.3 }}
              className="relative bg-black border border-white/10 w-full max-w-lg rounded-none overflow-visible shadow-2xl z-10 p-6 sm:p-8"
              id="checkout-modal"
            >
              {/* Close Button */}
              <button
                onClick={() => setCheckoutPlan(null)}
                className="absolute top-4 right-4 p-1.5 rounded-none text-stone-400 hover:text-white bg-black border border-white/10 hover:bg-zinc-900 transition-colors cursor-pointer"
                aria-label="Voltar para planos"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Conditional Funnel Sections */}
              {funnelStep === 2 ? (
                /* Step 2: Voucher Ticket Generated */
                <div className="text-center py-4 space-y-6 flex flex-col items-center">
                  <div className="w-16 h-16 bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 rounded-none flex items-center justify-center anim-pulse animate-bounce">
                    <CheckCircle2 className="h-10 w-10 stroke-[2.5]" />
                  </div>
                  
                  <div className="space-y-2">
                    <span className="font-mono text-[9px] font-bold text-yellow-400 tracking-widest uppercase block italic">
                      // MATRÍCULA PRÉ-APROVADA
                    </span>
                    <h3 className="font-sans font-black text-2xl text-white uppercase italic tracking-tight">
                      VOUCHER DE ATLETA GERADO!
                    </h3>
                    <p className="font-sans text-stone-300 text-xs sm:text-sm max-w-sm mx-auto">
                      Matrícula pré-reservada com sucesso. Para confirmar seu acesso e fixar o desconto promocional, envie o ticket ao nosso suporte no WhatsApp abaixo.
                    </p>
                  </div>

                  {/* Elite Voucher Card */}
                  <div className="bg-[#050505] border border-dashed border-yellow-400/30 p-5 rounded-none w-full text-left space-y-4 relative overflow-hidden font-mono shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
                    <div className="absolute top-0 right-0 bg-yellow-400 text-black text-[8px] font-black tracking-widest px-2 py-0.5 uppercase italic">
                      VIP PASS
                    </div>
                    
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between items-center text-stone-400">
                        <span>ATLETA:</span>
                        <span className="text-white font-sans font-bold uppercase">{athleteName}</span>
                      </div>
                      <div className="flex justify-between items-center text-stone-400">
                        <span>WHATSAPP:</span>
                        <span className="text-white font-bold">{athletePhone}</span>
                      </div>
                      <div className="flex justify-between items-center text-stone-400">
                        <span>PLANO SELECIONADO:</span>
                        <span className="text-yellow-400 font-bold uppercase">{checkoutPlan.name}</span>
                      </div>
                      <div className="flex justify-between items-center text-stone-400">
                        <span>CICLO:</span>
                        <span className="text-white font-bold capitalize">{billingCycle}</span>
                      </div>
                      <div className="flex justify-between items-center text-stone-400">
                        <span>MENSALIDADE EQUIV.:</span>
                        <span className="text-yellow-400 font-bold">R$ {getPrice(checkoutPlan)}/{getTermLabel().split(" ")[0]}</span>
                      </div>
                      <div className="flex justify-between items-center text-stone-400">
                        <span>INVESTIMENTO TOTAL:</span>
                        <span className="text-white font-semibold">R$ {currentTotalAmount(checkoutPlan)}</span>
                      </div>
                    </div>

                    {/* Barcode Visual Decor */}
                    <div className="pt-4 border-t border-white/10 flex flex-col items-center space-y-1">
                      <div className="flex justify-center items-end gap-[2px] h-6 opacity-60">
                        <span className="w-[1.5px] h-full bg-stone-300"></span>
                        <span className="w-[3px] h-full bg-stone-300"></span>
                        <span className="w-[1px] h-full bg-stone-300"></span>
                        <span className="w-[2.5px] h-full bg-stone-300"></span>
                        <span className="w-[4px] h-full bg-stone-300"></span>
                        <span className="w-[1.5px] h-full bg-stone-300"></span>
                        <span className="w-[2px] h-full bg-stone-300"></span>
                        <span className="w-[3.5px] h-full bg-stone-300"></span>
                        <span className="w-[1px] h-full bg-stone-300"></span>
                        <span className="w-[4.5px] h-full bg-stone-400"></span>
                        <span className="w-[2px] h-full bg-stone-300"></span>
                        <span className="w-[1.5px] h-full bg-stone-300"></span>
                      </div>
                      <span className="text-[8px] tracking-widest text-stone-500 font-bold">{voucherCode}</span>
                    </div>
                  </div>

                  {/* WhatsApp Action Button */}
                  <a
                    href={formatWhatsAppMessage()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 bg-[#25D366] hover:bg-[#20ba5a] text-white font-sans font-black text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 rounded-none cursor-pointer hover:shadow-lg hover:shadow-[#25D366]/20"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    CONCLUIR MATRÍCULA NO WHATSAPP
                  </a>

                  <button
                    onClick={() => setFunnelStep(1)}
                    className="text-stone-500 hover:text-stone-300 text-[10px] font-sans font-bold tracking-widest uppercase cursor-pointer"
                  >
                    ← Alterar dados do cadastro
                  </button>
                </div>
              ) : (
                /* Step 1: Athlete Lead Enrollment Form */
                <div className="space-y-6">
                  <div className="space-y-1">
                    <span className="font-sans text-[10px] font-black text-yellow-400 tracking-widest uppercase block mb-1">
                      ✦ CADASTRO DE MATRÍCULA
                    </span>
                    <h3 className="font-sans font-black text-2xl text-white uppercase italic tracking-tight">
                      Ficha de Matrícula VIP
                    </h3>
                    <p className="font-sans text-stone-400 text-xs sm:text-sm">
                      Preencha os dados abaixo sobre o seu perfil físico para gerarmos o seu voucher correspondente ao plano <span className="text-yellow-400 uppercase font-black">{checkoutPlan.name}</span>.
                    </p>
                  </div>

                  {/* Summary Box */}
                  <div className="bg-[#050505] border border-white/5 p-4 rounded-none flex items-center justify-between shadow-inner">
                    <div>
                      <div className="text-white font-sans font-bold text-sm uppercase">{checkoutPlan.name}</div>
                      <div className="text-stone-400 text-xs">Mensalidade correspondente ({billingCycle})</div>
                    </div>
                    <div className="text-right">
                      <div className="text-yellow-400 font-sans font-black text-xl">R$ {getPrice(checkoutPlan)}</div>
                      <div className="text-stone-500 text-[10px] font-mono uppercase font-bold">Total do Ciclo: R$ {currentTotalAmount(checkoutPlan)}</div>
                    </div>
                  </div>

                  {/* Form fields */}
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    {/* Input: Name */}
                    <div className="space-y-1">
                      <label className="font-sans text-[10px] font-bold text-stone-500 uppercase tracking-widest block">
                        SOU ATLETA (NOME COMPLETO)
                      </label>
                      <input
                        type="text"
                        required
                        value={athleteName}
                        onChange={(e) => setAthleteName(e.target.value)}
                        placeholder="Insira seu nome e sobrenome"
                        className="w-full px-4 py-2.5 bg-black hover:bg-white/5 focus:outline-none border border-white/10 focus:border-yellow-400 text-stone-200 text-xs sm:text-sm rounded-none placeholder-stone-600 transition-colors"
                      />
                    </div>

                    {/* Input: WhatsApp */}
                    <div className="space-y-1">
                      <label className="font-sans text-[10px] font-bold text-stone-500 uppercase tracking-widest block">
                        WHATSAPP DE CONTATO
                      </label>
                      <input
                        type="tel"
                        required
                        value={athletePhone}
                        onChange={(e) => setAthletePhone(e.target.value)}
                        placeholder="(DDD) 99999-9999"
                        className="w-full px-4 py-2.5 bg-black hover:bg-white/5 focus:outline-none border border-white/10 focus:border-yellow-400 text-stone-200 text-xs sm:text-sm rounded-none placeholder-stone-600 transition-colors"
                      />
                    </div>

                    {/* Inputs Side-by-side: Objective and Training Shift */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Selection: Objective */}
                      <div className="space-y-1.5">
                        <label className="font-sans text-[10px] font-bold text-stone-500 uppercase tracking-widest block">
                          OBJETIVO FÍSICO
                        </label>
                        <CustomSelect
                          value={athleteObjective}
                          onChange={(val) => setAthleteObjective(val)}
                          options={[
                            { value: "hypertrophy", label: "Hipertrofia & Força" },
                            { value: "fatloss", label: "Emagrecimento & Definição" },
                            { value: "health", label: "Saúde & Longevidade" },
                          ]}
                          id="plans-objective-select"
                        />
                      </div>

                      {/* Selection: Preferred Shift */}
                      <div className="space-y-1.5">
                        <label className="font-sans text-[10px] font-bold text-stone-500 uppercase tracking-widest block">
                          HORÁRIO PREFERENCIAL
                        </label>
                        <CustomSelect
                          value={athleteShift}
                          onChange={(val) => setAthleteShift(val)}
                          options={[
                            { value: "manha", label: "Manhã (06h - 12h)" },
                            { value: "tarde", label: "Tarde (12h - 18h)" },
                            { value: "noite", label: "Noite (18h - 22h)" },
                          ]}
                          id="plans-shift-select"
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                      <button
                        type="submit"
                        className="w-full py-4 bg-yellow-400 hover:bg-yellow-350 text-black font-sans font-black text-xs tracking-widest uppercase rounded-none transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md"
                      >
                        <Sparkles className="h-4.5 w-4.5" />
                        GERAR MEU VOUCHER VIP & MATRICULAR
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
