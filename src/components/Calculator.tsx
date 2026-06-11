/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Calculator, Flame, Trophy, TrendingUp, Sparkles, Check, Dumbbell, Compass } from "lucide-react";
import { motion } from "motion/react";

export default function CalculatorSection() {
  const [goal, setGoal] = useState<"hypertrophy" | "fatloss" | "power" | "wellness">("hypertrophy");
  const [experience, setExperience] = useState<"beginner" | "intermediate" | "advanced">("intermediate");
  const [days, setDays] = useState<number>(4);
  const [showResult, setShowResult] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [paramsChanged, setParamsChanged] = useState(false);

  const handleGenerateDiagnostic = () => {
    setIsCalculating(true);
    setLoadingStep(0);
    setParamsChanged(false);

    // Dynamic logging step sequencer for high tech immersion
    setTimeout(() => setLoadingStep(1), 350);
    setTimeout(() => setLoadingStep(2), 700);
    setTimeout(() => setLoadingStep(3), 1050);
    setTimeout(() => {
      setIsCalculating(false);
      setShowResult(true);
    }, 1400);
  };

  // Quick logic calculations for interactive output
  const calculateResult = () => {
    let suggestedPlan = "Plano Steel";
    let planId = "steel";
    let calorieNote = "";
    let split: string[] = [];
    let primaryFacility = "Lyon Strength Zone (Musculação)";

    if (goal === "hypertrophy") {
      calorieNote = "Sugere-se um leve superávit calórico (+300 kcal acima do seu gasto energético diário) com consumo de proteína ajustado de 2.0g/kg.";
      suggestedPlan = days >= 5 ? "Plano Black Imperial" : "Plano Lyon Gold";
      planId = days >= 5 ? "black-imperial" : "lyon-gold";
      
      if (days <= 3) {
        split = ["Dia 1: Membros Superiores (Foco Peitoral/Costas)", "Dia 2: Membros Inferiores (Foco Quadríceps)", "Dia 3: Core & Cardio Estimulante"];
      } else if (days === 4) {
        split = ["Dia 1: Peito & Tríceps", "Dia 2: Costas & Bíceps", "Dia 3: Quadríceps & Panturrilhas", "Dia 4: Ombros & Posterior de Coxa"];
      } else {
        split = ["Dia 1: Peito & Ombros", "Dia 2: Costas & Trapézio", "Dia 3: Pernas Completo", "Dia 4: Braços (Bíceps e Tríceps)", "Dia 5: Ponto fraco ou Cardio de Alta Intensidade"];
      }
    } else if (goal === "fatloss") {
      calorieNote = "Indica-se um déficit calórico moderado de -400 a -500 kcal diárias, com aumento na ingestão de fibras vegetais e alta hidratação (3.5L/dia).";
      suggestedPlan = days >= 4 ? "Plano Lyon Gold" : "Plano Steel";
      planId = days >= 4 ? "lyon-gold" : "steel";
      primaryFacility = "Cardio Hi-Tech & Arena Lyon Cross";

      if (days <= 3) {
        split = ["Dia 1: Circuito de Força Full-Body", "Dia 2: HIIT de alta frequência no Cardio Zone", "Dia 3: Circuitos Funcionais de alta intensidade"];
      } else {
        split = ["Dia 1: Membros Superiores + 25 min Cardio", "Dia 2: Pernas completas + Mobilidade", "Dia 3: Corrida Intervalada (Fartlek)", "Dia 4: Treinamento Funcional HIIT na Arena Cross"];
      }
    } else if (goal === "power") {
      calorieNote = "Foco em ingestão de carboidratos complexos de baixo índice glicêmico pré-treino para abastecer estoques de glicogênio muscular.";
      suggestedPlan = "Plano Black Imperial";
      planId = "black-imperial";
      primaryFacility = "Arena Lyon Cross + Lyon Strength Zone";

      split = ["Dia 1: Agachamento Costas (Foco Força) + Auxiliares", "Dia 2: Supino Reto Retransmissor de Potência", "Dia 3: Levantamento Terra Pesado + Core", "Dia 4: OverHead Press (Desenvolvimento) & Costas horizontais"];
    } else {
      calorieNote = "Foco em equilíbrio de macronutrientes balanceados (45% carbo, 25% gorduras saudáveis, 30% proteínas) com foco na longevidade celular.";
      suggestedPlan = "Plano Steel";
      planId = "steel";
      primaryFacility = "Pilates Clínico & Recovery Lounge";

      split = ["Dia 1: Mobilidade Profunda + Musculação Geral", "Dia 2: Exercícios Cardiovasculares Lineares (Constante)", "Dia 3: Pilates Avançado focado no core abdominal"];
    }

    return { suggestedPlan, planId, calorieNote, split, primaryFacility };
  };

  const result = calculateResult();

  const handleScrollToPlans = (e: React.MouseEvent) => {
    e.preventDefault();
    const elem = document.querySelector("#planos");
    if (elem) {
      const offsetTop = elem.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="simulador" className="py-24 sm:py-32 bg-black border-t border-white/10 relative">
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-yellow-400/5 rounded-none blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-white/5 rounded-none blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16 sm:mb-20">
          <span className="font-sans text-xs font-black tracking-widest text-yellow-400 uppercase">
            ✦ SIMULE SEU TREINO
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-5xl text-white uppercase italic tracking-tighter">
            SIMULADOR DE TREINO & <span className="text-yellow-400">OBJETIVOS</span>
          </h2>
          <p className="font-sans text-stone-400 text-sm sm:text-base max-w-2xl mx-auto">
            Não comece a treinar às cegas. Responda do seu jeito e obtenha uma assessoria prévia simulada de profissionais de elite.
          </p>
          <div className="h-1.5 w-24 bg-yellow-400 rounded-none mx-auto mt-2" />
        </div>

        {/* Form and Result Grid */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start" id="calculator-grid">
          
          {/* Form Side */}
          <div className="lg:col-span-6 bg-[#050505] border border-white/5 p-6 sm:p-8 rounded-none space-y-6" id="calculator-questions">
            <div className="flex items-center gap-3 pb-4 border-b border-white/10">
              <div className="bg-yellow-400 p-2.5 rounded-none text-black">
                <Calculator className="h-5 w-5 stroke-[2.5]" />
              </div>
              <h3 className="font-sans font-black text-lg sm:text-xl text-white uppercase italic tracking-tight">
                DADOS DE BIODISPONIBILIDADE
              </h3>
            </div>

            {/* Question 1: Goal */}
            <div className="space-y-3">
              <label className="font-sans font-bold text-xs uppercase tracking-widest text-stone-400 flex items-center gap-2 italic">
                <Trophy className="h-4 w-4 text-yellow-400" />
                1. Qual é o seu objetivo principal?
              </label>
              <div className="grid grid-cols-2 gap-3" id="calc-goal-options">
                {[
                  { id: "hypertrophy", label: "Hipertrofia", desc: "Ganho de massa muscular" },
                  { id: "fatloss", label: "Definição", desc: "Eliminar gordura e tonificar" },
                  { id: "power", label: "Força Bruta", desc: "Performance e potência" },
                  { id: "wellness", label: "Longevidade", desc: "Qualidade de vida, saúde" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setGoal(opt.id as any);
                      if (showResult) setParamsChanged(true);
                    }}
                    className={`p-3.5 sm:p-4 rounded-none text-left border transition-all duration-300 cursor-pointer ${
                      goal === opt.id
                        ? "bg-yellow-400 border-yellow-400 text-black font-black"
                        : "bg-black border-white/10 text-stone-300 hover:border-yellow-400"
                    }`}
                  >
                    <div className="font-sans font-black text-xs sm:text-sm uppercase tracking-wide leading-none mb-1">
                      {opt.label}
                    </div>
                    <div className={`font-sans text-[10px] leading-tight ${goal === opt.id ? "text-stone-900 font-bold" : "text-stone-500"}`}>
                      {opt.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Question 2: Frequency */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="font-sans font-bold text-xs uppercase tracking-widest text-stone-400 flex items-center gap-2 italic">
                  <Flame className="h-4 w-4 text-yellow-400" />
                  2. Quantos dias planeja treinar por semana?
                </label>
                <span className="font-mono text-yellow-400 font-black text-sm">{days} Dias</span>
              </div>
              <div className="bg-black px-4 py-3 rounded-none border border-white/10" id="calc-days-slider">
                <input
                  type="range"
                  min="2"
                  max="6"
                  value={days}
                  onChange={(e) => {
                    setDays(parseInt(e.target.value));
                    if (showResult) setParamsChanged(true);
                  }}
                  className="w-full h-1.5 bg-zinc-800 rounded-none appearance-none cursor-pointer accent-yellow-400 focus:outline-none"
                />
                <div className="flex justify-between text-[10px] font-mono text-stone-600 mt-2">
                  <span>2 DIAS (MIN)</span>
                  <span>4 DIAS</span>
                  <span>6 DIAS (MAX)</span>
                </div>
              </div>
            </div>

            {/* Question 3: Experience */}
            <div className="space-y-3">
              <label className="font-sans font-bold text-xs uppercase tracking-widest text-stone-400 flex items-center gap-2 italic">
                <Compass className="h-4 w-4 text-yellow-400" />
                3. Qual o seu nível de experiência prático?
              </label>
              <div className="grid grid-cols-3 gap-3" id="calc-experience-options">
                {[
                  { id: "beginner", label: "Iniciante" },
                  { id: "intermediate", label: "Praticante" },
                  { id: "advanced", label: "Avançado" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setExperience(opt.id as any);
                      if (showResult) setParamsChanged(true);
                    }}
                    className={`py-3 px-2 rounded-none text-center border font-sans font-bold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                      experience === opt.id
                        ? "bg-yellow-400 border-yellow-400 text-black font-black"
                        : "bg-black border-white/10 text-stone-400 hover:border-yellow-400 hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Action calculation toggle */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleGenerateDiagnostic}
                disabled={isCalculating}
                className={`w-full py-4 rounded-none font-sans font-black text-xs tracking-widest uppercase transition-all duration-300 shadow-md cursor-pointer flex items-center justify-center gap-2 relative ${
                  isCalculating
                    ? "bg-stone-800 text-stone-500 cursor-not-allowed"
                    : paramsChanged
                    ? "bg-yellow-400 text-black ring-4 ring-yellow-400/20 animate-pulse hover:bg-yellow-350"
                    : "bg-yellow-400 text-black hover:bg-yellow-350 focus:ring-2 focus:ring-yellow-400"
                }`}
              >
                <Sparkles className={`h-4.5 w-4.5 ${isCalculating ? "animate-spin" : ""}`} />
                {isCalculating 
                  ? "Processando Dados..." 
                  : paramsChanged 
                  ? "Recalcular Diagnóstico" 
                  : "Gerar Diagnóstico Personalizado"
                }
              </button>
              {paramsChanged && (
                <p className="text-[10px] text-yellow-400 text-center font-mono mt-2 animate-bounce uppercase">
                  Novos parâmetros inseridos. Clique para recalcular!
                </p>
              )}
            </div>
          </div>

          {/* Result Side */}
          <div className="lg:col-span-6" id="calculator-result">
            {isCalculating ? (
              /* Simulated high tech bioscan loading screen */
              <div className="bg-zinc-950 border-2 border-yellow-400 p-6 sm:p-8 rounded-none flex flex-col justify-center min-h-[420px] relative overflow-hidden space-y-6 shadow-xl shadow-yellow-400/5">
                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/5 rounded-none blur-2xl pointer-events-none" />
                
                {/* Spinning dynamic loader */}
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 border-2 border-dashed border-yellow-400/20 rounded-full" />
                    <div className="absolute inset-0 border-t-2 border-yellow-400 rounded-full animate-spin" />
                    <div className="absolute inset-2 border-b-2 border-white/20 rounded-full animate-spin-reverse" />
                    <div className="absolute inset-4 bg-yellow-400/10 flex items-center justify-center">
                      <Dumbbell className="h-5 w-5 text-yellow-400 animate-pulse" />
                    </div>
                  </div>
                  
                  <div className="space-y-1.5">
                    <div className="font-sans text-[10px] font-black text-yellow-400 tracking-[0.25em] uppercase animate-pulse">
                      DIAGNÓSTICO BIOMÉTRICO LYON
                    </div>
                    <h4 className="font-sans font-black text-lg text-white uppercase italic tracking-tight">
                      Forjando Estratégia
                    </h4>
                  </div>
                </div>

                {/* Console Log Lines */}
                <div className="bg-black/95 p-4 border border-white/5 font-mono text-[10px] leading-relaxed text-stone-400 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-400 font-bold">&gt;</span>
                    <span className={loadingStep >= 0 ? "text-stone-300" : "opacity-30"}>
                      [OK] Inicializando escaneamento biométrico...
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-400 font-bold">&gt;</span>
                    <span className={loadingStep >= 1 ? "text-stone-300" : "opacity-30"}>
                      [OK] Calculando volume máximo recuperável (MRV) para {days} dias...
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-400 font-bold">&gt;</span>
                    <span className={loadingStep >= 2 ? "text-stone-300 animate-pulse" : "opacity-30"}>
                      [OK] Gerando protocolo nutricional para {goal === "hypertrophy" ? "Hipertrofia" : goal === "fatloss" ? "Definição" : goal === "power" ? "Força" : "Saúde"}...
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-400 font-bold">&gt;</span>
                    <span className={loadingStep >= 3 ? "text-yellow-400 font-bold" : "opacity-30"}>
                      [PRONTO] Estruturando divisão ({result.suggestedPlan})...
                    </span>
                  </div>
                </div>

                <div className="w-full bg-zinc-900 h-1 rounded-none overflow-hidden relative border border-white/5">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.4, ease: "linear" }}
                    className="bg-yellow-400 h-full"
                  />
                </div>
              </div>
            ) : showResult ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#050505] border-2 border-yellow-400 p-6 sm:p-8 rounded-none space-y-6 shadow-xl relative overflow-hidden"
              >
                {/* Visual Glow */}
                <div className="absolute top-0 right-0 w-36 h-36 bg-yellow-400/5 rounded-none blur-2xl pointer-events-none" />

                <div className="space-y-1">
                  <span className="font-sans text-xs font-black text-yellow-400 tracking-widest flex items-center gap-1.5 uppercase">
                    <Sparkles className="h-4 w-4" />
                    ✦ DIAGNÓSTICO ESTABELECIDO
                  </span>
                  <h4 className="font-sans font-black text-2xl text-white uppercase italic tracking-tight">
                    SUA ESTRATÉGIA DE TREINO
                  </h4>
                  <div className="h-1.5 w-16 bg-yellow-400 rounded-none mt-2" />
                </div>

                {/* Main suggested split card */}
                <div className="space-y-4 pt-1">
                  
                  {/* Caloric support advice */}
                  <div className="bg-black p-4 border border-white/10 rounded-none space-y-1.5">
                    <div className="text-stone-400 font-sans font-black text-xs uppercase tracking-wider flex items-center gap-1.5 italic">
                      <TrendingUp className="h-4 w-4 text-yellow-400" />
                      Estratégia Nutricional Recomendada:
                    </div>
                    <p className="font-sans text-stone-300 text-xs sm:text-sm leading-relaxed">
                      {result.calorieNote}
                    </p>
                  </div>

                  {/* Splits recommended */}
                  <div className="bg-black p-4 border border-white/10 rounded-none space-y-3">
                    <div className="text-stone-400 font-sans font-black text-xs uppercase tracking-wider flex items-center gap-1.5 italic">
                      <Dumbbell className="h-4 w-4 text-yellow-400" />
                      Divisão de Treinos Semanais sugerida (Split):
                    </div>
                    <div className="space-y-2" id="calc-splits-list">
                      {result.split.map((item, idx) => (
                        <div key={idx} className="flex gap-2.5 text-stone-200 bg-black p-2.5 rounded-none border border-white/5 items-center">
                          <div className="w-5 h-5 bg-yellow-400 text-black font-sans font-black text-[10px] rounded-none flex items-center justify-center shrink-0">
                            {idx + 1}
                          </div>
                          <span className="font-sans text-xs sm:text-sm font-semibold">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommendation core */}
                  <div className="bg-black p-4 border border-white/10 rounded-none flex items-center justify-between">
                    <div>
                      <div className="text-stone-500 font-mono text-[9px] font-bold tracking-widest uppercase">ZONA RECOMENDADA</div>
                      <div className="text-white font-sans font-black text-sm uppercase tracking-tight mt-0.5">{result.primaryFacility}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-stone-500 font-mono text-[9px] font-bold tracking-widest uppercase">INDICADOR DE PLANO</div>
                      <div className="text-yellow-400 font-sans font-black text-sm uppercase tracking-tight mt-0.5">{result.suggestedPlan}</div>
                    </div>
                  </div>

                </div>

                {/* Final step action */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3 items-center justify-between">
                  <div>
                    <p className="font-sans text-[11px] text-stone-400 leading-tight">Gostou da simulação?</p>
                    <p className="font-sans text-[11px] font-bold text-white tracking-wide leading-tight">Adquira agora a assessoria final na Lyon!</p>
                  </div>
                  <button
                    onClick={handleScrollToPlans}
                    className="w-full sm:w-auto py-3 px-6 bg-white hover:bg-yellow-400 text-black font-sans font-black text-xs tracking-widest uppercase rounded-none transition-colors cursor-pointer"
                  >
                    Confirmar {result.suggestedPlan}
                  </button>
                </div>

              </motion.div>
            ) : (
              /* Waiting state screen */
              <div className="bg-[#050505]/40 border border-white/5 p-8 rounded-none flex flex-col items-center justify-center text-center h-full min-h-[350px] space-y-4">
                <div className="bg-black p-4 rounded-none border border-white/10 text-stone-500 relative animate-pulse">
                  <Calculator className="h-10 w-10 stroke-[1.5]" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-sans font-bold text-base text-stone-300 uppercase tracking-wider italic">
                    Aguardando Dados Biométricos
                  </h4>
                  <p className="font-sans text-xs text-stone-500 max-w-xs mx-auto leading-relaxed">
                    Ajuste as opções ao lado (Objetivo, frequência e histórico/experiência) e clique em "Gerar Diagnóstico" para forjar sua rota de treino ideal.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
