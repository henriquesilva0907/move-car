# Integração futura com WhatsApp Business Cloud API

Esta é a arquitetura preparada para automatizar confirmações e notificações.
**Ainda não está ativa.** Hoje o formulário abre o WhatsApp com a mensagem pronta
(`wa.me`) e a confirmação é feita manualmente pela equipe.

## Princípio central

**Nenhuma credencial vai para o navegador.** O `index.html`, o `config.js` e o
`main.js` são públicos. Tokens, chaves e segredos ficam somente no servidor.

## Fluxo proposto

```
Visitante ──(formulário)──▶ Endpoint próprio ──▶ Registro da solicitação
                              (servidor)         (planilha, banco ou CRM)
                                  │
                                  ├──▶ Cloud API da Meta (envio de template)
                                  ▲
Meta ──(webhook: status e respostas)┘
```

1. **Front-end**: o formulário envia os dados para um endpoint próprio, por exemplo
   `POST /api/agendamentos`. Nunca para a API da Meta diretamente.
2. **Endpoint** (função serverless, Route Handler do Next.js ou Cloudflare Worker):
   - valida os dados de novo, pois a validação do navegador pode ser contornada;
   - limita a taxa de envios por IP e descarta conteúdo fora do formato;
   - grava a solicitação com status `pendente`;
   - responde `202 Accepted`.
3. **Confirmação**: quando a equipe confirmar, o servidor envia uma mensagem de
   template aprovado pela Meta, com data e horário.
4. **Webhook**: recebe status de entrega e respostas do cliente. Cada chamada deve
   ter a assinatura `X-Hub-Signature-256` validada com o App Secret.

## Regras da Meta a considerar

- Mensagens fora da janela de atendimento de 24 horas exigem **templates** aprovados
  previamente (por exemplo, `confirmacao_agendamento`).
- O número precisa estar registrado na Cloud API e verificado no Meta Business Manager.
- Use sempre a versão vigente da Graph API indicada na documentação oficial da Meta.

## Variáveis de ambiente (somente no servidor)

| Variável | Uso |
|---|---|
| `WHATSAPP_TOKEN` | Token de acesso para enviar mensagens |
| `WHATSAPP_PHONE_NUMBER_ID` | Identificador do número da MOVE CAR na Cloud API |
| `WHATSAPP_VERIFY_TOKEN` | Verificação do webhook (escolhido por você) |
| `WHATSAPP_APP_SECRET` | Validação da assinatura dos webhooks |

Armazene essas variáveis no painel da hospedagem ou em um cofre de segredos.
Não as coloque em `config.js`, em `.env` versionado nem no repositório.

## Esboço do endpoint (referência, não ativo)

```js
// Exemplo ilustrativo de servidor. Não é executado pelo site estático.
export async function POST(request) {
  const dados = await request.json();
  const erros = validarAgendamento(dados);            // mesma regra do front, refeita aqui
  if (erros.length) return Response.json({ erros }, { status: 400 });

  await salvarSolicitacao({ ...dados, status: 'pendente', criadoEm: new Date() });
  return Response.json({ status: 'recebido' }, { status: 202 });
}
```

## Consentimento e privacidade (LGPD)

O formulário coleta nome e telefone. Antes de ativar qualquer envio automático:

- publicar uma política de privacidade e linká-la no formulário;
- informar a finalidade do contato (confirmação de agendamento);
- registrar a data e o tipo de consentimento;
- definir por quanto tempo os dados são guardados e como são excluídos a pedido.
