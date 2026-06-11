/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowLeft, Dumbbell, AlertTriangle, Home, ChevronRight } from "lucide-react";

interface NotFoundProps {
  onGoHome: () => void;
}

export default function NotFound({ onGoHome }: NotFoundProps) {
  const attemptedPath = window.location.pathname;

  const quickLinks = [
    { label: "Ir para a página inicial", href: "#top", isPrimary: true },
    { label: "Conhecer a academia", href: "#sobre" },
    { label: "Modalidades & Aulas", href: "#modalidades" },
    { label: "Planos & Preços", href: "#planos" },
    { label: "Perguntas Frequentes (FAQ)", href: "#faq" },
  ];

  const handleQuickLink = (href: string) => {
    onGoHome();
    if (href === "#top") return;
    
    // Allow state change to render home first, then scroll
    setTimeout(() => {
      const elem = document.querySelector(href);
      if (elem) {
        const offsetTop = elem.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: offsetTop - 90,
          behavior: "smooth",
        });
      }
    }, 150);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col justify-between selection:bg-yellow-400 selection:text-black font-sans" id="not-found-container">
      {/* Centered clean brand header */}
      <header className="w-full px-6 py-6 border-b border-stone-900 bg-black/50 justify-center flex">
        <div className="flex items-center gap-3 select-none cursor-pointer" id="error-header-brand" onClick={() => handleQuickLink("#top")}>
          {/* Logo Lyon Gym Shield */}
          <svg 
            viewBox="0 0 146 206" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-auto"
          >
            <path d="M72.5031 205.407L61.9744 193.042L48.1973 198.094L48.1807 180.57C55.0958 175.286 63.8576 172.456 72.5131 170.838C77.9436 171.808 82.9987 173.319 88.0904 175.422C91.1792 176.863 93.9526 178.444 96.8355 180.477L96.8422 198.107L83.0784 193.038L72.5098 205.411L72.5031 205.407Z" fill="white"/>
            <path d="M109.397 17.1516L106.082 8.70865C110.516 5.92534 114.98 3.52398 119.726 1.40494C121.699 0.710775 123.493 0.159426 125.735 0.00332138C135.722 14.4845 142.122 30.9851 144.79 48.6947C128.186 60.1136 110.413 69.6758 91.5944 76.8301L86.0543 125.917L58.9818 125.93L53.4251 76.8234C34.6759 69.7157 17.0926 60.2265 0.263153 48.7445C2.78408 31.2708 9.26408 14.5476 19.288 0C21.7126 0.156105 23.6456 0.813737 25.7713 1.59758C30.3415 3.69005 34.656 6.02166 38.9406 8.69869L35.6524 17.1217L27.5881 17.1516C28.8768 23.326 29.0595 29.2314 27.5848 35.2498C37.4294 41.2548 48.0146 45.3468 59.3039 47.3927C79.6274 51.0761 99.8945 45.8317 117.441 35.2498C115.973 29.2215 116.149 23.3393 117.441 17.1416L109.4 17.1483L109.397 17.1516Z" fill="#FDC700"/>
            <path d="M68.4743 148.645C67.3317 159.194 60.7122 168.248 49.5723 168.56C43.3082 168.733 37.4393 166.458 32.6566 162.455C21.3705 153.013 21.603 136.24 32.0056 125.545C19.3478 122.566 10.3369 116.229 4.64075 104.793C3.16606 100.877 2.38554 97.114 1.86408 92.9324C0.489029 81.9386 -0.347958 71.081 0.140284 60.1537L15.7508 70.0315C15.691 77.0927 19.3146 83.0081 25.2399 86.5587C30.4545 89.6874 36.4363 90.8864 42.8366 90.6506L43.8562 127.119C43.9326 129.879 46.045 132.46 47.6327 134.503C52.4852 140.747 61.0743 145.463 68.4743 148.648V148.645Z" fill="white"/>
            <path d="M112.37 162.455C102.608 170.603 88.0372 171.287 80.7568 160.516C78.3421 156.942 76.9936 152.906 76.522 148.632C86.2736 144.457 98.1475 137.711 101.243 127.391L102.176 90.6537C108.248 90.8729 114.303 89.7868 119.574 86.678C125.612 83.1474 129.329 77.1789 129.272 70.0313L144.919 60.1236C145.348 72.6817 144.374 84.8944 142.538 97.1968C141.85 100.568 140.957 103.507 139.502 106.57C133.474 117.082 125.037 122.685 113.017 125.541C123.42 136.24 123.649 153.036 112.363 162.455H112.37Z" fill="white"/>
            <path d="M72.5131 40.3515C81.9563 40.3515 89.6115 32.6962 89.6115 23.253C89.6115 13.8098 81.9563 6.15457 72.5131 6.15457C63.0699 6.15457 55.4146 13.8098 55.4146 23.253C55.4146 32.6962 63.0699 40.3515 72.5131 40.3515Z" fill="white"/>
          </svg>
          <div className="flex flex-col text-left">
            <span className="font-sans font-black text-lg tracking-widest text-white leading-none">LYON</span>
            <span className="font-sans font-extrabold text-[9px] tracking-[0.2em] text-yellow-400 mt-0.5 uppercase">FITNESS CO.</span>
          </div>
        </div>
      </header>

      {/* Main warning container */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-16 text-center max-w-xl mx-auto">
        
        {/* Simple Warning Indicator */}
        <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 border border-red-500/35 text-red-500">
          <AlertTriangle className="h-8 w-8" />
        </div>

        {/* Dynamic Display of status */}
        <p className="font-mono text-xs text-red-400 font-bold uppercase tracking-widest bg-red-500/5 px-3 py-1 border border-red-500/20 rounded-md">
          Erro 404 • Página Não Encontrada
        </p>

        <h1 className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight uppercase mt-6">
          PÁGINA INEXISTENTE
        </h1>
        
        <p className="mt-4 text-sm sm:text-base text-stone-400 leading-relaxed max-w-md">
          O endereço digitado (<span className="text-yellow-400 font-mono italic select-all break-all">{attemptedPath}</span>) não foi localizado ou não está mais ativo em nosso site.
        </p>

        {/* Simple and elegant directions */}
        <div className="mt-10 w-full bg-zinc-900/60 border border-stone-800 p-6 rounded-2xl text-left">
          <h2 className="text-xs font-bold uppercase tracking-wider text-stone-300 border-b border-stone-800 pb-3 mb-4 flex items-center gap-2">
            <Dumbbell className="h-3.5 w-3.5 text-yellow-400" />
            O que você deseja fazer?
          </h2>

          <div className="flex flex-col gap-2.5">
            {quickLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleQuickLink(link.href)}
                className={`w-full py-3 px-4 rounded-xl font-bold uppercase text-xs tracking-wider text-left transition-all duration-300 flex items-center justify-between cursor-pointer ${
                  link.isPrimary 
                    ? "bg-yellow-400 text-black hover:bg-white" 
                    : "bg-stone-950 text-stone-300 border border-stone-900 hover:border-yellow-400/40 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2">
                  {link.isPrimary ? <Home className="h-3.5 w-3.5" /> : null}
                  {link.label}
                </span>
                <ChevronRight className={`h-4 w-4 ${link.isPrimary ? "text-black" : "text-stone-500"}`} />
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Clean classic footer */}
      <footer className="w-full py-6 text-center text-[10px] text-stone-600 font-mono tracking-widest border-t border-stone-900 bg-black/40">
        © 2026 LYON FITNESS CO. • TODOS OS DIREITOS RESERVADOS
      </footer>
    </div>
  );
}
