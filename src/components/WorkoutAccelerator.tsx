/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { 
  Flame, 
  Sparkles, 
  Play, 
  Pause, 
  RotateCcw, 
  Activity, 
  Check, 
  Volume2, 
  VolumeX, 
  ChevronRight, 
  Timer, 
  Dumbbell, 
  AlertTriangle,
  Award,
  Zap,
  Music,
  Heart,
  Bluetooth
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Exercise {
  name: string;
  sets: number;
  reps: string;
  tip: string;
}

interface IntensityTechnique {
  id: string;
  name: string;
  tagline: string;
  description: string;
  restTime: number; // in seconds
  iconStyle: string;
}

export default function WorkoutAccelerator() {
  // 1. Selector States
  const [targetFocus, setTargetFocus] = useState<"superiores" | "inferiores" | "costas-biceps" | "ombros" | "cardio-hiit">("superiores");
  const [technique, setTechnique] = useState<string>("sst");
  const [isAudioEnabled, setIsAudioEnabled] = useState<boolean>(true);

  // 2. Workout Generation State
  const [generatedWorkout, setGeneratedWorkout] = useState<Exercise[]>([]);
  const [currentStep, setCurrentStep] = useState<"configure" | "active" | "completed">("configure");

  // 3. active Workout Session States
  const [activeExerciseIndex, setActiveExerciseIndex] = useState<number>(0);
  const [completedSetsMap, setCompletedSetsMap] = useState<Record<string, boolean>>({}); // key formatted as "exerciseIndex-setIndex"
  const [bpm, setBpm] = useState<number>(130); // simulated heart rate pulse for premium immersion

  // 4. Timer state
  const [timerStatus, setTimerStatus] = useState<"idle" | "running" | "paused">("idle");
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [timerMax, setTimerMax] = useState<number>(30);
  const [timerLabel, setTimerLabel] = useState<"PREPARAÇÃO" | "AÇÃO" | "DESCANSO">("PREPARAÇÃO");

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Bluetooth Web API States
  const [bluetoothBpm, setBluetoothBpm] = useState<number | null>(null);
  const [bluetoothState, setBluetoothState] = useState<"disconnected" | "connecting" | "connected" | "unsupported">("disconnected");
  const [bluetoothDevice, setBluetoothDevice] = useState<any | null>(null);
  const [bluetoothError, setBluetoothError] = useState<string | null>(null);
  const [bleDeviceName, setBleDeviceName] = useState<string>("");

  useEffect(() => {
    if (typeof window !== "undefined" && !(navigator as any).bluetooth) {
      setBluetoothState("unsupported");
    }
  }, []);

  const connectBluetooth = async () => {
    setBluetoothError(null);
    setBluetoothState("connecting");
    try {
      if (!(navigator as any).bluetooth) {
        throw new Error("Web Bluetooth não é suportado neste navegador. Utilize Google Chrome ou Edge, e certifique-se de acessar via HTTPS com a permissão necessária.");
      }

      // Request standard heart rate monitor
      const device = await (navigator as any).bluetooth.requestDevice({
        filters: [{ services: ['heart_rate'] }]
      });

      setBleDeviceName(device.name || "Dispositivo Bluetooth");
      setBluetoothDevice(device);

      const server = await device.gatt.connect();
      const service = await server.getPrimaryService('heart_rate');
      const characteristic = await service.getCharacteristic('heart_rate_measurement');
      
      await characteristic.startNotifications();
      
      const handleHrNotification = (event: any) => {
        const value = event.target.value;
        const flags = value.getUint8(0);
        const rate16Bits = flags & 0x01;
        let heartRateVal = 0;
        if (rate16Bits) {
          heartRateVal = value.getUint16(1, true);
        } else {
          heartRateVal = value.getUint8(1);
        }
        if (heartRateVal > 0) {
          setBluetoothBpm(heartRateVal);
          setBpm(heartRateVal); // Sync main BPM display
        }
      };

      characteristic.addEventListener('characteristicvaluechanged', handleHrNotification);
      
      device.addEventListener('gattserverdisconnected', () => {
        setBluetoothState("disconnected");
        setBluetoothBpm(null);
        setBluetoothDevice(null);
      });

      setBluetoothState("connected");
      synthBeep(880, "sine", 0.15);
    } catch (err: any) {
      console.error(err);
      setBluetoothState("disconnected");
      setBluetoothError(err.message || "Conexão Bluetooth cancelada ou indisponível.");
      synthBeep(300, "triangle", 0.25);
    }
  };

  const disconnectBluetooth = () => {
    if (bluetoothDevice && bluetoothDevice.gatt.connected) {
      try {
        bluetoothDevice.gatt.disconnect();
      } catch (_) {}
    }
    setBluetoothState("disconnected");
    setBluetoothBpm(null);
    setBluetoothDevice(null);
    synthBeep(440, "sine", 0.1);
  };

  // Techniques catalog for Lyon Athletic Labs
  const techniques: IntensityTechnique[] = [
    {
      id: "sst",
      name: "SST de Saturação",
      tagline: "Estímulo Sarcoplasmático Contínuo",
      description: "Séries curtas seguidas por descanso fixo de apenas 15s. Mantém o fluxo sanguíneo sob máxima pressão intra-fáscia.",
      restTime: 15,
      iconStyle: "bg-red-500/10 text-red-400 border-red-500/20"
    },
    {
      id: "myo-reps",
      name: "Myo-Reps Avançado",
      tagline: "Rest-Pause Balístico de Elite",
      description: "1 série principal pesada, seguida de 5 mini-micro séries de 3-4 repetições utilizando descanso curtíssimo de 10 segundos.",
      restTime: 10,
      iconStyle: "bg-yellow-400/10 text-yellow-400 border-yellow-400/20"
    },
    {
      id: "slow-isometric",
      name: "Pico Isométrico",
      tagline: "Tensão de Cadência Prolongada",
      description: "Descidas controladas de 4 segundos associadas a uma contração isométrica de 3 segundos no ponto de maior encurtamento plástico.",
      restTime: 45,
      iconStyle: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
    },
    {
      id: "gvt-lyon",
      name: "Metabólico FST-7",
      tagline: "Alongamento Miofascial Ativo",
      description: "7 séries consecutivas de 10-12 repetições com exatamente 30s de descanso ao final do exercício principal, oxigenando o target.",
      restTime: 30,
      iconStyle: "bg-violet-500/10 text-violet-400 border-violet-500/20"
    }
  ];

  // Exercises DB by focus
  const exercisesDatabase: Record<string, Exercise[]> = {
    superiores: [
      { name: "Supino Inclinado com Halteres", sets: 4, reps: "10-12 reps", tip: "Controle a amplitude máxima na descida sem bater os halteres no topo" },
      { name: "Crossover Polia Média-Alta", sets: 3, reps: "12 + Myo Reps", tip: "Mantenha o peitoral estufado e contraia intensamente no pico central" },
      { name: "Tríceps Barra W no Pulley", sets: 4, reps: "15-12-10-8 reps", tip: "Mantenha cotovelos totalmente colados ao tronco e punhos estáveis" },
      { name: "Paralelas (Peso Corporal)", sets: 3, reps: "Até a falha", tip: "Incline o tronco ligeiramente para frente direcionando a força no peito" }
    ],
    inferiores: [
      { name: "Agachamento Livre com Barra", sets: 4, reps: "8-10 reps", tip: "Mantenha joelhos apontando levemente para fora e core firme" },
      { name: "Leg Press 45º Integrado", sets: 4, reps: "12-15 reps", tip: "Posicione os pés na largura dos ombros, descendo até 90 graus" },
      { name: "Cadeira Extensora Unilateral", sets: 3, reps: "12 repetições cada", tip: "Execute 2s de congelamento de pico em cada repetição" },
      { name: "Stiff com Barra / Halteres", sets: 3, reps: "10 reps lentas", tip: "Foco total na flexão de quadril mantendo a coluna neutra e firme" }
    ],
    "costas-biceps": [
      { name: "Puxada Alta Supinada Neutra", sets: 4, reps: "10 reps", tip: "Faça força puxando com o cotovelo e não com as mãos" },
      { name: "Remada Curvada Pegada Pronada", sets: 4, reps: "8-10 reps", tip: "Joelhos ligeiramente flexionados, puxe rente à coxa direcionando ao umbigo" },
      { name: "Remada Baixa com Triângulo", sets: 3, reps: "12 reps", tip: "Alongue completamente a dorsal sem projetar os ombros excessivamente" },
      { name: "Rosca Direta Halteres Inclinado 45º", sets: 4, reps: "12-10-8 reps", tip: "Evite mover os ombros para a frente na subida para manter bíceps isolado" }
    ],
    ombros: [
      { name: "Desenvolvimento com Halteres Sentado", sets: 4, reps: "8-10 reps", tip: "Mantenha os cotovelos ligeiramente à frente da linha traseira dos ombros" },
      { name: "Elevação Lateral com Cabo na Polia", sets: 4, reps: "12 reps", tip: "Estabilize o core levantando a mão até a linha horizontal do ombro" },
      { name: "Crucifixo Invertido Halteres Inclinado", sets: 3, reps: "15 reps", tip: "Foco no deltoide posterior, evite fechar as escápulas excessivamente" }
    ],
    "cardio-hiit": [
      { name: "Kettlebell Swings Metatônico", sets: 4, reps: "45s ativo", tip: "Gere potência a partir da explosão de quadril e bumbum, não com os braços" },
      { name: "Sprints Explosivos na Bike Air", sets: 4, reps: "20s extremo / 40s calmo", tip: "Entregue esforço máximo absoluto até atingir pico de potência" },
      { name: "Burpees Lyon Speed", sets: 3, reps: "35s ativo", tip: "Mantenha postura sólida ao pular, amortecendo aterrissagem suavemente" },
      { name: "Abdominal Remador de Força", sets: 3, reps: "45s contínuo", tip: "Solte o ar no momento da subida abraçando os joelhos por completo" }
    ]
  };

  // Web Audio API Synthesizer (Saves size, no remote files issues)
  const synthBeep = (freq = 800, type: OscillatorType = "sine", duration = 0.15) => {
    if (!isAudioEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.frequency.value = freq;
      osc.type = type;
      
      gain.gain.setValueAtTime(0.06, audioCtx.currentTime); 
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {}
  };

  // Generate customized intense routine
  const handleGenerate = () => {
    const list = exercisesDatabase[targetFocus] || exercisesDatabase.superiores;
    setGeneratedWorkout(list);
    setCompletedSetsMap({});
    setActiveExerciseIndex(0);
    
    // Settle active timer variables based on selected technique
    const activeTech = techniques.find(t => t.id === technique) || techniques[0];
    setTimeLeft(activeTech.restTime);
    setTimerMax(activeTech.restTime);
    setTimerLabel("PREPARAÇÃO");
    setTimerStatus("idle");

    if (timerRef.current) clearInterval(timerRef.current);

    setCurrentStep("active");
    // Play motivational double high note
    setTimeout(() => synthBeep(650, "sine", 0.08), 50);
    setTimeout(() => synthBeep(980, "sine", 0.15), 150);
  };

  // Dynamic heart rate simulator to make it hyper immersive
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (currentStep === "active" && bluetoothState !== "connected") {
      interval = setInterval(() => {
        setBpm(prev => {
          const shift = Math.floor(Math.random() * 5) - 2;
          const base = timerLabel === "DESCANSO" ? 115 : 142;
          let next = prev + shift;
          if (next > base + 15) next = base + 15;
          if (next < base - 15) next = base - 15;
          return next;
        });
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [currentStep, timerLabel, bluetoothState]);

  // Audio countdown trigger when timer gets close
  useEffect(() => {
    if (timeLeft <= 3 && timeLeft > 0 && timerStatus === "running") {
      synthBeep(450, "sine", 0.06);
    } else if (timeLeft === 0 && timerStatus === "running") {
      synthBeep(950, "triangle", 0.35);
      
      // Stop and set label
      if (timerLabel === "DESCANSO") {
        setTimerLabel("AÇÃO");
        setTimeLeft(15); // Dynamic 15s Action timer cue
        setTimerMax(15);
      } else {
        // Returned to rest or done
        const activeTech = techniques.find(t => t.id === technique) || techniques[0];
        setTimerLabel("DESCANSO");
        setTimeLeft(activeTech.restTime);
        setTimerMax(activeTech.restTime);
        setTimerStatus("paused"); // Pause rest so students click when ready to continue
      }
    }
  }, [timeLeft, timerStatus]);

  // Main countdown driver
  useEffect(() => {
    if (timerStatus === "running") {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerStatus]);

  // Check state utilities
  const toggleSetCompleted = (exerciseIdx: number, setIdx: number) => {
    const key = `${exerciseIdx}-${setIdx}`;
    const wasCompleted = !!completedSetsMap[key];
    
    setCompletedSetsMap(prev => ({
      ...prev,
      [key]: !wasCompleted
    }));

    if (!wasCompleted) {
      synthBeep(800, "sine", 0.08);

      // Trigger automatic high-tech rest timer when set is checked!
      const activeTech = techniques.find(t => t.id === technique) || techniques[0];
      setTimerLabel("DESCANSO");
      setTimeLeft(activeTech.restTime);
      setTimerMax(activeTech.restTime);
      setTimerStatus("running");
    } else {
      synthBeep(350, "sine", 0.08);
    }
  };

  const getExerciseCompletionPercentage = (exerciseIdx: number) => {
    const ex = generatedWorkout[exerciseIdx];
    if (!ex) return 0;
    let done = 0;
    for (let s = 0; s < ex.sets; s++) {
      if (completedSetsMap[`${exerciseIdx}-${s}`]) done++;
    }
    return Math.round((done / ex.sets) * 100);
  };

  const isWorkoutFinished = () => {
    if (generatedWorkout.length === 0) return false;
    return generatedWorkout.every((ex, eIdx) => {
      for (let s = 0; s < ex.sets; s++) {
        if (!completedSetsMap[`${eIdx}-${s}`]) return false;
      }
      return true;
    });
  };

  const handleFinishWorkout = () => {
    setTimerStatus("idle");
    if (timerRef.current) clearInterval(timerRef.current);
    setCurrentStep("completed");
    
    // Celebration chords sequence
    setTimeout(() => synthBeep(520, "sine", 0.1), 0);
    setTimeout(() => synthBeep(650, "sine", 0.1), 100);
    setTimeout(() => synthBeep(830, "sine", 0.1), 200);
    setTimeout(() => synthBeep(1040, "sine", 0.25), 300);
  };

  const handleResetSession = () => {
    setCurrentStep("configure");
    setTimerStatus("idle");
    setCompletedSetsMap({});
    setActiveExerciseIndex(0);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // SVG dash offset calculation for gorgeous circular indicator
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = timerMax > 0 
    ? circumference - (timeLeft / timerMax) * circumference 
    : 0;

  return (
    <section id="acelerador" className="py-24 sm:py-32 bg-stone-950 border-t border-white/5 relative overflow-hidden">
      
      {/* Immersive technical scanning backdrop layout */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-yellow-400/[0.01] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-red-500/[0.006] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block with high contrast focus */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-400/10 border border-yellow-400/20 rounded-full mb-1">
            <Zap className="h-3.5 w-3.5 text-yellow-400 animate-pulse" />
            <span className="font-mono text-[9px] font-black text-yellow-400 tracking-wider">
              LYON HIGH-DENSITY LABS
            </span>
          </div>
          <h2 className="font-sans font-black text-3xl sm:text-5xl text-white uppercase italic tracking-tighter leading-none">
            ACELERADOR DE <span className="text-yellow-400">TREINOS</span>
          </h2>
          <p className="font-sans text-stone-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Multiplique sua intensidade combinando técnicas avançadas de hipertrofia a um assistente de cadência e descanso dinâmico com beeps no seu telefone ou notebook.
          </p>
          <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mt-4" />
        </div>

        {/* -------------------- STEP 1: CONFIGURE THE WORKOUT -------------------- */}
        <AnimatePresence mode="wait">
          {currentStep === "configure" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              id="acelerador-configurator"
            >
              
              {/* Left Settings Panel */}
              <div className="lg:col-span-7 bg-[#0b0b0a]/80 border border-white/5 rounded-2xl p-6 sm:p-8 space-y-7 backdrop-blur-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/[0.01] rounded-full blur-xl pointer-events-none" />
                
                {/* Setting A: Muscle Group Focus */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="font-sans font-bold text-xs uppercase tracking-widest text-stone-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                      1. Escolha a zona de destruição (Foco)
                    </label>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5" id="focus-select-triggers">
                    {[
                      { id: "superiores", label: "Peito & Trí", desc: "Massa Superior" },
                      { id: "inferiores", label: "Membros Inf", desc: "Força de Perna" },
                      { id: "costas-biceps", label: "Costas & Bí", desc: "Puxada Ativa" },
                      { id: "ombros", label: "Hemi. Superior", desc: "Linear de Ombro" },
                      { id: "cardio-hiit", label: "Cardio HIIT", desc: "Queima Extrema" }
                    ].map((item) => {
                      const isActive = targetFocus === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setTargetFocus(item.id as any)}
                          className={`p-3.5 rounded-xl text-left border transition-all duration-300 cursor-pointer ${
                            isActive
                              ? "bg-yellow-400 border-yellow-400 text-black shadow-lg shadow-yellow-400/5 font-black"
                              : "bg-zinc-950/80 border-white/5 text-stone-300 hover:border-zinc-800"
                          }`}
                        >
                          <div className="font-sans font-black text-xs uppercase tracking-wider leading-tight mb-0.5">
                            {item.label}
                          </div>
                          <div className={`font-sans text-[9px] leading-none ${isActive ? "text-stone-900" : "text-stone-500"}`}>
                            {item.desc}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Setting B: Select Intensity Technology */}
                <div className="space-y-4">
                  <label className="font-sans font-bold text-xs uppercase tracking-widest text-stone-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                    2. Selecione a tecnologia de intensidade
                  </label>
                  
                  <div className="space-y-2.5" id="technique-list-radios">
                    {techniques.map((tech) => {
                      const isSelected = technique === tech.id;
                      return (
                        <div
                          key={tech.id}
                          onClick={() => setTechnique(tech.id)}
                          className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 flex items-start justify-between gap-4 relative group ${
                            isSelected 
                              ? "bg-zinc-900/90 border-yellow-400/30 shadow-lg" 
                              : "bg-zinc-950/40 border-white/5 hover:border-zinc-800"
                          }`}
                        >
                          {isSelected && (
                            <div className="absolute top-0 right-0 w-12 h-12 bg-yellow-400/[0.02] rounded-full blur-md pointer-events-none" />
                          )}
                          
                          <div className="flex gap-3 items-start flex-grow">
                            <div className="pt-0.5">
                              <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                                isSelected ? "border-yellow-400 bg-yellow-400" : "border-stone-700 bg-transparent group-hover:border-stone-500"
                              }`}>
                                {isSelected && <Check className="h-2.5 w-2.5 text-black stroke-[3]" />}
                              </div>
                            </div>
                            
                            <div className="space-y-1">
                              <h4 className="font-sans font-black text-xs sm:text-sm text-white uppercase tracking-tight flex items-center gap-2">
                                {tech.name}
                                <span className={`text-[8.5px] font-black border uppercase px-2 py-0.2 rounded-full ${tech.iconStyle}`}>
                                  Rest: {tech.restTime}s
                                </span>
                              </h4>
                              <p className="font-sans text-[10.5px] text-stone-400 leading-normal">
                                {tech.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bluetooth Configuration Panel */}
                <div className="border-t border-white/5 pt-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5" id="ble-pairing-header">
                      <h4 className="font-sans font-bold text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                        <Bluetooth className={`h-4 w-4 ${bluetoothState === 'connected' ? 'text-emerald-400' : 'text-yellow-400'}`} />
                        Frequencímetro Bluetooth (Premium)
                      </h4>
                      <p className="font-sans text-[10px] text-stone-500">
                        Conecte sua cinta cardíaca ou smartwatch real via Web Bluetooth
                      </p>
                    </div>

                    {bluetoothState === "unsupported" ? (
                      <span className="px-2.5 py-1 text-[9px] font-mono tracking-wider bg-red-400/10 border border-red-400/20 text-red-400 rounded-full">
                        NÃO SUPORTADO
                      </span>
                    ) : bluetoothState === "connecting" ? (
                      <span className="px-2.5 py-1 text-[9px] font-mono tracking-wider bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 rounded-full animate-pulse">
                        CONECTANDO...
                      </span>
                    ) : bluetoothState === "connected" ? (
                      <button 
                        onClick={disconnectBluetooth}
                        className="px-2.5 py-1 text-[9px] font-mono bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full uppercase hover:bg-emerald-500/20 transition-all cursor-pointer select-none"
                        title="Desconectar"
                      >
                        CONECTADO ✓
                      </button>
                    ) : (
                      <button
                        onClick={connectBluetooth}
                        className="px-2.5 py-1 text-[9px] font-mono bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 rounded-full uppercase hover:bg-yellow-400 hover:text-black transition-all cursor-pointer select-none"
                      >
                        PAREAR AGORA
                      </button>
                    )}
                  </div>

                  {bluetoothState === "connected" && (
                    <div className="p-3 bg-zinc-950 rounded-xl border border-emerald-500/10 flex items-center justify-between animate-fadeIn">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="font-sans text-xs text-stone-300 font-semibold">{bleDeviceName}</span>
                      </div>
                      <span className="font-mono text-xs font-bold text-white uppercase flex items-center gap-1.5">
                        <Heart className="h-3 w-3 text-red-500 fill-red-500 animate-pulse" />
                        {bpm > 0 ? `${bpm} BPM` : "Aguardando leitura..."}
                      </span>
                    </div>
                  )}

                  {bluetoothError && (
                    <div className="p-3 bg-red-500/5 rounded-xl border border-red-500/10 text-[10px] text-red-400 flex items-center gap-2 animate-fadeIn">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <span>{bluetoothError}</span>
                    </div>
                  )}
                </div>

                {/* Sound Configuration */}
                <div className="flex items-center justify-between border-t border-white/5 pt-5">
                  <div className="space-y-0.5">
                    <h4 className="font-sans font-bold text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                      <Music className="h-3.5 w-3.5 text-yellow-400" />
                      Feedback Sonoro Ativo
                    </h4>
                    <p className="font-sans text-[10px] text-stone-500">
                      Beeps automáticos informam os segundos finais do descanso
                    </p>
                  </div>
                  
                  <button
                    onClick={() => {
                      const mode = !isAudioEnabled;
                      setIsAudioEnabled(mode);
                      if (mode) {
                        setTimeout(() => synthBeep(700, "sine", 0.08), 50);
                      }
                    }}
                    className={`p-3 rounded-xl border select-none cursor-pointer transition-all ${
                      isAudioEnabled 
                        ? "bg-yellow-400/5 border-yellow-400/20 text-yellow-400" 
                        : "bg-zinc-950/80 border-white/5 text-stone-500"
                    }`}
                  >
                    {isAudioEnabled ? <Volume2 className="h-4.5 w-4.5 stroke-[2]" /> : <VolumeX className="h-4.5 w-4.5 stroke-[2]" />}
                  </button>
                </div>

                {/* Ultimate Action Target */}
                <div className="pt-2">
                  <button
                    onClick={handleGenerate}
                    className="w-full py-4 bg-yellow-400 hover:bg-yellow-350 text-black font-sans font-black text-xs tracking-widest uppercase rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:scale-[1.01] active:scale-[0.99] group"
                    id="btn-run-accelerator-lab"
                  >
                    <Sparkles className="h-4 w-4 group-hover:rotate-12 transition-transform" />
                    Gerar e Iniciar Protocolo de Treino
                    <ChevronRight className="h-4 w-4 stroke-[2]" />
                  </button>
                </div>

              </div>

              {/* Right Context Board */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Proactive Tip Card */}
                <div className="bg-zinc-900/30 border border-white/5 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-yellow-400 text-black rounded-lg shrink-0">
                      <Activity className="h-5 w-5 stroke-[2.2]" />
                    </div>
                    <div>
                      <h4 className="font-sans font-black text-sm text-white uppercase tracking-tight">
                        Por que usar o Acelerador?
                      </h4>
                      <p className="font-sans text-[10px] text-stone-500">
                        Ajuste metabólico e estimulo de tempo sob tensão
                      </p>
                    </div>
                  </div>
                  <p className="font-sans text-xs text-stone-300 leading-relaxed">
                    A maioria dos praticantes erra na densidade de treino descansando tempo demais sem perceber entre as séries. Ao fixar o temporizador de micro-série correspondente, você gera hipóxia celular ideal e esgota de forma controlada suas reservas de ATP de forma cirúrgica.
                  </p>
                </div>

                {/* Technical Specs Checklist */}
                <div className="bg-zinc-950/50 border border-white/5 rounded-2xl p-6 space-y-3.5 relative">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-green-500/[0.012] rounded-full blur-lg" />
                  
                  <h5 className="font-mono text-[9px] font-extrabold text-yellow-400 tracking-widest uppercase">
                    PADRÃO LYON DE RIGOR
                  </h5>
                  
                  <div className="space-y-2">
                    {[
                      "Sem cadastro obrigatório e livre de cookies invasivos",
                      "Sem armazenamento em localStorage, limpo ao fechar",
                      "Gerador adaptativo para qualquer nível no salão",
                      "Controles de toque adaptados para telas úmidas"
                    ].map((bullet, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start">
                        <div className="w-4 h-4 rounded-full bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center text-yellow-400 pt-[0.2px] select-none text-[8.5px] shrink-0 font-bold">
                          ✓
                        </div>
                        <span className="font-sans text-stone-300 text-[11px] leading-normal">{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* -------------------- STEP 2: ACTIVE DOCK ARENA -------------------- */}
          {currentStep === "active" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
              id="acelerador-active-arena"
            >
              
              {/* Left Column: Exercises Navigation & Execution list */}
              <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
                
                <div className="space-y-4">
                  {/* Top session status card */}
                  <div className="bg-[#0b0b0a] border border-white/5 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                      <div>
                        <div className="font-sans font-black text-xs text-white uppercase tracking-tight">
                          Sessão Lyon Ativa
                        </div>
                        <div className="font-mono text-[9.5px] text-yellow-400/80 font-bold uppercase tracking-wider">
                          Protocolo {techniques.find(t => t.id === technique)?.name}
                        </div>
                      </div>
                    </div>

                    {/* Biometrics & Smartwatch Connection Panel */}
                    <div className="flex items-center flex-wrap gap-2.5">
                      {/* Heartbeat Display */}
                      <div className="flex items-center gap-2 bg-white/5 border border-white/5 px-3 py-1.5 rounded-full">
                        <Heart className={`h-3 w-3 text-red-500 shrink-0 fill-red-500/10 ${bluetoothState === "connected" ? "animate-[heartbeat_0.8s_infinite] fill-red-500" : "animate-heartbeat"}`} />
                        <span className="font-mono text-[11px] font-black text-white">
                          {bpm} <span className="text-[8.5px] text-stone-500">BPM</span>
                          {bluetoothState === "connected" && <span className="ml-1 text-[8px] text-yellow-400 font-extrabold uppercase">LIVE</span>}
                        </span>
                      </div>

                      {/* Bluetooth Button */}
                      {bluetoothState === "unsupported" ? (
                        <div className="px-3 py-1 text-[9px] font-mono uppercase bg-red-500/10 border border-red-500/20 text-red-400 rounded-full" title="Navegador não suporta Bluetooth Web API externa">
                          Sem BLE
                        </div>
                      ) : bluetoothState === "connecting" ? (
                        <button className="px-3 py-1.5 text-[10px] font-mono text-yellow-400 animate-pulse bg-yellow-400/10 border border-yellow-400/30 rounded-full flex items-center gap-1 select-none">
                          <Bluetooth className="h-3 w-3 stroke-[2.5]" />
                          PAREANDO...
                        </button>
                      ) : bluetoothState === "connected" ? (
                        <button 
                          onClick={disconnectBluetooth}
                          className="px-3 py-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center gap-1 hover:bg-emerald-500/20 cursor-pointer select-none"
                          title={`Conectado a ${bleDeviceName}. Clique para desconectar.`}
                        >
                          <Bluetooth className="h-3 w-3 stroke-[2.5]" />
                          CONECTADO
                        </button>
                      ) : (
                        <button
                          onClick={connectBluetooth}
                          className="px-3 py-1.5 text-[10px] font-mono text-stone-400 bg-zinc-900 border border-white/5 rounded-full flex items-center gap-1 hover:text-white hover:border-yellow-400/30 transition-all cursor-pointer select-none"
                        >
                          <Bluetooth className="h-3 w-3 text-stone-400" />
                          CONECTAR SMARTWATCH / CINTA
                        </button>
                      )}
                    </div>
                  </div>

                  {bluetoothError && (
                    <div className="px-4 py-2 bg-red-500/10 border border-red-500/15 text-[10px] text-red-400 rounded-xl flex items-center gap-2 animate-fadeIn">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <span>{bluetoothError}</span>
                    </div>
                  )}

                  {/* Exercises Stack */}
                  <div className="space-y-3" id="arena-exercises-stack">
                    {generatedWorkout.map((ex, exIdx) => {
                      const isOpened = activeExerciseIndex === exIdx;
                      const isExerciseDone = getExerciseCompletionPercentage(exIdx) === 100;

                      return (
                        <div
                          key={exIdx}
                          className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                            isOpened 
                              ? "bg-zinc-900/60 border-zinc-800" 
                              : isExerciseDone
                              ? "bg-stone-900/10 border-emerald-500/15 opacity-60"
                              : "bg-zinc-950/40 border-white/5 hover:border-zinc-800"
                          }`}
                        >
                          {/* Header Accordion trigger */}
                          <div
                            onClick={() => setActiveExerciseIndex(exIdx)}
                            className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer select-none"
                          >
                            <div className="flex items-center gap-3.5 flex-grow">
                              {/* Exercise numeric badge or checkmark */}
                              <div className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all ${
                                isExerciseDone
                                  ? "bg-emerald-500 border-emerald-500 text-black font-black"
                                  : isOpened
                                  ? "bg-yellow-400 border-yellow-400 text-black font-black"
                                  : "bg-zinc-900 border-white/5 text-stone-500 font-bold"
                              }`}>
                                {isExerciseDone ? <Check className="h-3.5 w-3.5 stroke-[3.5]" /> : exIdx + 1}
                              </div>

                              <div className="space-y-0.5 max-w-xs sm:max-w-md">
                                <h4 className="font-sans font-black text-xs sm:text-[13px] text-white uppercase tracking-tight line-clamp-1">
                                  {ex.name}
                                </h4>
                                <div className="flex items-center gap-3">
                                  <span className="font-mono text-[10px] font-bold text-stone-400">
                                    {ex.sets} séries × {ex.reps}
                                  </span>
                                  {getExerciseCompletionPercentage(exIdx) > 0 && (
                                    <span className="font-mono text-[9px] text-emerald-400 font-extrabold uppercase">
                                      {getExerciseCompletionPercentage(exIdx)}% feito
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            <ChevronRight className={`h-4.5 w-4.5 text-stone-500 transition-transform duration-300 ${isOpened ? "rotate-90" : ""}`} />
                          </div>

                          {/* Exercise Inner details - checking individual sets */}
                          <AnimatePresence>
                            {isOpened && (
                              <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: "auto" }}
                                exit={{ height: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="px-4 sm:px-5 pb-5 pt-1 space-y-4 border-t border-white/5">
                                  
                                  {/* Coaches tip block */}
                                  <div className="p-3 bg-zinc-950/60 rounded-xl border border-white/5">
                                    <span className="font-mono text-[8px] font-bold text-yellow-400 uppercase tracking-widest block mb-0.5">
                                      ★ ORIENTAÇÃO DE EXECUÇÃO
                                    </span>
                                    <p className="font-sans text-[11px] text-stone-300 leading-normal">
                                      {ex.tip}
                                    </p>
                                  </div>

                                  {/* Sets Ticking Track */}
                                  <div className="space-y-2">
                                    <span className="font-sans font-bold text-[10px] text-stone-400 uppercase tracking-wider block">
                                      Controle de Séries Realizadas (Toque para validar e disparar descanso):
                                    </span>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                      {Array.from({ length: ex.sets }).map((_, sIdx) => {
                                        const key = `${exIdx}-${sIdx}`;
                                        const isCompleted = !!completedSetsMap[key];
                                        return (
                                          <button
                                            key={sIdx}
                                            onClick={() => toggleSetCompleted(exIdx, sIdx)}
                                            className={`py-3 px-2 rounded-xl border font-sans font-black text-[11px] tracking-wider transition-all duration-200 select-none cursor-pointer ${
                                              isCompleted
                                                ? "bg-emerald-500 border-emerald-500 text-black ring-4 ring-emerald-500/15"
                                                : "bg-zinc-950/80 border-white/5 text-stone-400 hover:border-zinc-800 hover:text-white"
                                            }`}
                                          >
                                            <div className="uppercase mb-0.5">SÉRIE {sIdx + 1}</div>
                                            <div className="text-[8px] font-mono opacity-85">
                                              {isCompleted ? "CONCLUÍDO ✓" : "TOQUE"}
                                            </div>
                                          </button>
                                        );
                                      })}
                                    </div>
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

                {/* Return Settings / Emergency Stop button */}
                <div className="pt-4 flex gap-3">
                  <button
                    onClick={handleResetSession}
                    className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-stone-400 hover:text-white font-sans text-xs font-black uppercase tracking-widest rounded-xl transition-all select-none cursor-pointer border border-white/5"
                  >
                    Reciclar Configuração
                  </button>
                  {isWorkoutFinished() && (
                    <button
                      onClick={handleFinishWorkout}
                      className="flex-1 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-sans text-xs font-black uppercase tracking-widest rounded-xl transition-all select-none cursor-pointer hover:opacity-90 shadow-lg shadow-yellow-400/5 animate-pulse"
                    >
                      Concluir Treino ★
                    </button>
                  )}
                </div>

              </div>

              {/* Right Column: Dynamic circular kinetic Timer dial */}
              <div className="lg:col-span-5 bg-gradient-to-b from-[#0e0e0d] to-[#040403] border border-white/5 rounded-3xl p-6 sm:p-8 flex flex-col justify-between items-center text-center relative overflow-hidden backdrop-blur-md">
                
                {/* Background active glow reflecting phase color */}
                <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full blur-[80px] pointer-events-none transition-colors duration-1000 ${
                  timerLabel === "DESCANSO" 
                    ? "bg-red-500/5" 
                    : timerStatus === "running"
                    ? "bg-yellow-400/5"
                    : "bg-white/5"
                }`} />

                {/* Audio speaker toggle widget top-right */}
                <div className="w-full flex items-center justify-between pb-4 border-b border-white/5">
                  <div className="text-left">
                    <span className="font-mono text-[8.5px] text-stone-500 font-bold uppercase tracking-widest block">ASSISTENTE DE TIMING</span>
                    <span className="font-sans text-xs font-black text-white uppercase italic tracking-tight gap-1 items-center flex">
                      <Timer className="h-4 w-4 text-yellow-400 shrink-0" />
                      MARCADOR METABÓLICO
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      const mode = !isAudioEnabled;
                      setIsAudioEnabled(mode);
                      if (mode) synthBeep(700, "sine", 0.08);
                    }}
                    className={`p-2 rounded-lg border transition-colors cursor-pointer select-none ${
                      isAudioEnabled 
                        ? "bg-yellow-400/5 border-yellow-400/10 text-yellow-400" 
                        : "bg-black border-white/5 text-stone-600"
                    }`}
                  >
                    {isAudioEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                  </button>
                </div>

                {/* Master Dial */}
                <div className="my-10 relative flex items-center justify-center p-4">
                  {/* Outer mechanical ticking ring */}
                  <div className="absolute w-[180px] h-[180px] border border-white/5 rounded-full" />
                  <div className="absolute w-[210px] h-[210px] border border-dashed border-white/[0.03] rounded-full animate-spin-slow" />

                  {/* SVG circular progress representation */}
                  <svg className="w-[172px] h-[172px] -rotate-90 relative z-10">
                    <circle
                      cx="86"
                      cy="86"
                      r={radius}
                      className="stroke-zinc-900 stroke-[5] fill-none"
                    />
                    <motion.circle
                      cx="86"
                      cy="86"
                      r={radius}
                      className={`stroke-[6] fill-none transition-colors duration-500 ${
                        timerLabel === "DESCANSO" 
                          ? "stroke-red-500" 
                          : timerLabel === "AÇÃO"
                          ? "stroke-emerald-400"
                          : "stroke-yellow-400"
                      }`}
                      strokeDasharray={circumference}
                      animate={{ strokeDashoffset }}
                      transition={{ ease: "easeOut", duration: 0.3 }}
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Inside metrics readings content */}
                  <div className="absolute inset-0 flex flex-col justify-center items-center select-none z-20">
                    <span className={`font-mono text-[8.5px] font-black tracking-widest uppercase transition-colors duration-300 ${
                      timerLabel === "DESCANSO" 
                        ? "text-red-400" 
                        : timerLabel === "AÇÃO"
                        ? "text-emerald-400"
                        : "text-yellow-400"
                    }`}>
                      {timerLabel}
                    </span>
                    <span className="font-sans font-black text-4xl text-white tracking-tighter leading-none mt-1">
                      {formatTime(timeLeft)}
                    </span>
                    <span className="font-mono text-[8px] text-stone-500 font-extrabold uppercase mt-1">
                      Target: {timerMax}s
                    </span>
                  </div>

                </div>

                {/* Core control interface blocks (Sweat-drenched fingers friendly bold targets) */}
                <div className="w-full space-y-4">
                  
                  {/* Large tactile controller button row */}
                  <div className="flex gap-2.5">
                    {timerStatus === "running" ? (
                      <button
                        onClick={() => {
                          setTimerStatus("paused");
                          synthBeep(500, "sine", 0.08);
                        }}
                        className="flex-grow py-3.5 bg-zinc-900 hover:bg-zinc-800 text-stone-200 font-sans text-xs font-black uppercase tracking-widest rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 border border-white/10 active:scale-95"
                      >
                        <Pause className="h-4.5 w-4.5 text-yellow-400 shrink-0" />
                        Pausar
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setTimerStatus("running");
                          synthBeep(750, "sine", 0.08);
                        }}
                        className="flex-grow py-3.5 bg-yellow-400 hover:bg-yellow-350 text-black font-sans text-xs font-black uppercase tracking-widest rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md hover:scale-[1.01] active:scale-95"
                      >
                        <Play className="h-4.5 w-4.5 fill-black shrink-0" />
                        Retomar Timers
                      </button>
                    )}

                    <button
                      onClick={() => {
                        const activeTech = techniques.find(t => t.id === technique) || techniques[0];
                        setTimeLeft(activeTech.restTime);
                        setTimerMax(activeTech.restTime);
                        setTimerStatus("idle");
                        synthBeep(450, "sine", 0.1);
                      }}
                      className="p-3.5 bg-zinc-950 border border-white/5 text-stone-400 hover:text-white rounded-xl hover:border-zinc-800 cursor-pointer active:scale-95"
                      title="Reiniciar Timer"
                    >
                      <RotateCcw className="h-4.5 w-4.5" />
                    </button>
                  </div>

                  {/* Instantly jump or trigger emergency rest periods */}
                  <div className="p-3.5 bg-zinc-950 border border-white/5 rounded-xl space-y-2">
                    <span className="font-mono text-[8px] text-stone-500 font-extrabold tracking-widest uppercase block">
                      MODULAR TIMER DIRECT TRIGGERS
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[15, 30, 45].map((s) => (
                        <button
                          key={s}
                          onClick={() => {
                            setTimeLeft(s);
                            setTimerMax(s);
                            setTimerStatus("running");
                            setTimerLabel("DESCANSO");
                            synthBeep(600, "sine", 0.08);
                          }}
                          className={`py-1.5 px-2 rounded-lg border font-mono text-[10px] font-black cursor-pointer transition-all ${
                            timeLeft === s && timerLabel === "DESCANSO"
                              ? "bg-red-500/10 border-red-500/30 text-red-400"
                              : "bg-[#0b0b0a]/70 border-white/5 text-stone-400 hover:border-zinc-800 hover:text-white"
                          }`}
                        >
                          +{s}s Rest
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Warn / Attention banner */}
                  <div className="flex gap-2 items-center bg-yellow-400/5 border border-yellow-400/5 p-3 rounded-xl text-left">
                    <AlertTriangle className="h-4 w-4 text-yellow-400 shrink-0" />
                    <p className="font-sans text-[10px] text-stone-400 leading-normal">
                      Não desligue a tela do dispositivo para garantir que a sincronização de áudio e os beeps atuem perfeitamente.
                    </p>
                  </div>

                </div>

              </div>

            </motion.div>
          )}

          {/* -------------------- STEP 3: WORKOUT DONE CELEBRATION -------------------- */}
          {currentStep === "completed" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl mx-auto bg-gradient-to-b from-stone-900 to-black border-2 border-yellow-400 p-8 sm:p-12 rounded-3xl text-center space-y-8 relative overflow-hidden"
              id="acelerador-completed-screen"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-yellow-400/[0.03] rounded-full blur-2xl pointer-events-none" />
              
              <div className="relative flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center text-yellow-400 relative">
                  <Award className="h-8 w-8 stroke-[1.5]" />
                  <span className="absolute w-24 h-24 rounded-full border border-yellow-400/10 animate-ping opacity-75" />
                </div>
              </div>

              <div className="space-y-3">
                <span className="font-mono text-[9px] font-extrabold text-yellow-400 tracking-[0.25em] uppercase">
                  MISSÃO CUMPRIDA COM HONRA
                </span>
                <h3 className="font-sans font-black text-3xl sm:text-4xl text-white uppercase italic tracking-tighter">
                  ESTÍMULO CONCLUÍDO!
                </h3>
                <p className="font-sans text-stone-400 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">
                  Trabalho duro finalizado. Seus limites foram redefinidos e seu tempo sob tensão foi otimizado sob o padrão Lyon Fitness Labs.
                </p>
                <div className="h-0.5 w-16 bg-yellow-400 mx-auto mt-4" />
              </div>

              {/* Metrics list */}
              <div className="grid grid-cols-2 gap-4 bg-zinc-950/60 p-5 rounded-2xl border border-white/5">
                <div className="text-center p-3 border-r border-white/5">
                  <div className="font-mono text-[10px] text-stone-500 font-extrabold uppercase">TÉCNICA DE INTENSIDADE</div>
                  <div className="font-sans font-bold text-sm text-yellow-400 uppercase mt-1">
                    {techniques.find(t => t.id === technique)?.name}
                  </div>
                </div>
                <div className="text-center p-3">
                  <div className="font-mono text-[10px] text-stone-500 font-extrabold uppercase">ZONA ESTIMULADA</div>
                  <div className="font-sans font-bold text-sm text-white uppercase mt-1">
                    {targetFocus === "superiores" ? "Membros Sup." : targetFocus === "inferiores" ? "Membros Inf." : targetFocus === "costas-biceps" ? "Costas / Bí" : targetFocus === "ombros" ? "Deltoides" : "Metabólico HIIT"}
                  </div>
                </div>
              </div>

              {/* Reset action button */}
              <div className="pt-2">
                <button
                  onClick={handleResetSession}
                  className="w-full sm:w-auto px-8 py-3.5 bg-yellow-400 hover:bg-yellow-350 text-black font-sans text-xs font-black uppercase tracking-widest rounded-xl transition-all duration-300 cursor-pointer shadow-lg hover:scale-[1.01] active:scale-[0.99]"
                >
                  Iniciar Nova Sessão de Alta Intensidade
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
