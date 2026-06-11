/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Clock, Send, Instagram, Facebook, Dumbbell, Flame, Check, MessageCircle } from "lucide-react";
import logoLyon from "../logo-lyon-horizontal-2.svg";
import CustomSelect from "./CustomSelect";

export default function Footer() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", objective: "hypertrophy" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [socialMuted, setSocialMuted] = useState(false);

  useEffect(() => {
    const checkMuted = () => {
      setSocialMuted(localStorage.getItem("lyon_social_proof_muted") === "true");
    };
    checkMuted();
    
    window.addEventListener("lyon_social_proof_status_changed", checkMuted);
    return () => window.removeEventListener("lyon_social_proof_status_changed", checkMuted);
  }, []);

  const toggleSocialProof = () => {
    const newState = !socialMuted;
    localStorage.setItem("lyon_social_proof_muted", String(newState));
    setSocialMuted(newState);
    window.dispatchEvent(new Event("lyon_social_proof_status_changed"));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API lead call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", objective: "hypertrophy" });
    }, 1200);
  };

  const handleCopyMap = () => {
    navigator.clipboard.writeText("Avenida Tancredo de Almeida Neves, 390 - Cobertura - Parque Aeroporto, Macaé - RJ, 27963-620");
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  return (
    <footer id="footer" className="bg-black border-t border-white/10 pt-24 pb-12 relative text-white">
      {/* Visual background accents */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-400/5 rounded-none blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper capture module & styled contact info split */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start pb-16 border-b border-white/10" id="footer-upper-grid">
          
          {/* Contact and Address Panel */}
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 select-none" id="footer-logo-vector">
                <svg 
                  viewBox="0 0 1060 206" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 sm:h-10 w-auto shrink-0"
                >
                  <path d="M72.5031 205.407L61.9744 193.042L48.1973 198.094L48.1807 180.57C55.0958 175.286 63.8576 172.456 72.5131 170.838C77.9436 171.808 82.9987 173.319 88.0904 175.422C91.1792 176.863 93.9526 178.444 96.8355 180.477L96.8422 198.107L83.0784 193.038L72.5098 205.411L72.5031 205.407Z" fill="white"/>
                  <path d="M109.397 17.1516L106.082 8.70865C110.516 5.92534 114.98 3.52398 119.726 1.40494C121.699 0.710775 123.493 0.159426 125.735 0.00332138C135.722 14.4845 142.122 30.9851 144.79 48.6947C128.186 60.1136 110.413 69.6758 91.5944 76.8301L86.0543 125.917L58.9818 125.93L53.4251 76.8234C34.6759 69.7157 17.0926 60.2265 0.263153 48.7445C2.78408 31.2708 9.26408 14.5476 19.288 0C21.7126 0.156105 23.6456 0.813737 25.7713 1.59758C30.3415 3.69005 34.656 6.02166 38.9406 8.69869L35.6524 17.1217L27.5881 17.1516C28.8768 23.326 29.0595 29.2314 27.5848 35.2498C37.4294 41.2548 48.0146 45.3468 59.3039 47.3927C79.6274 51.0761 99.8945 45.8317 117.441 35.2498C115.973 29.2215 116.149 23.3393 117.441 17.1416L109.4 17.1483L109.397 17.1516Z" fill="#FDC700"/>
                  <path d="M68.4743 148.645C67.3317 159.194 60.7122 168.248 49.5723 168.56C43.3082 168.733 37.4393 166.458 32.6566 162.455C21.3705 153.013 21.603 136.24 32.0056 125.545C19.3478 122.566 10.3369 116.229 4.64075 104.793C3.16606 100.877 2.38554 97.114 1.86408 92.9324C0.489029 81.9386 -0.347958 71.081 0.140284 60.1537L15.7508 70.0315C15.691 77.0927 19.3146 83.0081 25.2399 86.5587C30.4545 89.6874 36.4363 90.8864 42.8366 90.6506L43.8562 127.119C43.9326 129.879 46.045 132.46 47.6327 134.503C52.4852 140.747 61.0743 145.463 68.4743 148.648V148.645Z" fill="white"/>
                  <path d="M112.37 162.455C102.608 170.603 88.0372 171.287 80.7568 160.516C78.3421 156.942 76.9936 152.906 76.522 148.632C86.2736 144.457 98.1475 137.711 101.243 127.391L102.176 90.6537C108.248 90.8729 114.303 89.7868 119.574 86.678C125.612 83.1474 129.329 77.1789 129.272 70.0313L144.919 60.1236C145.348 72.6817 144.374 84.8944 142.538 97.1968C141.85 100.568 140.957 103.507 139.502 106.57C133.474 117.082 125.037 122.685 113.017 125.541C123.42 136.24 123.649 153.036 112.363 162.455H112.37Z" fill="white"/>
                  <path d="M72.5131 40.3515C81.9563 40.3515 89.6115 32.6962 89.6115 23.253C89.6115 13.8098 81.9563 6.15457 72.5131 6.15457C63.0699 6.15457 55.4146 13.8098 55.4146 23.253C55.4146 32.6962 63.0699 40.3515 72.5131 40.3515Z" fill="white"/>
                  <path d="M289.751 145.727H229.977V58.5573H251.147V127.048H289.751V145.727Z" fill="#FDC700"/>
                  <path d="M368.419 58.5573L335.294 115.591V127.048H348.37V145.727H301.049V127.048H314.124V115.591L281 58.5573H305.905L325.332 94.4214L344.758 58.5573H368.419Z" fill="#FDC700"/>
                  <path d="M376.646 134.021C367.846 125.387 363.446 114.761 363.446 102.142C363.446 89.5233 367.846 78.8969 376.646 70.2629C385.529 61.629 396.488 57.312 409.522 57.312C422.556 57.312 433.473 61.629 442.273 70.2629C451.156 78.8969 455.597 89.5233 455.597 102.142C455.597 114.761 451.156 125.387 442.273 134.021C433.473 142.655 422.556 146.972 409.522 146.972C396.488 146.972 385.529 142.655 409.522 146.972ZM392.337 84.0856C387.688 88.9837 385.363 95.0025 385.363 102.142C385.363 109.282 387.688 115.301 392.337 120.199C396.986 125.097 402.714 127.546 409.522 127.546C416.329 127.546 422.057 125.097 426.707 120.199C431.356 115.301 433.68 109.282 433.68 102.142C433.68 95.0025 431.356 88.9837 426.707 84.0856C422.057 79.1875 416.329 76.7384 409.522 76.7384C402.714 76.7384 396.986 79.1875 392.337 84.0856Z" fill="#FDC700"/>
                  <path d="M524.063 139.376V58.5573H545.233V145.727H504.263L486.705 64.9082V145.727H465.535V58.5573H506.505L524.063 139.376Z" fill="#FDC700"/>
                  <path d="M609.993 145.727H596.17V58.5573H649.468V70.8856H609.993V97.2856H648.223V109.614H609.993V145.727Z" fill="white"/>
                  <path d="M673.716 145.727H659.893V58.5573H673.716V145.727Z" fill="white"/>
                  <path d="M724.09 145.727H710.391V70.8856H682.248V58.5573H752.233V70.8856H724.09V145.727Z" fill="white"/>
                  <path d="M822.844 142.987V58.5573H836.542V145.727H809.769L774.652 61.2969V145.727H760.829V58.5573H787.603L822.844 142.987Z" fill="white"/>
                  <path d="M906.974 145.727H851.185V58.5573H906.974V70.8856H865.008V96.0403H905.728V108.244H865.008V133.399H906.974V145.727Z" fill="white"/>
                  <path d="M917.306 123.063L931.128 120.199C931.875 124.848 933.951 128.459 937.355 131.033C940.758 133.606 945.283 134.893 950.928 134.893C956.075 134.893 960.268 133.731 963.506 131.406C966.826 128.999 968.487 125.969 968.487 122.316C968.487 119.908 967.781 117.833 966.37 116.089C964.958 114.263 963.091 112.852 960.766 111.855C958.524 110.859 955.909 109.904 952.921 108.991C950.015 107.995 947.026 107.165 943.955 106.501C940.883 105.753 937.853 104.716 934.864 103.387C931.958 102.059 929.343 100.565 927.019 98.9044C924.777 97.244 922.951 94.961 921.54 92.0554C920.128 89.1497 919.423 85.7875 919.423 81.9686C919.423 74.912 922.328 69.0592 928.14 64.4101C934.034 59.678 941.34 57.312 950.057 57.312C958.69 57.312 965.872 59.5535 971.6 64.0365C977.328 68.4365 980.732 74.1648 981.811 81.2214L967.864 84.0856C967.117 79.6856 965.124 76.1158 961.887 73.3761C958.649 70.6365 954.54 69.2667 949.558 69.2667C944.909 69.2667 941.091 70.429 938.102 72.7535C935.113 74.995 933.619 77.8177 933.619 81.2214C933.619 84.2101 934.823 86.7007 937.23 88.6931C939.638 90.6856 942.668 92.1384 946.321 93.0516C949.974 93.8818 953.917 95.0025 958.151 96.4139C962.385 97.7422 966.328 99.2365 969.981 100.897C973.634 102.474 976.664 105.089 979.072 108.742C981.479 112.312 982.683 116.712 982.683 121.942C982.683 129.165 979.611 135.142 973.468 139.874C967.324 144.606 959.687 146.972 950.555 146.972C941.423 146.972 933.868 144.814 927.891 140.497C921.913 136.18 918.385 130.369 917.306 123.063Z" fill="white"/>
                  <path d="M994.406 123.063L1008.23 120.199C1008.98 124.848 1011.05 128.459 1014.46 131.033C1017.86 133.606 1022.38 134.893 1028.03 134.893C1033.18 134.893 1037.37 133.731 1040.61 131.406C1043.93 128.999 1045.59 125.969 1045.59 122.316C1045.59 119.908 1044.88 117.833 1043.47 116.089C1042.06 114.263 1040.19 112.852 1037.87 111.855C1035.62 110.859 1033.01 109.904 1030.02 108.991C1027.12 107.995 1024.13 107.165 1021.06 106.501C1017.98 105.753 1014.95 104.716 1011.96 103.387C1009.06 102.059 1006.44 100.565 1004.12 98.9044C1001.88 97.244 1000.05 94.961 998.64 92.0554C997.229 89.1497 996.523 85.7875 996.523 81.9686C996.523 74.912 999.429 69.0592 1005.24 64.4101C1011.13 59.678 1018.44 57.312 1027.16 57.312C1035.79 57.312 1042.97 59.5535 1048.7 64.0365C1054.43 68.4365 1057.83 74.1648 1058.91 81.2214L1044.96 84.0856C1044.22 79.6856 1042.22 76.1158 1038.99 73.3761C1035.75 70.6365 1031.64 69.2667 1026.66 69.2667C1022.01 69.2667 1018.19 70.429 1015.2 72.7535C1012.21 74.995 1010.72 77.8177 1010.72 81.2214C1010.72 84.2101 1011.92 86.7007 1014.33 88.6931C1016.74 90.6856 1019.77 92.1384 1023.42 93.0516C1027.07 93.8818 1031.02 95.0025 1035.25 96.4139C1039.49 97.7422 1043.43 99.2365 1047.08 100.897C1050.73 102.474 1053.76 105.089 1056.17 108.742C1058.58 112.312 1059.78 116.712 1059.78 121.942C1059.78 129.165 1056.71 135.142 1050.57 139.874C1044.42 144.606 1036.79 146.972 1027.66 146.972C1018.52 146.972 1010.97 144.814 1004.99 140.497C999.014 136.18 995.485 130.369 994.406 123.063Z" fill="white"/>
                </svg>
              </div>
              <p className="font-sans text-stone-400 text-xs sm:text-sm leading-relaxed">
                Nossa missão é simples: prover o ambiente definitivo para hipertrofia, força bruta e regeneração. Junte-se à Alcateia Lyon.
              </p>
            </div>

            {/* Operating limits container */}
            <div className="space-y-3.5 pt-2">
              <h4 className="font-sans font-extrabold text-xs uppercase tracking-widest text-stone-500">
                ✦ Horários de Funcionamento
              </h4>
              <div className="space-y-2 font-sans text-xs sm:text-sm text-stone-300" id="footer-hours">
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-yellow-400 shrink-0" />
                  <div>
                    <span className="font-bold">Segunda a Sexta:</span> 05:00h - 23:00h
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-yellow-400 shrink-0" />
                  <div>
                    <span className="font-bold">Sábados:</span> 07:00h - 20:00h
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-yellow-400 shrink-0" />
                  <div>
                    <span className="font-bold">Domingos e Feriados:</span> 08:00h - 12:00h
                  </div>
                </div>
              </div>
            </div>

            {/* Physical addresses metadata */}
            <div className="space-y-3.5" id="footer-contact-details">
              <h4 className="font-sans font-extrabold text-xs uppercase tracking-widest text-stone-500">
                ✦ Canais Diretos
              </h4>
              <div className="space-y-3.5 font-sans text-xs sm:text-sm text-stone-300">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-yellow-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="block font-medium">Av. Tancredo de Almeida Neves, 390</span>
                    <span className="block text-xs text-stone-500">Cobertura • Parque Aeroporto • Macaé - RJ</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#25D366] shrink-0">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </span>
                  <a href="https://wa.me/5522996155157" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors">
                    (22) 99615-5157 (WhatsApp)
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4.5 w-4.5 text-yellow-400 shrink-0" />
                  <a href="mailto:contato@lyonfitness.com" className="hover:text-yellow-400 transition-colors">
                    contato@lyonfitness.com.br
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Sizable Lead Enrollment Capture Form */}
          <div className="lg:col-span-4 bg-[#050505] border border-white/5 p-6 sm:p-8 rounded-none space-y-6" id="footer-capture-form">
            <div className="space-y-1.5 pb-4 border-b border-white/5">
              <span className="font-sans text-[10px] font-black text-yellow-400 tracking-wider uppercase block mb-1">
                ✦ AGENDAR VISITA VIP
              </span>
              <h3 className="font-sans font-black text-lg sm:text-xl text-white uppercase italic tracking-tight">
                GANHE 1 DIÁRIA GRÁTIS
              </h3>
              <p className="font-sans text-stone-400 text-xs">
                Deixe seus dados e receba um passe VIP exclusivo no WhatsApp para treinar hoje mesmo no tempo da Lyon.
              </p>
            </div>

            {isSubmitted ? (
              <div className="bg-yellow-400/10 border border-yellow-400/30 p-5 rounded-none text-center space-y-3 flex flex-col items-center">
                <div className="w-10 h-10 bg-yellow-400 text-black rounded-none flex items-center justify-center font-bold">
                  <Check className="h-5 w-5 stroke-[3]" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-sans font-black text-white text-sm uppercase italic">Passe Premium Reservado!</h4>
                  <p className="font-sans text-[11px] text-stone-300">
                    Enviamos seu passe livre temporário por WhatsApp. Apresente na recepção e mude seu treino hoje!
                  </p>
                </div>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-3 py-2 px-4 border border-yellow-400/30 text-yellow-400 rounded-none font-sans font-bold text-[10px] uppercase hover:bg-yellow-400/20"
                >
                  Agendar outro passe
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <input
                    type="text"
                    required
                    placeholder="Seu Nome Completo"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-black hover:bg-white/5 focus:outline-none border border-white/10 focus:border-yellow-400 text-stone-200 text-xs rounded-none placeholder-stone-600 transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <input
                    type="email"
                    required
                    placeholder="Seu Melhor E-mail"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 bg-black hover:bg-white/5 focus:outline-none border border-white/10 focus:border-yellow-400 text-stone-200 text-xs rounded-none placeholder-stone-600 transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <input
                    type="tel"
                    required
                    placeholder="Seu WhatsApp (Ex: 22996155157)"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 bg-black hover:bg-white/5 focus:outline-none border border-white/10 focus:border-yellow-400 text-stone-200 text-xs rounded-none placeholder-stone-600 transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <CustomSelect
                    value={formData.objective}
                    onChange={(val) => setFormData({ ...formData, objective: val })}
                    options={[
                      { value: "hypertrophy", label: "Hipertrofia & Força" },
                      { value: "fatloss", label: "Definição & Emagrecimento" },
                      { value: "wellness", label: "Saúde & Qualidade de Vida" },
                    ]}
                    id="footer-objective-select"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-yellow-400 text-black rounded-none font-sans font-black text-xs tracking-widest uppercase hover:bg-yellow-350 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  {isSubmitting ? "Enviando..." : "Quero Minha Diária Grátis"}
                </button>
              </form>
            )}
          </div>

          {/* Tech styled local map mockup */}
          <div className="lg:col-span-4 space-y-4" id="footer-map-column">
            <h4 className="font-sans font-extrabold text-xs uppercase tracking-widest text-stone-500">
              ✦ Localize no Mapa
            </h4>
            
            {/* Real Interactive Google Map container with custom premium dark styling */}
            <div className="relative rounded-none overflow-hidden border border-white/10 aspect-video lg:aspect-square bg-[#050505] flex flex-col justify-between group">
              <iframe
                title="Lyon Fitness Co. Localização"
                src="https://maps.google.com/maps?q=Av.%20Tancredo%20de%20Almeida%20Neves,%20390%20-%20Parque%20Aeroporto,%20Maca%C3%A9%20-%20RJ&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="absolute inset-0 w-full h-full border-0 opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-auto"
                style={{ filter: "grayscale(1) invert(0.9) contrast(1.2) brightness(0.9)" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              
              {/* Status/Zone info badge absolute positioned safely at top-right to avoid default Google Maps upper-left controls */}
              <div className="absolute top-3 right-3 z-20 bg-black/95 border border-white/15 px-2.5 py-1.5 rounded-none text-[9px] font-mono font-bold tracking-widest uppercase text-yellow-400 flex items-center gap-1.5 italic shadow-lg pointer-events-none">
                <Flame className="h-3 w-3 animate-pulse text-yellow-400" />
                Aeroporto, Macaé
              </div>

              {/* Locator and buttons frame pushed strictly to the bottom via mt-auto */}
              <div className="relative z-10 mt-auto flex flex-col gap-2 bg-black/95 border-t border-white/15 p-3 sm:p-4 rounded-none shadow-2xl">
                <div>
                  <div className="font-sans font-black text-xs uppercase tracking-tight text-white leading-none italic">
                    LYON FITNESS CO.
                  </div>
                  <div className="font-sans text-[10px] text-stone-400 mt-1">
                    Av. Tancredo de Almeida Neves, 390 - Cobertura
                  </div>
                </div>
                <button
                  onClick={handleCopyMap}
                  className="w-full py-2 bg-yellow-400/10 hover:bg-yellow-400 text-yellow-400 hover:text-black rounded-none text-[10px] font-sans font-extrabold uppercase tracking-widest border border-yellow-400/20 hover:border-yellow-400 transition-colors cursor-pointer"
                >
                  {copiedAddress ? "Copiado!" : "Copiar Endereço Completo"}
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Lower copyright section */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-stone-500 font-sans text-xs gap-4" id="footer-lower">
          <div className="flex flex-col sm:flex-row sm:items-center gap-x-2.5 gap-y-1.5 text-center sm:text-left flex-wrap justify-center sm:justify-start">
            <span>© 2026 Lyon Fitness Co.</span>
            <span className="hidden sm:inline">•</span>
            <span className="font-mono text-[10px] text-stone-600">CNPJ: 55.526.658/0001-23</span>
            <span className="hidden sm:inline">•</span>
            <button
              onClick={toggleSocialProof}
              className="text-[10px] uppercase tracking-wider font-extrabold text-stone-400 hover:text-yellow-400 transition-colors cursor-pointer flex items-center justify-center gap-1.5 focus:outline-none"
              title={socialMuted ? "Clique para ativar os alertas de matrículas em tempo real" : "Clique para silenciar os alertas de matrículas em tempo real"}
            >
              <span className={`w-1.5 h-1.5 rounded-full inline-block transition-all duration-300 ${socialMuted ? 'bg-stone-600' : 'bg-emerald-500 shadow-[0_0_8px_#10b981] animate-pulse'}`} />
              Alertas: {socialMuted ? "Inativos (Ativar)" : "Ativos (Silenciar)"}
            </button>
          </div>
          
          {/* Social vectors */}
          <div className="flex items-center gap-4 text-stone-450" id="footer-socials">
            <a href="https://instagram.com" className="hover:text-yellow-400 transition-colors" aria-label="Instagram">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://facebook.com" className="hover:text-yellow-400 transition-colors" aria-label="Facebook">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#hero" className="hover:text-yellow-400 transition-colors" aria-label="Gym logo link">
              <Dumbbell className="h-5 w-5" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
