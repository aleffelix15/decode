import { LogOut } from "lucide-react";
import { C } from "../theme";
import { executePanicExit } from "../quickExit";

/* Fica no mesmo lugar em todas as telas e sai com um toque, sem confirmação:
   quem precisa dele não tem tempo para ler uma pergunta. */
export function QuickExit() {
  return (
    <button
      onClick={executePanicExit}
      aria-label="Sair agora e abrir o Google"
      className="fixed right-3 sm:right-4 z-50 min-h-[44px] px-4 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg focus:outline-none focus-visible:ring-2 active:scale-[0.98]"
      style={{
        top: "max(0.75rem, env(safe-area-inset-top, 0px))",
        background: "#3A0D1C",
        color: "#FF8FAB",
        border: `1px solid ${C.red}`,
      }}
    >
      <LogOut size={16} aria-hidden="true" /> SAIR
    </button>
  );
}
