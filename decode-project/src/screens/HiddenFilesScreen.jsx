import { useState } from "react";
import { FileWarning } from "lucide-react";
import { C, rgba } from "../theme";
import { ScreenHeader } from "../components/ui";
import { HIDDEN_FILES } from "../data";

export function HiddenFilesScreen({ onBack }) {
  const [open, setOpen] = useState({});

  return (
    <div>
      <ScreenHeader title="Arquivos Ocultos" onBack={onBack} />
      <p className="text-sm mb-4 leading-relaxed" style={{ color: C.sub }}>
        Toque em cada arquivo para decodificar o tipo de violência.
      </p>
      <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
        {HIDDEN_FILES.map((f, i) => (
          <button
            key={i}
            onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
            aria-expanded={!!open[i]}
            className="text-left p-3.5 sm:p-4 rounded-xl border transition-colors focus:outline-none focus-visible:ring-2 min-h-[60px] break-words"
            style={{ borderColor: open[i] ? rgba(C.lilac, 0.5) : C.line, background: C.panel2 }}
          >
            <div className="flex items-center gap-2 mb-2" style={{ color: C.sub }}>
              <FileWarning size={14} aria-hidden="true" className="shrink-0" />
              <span className="text-xs font-bold tracking-widest">ARQUIVO {i + 1}</span>
            </div>
            <p className="text-sm font-semibold" style={{ color: C.text }}>{f.text}</p>
            {open[i] && <p className="text-xs font-bold mt-3 pt-3 border-t break-words" style={{ color: C.lilacBright, borderColor: C.line }}>{f.reveal}</p>}
          </button>
        ))}
      </div>
    </div>
  );
}
