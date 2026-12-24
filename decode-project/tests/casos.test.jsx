import { screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { CHAPTERS, CHAPTERS_B } from "../src/data";
import { abrirPainel, botao, confereCanaisDeAjuda, esperarBotao, textoDaTela } from "./ajuda";

const CASOS = [
  {
    nome: "Sofia",
    entrada: /caso 01/i,
    capitulos: CHAPTERS,
    analise: { tem: /violência física/i, naoTem: /quebrar objetos/i },
    boas: [/acolher e perguntar/i, /ligue 180/i, /oferecer sua casa/i],
  },
  {
    nome: "Marcos",
    entrada: /caso 02/i,
    capitulos: CHAPTERS_B.slice(0, 3),
    analise: { tem: /218-C/, naoTem: /autolesão/i },
    boas: [/não apagar/i, /delegacia da mulher/i, /é crime/i, /ligar 180/i],
  },
];


it.each(CASOS)("caso $nome, jogado com as melhores escolhas", async ({ entrada, capitulos, analise, boas }) => {
  const user = await abrirPainel();
  await user.click(botao(entrada));
  await user.click(botao(/começar história/i));

  for (const { options } of capitulos) {
    const certa = options.find((o) => o.pattern);
    await user.click(await screen.findByRole("button", { name: (n) => n.includes(certa.text) }));
    await user.click(await esperarBotao(/^continuar$/i));
  }

  // Capítulo 4: a análise fala do que a cena mostrou.
  await user.click(await esperarBotao(/analisar padrão/i));
  expect(textoDaTela()).toMatch(analise.tem);
  expect(textoDaTela()).not.toMatch(analise.naoTem);
  await user.click(botao(/^continuar$/i));

  // Capítulo 5: a explicação aparece antes do resultado.
  for (const boa of boas) await user.click(await screen.findByRole("checkbox", { name: boa }));
  await user.click(botao(/confirmar decisão/i));
  expect(screen.getAllByText("Boa escolha")).toHaveLength(boas.length);
  expect(document.activeElement.textContent, "a leitura começa no título das explicações").toMatch(/^por que cada atitude/i);
  await user.click(botao(/ver resultado/i));

  expect(textoDaTela()).toMatch(/final secreto/i);
  expect(confereCanaisDeAjuda(), "canais que faltam no fim do caso").toEqual([]);

  await user.click(botao(/voltar ao sistema/i));
  expect(textoDaTela()).toContain("5/11 insights");

  // Jogar de novo: o caso volta à abertura, sem apagar os insights já descobertos.
  await user.click(botao(entrada));
  await user.click(botao(/jogar de novo/i));
  await user.click(botao(/começar história/i));
  expect(textoDaTela()).toContain("Capítulo 1/5");
  await user.click(botao(/voltar para a tela anterior/i));
  expect(textoDaTela()).toContain("0/10 capítulos");
  expect(textoDaTela()).toContain("5/11 insights");
}, 15000);
