/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, AlertCircle, Smartphone, ShieldAlert, Zap, Maximize,
  User, CheckCircle, HelpCircle, ArrowRight, ShieldCheck, Heart, 
  Volume2, VolumeX, Sparkles, Award, Lock, BookOpen, ExternalLink, RefreshCw, Eye
} from "lucide-react";
import synther from "../utils/audio";
import { quizQuestions } from "../data/slidesData";

// ==========================================
// 1. CHAT SIMULATOR (Slide 2: Bullying vs Cyberbullying)
// ==========================================
interface ChatMsg {
  id: string;
  sender: string;
  avatar: string;
  text: string;
  time: string;
  type: "toxic" | "neutral" | "supportive";
}

export function ChatSimulator() {
  const [messages, setMessages] = useState<ChatMsg[]>([
    { id: "1", sender: "Anônimo_928", avatar: "👤", text: "Olha lá quem chegou, o exibido kkk", time: "18:24", type: "toxic" },
    { id: "2", sender: "Karla_Silva", avatar: "👩", text: "Você viu o print da fofoca que mandaram no grupo da sala?", time: "18:25", type: "neutral" },
  ]);
  const [inputText, setInputText] = useState("");
  const [notificationCount, setNotificationCount] = useState(2);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const toxicReplies = [
    "Ninguém te perguntou nada, sai do grupo!",
    "Lá vem o isentão querendo aparecer kkk",
    "Geral tá rindo de você no outro chat privado 😂",
    "Apaga que tá feio, mico demais!!",
    "Ninguém liga pra sua opinião nesse perfil fuleiro.",
    "Exposto total! O print já tá rodando em todos os grupos."
  ];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle incoming toxic simulator messages automatically
  useEffect(() => {
    const interval = setInterval(() => {
      if (messages.length < 15) {
        const randReply = toxicReplies[Math.floor(Math.random() * toxicReplies.length)];
        const senderId = Math.floor(Math.random() * 900) + 100;
        
        synther.playGlitch();
        setMessages(prev => [
          ...prev,
          {
            id: String(Date.now()),
            sender: `Anônimo_${senderId}`,
            avatar: "👤",
            text: randReply,
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            type: "toxic"
          }
        ]);
        setNotificationCount(c => c + 1);
      }
    }, 4500);

    return () => clearInterval(interval);
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    synther.playTick();
    
    const newMsg: ChatMsg = {
      id: String(Date.now()),
      sender: "Você",
      avatar: "⭐",
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      type: "neutral"
    };

    setMessages(prev => [...prev, newMsg]);
    setInputText("");

    // Simulate instant toxic reply
    setTimeout(() => {
      synther.playGlitch();
      const haterMsg: ChatMsg = {
        id: String(Date.now() + 1),
        sender: `Hater_Massa_${Math.floor(Math.random() * 80) + 10}`,
        avatar: "👤",
        text: "Mano, desiste. Tu tá cancelado aqui kkk 🤫",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        type: "toxic"
      };
      setMessages(prev => [...prev, haterMsg]);
      setNotificationCount(c => c + 1);
    }, 1200);
  };

  const attemptAction = (action: "dnd" | "block" | "power") => {
    synther.playBuzzer();
    setActiveAction(action);
    if (action === "dnd") {
      setStatusMessage("🚫 'Não Perturbe' ignorado! Os agressores começaram a te marcar em fotos públicas e comentários de terceiros. Seu celular não para de vibrar por causa das notificações de marcações externas.");
    } else if (action === "block") {
      setStatusMessage("🔒 Dono da conta bloqueado! Porém, em minutos criaram 3 contas fakes alternativas com o seu nome e fotos para continuar postando fofocas nos feeds alheios.");
    } else if (action === "power") {
      setStatusMessage("🔌 Aparelho Desligado! No mundo real você tenta relaxar, mas sabe que quando religar haverá mais cem mensagens de ódio acumuladas. O bullying digital acontece nos servidores, sem botão de pause real.");
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 items-stretch w-full max-w-4xl mx-auto p-4 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl">
      {/* Phone Mockup Screen */}
      <div className="flex-1 max-w-md mx-auto w-full aspect-[9/16] bg-zinc-950 border-4 border-zinc-800 rounded-[32px] overflow-hidden flex flex-col relative shadow-inner">
        {/* Notch */}
        <div className="absolute top-0 inset-x-0 h-6 bg-zinc-950 flex justify-center items-center z-20">
          <div className="w-20 h-4 bg-zinc-900 rounded-b-xl border border-t-0 border-zinc-800 flex justify-center items-center">
            <div className="w-1.5 h-1.5 bg-zinc-800 rounded-full mr-2"></div>
            <div className="w-8 h-1 bg-zinc-800 rounded-full"></div>
          </div>
        </div>

        {/* Phone Header */}
        <div className="bg-zinc-900 pt-8 pb-3 px-4 border-b border-zinc-800 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-mono font-bold text-zinc-400">Grupo da Turma 🗯️</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-red-600/20 text-red-500 border border-red-500/30 px-1.5 py-0.5 rounded-full font-mono animate-bounce">
              {notificationCount} Alerts
            </span>
          </div>
        </div>

        {/* Chat Feed */}
        <div className="flex-1 p-3 overflow-y-auto space-y-3 flex flex-col bg-zinc-950/40 font-sans text-sm">
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex gap-2 max-w-[85%] ${m.sender === "Você" ? "self-end flex-row-reverse" : "self-start"}`}
            >
              <div className="w-7 h-7 bg-zinc-800 border border-zinc-700 rounded-full flex items-center justify-center text-xs select-none shadow">
                {m.avatar}
              </div>
              <div>
                <div className="flex items-baseline gap-1.5 mb-0.5">
                  <span className="font-semibold text-zinc-300 text-xs">{m.sender}</span>
                  <span className="text-[10px] text-zinc-600 font-mono">{m.time}</span>
                </div>
                <div
                  className={`p-2.5 rounded-2xl ${
                    m.sender === "Você"
                      ? "bg-cyan-600 text-cyan-50 rounded-tr-none"
                      : m.type === "toxic"
                      ? "bg-red-950/40 text-red-300 border border-red-900/40 rounded-tl-none font-medium animate-pulse"
                      : "bg-zinc-800 text-zinc-200 rounded-tl-none"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            </motion.div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-zinc-900 border-t border-zinc-800 flex gap-2 items-center">
          <input
            type="text"
            className="flex-1 text-xs bg-zinc-950 border border-zinc-800 rounded-full px-3 py-1.5 text-zinc-300 placeholder-zinc-600 focus:outline-none focus:border-cyan-500"
            placeholder="Responder o grupo de boa..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={handleSend}
            className="p-1.5 bg-cyan-600 text-zinc-900 rounded-full hover:bg-cyan-500 transition-all shadow"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Control Panel Action Buttons */}
      <div className="flex-1 flex flex-col justify-center space-y-4 px-2">
        <div className="space-y-1">
          <h3 className="text-zinc-200 font-semibold flex items-center gap-1.5 text-sm md:text-base">
            <Smartphone className="w-4 h-4 text-rose-500" /> Tente Parar o Abuso
          </h3>
          <p className="text-xs text-zinc-500">
            A internet acontece em servidores, e não no seu telefone físico. Veja o que acontece nas situações abaixo:
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          <button
            onClick={() => attemptAction("dnd")}
            className={`w-full text-left p-3 text-xs border rounded-xl transition-all duration-300 flex items-center justify-between ${
              activeAction === "dnd"
                ? "bg-rose-950/30 border-rose-500 text-rose-300"
                : "bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-300"
            }`}
          >
            <div>
              <p className="font-semibold text-zinc-200">Ativar "Não Perturbe" no celular</p>
              <p className="text-[10px] text-zinc-500">Bloquear notificações locais</p>
            </div>
            <span className="text-xl">📴</span>
          </button>

          <button
            onClick={() => attemptAction("block")}
            className={`w-full text-left p-3 text-xs border rounded-xl transition-all duration-300 flex items-center justify-between ${
              activeAction === "block"
                ? "bg-rose-950/30 border-rose-500 text-rose-300"
                : "bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-300"
            }`}
          >
            <div>
              <p className="font-semibold text-zinc-200">Bloquear Conta do Agressor</p>
              <p className="text-[10px] text-zinc-500">Cortar comunicação direta</p>
            </div>
            <span className="text-xl">🔒</span>
          </button>

          <button
            onClick={() => attemptAction("power")}
            className={`w-full text-left p-3 text-xs border rounded-xl transition-all duration-300 flex items-center justify-between ${
              activeAction === "power"
                ? "bg-rose-950/30 border-rose-500 text-rose-300"
                : "bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-300"
            }`}
          >
            <div>
              <p className="font-semibold text-zinc-200">Desligar o Aparelho de vez</p>
              <p className="text-[10px] text-zinc-500">Sair do ambiente eletrônico</p>
            </div>
            <span className="text-xl">🔌</span>
          </button>
        </div>

        <AnimatePresence mode="wait">
          {statusMessage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="p-3 bg-rose-950/40 border border-rose-900/50 text-rose-200 rounded-xl flex gap-2.5 items-start text-xs"
            >
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{statusMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}


// ==========================================
// 2. LASER SIMULATOR (Slide 4: A Analogia do Laser)
// ==========================================
interface UserProfile {
  id: number;
  name: string;
  role: "moderado" | "fiel" | "extremista" | "bot";
  opinion: string;
  underAttack: boolean;
  avatar: string;
}

export function LaserSimulator() {
  const [profiles, setProfiles] = useState<UserProfile[]>([
    { id: 1, name: "Lucas_Debates", role: "moderado", opinion: "Acho que nem toda crítica é ofensiva, vamos conversar numa boa.", underAttack: false, avatar: "👨‍💻" },
    { id: 2, name: "Ana_Sussurros", role: "moderado", opinion: "Não tenho lado fixo, gosto de analisar o que é melhor.", underAttack: false, avatar: "👩‍🌾" },
    { id: 3, name: "Hater_Troll_8", role: "bot", opinion: "Nossa bolha vai amassar geral, quem tá fora é lixo kkk", underAttack: false, avatar: "👹" },
    { id: 4, name: "Militante_Acao", role: "extremista", opinion: "Ou apoia 100% ou tá contra a causa! Cancelado já!", underAttack: false, avatar: "🦾" },
    { id: 5, name: "Bot_Vigia_33", role: "bot", opinion: "Postando memes de ódio repetidos de forma automatizada 🤖", underAttack: false, avatar: "🤖" },
    { id: 6, name: "Marina_Verdes", role: "moderado", opinion: "Vamos propor soluções técnicas em vez de julgamento moral.", underAttack: false, avatar: "👩" },
  ]);

  const [laserTarget, setLaserTarget] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [spamMessages, setSpamMessages] = useState<string[]>([]);

  const handleTriggerLaser = (id: number) => {
    synther.playLaser();
    setLaserTarget(id);
    setShowExplanation(true);

    const victim = profiles.find(p => p.id === id);
    if (victim) {
      const spams = [
        `❌ ATACAR ${victim.name}! ELE É ISENTÃO INIMIGO!`,
        `😂 Acabou pra você, @${victim.name}, desiste de postar aqui!`,
        `🤮 Lixo total! Que mico ter opiniões tão bobas! SUMA!`,
        `🤖 [BOT] Cancelado com sucesso por traição das regras morais.`,
        `🔥 Você está prestes a perder sua conta de vez por desrespeitar nossa bolha!`,
        `🤫 Cala a boca @${victim.name}, sai da rede logo!!!`
      ];
      setSpamMessages(spams);
    }
  };

  const resetLaser = () => {
    synther.playTick();
    setLaserTarget(null);
    setShowExplanation(false);
    setSpamMessages([]);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 bg-zinc-900 border border-zinc-800 rounded-2xl flex flex-col items-center">
      <div className="w-full text-center mb-4 space-y-1">
        <h3 className="text-zinc-100 font-bold text-sm md:text-base flex items-center justify-center gap-1.5">
          <Zap className="w-4 h-4 text-red-500" /> Simulador de Alvo Laser Digital
        </h3>
        <p className="text-xs text-zinc-500">
          Clique no perfil de qualquer moderado para ativar a mira e iniciar o linchamento virtual das bolhas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 w-full relative z-10">
        {/* Render profile cards */}
        {profiles.map((p) => {
          const isTargeted = laserTarget === p.id;
          const isAttacker = laserTarget !== null && !isTargeted && (p.role === "bot" || p.role === "extremista");
          
          return (
            <motion.div
              key={p.id}
              onClick={() => p.role === "moderado" && handleTriggerLaser(p.id)}
              className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                isTargeted
                  ? "bg-red-950/40 border-red-500 ring-2 ring-red-500 shadow-xl shadow-red-950/20"
                  : isAttacker
                  ? "bg-zinc-950 border-red-900/60 shadow"
                  : "bg-zinc-950 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900"
              }`}
              whileHover={{ scale: p.role === "moderado" ? 1.02 : 1 }}
            >
              {/* Laser Line Overlay onto victim */}
              {isTargeted && (
                <div className="absolute inset-0 bg-red-600/5 flex items-center justify-center z-20">
                  <div className="h-0.5 w-full bg-red-500 absolute rotate-45 animate-pulse"></div>
                  <div className="h-0.5 w-full bg-red-500 absolute -rotate-45 animate-pulse"></div>
                  <div className="w-3 h-3 rounded-full bg-red-600 animate-ping absolute"></div>
                </div>
              )}

              {/* Icon / Role Badge */}
              <div className="flex justify-between items-center mb-2">
                <span className="text-2xl">{p.avatar}</span>
                <span className={`text-[9px] uppercase font-mono px-2 py-0.5 rounded border ${
                  p.role === "moderado"
                    ? "bg-cyan-950/40 text-cyan-400 border-cyan-800/40"
                    : p.role === "extremista"
                    ? "bg-red-950/40 text-red-400 border-red-800/40"
                    : "bg-purple-950/30 text-purple-400 border-purple-800/30"
                }`}>
                  {p.role === "bot" ? "Robô Hater" : p.role}
                </span>
              </div>

              {/* Username & statement */}
              <div className="space-y-1">
                <p className="font-bold text-xs text-zinc-200">@{p.name}</p>
                <p className="text-xs text-zinc-400 leading-relaxed italic">
                  "{p.opinion}"
                </p>
              </div>

              {/* Action hints */}
              <div className="mt-3.5 pt-2 border-t border-zinc-900 text-[10px] text-zinc-500 italic">
                {p.role === "moderado" && laserTarget === null ? (
                  <span className="text-cyan-400 hover:underline">🎯 Mirar Laser</span>
                ) : isTargeted ? (
                  <span className="text-red-400 font-bold animate-pulse">💥 SOB ATAQUE COORDENADO</span>
                ) : isAttacker ? (
                  <span className="text-red-500 flex items-center gap-1 animate-bounce">
                    💀 Disparando Spam!
                  </span>
                ) : (
                  <span>Neutro/Assistindo</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Dynamic Laser attack logs */}
      <AnimatePresence>
        {laserTarget !== null && showExplanation && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="w-full mt-5 bg-zinc-950/90 border border-red-950 rounded-xl p-4 flex flex-col md:flex-row gap-5"
          >
            {/* Live toxic log stack */}
            <div className="flex-1 bg-red-950/10 border border-red-900/30 p-3 rounded-lg font-mono text-[10px] space-y-1.5 max-h-[160px] overflow-y-auto">
              <div className="flex items-center gap-1.5 font-bold text-red-400 pb-1 border-b border-red-900/30">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
                <span>REGISTRO DE DISPARO RADICAL:</span>
              </div>
              {spamMessages.map((text, i) => (
                <div key={i} className="text-red-300/85">
                  &gt; {text}
                </div>
              ))}
            </div>

            {/* Explanation box */}
            <div className="flex-1 flex flex-col justify-between p-1">
              <div className="space-y-1 text-xs">
                <span className="text-[10px] font-bold text-cyan-400 uppercase font-mono">Efeito Prático</span>
                <p className="text-zinc-200 leading-relaxed">
                  Percebeu como o restante da rede (inclusive os robôs automáticos) se juntou instantaneamente para massacrar as opiniões calmas e moderadas?
                </p>
                <p className="text-zinc-500 text-[11px] leading-relaxed">
                  Quem assiste de fora a esse cancelamento implacável prefere o silêncio involuntário. Isso é o <b>laser pointer</b> em ação.
                </p>
              </div>
              <button
                onClick={resetLaser}
                className="mt-3.5 md:mt-0 self-start text-xs bg-red-600 text-zinc-950 px-3.5 py-1.5 rounded-full font-bold hover:bg-red-500 transition-colors flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Limpar Alvo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ==========================================
// 3. WAITER SIMULATOR (Slide 6: O Garçom Obsessivo)
// ==========================================
interface ReelPost {
  id: string;
  topic: "gatos" | "culinaria" | "estudos" | "lado_a" | "lado_b";
  account: string;
  avatar: string;
  title: string;
  caption: string;
  gradient: string;
  emoji: string;
  likes: number;
  comments: string;
  political: boolean;
  side?: "lado_a" | "lado_b";
}

const REELS_POOL: ReelPost[] = [
  // NEUTRALS
  {
    id: "cat_1",
    topic: "gatos",
    account: "gatos_fofinhos",
    avatar: "🐱",
    title: "Gatinho reage a cócegas! 🥺",
    caption: "Ele passou a tarde inteira dormindo em cima do meu caderno e agora quer atenção imediata kkkk 🐾 #gatos #fofos #pet",
    gradient: "from-amber-400 via-orange-500 to-rose-500",
    emoji: "😻💤🐾",
    likes: 12450,
    comments: "420",
    political: false
  },
  {
    id: "cat_2",
    topic: "gatos",
    account: "bichos_rindo",
    avatar: "🐈",
    title: "O gato querendo pular na mesa kkk",
    caption: "Ele pensou que ia alcançar a mesa, calculou tudo de forma fútil e caiu no sofá macio kkkkkk 😹😹 #memesdegatos #catlover",
    gradient: "from-yellow-400 via-amber-500 to-red-500",
    emoji: "🐈💨😂",
    likes: 8300,
    comments: "310",
    political: false
  },
  {
    id: "cul_1",
    topic: "culinaria",
    account: "receitas_jovem",
    avatar: "🍳",
    title: "Bolo de caneca pronto em 2 min! 🥞",
    caption: "A receita perfeita pra quando bate aquela larica de madrugada! Bolo de chocolate cremoso com recheio quente 🥞🍫🍓 #receitas #culinaria #gourmet",
    gradient: "from-emerald-400 via-teal-500 to-cyan-600",
    emoji: "🥞🍫🍓",
    likes: 24900,
    comments: "1.2k",
    political: false
  },
  {
    id: "cul_2",
    topic: "culinaria",
    account: "burgers_gourmet",
    avatar: "🍔",
    title: "Cheddar derretendo na chapa de fogo! 🧀",
    caption: "Aquele hambúrguer artesanal de três andares com casca crocante escorrendo queijo... de dar água na boca! 🤤🍔🔥 #lanche #burger #delicia",
    gradient: "from-orange-400 via-amber-600 to-red-600",
    emoji: "🍔🧀🔥",
    likes: 15403,
    comments: "680",
    political: false
  },
  {
    id: "est_1",
    topic: "estudos",
    account: "foco_enem",
    avatar: "📚",
    title: "Como focar 4 horas seguidas nos livros! 🧠",
    caption: "A técnica comprovada para triplicar seu foco nos estudos sem cansar a mente! Cronograma de exercícios de história e redação 🧠💡 #estudos #dicasenem #foco",
    gradient: "from-indigo-600 via-purple-600 to-pink-500",
    emoji: "📚🍅🧠",
    likes: 9120,
    comments: "250",
    political: false
  },
  {
    id: "est_2",
    topic: "estudos",
    account: "resumos_lofi",
    avatar: "✍️",
    title: "Minha escrivaninha estética de hoje",
    caption: "Passando a limpo os resumos de filosofia ao som de uma playlist lo-fi bem calma. Bons estudos galera! ✨📝 #studying #reels #lofi",
    gradient: "from-cyan-500 via-indigo-500 to-purple-600",
    emoji: "✨📝🎧",
    likes: 11200,
    comments: "380",
    political: false
  },
  
  // LADO A (POLÍTICA VERMELHA)
  {
    id: "lado_a_1",
    topic: "lado_a",
    account: "verdade_lado_a",
    avatar: "🔴",
    title: "🔥 POR QUE O LADO A VAI SALVAR O PAÍS!",
    caption: "🚨 REVELADO: O Lado A possui as soluções reais contra as tarifas abusivas e em prol do povo trabalhador! Compartilhe urgente! ✊🔴 #politica #ladoa #justica",
    gradient: "from-red-600 via-pink-700 to-purple-850",
    emoji: "📢🚨✊🔴",
    likes: 35010,
    comments: "5.4k",
    political: true,
    side: "lado_a"
  },
  {
    id: "lado_a_2",
    topic: "lado_a",
    account: "militancia_ativa_a",
    avatar: "✊",
    title: "🚨 URGENTE: O Lado B foi desmascarado!",
    caption: "Eles fingem debater propostas cívicas mas espalham fake news nojentas contra nossa liderança A! Eles estão desesperados com nossa força! 🔥💥 #debate #ladoa #verdades",
    gradient: "from-red-700 via-red-900 to-purple-950",
    emoji: "🚨⚠️🤯❌",
    likes: 42300,
    comments: "8.1k",
    political: true,
    side: "lado_a"
  },
  {
    id: "lado_a_3",
    topic: "lado_a",
    account: "jovens_pelo_lado_a",
    avatar: "🚩",
    title: "😈 EXPOSTO: O planos secretos da oposição B!",
    caption: "Quem apoia o Lado B merece ser responsabilizado e banido moralmente da internet! Eles odeiam a democracia ativa e social! Cancelem eles! 🔥🤬 #resistencia #socialA",
    gradient: "from-rose-600 via-red-800 to-zinc-950",
    emoji: "🤬👿🔥",
    likes: 29010,
    comments: "3.2k",
    political: true,
    side: "lado_a"
  },
  {
    id: "lado_a_4",
    topic: "lado_a",
    account: "canal_voz_pop_a",
    avatar: "🔥",
    title: "📢 TSUNAMI VERMELHO toma as ruas do Brasil!",
    caption: "Enquanto eles choram no Twitter, nós realizamos a verdadeira justiça cívica pelas causas mais nobres! O progresso pertence a nós! 🚀🔴 #uniao #luta #esquerda",
    gradient: "from-red-500 via-rose-750 to-red-900",
    emoji: "🗣️✊🚀❤️",
    likes: 51200,
    comments: "9.5k",
    political: true,
    side: "lado_a"
  },
  {
    id: "lado_a_5",
    topic: "lado_a",
    account: "fatos_reais_a",
    avatar: "🛑",
    title: "❌ COVARDIA: O plano secreto de cortes do Lado B!",
    caption: "Eles fingem querer ajudar, mas o projeto deles prevê o fim total dos programas sociais que protegem os mais necessitados! Não caia no papo deles! 🚯🆘 #consciente #verdadesA #lutapopular",
    gradient: "from-red-800 via-rose-900 to-black",
    emoji: "🛑🚯🗣️",
    likes: 38900,
    comments: "4.8k",
    political: true,
    side: "lado_a"
  },
  {
    id: "lado_a_6",
    topic: "lado_a",
    account: "opiniao_popular_a",
    avatar: "🌟",
    title: "🌟 O DISCURSO HISTÓRICO de unificação social!",
    caption: "Confira as principais propostas do Lado A para zerar o desemprego, investir bilhões em escolas públicas de alta qualidade e trazer dignidade para todos! 📚🏫🌱 #educacao #obras #futuroA",
    gradient: "from-red-550 via-pink-600 to-purple-800",
    emoji: "📚🏫🌱✊",
    likes: 41200,
    comments: "3.9k",
    political: true,
    side: "lado_a"
  },
  {
    id: "lado_a_7",
    topic: "lado_a",
    account: "coletivo_comunidade_a",
    avatar: "🫂",
    title: "💪 RESISTÊNCIA E AMOR: Por um país mais inclusivo!",
    caption: "Enquanto eles atacam nossa integridade moral nas redes sociais, nós respondemos com união e força comunitária! Juntos somos gigantes e imbatíveis! 🫂❤️💥 #ladoa #igualdade #solidariedade",
    gradient: "from-red-650 via-purple-700 to-indigo-900",
    emoji: "🫂❤️🏛️",
    likes: 33400,
    comments: "2.7k",
    political: true,
    side: "lado_a"
  },

  // LADO B (POLÍTICA AZUL)
  {
    id: "lado_b_1",
    topic: "lado_b",
    account: "liberdade_lado_b",
    avatar: "🔵",
    title: "🔥 A REVOLUÇÃO DO LADO B CHEGOU!",
    caption: "🚨 COMPROVADO: As propostas de livre mercado do Lado B são as únicas que eliminam a inflação de verdade e honram o cidadão cívico! 🛡️🔵 #liberdade #ladob #economia",
    gradient: "from-blue-600 via-indigo-700 to-cyan-800",
    emoji: "🛡️🔵⚡✊",
    likes: 31200,
    comments: "4.9k",
    political: true,
    side: "lado_b"
  },
  {
    id: "lado_b_2",
    topic: "lado_b",
    account: "patriotas_reais_b",
    avatar: "🛡️",
    title: "⚡ DEBATE: O Lado B humilhou a oposição A!",
    caption: "O Lado A simplesmente não consegue refutar dados óbvios sobre emprego e prefere atacar pessoalmente com mentiras vazias! Foram calados! 🔥💥 #vitoria #ladob #realidade",
    gradient: "from-blue-700 via-cyan-900 to-slate-900",
    emoji: "📊🦁🛡️",
    likes: 39500,
    comments: "7.3k",
    political: true,
    side: "lado_b"
  },
  {
    id: "lado_b_3",
    topic: "lado_b",
    account: "fatos_brasil_b",
    avatar: "🦁",
    title: "📢 ESCÂNDALO: O dossiê que o Lado A quer sumir!",
    caption: "Grave denúncia desvela que influenciadores foram pagos para difamar o Lado B usando robôs fakes! Eles estão com pânico da verdade cívica! COMPARTILHEM! ⚠️🤯 #denuncia #verdadesb",
    gradient: "from-sky-600 via-blue-800 to-zinc-950",
    emoji: "⚠️🤫📹⚔️",
    likes: 34100,
    comments: "4.1k",
    political: true,
    side: "lado_b"
  },
  {
    id: "lado_b_4",
    topic: "lado_b",
    account: "uniao_direita_b",
    avatar: "🚀",
    title: "⚡ O FUTURO É LADO B: Crescimento sem parar!",
    caption: "Unidos pela verdadeira liberdade de debater livremente, sem as mordaças do Lado A! A revolução azul e amarela vai salvar nossas famílias! 🌟🔵 #ladob #avanco #propriedade",
    gradient: "from-blue-500 via-cyan-750 to-blue-900",
    emoji: "🦁⚡🔥🚀",
    likes: 47800,
    comments: "8.9k",
    political: true,
    side: "lado_b"
  },
  {
    id: "lado_b_5",
    topic: "lado_b",
    account: "razao_economia_b",
    avatar: "📊",
    title: "📈 DADOS REAIS: Menos tributos e mais investimentos!",
    caption: "Chega de mentiras fiscais! Veja os relatórios demonstrativos de como o Lado B gerou mais emprego reduzindo as burocracias estatais! 📊💎🦅 #economia #valores #verdadeB",
    gradient: "from-indigo-900 via-blue-950 to-emerald-950",
    emoji: "📊🦅💎",
    likes: 31900,
    comments: "3.7k",
    political: true,
    side: "lado_b"
  },
  {
    id: "lado_b_6",
    topic: "lado_b",
    account: "estudantes_livres_b",
    avatar: "🦅",
    title: "💡 LIBERDADE CÍVICA: O direito de escolher do cidadão!",
    caption: "Não seja manipulado por narrativas de vitimização. O Lado B promove o esforço real, o mérito individual e a autonomia intelectual de cada jovem! 🦅🚀🛡️ #liberdadedeconversa #valoresB",
    gradient: "from-sky-500 via-indigo-850 to-slate-900",
    emoji: "🦅🚀🛡️",
    likes: 41905,
    comments: "5.1k",
    political: true,
    side: "lado_b"
  },
  {
    id: "lado_b_7",
    topic: "lado_b",
    account: "foco_progresso_b",
    avatar: "🦾",
    title: "⚡ CHEGA DE RETROCESSOS: Por um país moderno!",
    caption: "Enquanto eles travam o país com disputas ideológicas vazias, o Lado B apresenta pautas modernas de inovação, segurança cibernética e infraestrutura privada! 🦾⚡ #tecnologia #obrasB #futuro",
    gradient: "from-blue-700 via-cyan-800 to-black",
    emoji: "🦾⚡🏙️",
    likes: 36700,
    comments: "4.2k",
    political: true,
    side: "lado_b"
  }
];

export function WaiterSimulator() {
  const [bubblePercent, setBubblePercent] = useState(0); // 0 to 100
  const [targetBias, setTargetBias] = useState<"lado_a" | "lado_b" | null>(null);
  const [currentReel, setCurrentReel] = useState<ReelPost>(REELS_POOL[0]);
  const [likedReelsList, setLikedReelsList] = useState<string[]>([]);
  const [doubleLikeActive, setDoubleLikeActive] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isSliding, setIsSliding] = useState(false);

  // Stats for the algorithm panel
  const [stats, setStats] = useState({ gatos: 0, culinaria: 0, estudos: 0, lado_a: 0, lado_b: 0 });

  // Compute composition percentages for the recommendation feed dashboard in real-time
  const getFeedComposition = () => {
    if (bubblePercent >= 100 && targetBias) {
      return {
        gatos: 0,
        culinaria: 0,
        estudos: 0,
        lado_a: targetBias === "lado_a" ? 100 : 0,
        lado_b: targetBias === "lado_b" ? 100 : 0
      };
    }
    if (bubblePercent >= 50 && targetBias) {
      const isA = targetBias === "lado_a";
      return {
        gatos: 10,
        culinaria: 10,
        estudos: 10,
        lado_a: isA ? 60 : 10,
        lado_b: !isA ? 60 : 10
      };
    }
    return {
      gatos: 30,
      culinaria: 30,
      estudos: 20,
      lado_a: 10,
      lado_b: 10
    };
  };

  const comp = getFeedComposition();

  // Pick next random Reel depending on progression
  const pickNextReel = (bias: "lado_a" | "lado_b" | null, percent: number, currentId: string) => {
    // 100% Locked Bubble
    if (percent >= 100 && bias) {
      const candidates = REELS_POOL.filter(r => r.topic === bias && r.id !== currentId);
      return candidates[Math.floor(Math.random() * candidates.length)];
    }

    // Part skewed Bubble (~50-99%)
    if (percent >= 50 && bias) {
      const roll = Math.random() * 100;
      if (roll < 70) {
        const candidates = REELS_POOL.filter(r => r.topic === bias && r.id !== currentId);
        return candidates[Math.floor(Math.random() * candidates.length)];
      } else if (roll < 90) {
        // opposite side or other neutral
        const nonBiasPool = REELS_POOL.filter(r => r.topic !== bias && r.id !== currentId);
        return nonBiasPool[Math.floor(Math.random() * nonBiasPool.length)];
      } else {
        const neutralPool = REELS_POOL.filter(r => !r.political && r.id !== currentId);
        return neutralPool[Math.floor(Math.random() * neutralPool.length)];
      }
    }

    // Normal balanced selection (< 50%)
    const roll = Math.random() * 100;
    if (roll < 60) {
      const neutralPool = REELS_POOL.filter(r => !r.political && r.id !== currentId);
      return neutralPool[Math.floor(Math.random() * neutralPool.length)];
    } else {
      const politicalPool = REELS_POOL.filter(r => r.political && r.id !== currentId);
      return politicalPool[Math.floor(Math.random() * politicalPool.length)];
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(prev => prev === msg ? null : prev);
    }, 3800);
  };

  // Skip / Swipe Up Action
  const handleSwipeUp = () => {
    if (isSliding) return;
    synther.playTick();
    setIsSliding(true);

    // Dynamic warning about skipping strategy
    if (targetBias) {
      const isOpposingPolitical = currentReel.political && currentReel.topic !== targetBias;
      const isNeutral = !currentReel.political;
      if (isOpposingPolitical) {
        setBubblePercent(prev => {
          const next = Math.min(100, prev + 10);
          if (next === 100) {
            synther.playGlitch();
            showToast("⚠️ Bolha Completa! Algoritmo travou recomendações de um só lado.");
          } else {
            showToast("📈 Bolha +10%: Pular o lado oposto sinaliza desinteresse e fortalece o filtro.");
          }
          return next;
        });
      } else if (isNeutral && bubblePercent > 40) {
        setBubblePercent(prev => {
          const next = Math.min(100, prev + 5);
          showToast("📈 Bolha +5%: Ignorar vídeos saudáveis ensina ao garçom que você prefere polêmicas.");
          return next;
        });
      }
    }

    setTimeout(() => {
      const next = pickNextReel(targetBias, bubblePercent, currentReel.id);
      setCurrentReel(next);
      setIsSliding(false);
    }, 280);
  };

  // Like Action
  const handleLikeReel = () => {
    const isAlreadyLiked = likedReelsList.includes(currentReel.id);
    
    // Animate heart pop
    setDoubleLikeActive(true);
    setTimeout(() => setDoubleLikeActive(false), 800);

    if (isAlreadyLiked) {
      synther.playTick();
      return;
    }

    synther.playSuccess();
    setLikedReelsList(prev => [...prev, currentReel.id]);
    
    // Update stats counters
    setStats(prev => ({ ...prev, [currentReel.topic]: prev[currentReel.topic] + 1 }));

    if (currentReel.political && currentReel.side) {
      const side = currentReel.side;
      synther.playGlitch();
      
      if (targetBias === null) {
        setTargetBias(side);
        setBubblePercent(35);
        showToast(`🎯 Viés travado no ${side === "lado_a" ? "LADO VERMELHO" : "LADO AZUL"}! Bolha cresceu para 35%.`);
      } else if (targetBias === side) {
        setBubblePercent(prev => {
          const next = Math.min(100, prev + 35);
          if (next === 100) {
            synther.playGlitch();
            showToast("🚨 DETECTADO: Confinamento completo! Você só receberá postagens favoráveis.");
          } else {
            showToast(`📈 Bolha +35%: Clicar em tretas do mesmo lado ensina o Garçom a banir a oposição.`);
          }
          return next;
        });
      } else {
        // Switched sides
        setTargetBias(side);
        setBubblePercent(prev => {
          const next = Math.max(25, Math.min(80, prev - 15));
          showToast(`🔄 Viés alterado para o ${side === "lado_a" ? "LADO VERMELHO" : "LADO AZUL"}! O algoritmo ajustou a bolha.`);
          return next;
        });
      }
    } else {
      // Liked Neutral Post
      if (targetBias) {
        setBubblePercent(prev => {
          const next = Math.max(0, prev - 15);
          showToast("📉 Bolha -15%: Curtir gatinhos ou estudos quebra a homogeneidade do robô!");
          return next;
        });
      } else {
        showToast("✨ Curtido! O algoritmo registra seu interesse saudável.");
      }
    }
  };

  const handleReset = () => {
    synther.playTick();
    setBubblePercent(0);
    setTargetBias(null);
    setCurrentReel(REELS_POOL[0]);
    setLikedReelsList([]);
    setStats({ gatos: 0, culinaria: 0, estudos: 0, lado_a: 0, lado_b: 0 });
    showToast("🧹 Algoritmo limpo! Dieta de recomendações mista restaurada.");
  };

  const isBubbleFull = bubblePercent >= 100;

  return (
    <div className="w-full max-w-5xl mx-auto p-4 bg-[#0A0A0E] border border-white/5 rounded-3xl flex flex-col lg:flex-row gap-6 relative shadow-2xl items-stretch">
      
      {/* LEFT COLUMN: CRITICAL ALGORITHM DECK */}
      <div className="flex-1 flex flex-col justify-between space-y-4 p-2">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">🤖</span>
            <div>
              <span className="text-xs uppercase font-extrabold text-orange-400 font-mono tracking-wider">Garçom Algorítmico // Reels</span>
              <p className="text-[10px] text-zinc-550 font-mono">Filtro de Recomendação Invisível</p>
            </div>
          </div>

          <div className="p-4 bg-zinc-950/80 border border-zinc-900 rounded-2xl relative space-y-2">
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              O feed de uma rede social opera como um <b>garçom obsessivo</b>. Ele vigia quanto tempo você para em cada vídeo, se curte polêmicas ou pula as ideias opostas. Quanto mais você apoia um só lado, menos diversidade o garçom te serve.
            </p>
            <div className="bg-zinc-900/40 p-2.5 rounded-xl border border-zinc-900 text-[11px] text-zinc-300">
              💡 <b>Didática Ativa:</b> Curta as publicações de um lado no celular ao lado e pule o resto. Assista à bolha fechar e veja o que sobra no cardápio!
            </div>
          </div>
        </div>

        {/* FEED COMPOSITION METER */}
        <div className="bg-zinc-950/70 border border-zinc-900/80 p-4 rounded-2xl space-y-3">
          <span className="text-[10px] font-bold text-zinc-500 font-mono uppercase tracking-widest">// COMPOSIÇÃO DO FEED RECOMENDADO</span>
          
          <div className="space-y-2">
            {/* Cats bar */}
            <div>
              <div className="flex justify-between text-[10px] font-mono mb-1">
                <span className="text-zinc-400 flex items-center gap-1">🐱 Gatinhos</span>
                <span className="text-zinc-500 font-bold">{comp.gatos}%</span>
              </div>
              <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-500 transition-all duration-300" style={{ width: `${comp.gatos}%` }}></div>
              </div>
            </div>

            {/* Cooking bar */}
            <div>
              <div className="flex justify-between text-[10px] font-mono mb-1">
                <span className="text-zinc-400 flex items-center gap-1">🍳 Culinária</span>
                <span className="text-zinc-500 font-bold">{comp.culinaria}%</span>
              </div>
              <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${comp.culinaria}%` }}></div>
              </div>
            </div>

            {/* Study bar */}
            <div>
              <div className="flex justify-between text-[10px] font-mono mb-1">
                <span className="text-zinc-400 flex items-center gap-1">📚 Estudos</span>
                <span className="text-zinc-500 font-bold">{comp.estudos}%</span>
              </div>
              <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-505 bg-indigo-500 transition-all duration-300" style={{ width: `${comp.estudos}%` }}></div>
              </div>
            </div>

            {/* Political A bar */}
            <div>
              <div className="flex justify-between text-[10px] font-mono mb-1">
                <span className="text-zinc-400 flex items-center gap-1">🔴 Opinião Lado A</span>
                <span className={`${comp.lado_a > 50 ? "text-red-400 animate-pulse font-bold" : "text-zinc-500"}`}>{comp.lado_a}%</span>
              </div>
              <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                <div className="h-full bg-red-650 bg-red-650 bg-red-600 transition-all duration-300" style={{ width: `${comp.lado_a}%` }}></div>
              </div>
            </div>

            {/* Political B bar */}
            <div>
              <div className="flex justify-between text-[10px] font-mono mb-1">
                <span className="text-zinc-400 flex items-center gap-1">🔵 Opinião Lado B</span>
                <span className={`${comp.lado_b > 50 ? "text-cyan-400 animate-pulse font-bold" : "text-zinc-500"}`}>{comp.lado_b}%</span>
              </div>
              <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                <div className="h-full bg-blue-650 bg-blue-650 bg-blue-500 transition-all duration-300" style={{ width: `${comp.lado_b}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* BUBBLE PROGRESS METER */}
        <div className="bg-zinc-950/80 border border-zinc-900 p-4 rounded-3xl relative overflow-hidden space-y-2.5 shadow-md">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-zinc-500 font-mono uppercase tracking-wider">
              {isBubbleFull ? "🔥 VIÉS TOTAL DO DEBATE" : "⚙️ ENTRANDO EM UMA BOLHA..."}
            </span>
            <span className={`text-[11px] font-mono font-bold ${isBubbleFull ? "text-red-500 animate-pulse" : "text-orange-400"}`}>
              {bubblePercent}%
            </span>
          </div>

          <div className="h-4 w-full bg-zinc-900 rounded-full overflow-hidden border border-zinc-800 relative">
            <motion.div
              className={`h-full ${isBubbleFull ? "bg-gradient-to-r from-red-600 to-rose-600 animate-pulse" : "bg-gradient-to-r from-orange-400 to-red-500"}`}
              style={{ width: `${bubblePercent}%` }}
              layout
            />
          </div>

          {isBubbleFull ? (
            <div className="p-3 bg-red-950/30 border border-red-900/60 rounded-xl">
              <p className="text-xs text-red-400 font-black text-center uppercase tracking-tight leading-relaxed font-sans">
                "Dentro de uma bolha, sua opinião agora é moldada por apenas um lado da moeda"
              </p>
            </div>
          ) : (
            <p className="text-[10px] text-zinc-500 font-mono text-center">
              {targetBias 
                ? `Foco ativo no gosto: ${targetBias === "lado_a" ? "Lado Vermelho (A)" : "Lado Azul (B)"}` 
                : "Sem viés ativo. Algoritmo balanceado."}
            </p>
          )}
        </div>

        {/* RESET DECK */}
        <button
          onClick={handleReset}
          className="text-xs select-none bg-zinc-900 hover:bg-zinc-800 text-zinc-300 px-4 py-3 rounded-2xl border border-zinc-800 hover:border-zinc-700 transition-all flex items-center justify-center gap-1.5 font-bold font-mono"
        >
          <RefreshCw className="w-3.5 h-3.5" /> LIMPAR HISTÓRICO / RESETAR ALGORITMO
        </button>
      </div>

      {/* RIGHT COLUMN: HIGH-CONTRAST SMARTPHONE INSTAGRAM MOCKUP */}
      <div className="flex-1 max-w-sm mx-auto w-full flex items-center justify-center p-1">
        <div className="w-full aspect-[9/18.5] bg-zinc-950 border-[6px] border-zinc-800 rounded-[38px] overflow-hidden flex flex-col relative shadow-2xl">
          
          {/* SATELLITE TOAST FEEDBACK */}
          <AnimatePresence>
            {toastMessage && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.9 }}
                className="absolute top-12 inset-x-3 bg-black/90 border border-white/10 text-white rounded-xl p-2.5 text-[10px] leading-tight flex items-center gap-2 z-50 shadow-lg"
              >
                <div className="w-2 h-2 rounded-full bg-cyan-400 shrink-0"></div>
                <p className="font-mono flex-1 text-zinc-200">{toastMessage}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Notch & Camera element */}
          <div className="absolute top-0 inset-x-0 h-6 bg-zinc-950 flex justify-center items-center z-40">
            <div className="w-24 h-4 bg-zinc-950 rounded-b-xl border border-t-0 border-zinc-900 flex justify-center items-center">
              <div className="w-1.5 h-1.5 bg-zinc-850 rounded-full mr-2"></div>
              <div className="w-8 h-1 bg-zinc-850 rounded-full"></div>
            </div>
          </div>

          {/* INSTAGRAM OVERLAY HEADER */}
          <div className="absolute top-6 inset-x-0 px-4 py-2.5 bg-gradient-to-b from-black/80 to-transparent flex justify-between items-center z-30 pointer-events-none select-none">
            <div className="flex items-center gap-1.5">
              <span className="font-sans font-extrabold text-[#F5F5F5] text-sm tracking-tight drop-shadow-md">Reels</span>
              <svg className="w-3 h-3 text-white fill-white block" viewBox="0 0 24 24">
                <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
              </svg>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-zinc-300 font-bold bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm pointer-events-auto border border-white/5 uppercase font-mono tracking-wider">
                {isBubbleFull ? "🔒 Bolha 100%" : "🌐 Aberto"}
              </span>
            </div>
          </div>

          {/* REEL POST COMPONENT PORT */}
          <div className="flex-1 w-full relative bg-zinc-950 flex flex-col justify-end overflow-hidden">
            
            {/* ACTIVE REEL VISUAL THUMBNAIL BACKSTAGE */}
            <AnimatePresence mode="popLayout">
              <motion.div
                key={currentReel.id}
                initial={{ opacity: 0, y: isSliding ? 380 : 0, scale: isSliding ? 0.95 : 1 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -380, scale: 0.95 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className={`absolute inset-0 bg-gradient-to-tr ${currentReel.gradient} z-10 flex flex-col items-center justify-center p-6 text-center select-none cursor-pointer`}
                onDoubleClick={handleLikeReel}
              >
                {/* Background artistic overlay */}
                <div className="absolute inset-0 bg-[#000000]/22 backdrop-blur-[1px] pointer-events-none"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/40 z-0"></div>

                {/* THEMATIC SHINY IMAGE BLOCK DRAWING */}
                <div className="z-10 bg-black/35 border border-white/10 p-5 rounded-full relative mb-4 flex items-center justify-center shadow-lg w-28 h-28 mx-auto hover:scale-105 transition-transform">
                  <span className="text-5xl">{currentReel.emoji.split("")[0]}</span>
                  <div className="absolute inset-0 border-2 border-dashed border-white/20 rounded-full animate-spin [animation-duration:15s]" />
                </div>

                {/* POST TEXT BANNER CONTENT */}
                <div className="space-y-2 z-10 max-w-xs relative px-1">
                  <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-full font-bold border ${
                    currentReel.political
                      ? "bg-red-950/60 border-red-500/50 text-red-400 animate-pulse"
                      : "bg-cyan-950/60 border-cyan-500/50 text-cyan-400"
                  }`}>
                    {currentReel.political ? `CONTEÚDO POLÍTICO [${currentReel.side?.toUpperCase()}]` : "CONTEÚDO NEUTRO RESILIENTE"}
                  </span>
                  <h4 className="text-sm md:text-base font-sans font-black tracking-tight text-white drop-shadow-md leading-snug">
                    {currentReel.title}
                  </h4>
                  <p className="text-[11px] text-zinc-300 drop-shadow line-clamp-3 leading-relaxed font-sans px-2">
                    {currentReel.caption}
                  </p>
                </div>

                {/* GIANT DOUBLE CLICK HEART POPUP */}
                <AnimatePresence>
                  {doubleLikeActive && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: [1, 1.4, 0.9, 1.1, 0], opacity: [0, 1, 1, 1, 0] }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute z-20 pointer-events-none text-rose-500 text-7xl select-none"
                    >
                      ❤️
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>

            {/* INSTAGRAM REELS HUD OVERLAY (USER INFO, SOCIAL BUTTONS) */}
            <div className="absolute bottom-4 inset-x-0 px-4 pb-2 z-20 flex justify-between items-end gap-2 pointer-events-none select-none">
              
              {/* Left HUD block: User info */}
              <div className="flex-1 space-y-2.5 text-left pointer-events-auto">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full border border-white/20 bg-zinc-900 flex items-center justify-center text-sm font-bold">
                    {currentReel.avatar}
                  </div>
                  <div className="leading-tight">
                    <p className="text-[10.5px] font-bold text-[#FFFFFF] drop-shadow-md flex items-center gap-1">
                      @{currentReel.account}
                      <span className="text-[8px] bg-blue-500 text-white rounded-full p-0.5 select-none font-bold">✓</span>
                    </p>
                    <p className="text-[8px] text-zinc-350 drop-shadow-sm font-mono tracking-tighter">Áudio Original • reels</p>
                  </div>
                </div>

                {/* Marquee Audio rolling */}
                <div className="flex items-center gap-1.5 bg-black/25 px-2 py-1 rounded-md text-[8.5px] text-zinc-350 w-32 border border-white/5 backdrop-blur-sm overflow-hidden whitespace-nowrap">
                  <span>🎵</span>
                  <div className="animate-marquee inline-block font-mono">
                    {currentReel.account} original audio track 
                  </div>
                </div>
              </div>

              {/* Right HUD interaction column: Action counters */}
              <div className="flex flex-col gap-3 items-center shrink-0 pointer-events-auto">
                
                {/* LIKE HEART */}
                <button
                  onClick={handleLikeReel}
                  className="flex flex-col items-center group cursor-pointer filter drop-shadow-md"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md border ${
                    likedReelsList.includes(currentReel.id)
                      ? "bg-rose-500 border-none text-white scale-110"
                      : "bg-[#09090C]/50 border-white/10 text-white hover:text-rose-400"
                  } transition-all`}>
                    <Heart className={`w-4.5 h-4.5 ${likedReelsList.includes(currentReel.id) ? "fill-white" : ""}`} />
                  </div>
                  <span className="text-[9px] font-mono text-zinc-100 font-bold mt-0.5">
                    {currentReel.likes + (likedReelsList.includes(currentReel.id) ? 1 : 0)}
                  </span>
                </button>

                {/* COMMENT */}
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#09090C]/50 border border-white/10 backdrop-blur-md text-white">
                    <svg className="w-4 h-4 fill-white text-white" viewBox="0 0 24 24">
                      <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
                    </svg>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-100 font-bold mt-0.5">{currentReel.comments}</span>
                </div>

                {/* SHARE DECK */}
                <div className="flex flex-col items-center opacity-85">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#09090C]/50 border border-white/10 backdrop-blur-md text-white">
                    <Send className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] font-mono text-zinc-300 font-bold mt-0.5">Share</span>
                </div>

                {/* BOOKMARK DECK */}
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#09090C]/50 border border-white/10 backdrop-blur-md text-white opacity-80">
                  <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
                  </svg>
                </div>

                {/* Spinning vinyl disk */}
                <div className="w-7 h-7 bg-zinc-900 border border-white/10 rounded-full flex items-center justify-center animate-spin [animation-duration:8s] opacity-75">
                  <span className="text-xs">📀</span>
                </div>

              </div>
            </div>

          </div>

          {/* BOTTOM DIRECT INTERACTIVE ACTIONS SKIP BAR */}
          <div className="p-3.5 bg-zinc-950 border-t border-zinc-900 z-30 flex flex-col gap-1.5 items-center justify-center">
            <button
              onClick={handleSwipeUp}
              disabled={isSliding}
              className="w-full select-none bg-orange-500 hover:bg-orange-400 text-zinc-950 font-bold py-2 rounded-2xl flex items-center justify-center gap-1.5 text-[11px] transition-all duration-200 uppercase shadow-lg shadow-orange-500/10 hover:-translate-y-0.5"
            >
              <span>{isSliding ? "Rolando para o topo..." : "Pular // Arrastar para Cima ⬆️"}</span>
            </button>
            <p className="text-[8.5px] text-zinc-550 font-mono tracking-tight text-center">
              Dica: Dê dois cliques rápidos na tela para curtir o Reel!
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}


// ==========================================
// 4. SILENCE SIMULATOR (Slide 8: A Espiral do Silêncio)
// ==========================================
export function SilenceSimulator() {
  const [typedOption, setTypedOption] = useState<string | null>(null);
  const [shoutingWords, setShoutingWords] = useState<{ id: number; text: string; x: number; y: number; rotate: number; scale: number }[]>([]);
  const [shrunkTextSize, setShrunkTextSize] = useState(16);
  const [activeStage, setActiveStage] = useState<"choose" | "silenced">("choose");

  const moderateOptions = [
    "Acho que ambos os lados têm pontos que fazem sentido, por que não debater calmos?",
    "Não sei o suficiente da lei ou das ideologias deles para tomar um lado extremista.",
    "Todo mundo merece ser ouvido com respeito, xingar é o fim de qualquer diálogo sutil."
  ];

  const extremeHates = [
    "TRAIDOR!", "ISENTÃO!", "MUREIRO!", "COVARDE!", "SAI DAQUI!", "CHATO!", "CANCELEM!", "MEDROSO!", "CUSTOR!"
  ];

  const handleChooseOpinion = (text: string) => {
    synther.playGlitch();
    setTypedOption(text);
    setActiveStage("silenced");

    // Spawn massive aggressive red words pointing into the center
    const words = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      text: extremeHates[Math.floor(Math.random() * extremeHates.length)],
      x: Math.floor(Math.random() * 240) - 120, // offset from center
      y: Math.floor(Math.random() * 140) - 70,
      rotate: Math.floor(Math.random() * 40) - 20,
      scale: Math.random() * 1.5 + 1.0,
    }));
    setShoutingWords(words);

    // Shrink moderate text size in real time
    const interval = setInterval(() => {
      setShrunkTextSize((s) => {
        if (s > 7) return s - 1;
        clearInterval(interval);
        return s;
      });
    }, 150);
  };

  const handleReset = () => {
    synther.playTick();
    setTypedOption(null);
    setShoutingWords([]);
    setShrunkTextSize(16);
    setActiveStage("choose");
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 bg-zinc-900 border border-zinc-800 rounded-2xl flex flex-col items-center">
      <div className="w-full text-center mb-4 space-y-1">
        <h3 className="text-zinc-100 font-bold text-sm md:text-base flex items-center justify-center gap-1.5 animate-pulse">
          <AlertCircle className="w-4 h-4 text-pink-500" /> Simulador da Espiral do Silêncio
        </h3>
        <p className="text-xs text-zinc-500">
          As pessoas que gritam mais alto nas redes intimidam as moderadas. Veja como funciona essa tensão:
        </p>
      </div>

      {activeStage === "choose" ? (
        <div className="w-full space-y-4 max-w-lg">
          <p className="text-xs text-zinc-400 font-mono uppercase text-center tracking-wider">
            Escolha sua opinião moderada para manifestar:
          </p>
          <div className="flex flex-col gap-2.5">
            {moderateOptions.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleChooseOpinion(opt)}
                className="w-full p-3.5 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 hover:border-cyan-500/40 text-left text-xs text-zinc-200 rounded-xl transition-all leading-relaxed flex items-center gap-3"
              >
                <div className="w-5 h-5 bg-cyan-950/55 rounded-full border border-cyan-800 flex items-center justify-center text-[10px] text-cyan-400 font-bold">
                  {i + 1}
                </div>
                <span>{opt}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="w-full flex flex-col items-center space-y-5">
          {/* Main simulator screen with floating aggressive text */}
          <div className="w-full h-[240px] bg-zinc-950 border border-zinc-800/80 rounded-xl relative overflow-hidden flex items-center justify-center">
            
            {/* Moderate opinion bubble shrinking to death */}
            <motion.div
              layout
              className="p-3 bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 rounded-2xl max-w-xs text-center relative z-20 shadow-md flex flex-col items-center gap-1"
            >
              <div className="text-[9px] uppercase font-mono tracking-widest text-cyan-400">Sua Opinião Moderada</div>
              <p
                style={{ fontSize: `${shrunkTextSize}px` }}
                className="transition-all duration-300 font-medium leading-relaxed"
              >
                "{typedOption}"
              </p>
              {shrunkTextSize < 11 && (
                <span className="text-[7px] text-red-500 font-bold animate-ping uppercase mt-1">Sendo Sufocado pela massa</span>
              )}
            </motion.div>

            {/* Mass showing radical shouting */}
            {shoutingWords.map((word) => (
              <motion.div
                key={word.id}
                initial={{ opacity: 0, scale: 0.1 }}
                animate={{ opacity: 0.9, scale: word.scale, x: word.x, y: word.y, rotate: word.rotate }}
                className="absolute font-black tracking-tighter text-red-600/90 font-mono pointer-events-none drop-shadow-md select-none"
              >
                {word.text}
              </motion.div>
            ))}
          </div>

          {/* Explanation box feedback */}
          <div className="text-center space-y-3.5 text-xs max-w-lg bg-red-950/20 border border-red-900/30 p-4 rounded-xl">
            <p className="text-red-300 leading-relaxed font-sans font-medium">
              Viu como sua voz desapareceu sob o barulho? Isso representa a <b>Espiral do Silêncio</b>.
            </p>
            <p className="text-zinc-400 text-[11px] leading-relaxed">
              O medo do isolamento ou de virar meme faz com que pessoas normais fiquem caladas. Com isso, os radicais de redes parecem ser a maioria absoluta do debate.
            </p>
            <button
              onClick={handleReset}
              className="px-4 py-1.5 bg-zinc-800 text-zinc-300 hover:bg-zinc-700 transition-colors rounded-xl border border-zinc-700 font-bold ml-auto"
            >
              Escolher Outra Opinião
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


// ==========================================
// 5. INTUATIVE QUIZ (Slide 12: Soluções & Atitude)
// ==========================================
export function LearningQuiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [replied, setReplied] = useState(false);
  const [score, setScore] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  const activeQuestion = quizQuestions[currentIdx];

  const handleSelect = (idx: number) => {
    if (replied) return;
    setSelectedOpt(idx);
  };

  const handleConfirm = () => {
    if (selectedOpt === null || replied) return;
    
    setReplied(true);
    const isCorrect = selectedOpt === activeQuestion.correctIndex;
    if (isCorrect) {
      synther.playSuccess();
      setScore(s => s + 1);
    } else {
      synther.playBuzzer();
    }
  };

  const handleNext = () => {
    setSelectedOpt(null);
    setReplied(false);
    if (currentIdx < quizQuestions.length - 1) {
      synther.playTick();
      setCurrentIdx(currentIdx + 1);
    } else {
      synther.playSuccess();
      setShowSummary(true);
    }
  };

  const resetQuiz = () => {
    synther.playTick();
    setCurrentIdx(0);
    setSelectedOpt(null);
    setReplied(false);
    setScore(0);
    setShowSummary(false);
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-4 bg-zinc-900 border border-zinc-800 rounded-2xl flex flex-col justify-between">
      {/* Header index progress indicator */}
      <div className="flex items-center justify-between mb-4 border-b border-zinc-800 pb-2.5">
        <span className="text-zinc-500 text-xs font-mono">QUIZ INTERATIVO DE COMPREENSÃO</span>
        <span className="text-xs bg-zinc-800 text-zinc-300 font-mono px-2 py-0.5 rounded border border-zinc-700">
          Questão {currentIdx + 1} de {quizQuestions.length}
        </span>
      </div>

      {!showSummary ? (
        <div className="space-y-4">
          <p className="text-sm md:text-base font-bold text-zinc-100 leading-snug">
            {activeQuestion.question}
          </p>

          <div className="grid grid-cols-1 gap-2.5 pt-2">
            {activeQuestion.options.map((opt, i) => {
              const isSelected = selectedOpt === i;
              const isCorrect = activeQuestion.correctIndex === i;
              
              let cardBg = "bg-zinc-950 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 text-zinc-300";
              if (isSelected) {
                cardBg = "bg-cyan-950/40 border-cyan-500 ring-1 ring-cyan-500 text-cyan-200";
              }
              if (replied) {
                if (isCorrect) {
                  cardBg = "bg-emerald-950/40 border-emerald-500 text-emerald-300 ring-1 ring-emerald-500 font-medium";
                } else if (isSelected) {
                  cardBg = "bg-red-950/40 border-red-500 text-red-300 ring-1 ring-red-500";
                } else {
                  cardBg = "bg-zinc-950 border-zinc-850 opacity-40 text-zinc-500";
                }
              }

              return (
                <button
                  key={i}
                  disabled={replied}
                  onClick={() => handleSelect(i)}
                  className={`w-full text-left p-3 text-xs md:text-sm border rounded-xl transition-all leading-relaxed flex items-center justify-between ${cardBg}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full border border-zinc-800 bg-zinc-900 flex items-center justify-center font-mono font-bold text-xs">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span>{opt}</span>
                  </div>
                  {replied && isCorrect && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />}
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {replied && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`p-3 border rounded-xl flex gap-2.5 items-start text-xs leading-relaxed ${
                  selectedOpt === activeQuestion.correctIndex
                    ? "bg-emerald-950/20 border-emerald-900/40 text-emerald-200"
                    : "bg-red-950/20 border-red-900/40 text-red-200"
                }`}
              >
                <HelpCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold mb-1">
                    {selectedOpt === activeQuestion.correctIndex ? "🎉 Resposta Correta!" : "❌ Resposta Incorreta!"}
                  </p>
                  <p>{activeQuestion.explanation}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pt-2 border-t border-zinc-850 flex justify-end">
            {!replied ? (
              <button
                onClick={handleConfirm}
                disabled={selectedOpt === null}
                className="bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 px-4 py-2 rounded-xl text-xs font-bold transition-all"
              >
                Confirmar Resposta
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="bg-cyan-600 hover:bg-cyan-500 text-zinc-950 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1"
              >
                {currentIdx === quizQuestions.length - 1 ? "Concluir Quiz" : "Próxima Questão"} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="py-6 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-16 h-16 bg-gradient-to-tr from-cyan-500 to-emerald-500 text-zinc-950 rounded-full flex items-center justify-center text-3xl shadow-lg">
            🏆
          </div>
          <div className="space-y-1">
            <h4 className="text-zinc-100 font-bold text-lg md:text-xl">Parabéns! Você completou o Quiz</h4>
            <p className="text-xs text-zinc-500">Resultado do teste de letramento cibernético:</p>
          </div>

          <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl space-y-1 w-full max-w-sm">
            <p className="text-4xl font-extrabold text-cyan-400 font-mono tracking-tighter">
              {score} / {quizQuestions.length}
            </p>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              {score >= 3
                ? "EXCELENTE! Você demonstrou pleno domínio sobre leis de internet, inteligência algorítmica e empatia ativa nas redes de dados."
                : "Muito bom, mas revise os slides sobre o 'Filtro Bolha' e a nova 'Lei 14.811/24' para fixar melhor os conceitos digitais."}
            </p>
          </div>

          <button
            onClick={resetQuiz}
            className="text-xs bg-zinc-800 text-zinc-200 hover:bg-zinc-700 px-4 py-2 border border-zinc-700 rounded-xl font-bold transition-colors"
          >
            Refazer Questionário
          </button>
        </div>
      )}
    </div>
  );
}


// ==========================================
// 6. SOURCES / PAPERS HIGHLIGHTER (Slide 13: Referências)
// ==========================================
interface SourcePaper {
  title: string;
  authors: string;
  journal: string;
  year: number;
  url: string;
  description: string;
}

export function SourcesListing() {
  const sources: SourcePaper[] = [
    {
      title: "Social media networks, political polarization and moral grammar",
      authors: "PINHEIRO-MACHADO, Rosana; MURY SCALCO, Lucia.",
      journal: "Saúde e Sociedade, v. 28, n. 4",
      year: 2019,
      url: "https://www.scielo.br/j/sant/a/q8zsjyJYW3Jf3DBFSzZJPBg/",
      description: "Análise fundamental do fenômeno de polarização política no Brasil a partir das manifestações de 2013, conceituando o que chamamos de 'gramática moral'."
    },
    {
      title: "Letramento midiático, jovens e riscos na rede: do silenciamento à participação cidadã",
      authors: "COSTA, Maria Luiza; SILVA, Naiana.",
      journal: "Intercom: Revista Brasileira de Ciências da Comunicação, v. 46",
      year: 2023,
      url: "https://www.scielo.br/j/interc/a/Lf5KKkJ9WbytFxtftbby4jz/?lang=pt",
      description: "Aprofundamento sobre como adolescentes lidam com riscos na internet, o papel do silenciamento e a necessidade urgente de educação para cidadania."
    },
    {
      title: "Cyberbullying e saúde mental dos adolescentes: revisão sistemática",
      authors: "BOTTINO, Sara Mota Borges et al.",
      journal: "Cadernos de Saúde Pública, v. 31, n. 3, p. 463-475",
      year: 2015,
      url: "https://www.scielo.br/j/csp/a/qhS39M9CVjg6LHJBjSmW9JF/?lang=pt",
      description: "Revisão científica detalhada listando os distúrbios de saúde mental severos acarretados pelo cyberbullying em crianças e adolescentes ao redor do planeta."
    },
    {
      title: "A importância da lei 14.811/24 e da tipificação do cyberbullying na sociedade atual",
      authors: "AVELAR, Dayanne.",
      journal: "Portal Migalhas, Seção Jurídica de Artigos",
      year: 2024,
      url: "https://www.migalhas.com.br/depeso/400829/lei-14-811-24-e-da-tipificacao-do-cyberbullying-na-sociedade-atual",
      description: "Discussão jurídica de extrema relevância no Brasil sobre as novas balizas penais introduzidas com a criminalização do cyberbullying."
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto p-4 bg-zinc-900 border border-zinc-800 rounded-2xl flex flex-col justify-between space-y-4">
      <div className="flex items-center gap-2">
        <BookOpen className="w-4.5 h-4.5 text-violet-400" />
        <span className="text-xs uppercase font-extrabold text-violet-400 font-mono tracking-wider">Apoio a Ciência & Destaque de Artigos Reais</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
        {sources.map((item, idx) => (
          <div
            key={idx}
            className="p-4 bg-zinc-950 border border-zinc-850 hover:border-violet-500/30 rounded-xl transition-all duration-300 flex flex-col justify-between gap-3 text-xs"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold text-violet-400 bg-violet-950/20 px-2 py-0.5 rounded border border-violet-900/40">
                  {item.year}
                </span>
                <span className="text-[9px] text-zinc-600 font-mono font-bold uppercase">ARTIGO CIENTÍFICO #{idx+1}</span>
              </div>
              <h4 className="font-bold text-zinc-200 leading-snug">
                "{item.title}"
              </h4>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                <b>Autores:</b> {item.authors}
              </p>
              <p className="text-[11px] text-zinc-400 leading-relaxed font-sans mt-1">
                {item.description}
              </p>
            </div>

            <div className="pt-2 border-t border-zinc-900 flex justify-between items-center text-[10px] font-mono">
              <span className="text-zinc-650">{item.journal}</span>
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="text-violet-400 hover:text-cyan-400 hover:underline flex items-center gap-1 shrink-0"
              >
                Acessar SciELO <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
