# DECODE — Descriptografando a Violência

Plataforma web interativa e educativa para **identificar e prevenir a violência contra a mulher**, criada no contexto do **Agosto Lilás**. Em vez de textos longos, a pessoa vive situações curtas, escolhe, erra, acerta e descobre os sinais que muitas vezes passam por "cuidado".

**Acesse:** [decode-ochre.vercel.app](https://decode-ochre.vercel.app)

| Abertura | Painel | Triagem rápida |
|---|---|---|
| ![Abertura do DECODE](docs/abertura.png) | ![Painel com casos e módulos](docs/painel.png) | ![Triagem rápida com resposta](docs/triagem.png) |

## O que dá para fazer

- **Dois casos narrativos com capítulos:** Sofia (_A terceira pessoa_) e Marcos (_O silêncio depois_, sobre o pós-término: stalking, chantagem e ameaça indireta), com escolhas, interface de conversa, 9 finais e a explicação de cada atitude do último capítulo.
- **Triagem rápida:** relatos curtos para classificar como _comportamento normal_, _sinal de alerta_ ou _depende do contexto_, com explicação a cada resposta.
- **Linha do tempo:** ordenar os eventos do pós-término.
- **Arquivos recuperados e arquivos ocultos:** análise de conversas e frases do cotidiano "decodificadas".
- **O algoritmo:** quando o feed vira tóxico.
- **Firewall:** leis e direitos (Lei Maria da Penha, formas de violência, ciclo da violência, medidas protetivas, perseguição e divulgação de imagem íntima).
- **DataLab:** números de 2025 do [Anuário Brasileiro de Segurança Pública 2026](https://forumseguranca.org.br/wp-content/uploads/2026/07/anuario-2026.pdf), cada um com a página de onde saiu.
- **Insights e Escudo:** acompanhamento do que a pessoa já identificou.
- **Ajuda:** Central de Atendimento à Mulher (**180**), WhatsApp do 180 (**(61) 9610-0180**) e Polícia Militar (**190**), também no fim de cada caso.

> O DECODE é material educativo e não substitui atendimento especializado. Em situação de risco, ligue **180** ou **190**.

## Pensado para quem pode estar sendo vigiada

- **Saída rápida:** botão **SAIR** em todas as telas, com um toque, ou **Esc duas vezes seguidas**. Abre o Google no lugar da página.
- **Limite que a interface deixa claro:** o endereço continua no histórico do navegador, e nenhum site consegue apagar isso. A tela de Ajuda ensina a usar aba anônima e a apagar só essa página.
- **Aba camuflada:** quando a aba perde o foco, o título vira "Pesquisa - Web".
- **Sem rastreamento:** sem analytics e sem nada carregado de outros sites (as fontes são servidas pelo próprio DECODE). O progresso fica só na memória da aba e some ao fechá-la.
- **Cabeçalhos de segurança** na Vercel ([`vercel.json`](vercel.json)): CSP restritiva, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, HSTS e `Permissions-Policy` sem câmera, microfone e geolocalização.

## Tecnologias

- [React 18](https://react.dev/) (JavaScript, JSX)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/) e PostCSS
- [Vitest](https://vitest.dev/) e Testing Library (testes)
- [Lucide React](https://lucide.dev/) (ícones)
- [Vercel](https://vercel.com/) (hospedagem)

É uma SPA: roda 100% no navegador, sem backend.

## Como rodar

Requisitos: Node.js 22.12 ou superior.

```bash
cd decode-project
npm install
npm run dev       # http://localhost:5173
npm test          # testes de regras, conteúdo e telas
npm run build     # gera dist/
npm run preview   # serve o build local
```

## Estrutura

```text
decode/
├── vercel.json              # build, rewrites e cabeçalhos de segurança
├── docs/                    # imagens deste README
└── decode-project/          # aplicação
    ├── tests/               # testes (Vitest)
    └── src/
        ├── App.jsx          # navegação entre telas e estado da sessão
        ├── data.js          # narrativas, casos, relatos da triagem e conteúdos
        ├── screens/         # telas (Landing, Dashboard, Triagem, DataLab, Ajuda...)
        ├── game/            # motores e capítulos das experiências interativas
        ├── components/      # UI compartilhada (Nav, QuickExit, HelpChannels...)
        └── hooks/           # useTypedMessages
```

Detalhes de cada arquivo em [`decode-project/README.md`](decode-project/README.md).

## Atualizar os dados

Os números ficam em `DATA_LAB`, em `decode-project/src/data.js`. Ao trocar de edição do Anuário, troque a série inteira (o Fórum revisa anos anteriores) e ajuste os valores e as páginas em `tests/logica.test.js`.

## Autoria

Projeto de [Álef Felix](https://github.com/aleffelix15). Os conteúdos sobre legislação são informativos; consulte sempre o texto oficial ou a Defensoria Pública.
