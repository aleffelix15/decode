import { useEffect, useRef, useState } from "react";
import { CheckCircle2, CircleAlert, CircleMinus, XCircle } from "lucide-react";
import { C, rgba } from "../theme";
import { ScreenHeader, ChapterSubtitle, ProgressBar, Panel, PrimaryButton } from "../components/ui";
import { useTypedMessages } from "../hooks/useTypedMessages";
import { ChatShell } from "./ChatShell";

const FEEDBACK = {
  acertou: { label: "Boa escolha", icon: CheckCircle2, color: C.green },
  faltou: { label: "Também ajudaria", icon: CircleAlert, color: C.amber },
  errou: { label: "Melhor evitar", icon: XCircle, color: C.red },
  evitou: { label: "Você fez bem em não marcar", icon: CircleMinus, color: C.sub },
};
const feedbackFor = (good, marked) => FEEDBACK[good ? (marked ? "acertou" : "faltou") : marked ? "errou" : "evitou"];

/* Capítulo 5 dos dois casos: marcar atitudes, ler o porquê de cada uma
   e só então ver o resultado. */
export function DecisionChapter({ chapter, onDone, onExit, name, initial }) {
  const { visible, typing, skip } = useTypedMessages(chapter.messages, chapter.key);
  const allShown = visible >= chapter.messages.length;
  const [checked, setChecked] = useState({});
  const [confirmed, setConfirmed] = useState(false);
  const { checklist } = chapter;
  const whyTitle = useRef(null);

  /* O botão de confirmar fica no fim da lista: leva a leitura de volta ao começo. */
  useEffect(() => {
    if (!confirmed) return;
    whyTitle.current.focus({ preventScroll: true });
    whyTitle.current.scrollIntoView?.({ block: "start" });
  }, [confirmed]);

  const finish = () => {
    const marked = checklist.filter((_, i) => checked[i]);
    onDone({
      good: marked.filter((m) => m.good).length,
      bad: marked.filter((m) => !m.good).length,
      rushed: marked.filter((m) => m.rushed).length,
      totalGood: checklist.filter((m) => m.good).length,
      ids: marked.map((m) => m.id).filter(Boolean),
    });
  };

  const progress = <ProgressBar value={confirmed ? 5 : 4} max={5} />;

  return (
    <div>
      <ScreenHeader title={`Capítulo ${chapter.n}/5`} onBack={onExit} right={<div className="w-24">{progress}</div>} />
      <ChapterSubtitle>{chapter.title}</ChapterSubtitle>
      <div className="sm:hidden mb-4">{progress}</div>
      <ChatShell transition={null} messages={chapter.messages} visibleMsgs={visible} typing={typing} onSkip={skip} name={name} initial={initial}>
        {allShown && !confirmed && (
          <Panel className="p-4 w-full max-w-xl">
            <p className="font-bold text-sm mb-1 leading-snug" style={{ color: C.text }}>{chapter.question}</p>
            <p className="text-sm mb-3" style={{ color: C.sub }}>Marque todas as atitudes que você considera adequadas.</p>
            <div className="flex flex-col gap-2 mb-4">
              {checklist.map((item, i) => (
                <label key={item.text} className="flex items-center gap-3 px-4 py-3 rounded-lg border text-sm font-medium cursor-pointer break-words" style={{ borderColor: checked[i] ? C.lilacBright : C.line, background: C.panel2, color: C.text }}>
                  <input type="checkbox" checked={!!checked[i]} onChange={() => setChecked((c) => ({ ...c, [i]: !c[i] }))} className="w-5 h-5 shrink-0 focus:outline-none focus-visible:ring-2" style={{ accentColor: C.lilac }} />
                  <span className="flex-1 min-w-0">{item.text}</span>
                </label>
              ))}
            </div>
            <PrimaryButton onClick={() => setConfirmed(true)} className="w-full">CONFIRMAR DECISÃO</PrimaryButton>
          </Panel>
        )}
        {confirmed && (
          <Panel className="p-4 w-full max-w-xl">
            <h2 ref={whyTitle} tabIndex={-1} className="font-bold text-base mb-3 leading-snug scroll-mt-20 focus:outline-none" style={{ color: C.text }}>Por que cada atitude ajuda ou atrapalha</h2>
            <ul className="flex flex-col gap-2 mb-4">
              {checklist.map((item, i) => {
                const f = feedbackFor(item.good, !!checked[i]);
                return (
                  <li key={item.text} className="p-3 rounded-lg border" style={{ background: C.panel2, borderColor: rgba(f.color, 0.4) }}>
                    <p className="text-xs font-bold flex items-center gap-1.5 mb-1" style={{ color: f.color }}>
                      <f.icon size={14} className="shrink-0" aria-hidden="true" /> {f.label}
                    </p>
                    <p className="text-sm font-semibold" style={{ color: C.text }}>{item.text}</p>
                    <p className="text-sm mt-1 leading-relaxed" style={{ color: C.sub }}>{item.why}</p>
                  </li>
                );
              })}
            </ul>
            <PrimaryButton onClick={finish} className="w-full">VER RESULTADO</PrimaryButton>
          </Panel>
        )}
      </ChatShell>
    </div>
  );
}
