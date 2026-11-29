# fixteam.uk

Site da FixTeam: automação (RPA), sites e sistemas web. Next.js 15 (App Router), React 19 e Tailwind CSS 4.

## Rodando localmente

```bash
npm install
cp .env.example .env.local   # opcional: webhook do Discord
npm run dev
```

Abra http://localhost:3000.

## Estrutura

| Caminho | O que tem |
| --- | --- |
| `src/app/page.tsx` | Página única com todas as seções |
| `src/lib/emailjs.ts` | Envio do formulário pelo EmailJS |
| `src/lib/contact.ts` | Validação compartilhada entre formulário e API |
| `src/app/api/discord-notify/route.ts` | Aviso no Discord a cada contato (opcional) |
| `emailjs/*.html` | HTML dos templates para colar no EmailJS |
| `src/lib/i18n.tsx` | Idioma (PT/EN), escolhido pelo navegador ou pelo botão PT/EN |
| `src/locales/*.json` | Todos os textos do site e dos e-mails |
| `DESIGN.md` | Cores, tipografia e regras visuais |

## Formulário de contato

O e-mail sai direto do navegador pelo [EmailJS](https://www.emailjs.com/). O layout fica no template do painel do EmailJS; o código só manda as variáveis.

Ao enviar, o formulário:

1. Valida os campos e descarta bots (campo escondido `website`).
2. Envia pelo EmailJS um aviso para a equipe. Com a resposta automática ligada, o visitante recebe uma confirmação no idioma em que estava no site.
3. Avisa no Discord por `/api/discord-notify`, se `DISCORD_WEBHOOK_URL` (ou o nome antigo `NEXT_PUBLIC_DISCORD_WEBHOOK_URL`) estiver definido. Essa rota roda no servidor para o webhook não ficar público.

### Configurando o EmailJS

Os IDs ficam fixos em `src/lib/emailjs.ts`:

| Constante | Valor | Onde fica no painel |
| --- | --- | --- |
| `SERVICE_ID` | `service_y7nik7x` (Gmail) | Email Services > (serviço) > Service ID |
| `TEMPLATE_ID` | `template_f2bl20v` | Email Templates > (template de aviso) > Settings > Template ID |
| `PUBLIC_KEY` | `vLAiluFZGzcOmZHdE` | Account > General > Public Key |

Se criar outro serviço ou template, atualize as constantes. Se gerar chaves novas (Refresh Keys), atualize `PUBLIC_KEY`.

**1. Serviço.** Em **Email Services**, conecte o provedor que envia os e-mails (Gmail, Outlook, SMTP etc.) e copie o Service ID para `SERVICE_ID`. Para enviar pelo Brevo, use SMTP com `smtp-relay.brevo.com`, porta `587`, e o login/senha SMTP do Brevo.

**2. Template de aviso para a equipe.** Em **Email Templates > Create New Template**:

- **Content > Edit Content > Code Editor:** cole `emailjs/contact-notification.html`.
- **Subject:** `Contato pelo site: {{subject}} – {{from_name}}`
- **To Email:** `contact@fixteam.uk`
- **From Name:** `Site FixTeam`
- **Reply To:** `{{email}}` (assim o "Responder" vai para o visitante)
- Copie o **Template ID** (Settings) para `TEMPLATE_ID`

**3. Template de resposta automática.** Crie outro template:

- **Code Editor:** cole `emailjs/contact-auto-reply.html`.
- **Subject:** `{{reply_subject}}`
- **To Email:** `{{email}}`
- **From Name:** `FixTeam`
- **Reply To:** `contact@fixteam.uk`
- **Settings > Template ID:** `template_resposta` (não é usado no código, só para organizar)

Depois, abra o template de aviso, vá na aba **Auto-Reply** e selecione esse template. Confira no seu plano se a resposta automática conta no limite mensal de envios.

**4. Segurança.** Em **Account > Security**, restrinja os domínios permitidos a `fixteam.uk` para ninguém usar suas chaves em outro site.

Variáveis disponíveis nos templates:

| Variável | Conteúdo |
| --- | --- |
| `from_name`, `email`, `message` | Dados do formulário |
| `subject` | Assunto escolhido, em português |
| `language` | Idioma do visitante (`Português` ou `Inglês`) |
| `reply_subject`, `reply_greeting`, `reply_body`, `reply_hint`, `reply_copy_title`, `reply_signature` | Textos da resposta automática, já traduzidos |
