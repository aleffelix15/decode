import { useEffect, useRef, useState } from "react";
import { C, rgba } from "../theme";

const fmt = (n) => n.toLocaleString("pt-BR");

/* Largura real do gráfico, para o texto do SVG ter o tamanho que diz ter
   (um viewBox fixo encolhia as letras para 5 px no celular). */
function useWidth(fallback = 560) {
  const ref = useRef(null);
  const [width, setWidth] = useState(fallback);
  useEffect(() => {
    if (!ref.current || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(([e]) => setWidth(Math.max(240, Math.round(e.contentRect.width))));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, width];
}

export function LineChart({ points, values, unit, title }) {
  const [ref, W] = useWidth();
  const [active, setActive] = useState(null);
  const H = 240;
  const pad = { l: 44, r: 24, t: 28, b: 28 };
  const step = 500;
  const top = Math.ceil(Math.max(...values) / step) * step;
  const last = points.length - 1;
  const x = (i) => pad.l + (i * (W - pad.l - pad.r)) / last;
  const y = (v) => pad.t + (1 - v / top) * (H - pad.t - pad.b);
  const ticks = Array.from({ length: top / step + 1 }, (_, i) => i * step);
  const line = values.map((v, i) => `${i ? "L" : "M"}${x(i)} ${y(v)}`).join(" ");
  const everyOther = W < 460;

  const pick = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    const i = Math.round(((e.clientX - box.left - pad.l) / (W - pad.l - pad.r)) * last);
    setActive(Math.max(0, Math.min(last, i)));
  };

  return (
    <div>
      <div ref={ref} className="relative">
        <svg
          width={W}
          height={H}
          role="img"
          aria-label={`${title}: de ${fmt(values[0])} ${unit} em ${points[0]} para ${fmt(values[last])} em ${points[last]}. Todos os valores estão na tabela abaixo.`}
          style={{ display: "block", maxWidth: "100%", touchAction: "pan-y" }}
          onPointerMove={pick}
          onPointerDown={pick}
          onPointerLeave={() => setActive(null)}
        >
          {ticks.map((t) => (
            <g key={t}>
              <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke={rgba(C.sub, t === 0 ? 0.45 : 0.15)} />
              <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize="12" fill={C.sub}>{fmt(t)}</text>
            </g>
          ))}
          {points.map((p, i) =>
            !everyOther || (last - i) % 3 === 0 ? (
              <text key={p} x={x(i)} y={H - 8} textAnchor="middle" fontSize="12" fill={C.sub}>{p}</text>
            ) : null
          )}
          <path d={`${line} L${x(last)} ${y(0)} L${x(0)} ${y(0)} Z`} fill={rgba(C.lilac, 0.14)} />
          <path d={line} fill="none" stroke={C.lilacBright} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          {active !== null && <line x1={x(active)} x2={x(active)} y1={pad.t} y2={y(0)} stroke={rgba(C.text, 0.4)} />}
          {[...new Set([0, last, active ?? last])].map((i) => (
            <circle key={i} cx={x(i)} cy={y(values[i])} r="4.5" fill={C.lilacBright} stroke={C.panel} strokeWidth="2" />
          ))}
          {[0, last].map((i) => (
            <text key={i} x={x(i)} y={y(values[i]) - 12} textAnchor={i ? "end" : "start"} fontSize="13" fontWeight="700" fill={C.text}>{fmt(values[i])}</text>
          ))}
        </svg>
        {active !== null && (
          <div
            className="absolute top-0 px-2.5 py-1.5 rounded-lg border text-xs pointer-events-none whitespace-nowrap"
            style={{
              left: Math.max(56, Math.min(W - 56, x(active))),
              transform: "translateX(-50%)",
              background: C.panel2,
              borderColor: rgba(C.lilac, 0.5),
              color: C.sub,
            }}
          >
            <strong style={{ color: C.text }}>{fmt(values[active])}</strong> em {points[active]}
          </div>
        )}
      </div>
      <details className="mt-2 text-sm" style={{ color: C.sub }}>
        <summary className="cursor-pointer py-2 rounded focus:outline-none focus-visible:ring-2">Ver os números em tabela</summary>
        <table className="w-full max-w-xs mt-1 tabular-nums">
          <thead>
            <tr><th scope="col" className="text-left py-1">Ano</th><th scope="col" className="text-right py-1">Vítimas</th></tr>
          </thead>
          <tbody>
            {points.map((p, i) => (
              <tr key={p} style={{ borderTop: `1px solid ${C.line}` }}>
                <td className="py-1">{p}</td>
                <td className="py-1 text-right" style={{ color: C.text }}>{fmt(values[i])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}

/* Barras em HTML: nome e valor são texto de verdade, legível em qualquer
   largura e por leitor de tela. */
export function BarList({ data }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <ul className="flex flex-col gap-3">
      {data.map((d) => (
        <li key={d.label}>
          <div className="flex justify-between gap-3 text-sm mb-1" style={{ color: C.text }}>
            <span>{d.label}</span>
            <strong className="tabular-nums">{fmt(d.value)}%</strong>
          </div>
          <div className="h-3" aria-hidden="true">
            <div className="h-full" style={{ width: `${(d.value / max) * 100}%`, background: C.amber, borderRadius: "0 4px 4px 0" }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
