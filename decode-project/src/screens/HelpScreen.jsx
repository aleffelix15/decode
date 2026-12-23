import { AlertTriangle, ExternalLink } from "lucide-react";
import { C, rgba } from "../theme";
import { ScreenHeader, Panel } from "../components/ui";
import { HelpChannels } from "../components/HelpChannels";

const SERVICE_URL = "https://www.gov.br/pt-br/servicos/denunciar-e-buscar-ajuda-a-vitimas-de-violencia-contra-mulheres";

function Block({ title, children }) {
  return (
    <Panel className="p-4 sm:p-5">
      <h2 className="font-bold text-base mb-2" style={{ color: C.text }}>{title}</h2>
      <div className="text-sm leading-relaxed flex flex-col gap-2" style={{ color: C.sub }}>{children}</div>
    </Panel>
  );
}

export function HelpScreen({ onBack }) {
  return (
    <div>
      <ScreenHeader title="Ajuda" onBack={onBack} />
      <div className="max-w-xl flex flex-col gap-3 sm:gap-4">
        <Panel className="p-4 sm:p-5" style={{ borderColor: rgba(C.red, 0.5) }}>
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={18} style={{ color: C.red }} aria-hidden="true" />
            <h2 className="font-bold text-base" style={{ color: C.text }}>Precisa de ajuda agora?</h2>
          </div>
          <p className="text-sm leading-relaxed mb-4" style={{ color: C.sub }}>
            Os canais abaixo são públicos e gratuitos. Você também pode ligar para saber como ajudar outra pessoa.
          </p>
          <HelpChannels />
          <a
            href={SERVICE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold mt-3 py-2 rounded focus:outline-none focus-visible:ring-2"
            style={{ color: C.lilacBright }}
          >
            O que o Ligue 180 faz (gov.br)
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </Panel>

        <Block title="Se alguém olha seu celular ou computador">
          <p>
            O botão <strong style={{ color: C.text }}>SAIR</strong> troca esta página pelo Google na hora
            <span className="hidden md:inline">, e apertar <kbd className="px-1.5 py-0.5 rounded text-xs font-mono border" style={{ borderColor: C.line }}>Esc</kbd> duas vezes faz o mesmo</span>.
            Mas o endereço do DECODE continua no histórico do navegador, e nenhum site consegue apagar isso por você.
          </p>
          <p><strong style={{ color: C.text }}>Antes de entrar:</strong> abra o DECODE em uma aba anônima, que não salva o histórico no aparelho.</p>
          <p><strong style={{ color: C.text }}>Depois de sair:</strong> abra o histórico do navegador, procure por “decode” e apague só essa página. Um histórico todo vazio pode chamar atenção.</p>
          <p><strong style={{ color: C.text }}>Se desconfia que o aparelho é monitorado:</strong> use o de uma pessoa de confiança. Aplicativos espiões podem ver até a aba anônima.</p>
        </Block>

        <Block title="Seus dados">
          <p>Não há cadastro, login nem ferramenta de rastreamento. Seu progresso existe só nesta aba e some quando você fecha ou recarrega a página.</p>
        </Block>

        <Block title="Sobre o DECODE">
          <p>Você faz o papel da rede de apoio, nunca da vítima ou do agressor. Em cada caso, percebe os sinais, decide como agir e vê a consequência.</p>
          <p><strong style={{ color: C.text }}>Sofia:</strong> durante o relacionamento.</p>
          <p><strong style={{ color: C.text }}>Marcos:</strong> perseguição e controle digital depois do término.</p>
          <p>As histórias são fictícias. O conteúdo é educativo e não substitui atendimento especializado.</p>
        </Block>
      </div>
    </div>
  );
}
