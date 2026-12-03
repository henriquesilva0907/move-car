# MOVE CAR – Estética Automotiva · Site institucional

Site estático em HTML, CSS e JavaScript puros. Não há etapa de build nem dependências
para instalar. Pode ser publicado em qualquer hospedagem estática (Netlify, Vercel,
Cloudflare Pages, GitHub Pages, hospedagem compartilhada etc.).

---

## 1. Estrutura

```
move-car/
├── index.html                  Página única com as 9 seções
├── robots.txt
├── assets/
│   ├── css/styles.css          Identidade visual, animações e responsividade
│   ├── js/config.js            ★ Dados editáveis: empresa, serviços, galeria, horários
│   ├── js/main.js              Comportamento: render, animações, formulário, galeria
│   └── img/                    Fotos oficiais (ver assets/img/LEIA-ME.md)
└── docs/
    └── INTEGRACAO-WHATSAPP.md  Arquitetura futura com WhatsApp Business Cloud API
```

## 2. Como visualizar localmente

Basta abrir `index.html` no navegador. Para simular um servidor:

```bash
cd move-car
python3 -m http.server 8080
# acesse http://localhost:8080
```

## 3. Checklist antes de publicar

Os itens abaixo dependem de confirmação da empresa. O site não os apresenta como
verdadeiros sem validação.

- [ ] **WhatsApp:** enviar uma mensagem de teste para (11) 94124-1346 e confirmar que o número é da MOVE CAR.
- [ ] **Endereço e ponto no mapa:** confirmar que Rua José Orlando de Macedo, 55 – Grajaú é o endereço correto e que o pino do Google Maps aponta para a MOVE CAR, e não para outro estabelecimento. Se o pino estiver errado, ajuste `mapa.consulta` em `config.js` ou gere outro endereço pelo próprio Google Maps.
- [ ] **Horários:** substituir "A confirmar" em `horarios` (config.js).
- [ ] **Fotos oficiais:** adicionar as imagens em `assets/img/` seguindo `LEIA-ME.md`. Sem elas, aparece o quadro "Foto em breve". Nenhuma imagem de terceiros foi usada.
- [ ] **Trajetória da empresa:** o texto de "Sobre" é institucional e genérico. Complete com a história oficial quando ela for informada. Não há história de fundação inventada.
- [ ] **Instagram:** preencher `empresa.instagram` (config.js). O link aparece no rodapé automaticamente.
- [ ] **Política de privacidade:** o formulário coleta nome e telefone. Publique uma política de privacidade e linke-a no formulário (LGPD).
- [ ] **Domínio:** ao publicar, adicionar `og:url` e `og:image` no `index.html` e um `sitemap.xml` com o domínio final.
- [ ] **Teste em aparelho real:** conferir o menu, o formulário e o botão de WhatsApp em um celular.

## 4. Como editar conteúdo

Quase tudo está em **`assets/js/config.js`**:

| Chave | O que controla |
|---|---|
| `empresa` | Nome, Instagram, endereço |
| `whatsapp` | Número oficial e mensagem padrão dos botões |
| `horarios` | Horários exibidos no rodapé |
| `mapa.consulta` | Endereço usado pelo mapa e pelo "Como chegar" |
| `seo` | Descrição para buscadores |
| `servicos` | Os quatro serviços: nome, resumo, detalhe e foto |
| `motivos` | Os cinco diferenciais da seção "Por que escolher" |
| `galeria` | Cards de antes e depois (duas fotos com o mesmo enquadramento) |

Após editar, basta recarregar a página. Não é necessário mexer no HTML ou no CSS
para trocar textos, serviços ou fotos.

### Adicionar um antes e depois à galeria

A galeria mostra somente cards de antes e depois. Copie o bloco de `galeria` em `config.js` e troque os caminhos:

```js
{
  titulo: "Antes e depois",
  antes: "assets/img/comparativo-02-antes.jpg",
  depois: "assets/img/comparativo-02-depois.jpg",
  alt: "Descrição do trabalho"
}
```

Cada card tem um controle deslizante para comparar e dois botões que ampliam a foto do antes ou do depois (na visualização ampliada, as setas alternam entre as duas).

### Fotos dos serviços

Os quatro cards de serviço usam fotos **ilustrativas** (`assets/img/servico-*.webp`), marcadas no site como "Imagem ilustrativa". Não são trabalhos da MOVE CAR e, se vierem de banco de imagens, é preciso ter licença de uso. Para usar uma foto da própria MOVE CAR, troque o caminho em `foto` e apague `ilustrativa: true` daquele serviço. O campo `posicao` define qual parte da foto fica visível quando ela é cortada no card.

## 5. Formulário e integração com WhatsApp

- O visitante preenche o formulário. O site valida os campos (nome, telefone com DDD, modelo, serviço, data a partir de hoje e horário).
- Ao enviar, abre-se uma conversa com a MOVE CAR no WhatsApp com a mensagem organizada:

  > Olá, MOVE CAR! Gostaria de solicitar um agendamento.
  > Nome: … · Telefone: … · Veículo: … · Serviço: … · Data pretendida: … · Horário: … · Observações: …

- A solicitação **não é apresentada como agendamento confirmado**. A confirmação é feita pela equipe.
- **Nenhuma credencial fica no front-end.** Não há token, chave ou segredo em nenhum arquivo deste projeto.
- Para automatizar confirmações e notificações no futuro, veja `docs/INTEGRACAO-WHATSAPP.md`.

## 6. Experiência, desempenho e acessibilidade

- **Movimento reduzido:** quando o sistema operacional pede menos movimento, as animações e o paralaxe são desligados. O conteúdo aparece direto.
- **Animações leves:** revelação ao rolar, hover nos cards, brilho discreto nos botões e menu animado no celular.
- **Acessibilidade:** HTML semântico, `lang="pt-BR"`, rótulos em todos os campos, foco visível, link para pular o menu, botões com `aria-expanded` e navegação por teclado na galeria (setas e Esc).
- **Imagens:** carregamento preguiçoso (`loading="lazy"`). Imagens ausentes não quebram o layout.
- **SEO:** título, descrição, Open Graph e dados estruturados (`AutomotiveBusiness`) gerados a partir do `config.js`.

## 7. Testes realizados

Os testes abaixo foram feitos com Chrome headless, sem alcance à internet (fontes e mapa não carregam nesse ambiente):

- Sintaxe de `config.js` e `main.js` validada.
- Estrutura HTML: tags balanceadas e todos os `id` referenciados pelo JavaScript existem.
- Renderização em desktop (1440 px) e celular (390 px): hero, sobre, números, serviços, galeria, diferenciais, agendamento, localização e rodapé.
- Formulário: envio inválido bloqueia e mostra mensagens por campo; envio válido gera a mensagem correta com o número oficial.
- Galeria: o card de antes e depois renderiza, e a visualização ampliada alterna entre antes e depois.

**Não testado neste ambiente:** fontes Michroma e Manrope (dependem do Google Fonts), mapa do Google Maps, abertura real do WhatsApp em aparelho e o comportamento em navegadores antigos. Teste esses itens antes de publicar.

## 8. Limitações conhecidas

- Não há fotos oficiais no projeto. O card de antes e depois mostra "foto em breve" até que as imagens sejam adicionadas.
- O mapa usa o incorporado do Google Maps, sem chave de API. A marcação depende da busca pelo endereço.
- O formulário não guarda dados em servidor. Ele só abre a conversa no WhatsApp. Para registrar solicitações, veja a arquitetura em `docs/`.
