import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "../src/App";
import { executePanicExit } from "../src/quickExit";
import { preferencias } from "./setup";
import { abrirPainel, botao, confereCanaisDeAjuda, textoDaTela } from "./ajuda";

vi.mock("../src/quickExit", () => ({ executePanicExit: vi.fn() }));
beforeEach(() => executePanicExit.mockClear());

const SAIR = /sair agora/i;
const VOLTAR = /voltar para a tela anterior/i;
const abrirAjuda = async (user) => user.click(screen.getAllByRole("button", { name: /ir para ajuda/i })[0]);

describe("saída rápida", () => {
  it("sai com um toque já na abertura", async () => {
    render(<App />);
    await userEvent.click(botao(SAIR));
    expect(executePanicExit).toHaveBeenCalledTimes(1);
  });

  it("aparece uma vez, e só uma, em todas as telas, cada uma com um título", async () => {
    const user = userEvent.setup();
    render(<App />);
    const confere = (tela) => {
      expect(screen.getAllByRole("button", { name: SAIR }), String(tela)).toHaveLength(1);
      expect(document.querySelectorAll("h1"), String(tela)).toHaveLength(1);
    };
    confere("abertura");
    await user.click(botao(/iniciar experiência/i));
    expect(screen.getAllByRole("button", { name: SAIR })).toHaveLength(1);
    for (const n of [/continuar/i, /continuar/i, /começar/i]) await user.click(botao(n));
    confere("painel");
    for (const m of [/triagem rápida/i, /linha do tempo/i, /arquivos recuperados/i, /algoritmo/i, /arquivos ocultos/i, /firewall/i, /datalab/i, /caso 01/i, /caso 02/i]) {
      await user.click(botao(m));
      confere(m);
      await user.click(botao(VOLTAR));
    }
    for (const n of [/ir para jogar/i, /ir para insights/i, /ir para escudo/i, /ir para ajuda/i]) {
      await user.click(screen.getAllByRole("button", { name: n })[0]);
      confere(n);
    }
  });

  it("Esc duas vezes seguidas também sai; uma vez não", () => {
    render(<App />);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(executePanicExit).not.toHaveBeenCalled();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(executePanicExit).toHaveBeenCalledTimes(1);
  });

  it("não promete apagar o histórico e ensina a fazer isso", async () => {
    render(<App />);
    expect(textoDaTela()).toMatch(/continua no histórico/i);
    expect(textoDaTela()).toMatch(/aba anônima/i);
    cleanup();
    await abrirAjuda(await abrirPainel());
    expect(textoDaTela()).toMatch(/continua no histórico/i);
    expect(textoDaTela()).toMatch(/apague só/i);
    expect(textoDaTela()).not.toMatch(/sem salvar rastros/i);
  });
});

it("a Ajuda tem todos os canais e o endereço do gov.br que existe", async () => {
  await abrirAjuda(await abrirPainel());
  expect(confereCanaisDeAjuda()).toEqual([]);
  expect(document.querySelector('a[href*="gov.br"]').href).toBe(
    "https://www.gov.br/pt-br/servicos/denunciar-e-buscar-ajuda-a-vitimas-de-violencia-contra-mulheres"
  );
});

it("arquivos recuperados: toda mensagem sublinhada abre a explicação", async () => {
  const user = await abrirPainel();
  await user.click(botao(/arquivos recuperados/i));
  const trechos = screen.getAllByRole("button", { name: /analisar trecho/i });
  expect(trechos.length).toBeGreaterThan(8);
  for (const t of trechos) await user.click(t);
  await waitFor(() => expect(screen.getAllByText("SINAL DESCRIPTOGRAFADO")).toHaveLength(trechos.length), { timeout: 3000 });
});

it("arquivos recuperados não contam como sinal percebido na história", async () => {
  const user = await abrirPainel();
  await user.click(botao(/arquivos recuperados/i));
  await user.click(screen.getAllByRole("button", { name: /analisar trecho/i })[2]);
  await screen.findByText("SINAL DESCRIPTOGRAFADO", {}, { timeout: 3000 });
  await user.click(botao(VOLTAR));
  expect(textoDaTela()).toContain("1/11 insights");
  await user.click(botao(/caso 01/i));
  await user.click(botao(/começar história/i));
  expect(textoDaTela()).toMatch(/nenhum padrão detectado ainda/i);
});

it("linha do tempo: embaralhar de novo não entrega a resposta", async () => {
  const user = await abrirPainel();
  await user.click(botao(/linha do tempo/i));
  await user.click(botao(/analisar escalada/i));
  await user.click(botao(/embaralhar/i));
  await user.click(botao(/analisar escalada/i));
  expect(textoDaTela()).toMatch(/ACERTOS: \d\/6/);
  expect(textoDaTela()).not.toMatch(/ACERTOS: 6\/6/);
});

it("dá para pular a digitação das mensagens", async () => {
  preferencias.reduzirMovimento = false;
  const user = await abrirPainel();
  await user.click(botao(/caso 01/i));
  await user.click(botao(/começar história/i));
  expect(textoDaTela()).not.toMatch(/o que você responde/i);
  await user.click(botao(/mostrar tudo/i));
  expect(textoDaTela()).toMatch(/o que você responde/i);
});

describe("código e hospedagem", () => {
  const arquivos = (d) =>
    readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? arquivos(join(d, f.name)) : [join(d, f.name)]));

  it("nenhuma letra menor que 12 px", () => {
    for (const f of arquivos("src")) {
      expect(readFileSync(f, "utf8"), f).not.toMatch(/text-\[(8|9|10|11)px\]|text-[23]xs|font-size: (1[0-5]px|0\.[0-6])|fontSize="(8|9|10|11)"/);
    }
  });

  it("nada é buscado em outros sites ao abrir a página", () => {
    const csp = JSON.parse(readFileSync("../vercel.json", "utf8"))
      .headers[0].headers.find((h) => h.key === "Content-Security-Policy").value;
    // As etiquetas og: só são lidas por quem mostra a prévia do link; a página não busca nada nelas.
    const html = readFileSync("index.html", "utf8").replace(/<meta property="og:[^>]*>/g, "");
    expect(html).not.toMatch(/https?:\/\//);
    expect(csp).not.toMatch(/https?:/);
    expect(csp).toMatch(/script-src 'self';/);
  });

  it("a prévia do link aponta para uma imagem publicada com o site", () => {
    const imagem = readFileSync("index.html", "utf8").match(/og:image" content="https:\/\/decode-ochre\.vercel\.app\/([^"]+)"/)[1];
    expect(readFileSync(`public/${imagem}`).length).toBeGreaterThan(10_000);
  });
});
