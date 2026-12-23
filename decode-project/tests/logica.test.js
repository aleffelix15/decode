import { describe, expect, it } from "vitest";
import * as dados from "../src/data";
import { determineEnding } from "../src/game/ending";
import { buildTriagemDeck } from "../src/game/triagemDeck";
import { shuffleUnsolved } from "../src/game/shuffle";

const CASOS = {
  Sofia: { capitulos: dados.CHAPTERS, lista: dados.CHAPTER5.checklist },
  Marcos: { capitulos: dados.CHAPTERS_B.slice(0, 3), lista: dados.CHAPTERS_B[4].checklist },
};

/* Percorre todas as combinações de escolhas e de respostas do último capítulo. */
function* partidas({ capitulos, lista }) {
  const [c1, c2, c3] = capitulos.map((c) => c.options);
  for (const a of c1) for (const b of c2) for (const c of c3) {
    const m = { awareness: 0, support: 0, risk: 0, hits: 0 };
    for (const o of [a, b, c]) {
      m.awareness += o.impact.awareness;
      m.support += o.impact.support;
      m.risk += o.impact.risk;
      m.hits += o.pattern ? 1 : 0;
    }
    for (let bits = 0; bits < 2 ** lista.length; bits++) {
      const marcados = lista.filter((_, i) => bits & (1 << i));
      yield {
        marcados,
        metricas: {
          ...m,
          good: marcados.filter((x) => x.good).length,
          bad: marcados.filter((x) => !x.good).length,
          rushed: marcados.filter((x) => x.rushed).length,
          totalGood: lista.filter((x) => x.good).length,
        },
      };
    }
  }
}

describe.each(Object.entries(CASOS))("finais do caso %s", (_, caso) => {
  const todas = [...partidas(caso)];

  it("todos os 9 finais podem ser alcançados", () => {
    const vistos = new Set(todas.map((p) => determineEnding(p.metricas).id));
    expect([...vistos].sort()).toEqual(Object.keys(dados.ENDINGS).sort());
  });

  it("acertar tudo leva ao final secreto, e só isso leva", () => {
    const secretos = todas.filter((p) => determineEnding(p.metricas).secret);
    expect(secretos).toHaveLength(1);
    expect(secretos[0].metricas).toMatchObject({ hits: 3, bad: 0, good: secretos[0].metricas.totalGood });
  });

  it("confrontar o agressor ou pressionar a vítima nunca dá final positivo", () => {
    for (const p of todas.filter((x) => x.metricas.rushed > 0)) {
      expect(["green", "lilacBright", "lilac"]).not.toContain(determineEnding(p.metricas).color);
    }
  });

  it("cada atitude do último capítulo tem explicação", () => {
    for (const item of caso.lista) expect(item.why?.length ?? 0, item.text).toBeGreaterThan(30);
  });
});

describe("triagem", () => {
  it("todo baralho tem 10 relatos diferentes e usa as três respostas", () => {
    for (let n = 0; n < 300; n++) {
      const deck = buildTriagemDeck(dados.TRIAGEM_CARDS);
      expect(new Set(deck.map((c) => c.id)).size).toBe(10);
      for (const { value } of dados.TRIAGEM_TRIAGE_OPTIONS) {
        expect(deck.filter((c) => c.type === value).length, value).toBeGreaterThanOrEqual(2);
      }
    }
  });
});

describe("linha do tempo", () => {
  it("embaralhar nunca devolve a ordem certa", () => {
    for (let n = 0; n < 2000; n++) expect(shuffleUnsolved(6)).not.toEqual([0, 1, 2, 3, 4, 5]);
    expect([...shuffleUnsolved(6)].sort()).toEqual([0, 1, 2, 3, 4, 5]);
  });
});

describe("dados e leis", () => {
  const porId = Object.fromEntries((dados.DATA_LAB ?? []).map((d) => [d.id, d]));
  const tudo = JSON.stringify(dados);

  it("série de feminicídios igual à do Anuário 2026, gráfico 35", () => {
    expect(porId["fem-series"].points).toEqual([2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]);
    expect(porId["fem-series"].values).toEqual([929, 1075, 1229, 1330, 1354, 1347, 1455, 1475, 1504, 1571]);
  });

  it("vínculo com o autor igual ao gráfico 39 e somando 100%", () => {
    expect(porId.compare.data.map((d) => d.value)).toEqual([60.9, 18.9, 12.1, 5.3, 2.8]);
    expect(porId.compare.data.reduce((s, d) => s + d.value, 0)).toBeCloseTo(100, 1);
  });

  it("todo número cita o Anuário 2026 e a página onde está", () => {
    const paginas = { vitimas: 16, where: 168, tentativas: 16, descumprimento: 16, "fem-series": 159, compare: 167 };
    for (const d of dados.DATA_LAB) {
      expect(d.src, d.id).toMatch(/Anuário Brasileiro de Segurança Pública 2026/);
      expect(d.src.match(/p\.\s(\d+)$/)?.[1], d.id).toBe(String(paginas[d.id]));
    }
  });

  it("não chama de crime federal nem usa a Lei 14.132 para falar de provas", () => {
    expect(tudo).not.toMatch(/crime federal/i);
    expect(tudo).not.toMatch(/salvar tudo \(Lei/i);
    expect(tudo).toMatch(/218-C/);
  });

  it("lista a violência vicária entre as formas da Lei Maria da Penha", () => {
    expect(dados.FIREWALL_ITEMS.find((i) => i.title === "Formas de violência").text).toMatch(/vicária/);
  });
});
