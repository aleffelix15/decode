import { C } from "../theme";
import { Panel } from "./ui";

/* Um número grande, a frase que explica o que ele conta e a fonte. */
export function StatTile({ value, label, src }) {
  return (
    <Panel className="p-4 sm:p-5">
      <p className="text-3xl font-black break-words leading-none" style={{ color: C.text, fontFamily: "'IBM Plex Mono', monospace" }}>
        {value}
      </p>
      <p className="text-sm mt-3 leading-snug" style={{ color: C.text }}>{label}</p>
      <p className="text-xs mt-3 leading-normal" style={{ color: C.sub }}>Fonte: {src}</p>
    </Panel>
  );
}
