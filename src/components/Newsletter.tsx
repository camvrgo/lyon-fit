/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Check, ArrowRight } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple verification
    if (!email || !email.includes("@")) {
      setStatus("error");
      setErrorMessage("Por favor, insira um e-mail válido.");
      return;
    }

    setStatus("loading");

    // Simulate standard server latency for premium experience
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1200);
  };

  return (
    <section id="newsletter" className="py-20 sm:py-24 bg-black border-t border-white/5 relative overflow-hidden">
      {/* Dynamic atmospheric ambient glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] bg-yellow-400/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="newsletter-container">
        
        {/* Core content wrapper */}
        <div className="bg-[#050505] border border-white/5 p-8 sm:p-12 rounded-3xl text-center space-y-8 shadow-[0_20px_50px_rgba(0,0,0,0.85)] relative overflow-hidden">
          
          <div className="space-y-3">
            <span className="font-sans text-xs font-black tracking-widest text-yellow-400 uppercase block">
              ✦ NEWSLETTER EXCLUSIVA
            </span>
            <h2 className="font-sans font-black text-2xl sm:text-4xl text-white uppercase italic tracking-tight">
              ASSINE A NEWSLETTER LYON
            </h2>
            <p className="font-sans text-stone-400 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
              Receba semanalmente planilhas de treino avançadas, hacks de nutrição regenerativa e conteúdos de alta performance assinados por nossa equipe de especialistas de elite.
            </p>
            <div className="h-1 w-16 bg-yellow-400 rounded-full mx-auto mt-4" />
          </div>

          <div className="max-w-md mx-auto" id="newsletter-form-wrapper">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                /* Success feedback screen */
                <motion.div
                  key="success-screen"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-black border border-yellow-400/30 p-6 rounded-2xl flex flex-col items-center justify-center space-y-3"
                  id="newsletter-success"
                >
                  <div className="bg-yellow-400 p-2 text-black rounded-lg">
                    <Check className="h-5 w-5 stroke-[2.5]" />
                  </div>
                  <h4 className="font-sans font-black text-sm text-yellow-400 uppercase tracking-wider italic">
                    CONEXÃO INICIADA!
                  </h4>
                  <p className="font-sans text-stone-400 text-xs">
                    Seu e-mail foi cadastrado. Prepare-se para conteúdos de elite direto na sua caixa de entrada.
                  </p>
                </motion.div>
              ) : (
                /* Original Form Input */
                <motion.form
                  key="form-screen"
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="flex flex-col sm:flex-row gap-2 relative">
                    <div className="relative flex-grow">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-500">
                        <Mail className="h-4.5 w-4.5" />
                      </div>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (status === "error") setStatus("idle");
                        }}
                        placeholder="Insira seu melhor e-mail"
                        disabled={status === "loading"}
                        className="w-full pl-11 pr-4 py-3.5 bg-black border border-white/15 text-white font-sans text-xs sm:text-sm rounded-xl focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all placeholder:text-stone-600 disabled:opacity-50"
                        id="newsletter-email-input"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="px-6 py-3.5 bg-yellow-400 text-black font-sans font-black text-xs tracking-widest uppercase rounded-xl hover:bg-yellow-500 transition-colors cursor-pointer flex items-center justify-center gap-2 shrink-0 disabled:opacity-60"
                      id="newsletter-submit-btn"
                    >
                      {status === "loading" ? (
                        <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          Inscrever-se
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Realtime dynamic validation errors */}
                  <AnimatePresence>
                    {status === "error" && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-red-500 text-[11px] font-sans text-left mt-1 flex items-center gap-1.5"
                        id="newsletter-error-text"
                      >
                        ● {errorMessage}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
