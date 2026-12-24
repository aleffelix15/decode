import { CheckCircle2, FileWarning, Lock, BarChart3, Smartphone, Zap, Clock, Crosshair, Star } from "lucide-react";
import { C, rgba } from "../theme";
import { Panel, ProgressBar, GhostButton, PrimaryButton, ModuleTile } from "../components/ui";
import { HelpChannels } from "../components/HelpChannels";
import { REPORT_CONCEPTS } from "../data";
import { determineEnding } from "./ending";

export function ResultScreen({ detected, onModule, onDashboard, onReplay, concepts = REPORT_CONCEPTS, title = "# SEU DECODE", metrics }) {
  const isB = concepts !== REPORT_CONCEPTS;
  const ending = determineEnding(metrics);
  const color = C[ending.color];

  return (
    <div className="max-w-2xl w-full">
      <div className="text-center mb-6 sm:mb-8 animate-fade-in" style={{ animationDelay: "50ms", animationFillMode: "both" }}>
        <h1 className="text-sm font-bold tracking-widest mb-2" style={{ color: C.lilacBright }}>{title}</h1>
        <p className="text-sm" style={{ color: C.sub }}>Durante a história, você identificou:</p>
      </div>

      <Panel className="p-4 sm:p-5 mb-5 sm:mb-6 animate-slide-up" style={{ animationDelay: "150ms", animationFillMode: "both" }}>
        <div className="grid sm:grid-cols-2 gap-2.5 sm:gap-3">
          {concepts.map((c) => {
            const on = detected.has(c.id);
            return (
              <div key={c.id} className="flex items-center gap-2 text-sm break-words" style={{ color: on ? C.text : C.sub }}>
                {on ? <CheckCircle2 size={16} style={{ color: C.green }} className="shrink-0" aria-hidden="true" /> : <span className="w-4 h-4 shrink-0" />}
                <span className="flex-1 min-w-0">
                  {c.label}
                  {!on && <span className="block text-xs">você pode aprender mais sobre isso</span>}
                </span>
              </div>
            );
          })}
        </div>
      </Panel>

      <Panel className="p-4 sm:p-5 mb-5 sm:mb-6 text-center animate-slide-up" style={{ borderColor: rgba(color, 0.4), animationDelay: "300ms", animationFillMode: "both" }}>
        <p className="text-xs font-bold tracking-widest mb-1" style={{ color: C.sub }}>
          {ending.secret ? "★ FINAL SECRETO" : `FINAL ${ending.n} DE 9`}
        </p>
        <p className="text-sm font-bold tracking-widest mb-2" style={{ color }}>{ending.title}</p>
        <p className="text-sm leading-relaxed" style={{ color: C.text }}>{ending.text}</p>
        {ending.secret && (
          <div className="flex items-center justify-center gap-2 mt-3">
            <Star size={14} style={{ color: C.amber, fill: C.amber }} aria-hidden="true" />
            <span className="text-xs font-bold tracking-widest" style={{ color: C.amber }}>CONQUISTA DESBLOQUEADA</span>
            <Star size={14} style={{ color: C.amber, fill: C.amber }} aria-hidden="true" />
          </div>
        )}
      </Panel>

      <Panel className="p-4 sm:p-5 mb-6 sm:mb-8">
        <h2 className="font-bold text-base mb-1" style={{ color: C.text }}>Isso aconteceu com você ou com alguém próximo?</h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: C.sub }}>
          A história acaba aqui, mas a ajuda é de verdade. Você pode ligar mesmo que só queira tirar uma dúvida.
        </p>
        <HelpChannels />
      </Panel>

      <div className="text-center mb-6 sm:mb-8 animate-fade-in" style={{ animationDelay: "450ms", animationFillMode: "both" }}>
        <p className="text-sm leading-relaxed" style={{ color: C.text }}>
          {isB
            ? '"Você não precisava salvar Camila.\nVocê precisava estar ao lado dela e guardar as provas."'
            : '"Você não precisava salvar Sofia.\nVocê precisava estar ao lado dela."'}
        </p>
        <p className="text-xs mt-3" style={{ color: C.sub }}>A prevenção começa quando conseguimos reconhecer os sinais.</p>
        <p className="mt-4 sm:mt-5 font-black tracking-tight text-lg sm:text-xl" style={{ color: C.text, fontFamily: "'IBM Plex Mono', monospace" }}># SISTEMA DECODED</p>
        <div className="max-w-xs mx-auto mt-2"><ProgressBar value={100} max={100} color={C.green} label="História concluída" /></div>
      </div>

      <p className="text-xs font-bold tracking-widest mb-3 text-center animate-fade-in" style={{ color: C.sub, animationDelay: "600ms", animationFillMode: "both" }}>QUER CONTINUAR DECODIFICANDO?</p>
      <div className="grid sm:grid-cols-2 gap-3 mb-6 sm:mb-8 animate-slide-up" style={{ animationDelay: "650ms", animationFillMode: "both" }}>
        <ModuleTile icon={Smartphone} title="Arquivos Recuperados" desc="Analise conversas fictícias, trecho por trecho" onClick={() => onModule("recovered")} />
        <ModuleTile icon={Zap} title="Triagem Rápida" desc="Treine o olhar: ok, alerta ou contexto?" onClick={() => onModule("triagem")} />
        <ModuleTile icon={Clock} title="Linha do Tempo" desc="Ordene os eventos do pós-término" onClick={() => onModule("timeline")} />
        <ModuleTile icon={Crosshair} title="O Algoritmo" desc="Quando o feed vira tóxico" onClick={() => onModule("algorithm")} />
        <ModuleTile icon={FileWarning} title="Arquivos Ocultos" desc="Frases do cotidiano decodificadas" onClick={() => onModule("hiddenfiles")} />
        <ModuleTile icon={Lock} title="Firewall" desc="Leis de proteção e seus direitos" onClick={() => onModule("firewall")} />
        <ModuleTile icon={BarChart3} title="DataLab" desc="Os dados por trás do problema" onClick={() => onModule("datalab")} />
      </div>
      <div className="flex flex-col sm:flex-row justify-center gap-2.5 sm:gap-3 animate-fade-in" style={{ animationDelay: "800ms", animationFillMode: "both" }}>
        <GhostButton onClick={onReplay}>JOGAR DE NOVO</GhostButton>
        <GhostButton onClick={onDashboard}>VOLTAR AO SISTEMA</GhostButton>
        <PrimaryButton onClick={() => onModule("shield")}>VER ESCUDO</PrimaryButton>
      </div>
    </div>
  );
}
