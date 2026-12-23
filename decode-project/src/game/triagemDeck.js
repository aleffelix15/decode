import { shuffle } from "./shuffle";

/* 10 relatos por partida, com as três respostas sempre presentes. */
const POR_TIPO = { context: 2, ok: 3, red: 5 };

export function buildTriagemDeck(cards) {
  return shuffle(
    Object.entries(POR_TIPO).flatMap(([type, n]) => shuffle(cards.filter((c) => c.type === type)).slice(0, n))
  );
}
