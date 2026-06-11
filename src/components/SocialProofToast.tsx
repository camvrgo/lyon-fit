/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { X, Flame, CheckCircle2, Award, Zap, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { imagesConfig } from "../imagesConfig";

interface ToastNotification {
  id: string;
  name: string;
  gender: "m" | "f";
  action: string;
  time: string;
  plan: string;
  avatarUrl?: string;
  iconType: "flame" | "check" | "award" | "zap" | "star";
}

const BRAZILIAN_NAMES = [
  { name: "Lucas Melo", gender: "m" },
  { name: "Mariana Costa", gender: "f" },
  { name: "Thiago Rocha", gender: "m" },
  { name: "Amanda Silva", gender: "f" },
  { name: "Gabriel Souza", gender: "m" },
  { name: "Larissa Santos", gender: "f" },
  { name: "Matheus Oliveira", gender: "m" },
  { name: "Isabela Lima", gender: "f" },
  { name: "Rodrigo Carvalho", gender: "m" },
  { name: "Fernanda Martins", gender: "f" },
  { name: "Juliana Ribeiro", gender: "f" },
  { name: "Bruno Rezende", gender: "m" },
  { name: "Beatriz Nogueira", gender: "f" },
  { name: "Felipe Almeida", gender: "m" },
  { name: "Camila Fernandes", gender: "f" },
  { name: "Gustavo Mendes", gender: "m" },
  { name: "Renata Teixeira", gender: "f" },
  { name: "Vinícius Castro", gender: "m" }
] as const;

const TRANSACTIONS = [
  {
    action: "acabou de garantir seu Passe VIP para treinar hoje!",
    plan: "Treino Experimental",
    iconType: "flame"
  },
  {
    action: "acabou de se matricular no Plano Black Imperial!",
    plan: "Black Imperial",
    iconType: "award"
  },
  {
    action: "adquiriu o Plano Steel para musculação clássica!",
    plan: "Plano Steel",
    iconType: "check"
  },
  {
    action: "garantiu acesso ilimitado ao Recovery Lounge!",
    plan: "Recovery Lounge VIP",
    iconType: "zap"
  },
  {
    action: "iniciou a assinatura recorrente do Plano Lyon Gold!",
    plan: "Lyon Gold",
    iconType: "star"
  },
  {
    action: "confirmou agendamento para avaliação biomecânica com especialista!",
    plan: "Suporte Profissional",
    iconType: "check"
  },
  {
    action: "acabou de convidar um amigo no bônus do Plano Black!",
    plan: "Black Imperial",
    iconType: "flame"
  }
] as const;

const AVATARS_M = imagesConfig.notificationAvatars.male.map(img => img.url);

const AVATARS_F = imagesConfig.notificationAvatars.female.map(img => img.url);

const RECENT_TIMES = [
  "agora mesmo",
  "há 45 segundos",
  "há 1 minuto",
  "há 2 minutos",
  "há 3 minutos",
  "há 5 minutos"
];

// Elegant low-volume synthesized UI notification ping/chime
const playPingSound = () => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const time = ctx.currentTime;
    
    // Premium soft double-tap chime
    const maxVolume = 0.015; // Extremely subtle, elegant volume

    // Chime Accent A
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(1174.66, time); // D6
    gain1.gain.setValueAtTime(maxVolume, time);
    gain1.gain.exponentialRampToValueAtTime(0.0001, time + 0.35);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);

    // Subtle harmony chime staggered slightly
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(1760, time + 0.06); // A6 (Perfect fifth offset)
    gain2.gain.setValueAtTime(0, time);
    gain2.gain.setValueAtTime(maxVolume * 0.5, time + 0.06);
    gain2.gain.exponentialRampToValueAtTime(0.0001, time + 0.35);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);

    osc1.start(time);
    osc1.stop(time + 0.4);

    osc2.start(time + 0.06);
    osc2.stop(time + 0.4);
  } catch (e) {
    // Unused or blocked browser context handles gracefully
  }
};

export default function SocialProofToast() {
  const [currentToast, setCurrentToast] = useState<ToastNotification | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Trigger high-end audio chime when toast turns visible
  useEffect(() => {
    if (isVisible && currentToast && !isMuted) {
      playPingSound();
    }
  }, [isVisible, currentToast?.id, isMuted]);

  // Generate a random high-converting conversion toast
  const generateToast = (): ToastNotification => {
    const randomUser = BRAZILIAN_NAMES[Math.floor(Math.random() * BRAZILIAN_NAMES.length)];
    const randomTx = TRANSACTIONS[Math.floor(Math.random() * TRANSACTIONS.length)];
    const randomTime = RECENT_TIMES[Math.floor(Math.random() * RECENT_TIMES.length)];
    
    let avatarUrl = "";
    if (randomUser.gender === "m") {
      avatarUrl = AVATARS_M[Math.floor(Math.random() * AVATARS_M.length)];
    } else {
      avatarUrl = AVATARS_F[Math.floor(Math.random() * AVATARS_F.length)];
    }

    return {
      id: Math.random().toString(36).substring(2, 9),
      name: randomUser.name,
      gender: randomUser.gender,
      action: randomTx.action,
      plan: randomTx.plan,
      time: randomTime,
      avatarUrl,
      iconType: randomTx.iconType as "flame" | "check" | "award" | "zap" | "star"
    };
  };

  useEffect(() => {
    const checkMuted = () => {
      const muted = localStorage.getItem("lyon_social_proof_muted") === "true";
      setIsMuted(muted);
    };

    checkMuted();

    window.addEventListener("lyon_social_proof_status_changed", checkMuted);
    return () => window.removeEventListener("lyon_social_proof_status_changed", checkMuted);
  }, []);

  useEffect(() => {
    if (isMuted) {
      setIsVisible(false);
      return;
    }

    // Set a quick initial display on load or when unmuted/reactivated
    const initialDelay = setTimeout(() => {
      const toast = generateToast();
      setCurrentToast(toast);
      setIsVisible(true);
    }, 3500);

    return () => clearTimeout(initialDelay);
  }, [isMuted]);

  useEffect(() => {
    if (!isVisible || isMuted) return;

    // Keep toast visible for 6 seconds, then close it
    const hideTimeout = setTimeout(() => {
      setIsVisible(false);
    }, 6000);

    return () => clearTimeout(hideTimeout);
  }, [isVisible, isMuted]);

  useEffect(() => {
    if (isVisible || isMuted) return;

    // After hiding, trigger next toast in 12 to 20 seconds
    const intervalTime = Math.floor(Math.random() * (20000 - 12000 + 1)) + 12000;
    const nextToastTimeout = setTimeout(() => {
      const toast = generateToast();
      setCurrentToast(toast);
      setIsVisible(true);
    }, intervalTime);

    return () => clearTimeout(nextToastTimeout);
  }, [isVisible, isMuted]);

  const handleClose = () => {
    setIsVisible(false);
  };

  const handleMute = () => {
    localStorage.setItem("lyon_social_proof_muted", "true");
    setIsMuted(true);
    setIsVisible(false);
    window.dispatchEvent(new Event("lyon_social_proof_status_changed"));
  };

  const renderIcon = (type: string) => {
    const iconClass = "h-3.5 w-3.5 text-yellow-400 stroke-[2.2]";
    switch (type) {
      case "flame":
        return <Flame className={`${iconClass} animate-pulse`} />;
      case "award":
        return <Award className={iconClass} />;
      case "zap":
        return <Zap className={iconClass} />;
      case "star":
        return <Sparkles className={iconClass} />;
      default:
        return <CheckCircle2 className={iconClass} />;
    }
  };

  return (
    <AnimatePresence>
      {isVisible && currentToast && (
        <motion.div
          key={currentToast.id}
          initial={{ opacity: 0, x: -50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -30, scale: 0.9, transition: { duration: 0.2 } }}
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
          className="fixed bottom-24 left-4 sm:bottom-6 sm:left-6 z-50 w-full max-w-[340px] bg-black/95 backdrop-blur-md border border-white/10 hover:border-white/20 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.95)] flex gap-3 rounded-2xl overflow-hidden group select-none pointer-events-auto"
          id={`toast-popup-${currentToast.id}`}
        >
          {/* Accent yellow strip left border */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-400 rounded-l-2xl" />

          {/* User Avatar with premium circle indicator */}
          <div className="relative shrink-0">
            <img
              src={currentToast.avatarUrl}
              alt=""
              className="h-10 w-10 object-cover border border-white/10 filter grayscale brightness-110 rounded-xl"
              referrerPolicy="no-referrer"
            />
            {/* Live indicator dot */}
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </div>

          {/* Toast Information Content */}
          <div className="flex-1 min-w-0 pr-4">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="font-sans font-black text-[11px] text-white tracking-wide uppercase leading-none">
                {currentToast.name}
              </span>
            </div>

            <p className="font-sans text-stone-300 text-[10.5px] leading-snug tracking-tight">
              {currentToast.action}
            </p>

            <div className="flex items-center justify-between mt-1.5 pt-1.5 border-t border-white/5">
              <span className="font-mono text-[8.5px] text-yellow-400 font-bold uppercase tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-yellow-400 inline-block rounded-none shrink-0" />
                {currentToast.plan}
              </span>
              <span className="font-sans text-[9px] text-stone-500 italic leading-none">
                {currentToast.time}
              </span>
            </div>

            {/* Premium, High-Identity Interactive Action to Silence */}
            <button
              onClick={handleMute}
              className="mt-2.5 pt-2 border-t border-white/5 flex items-center gap-2 group/mute w-full text-left transition-all duration-300 cursor-pointer"
            >
              <div className="w-3.5 h-3.5 rounded bg-zinc-900 border border-white/25 flex items-center justify-center transition-all duration-300 group-hover/mute:border-yellow-400 group-hover/mute:bg-yellow-400/10">
                <div className="w-1.5 h-1.5 bg-yellow-400 rounded-sm scale-0 group-hover/mute:scale-100 transition-transform duration-200" />
              </div>
              <span className="text-[8.5px] text-stone-500 group-hover/mute:text-yellow-400/95 transition-colors uppercase tracking-[0.12em] font-extrabold">
                Silenciar notificações
              </span>
            </button>
          </div>

          {/* Compact Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-2 right-2 text-stone-500 hover:text-white transition-colors p-1 hover:bg-white/5 rounded-none cursor-pointer"
            aria-label="Ocultar notificação"
          >
            <X className="h-3 w-3" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
