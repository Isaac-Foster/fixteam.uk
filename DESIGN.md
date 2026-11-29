# DESIGN.md – fixteam.uk

Fonte de verdade do visual do site. Se o código divergir daqui, este arquivo vale.

## Contexto

- **O que é:** site de serviços (landing page) de uma equipe pequena de desenvolvimento.
- **Para quem:** pequenas e médias empresas, principalmente no Brasil, que perdem tempo com tarefas manuais.
- **Ação principal:** mandar uma mensagem pelo formulário de contato.
- **Adjetivos:** direto, prático, técnico, confiável.
- **Essência:** oficina de software.

## Direção

Site todo escuro, como a versão anterior: faixas em petróleo intercaladas com um fundo base mais escuro. O ciano da logo aparece pouco: botões principais, marcadores e o painel do robô.

**Elemento marcante:** o painel "Robô de conciliação bancária" no topo. Ele mostra uma execução real de RPA, passo a passo, no lugar de uma ilustração ou de um modelo 3D. É a única animação automática da página e roda uma vez.

**Recurso gráfico:** a barrinha ciano arredondada, tirada da logo. Usada como marcador de lista, marcador de etapa e barra de progresso.

## Cores

| Token | Hex | Uso |
| --- | --- | --- |
| `petrol` | `#0E2A30` | Faixas: topo, processo, contato, rodapé |
| `petrol-raised` | `#163A41` | Superfície elevada sobre o petróleo (painel do robô) |
| `petrol-line` | `#2B5058` | Linhas e bordas sobre o petróleo |
| `on-petrol` / `on-petrol-muted` | `#F1F6F5` / `#A9C0C2` | Texto sobre o petróleo |
| `paper` | `#091A1E` | Fundo base, mais escuro que o petróleo (serviços, quem somos, card do formulário) |
| `surface` | `#11282E` | Campos do formulário |
| `ink` / `muted` | `#EEF4F3` / `#9DB4B7` | Texto sobre o fundo base |
| `line` | `#28484F` | Linhas sobre o fundo base |
| `signal` | `#19D3DA` | Ciano da logo: botões principais, marcadores, foco |
| `danger` / `danger-soft` | `#FF8F80` / `#3A1C19` | Erros |

O fundo nunca é preto puro e o texto nunca é branco puro. `color-scheme: dark` deixa os controles nativos (select, scrollbar) no tema escuro.

## Tipografia

- **Archivo** (variável em peso e largura), uma família só.
- Títulos: Archivo larga (`font-stretch: 125%`, classe `font-wide`), peso 700–800.
- Texto: Archivo normal, base 17px, altura de linha 1.6, linhas com até ~75 caracteres.

## Forma e espaço

- Raio: 4px (`rounded-sm`) em botões e campos, 8px (`rounded-md`) em painéis.
- Sem sombras. Separação por borda ou troca de fundo.
- Seções com 80–112px na vertical. Conteúdo com até 1152px de largura (`max-w-6xl`).
- Layout em colunas assimétricas, alinhado à esquerda. Serviços em linhas com divisórias, não em cards.

## Movimento

- Só o painel do robô anima sozinho (opacidade, escala e `scaleX`, sem animar layout).
- `prefers-reduced-motion`: o painel aparece direto no estado final.
- Interações: transições de cor de até 200ms.

## Acessibilidade

- Foco visível em tudo (contorno ciano).
- Labels visíveis nos campos, erros ligados por `aria-describedby`, alerta com `role="alert"`.
- Alvos de toque com pelo menos 32px, botões principais com 44px ou mais.

## O que evitar

Gradiente em texto, brilhos e manchas desfocadas de fundo, cards idênticos com ícone em cima, numeração 01/02/03 fora de sequência real, títulos com rótulos em caixa alta, animação de entrada em cada seção.

## Auditoria anti-"cara de IA"

Checado contra `.claude/skills/frontend-design-deslop/references/slop-checklist.md` (na pasta de trabalho), em 2026-11-29:

- Sem Inter/Geist, sem roxo/índigo, sem gradiente, sem glow, sem glassmorphism.
- Hero com conteúdo do próprio negócio, não com métricas genéricas.
- Numeração só no processo, que é uma sequência.
- Um único momento animado, respeitando reduced motion.
