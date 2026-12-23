import { ENDINGS } from "../data";

/* Escolhe o final a partir do que a pessoa fez, não de uma soma fixa:
   cada caso tem uma pontuação máxima diferente.

   hits      quantos sinais ela reconheceu nos capítulos 1 a 3 (0 a 3)
   risk      quanto as escolhas normalizaram a violência
   good/bad  atitudes adequadas e inadequadas marcadas no capítulo 5
   rushed    das inadequadas, as que confrontam o agressor ou pressionam a vítima */
export function determineEnding({ awareness, support, risk, hits, good, bad, rushed, totalGood }) {
  const total = awareness + support;

  if (hits === 3 && good === totalGood && bad === 0) return ENDINGS.terceiraPessoa;
  if (hits === 3 && good > 0 && bad === 0) return ENDINGS.decoded;
  if (risk >= 4) return good === 0 ? ENDINGS.tardeDemais : ENDINGS.isolamento;
  if (rushed > 0) return ENDINGS.pressa;
  if (good === 0) return ENDINGS.silencio;
  if (total >= 8 && risk <= 1 && bad === 0) return ENDINGS.rede;
  if (total >= 7 && risk <= 2) return ENDINGS.recomeco;
  return ENDINGS.voz;
}
