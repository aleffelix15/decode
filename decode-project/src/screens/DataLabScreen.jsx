import { ExternalLink } from "lucide-react";
import { C } from "../theme";
import { ScreenHeader, Panel } from "../components/ui";
import { SectionEyebrow } from "../components/SectionEyebrow";
import { StatTile } from "../components/StatTile";
import { BarList, LineChart } from "../components/charts";
import { DATA_LAB, DATA_SOURCE_URL } from "../data";

const ofKind = (kind) => DATA_LAB.filter((d) => d.kind === kind);

function ChartCard({ item, children }) {
  return (
    <Panel className="p-4 sm:p-5">
      <h2 className="text-base font-bold" style={{ color: C.text }}>{item.title}</h2>
      <p className="text-sm mt-0.5 mb-4" style={{ color: C.sub }}>{item.label}</p>
      {children}
      <p className="text-xs mt-4 leading-normal" style={{ color: C.sub }}>Fonte: {item.src}</p>
    </Panel>
  );
}

export function DataLabScreen({ onBack }) {
  return (
    <div>
      <ScreenHeader title="DataLab" onBack={onBack} />
      <p className="text-base mb-1 font-bold leading-snug" style={{ color: C.text }}>Os dados por trás do sistema.</p>
      <p className="text-sm mb-6 leading-relaxed" style={{ color: C.sub }}>
        Números de 2025, publicados em julho de 2026.{" "}
        <a href={DATA_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4" style={{ color: C.lilacBright }}>
          Abrir o Anuário completo (PDF) <ExternalLink size={13} aria-hidden="true" />
        </a>
      </p>

      <div className="mb-3"><SectionEyebrow accent>NÚMEROS-CHAVE</SectionEyebrow></div>
      <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 mb-8">
        {ofKind("kpi").map((k) => <StatTile key={k.id} value={k.value} label={k.label} src={k.src} />)}
      </div>

      <div className="mb-3"><SectionEyebrow color={C.amber} accent>GRÁFICOS</SectionEyebrow></div>
      <div className="grid lg:grid-cols-2 gap-3 sm:gap-4 mb-8 items-start">
        {ofKind("series").map((s) => (
          <ChartCard key={s.id} item={s}><LineChart points={s.points} values={s.values} unit={s.unit} title={s.title} /></ChartCard>
        ))}
        {ofKind("compare").map((c) => (
          <ChartCard key={c.id} item={c}><BarList data={c.data} /></ChartCard>
        ))}
      </div>
    </div>
  );
}
