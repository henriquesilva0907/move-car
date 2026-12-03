# Imagens do site

Esta pasta recebe as fotos oficiais da MOVE CAR. Enquanto um arquivo não existir,
o site mostra um quadro neutro com a legenda "Foto em breve". Nenhuma imagem
ilustrativa de terceiros é usada no lugar de trabalhos reais.

## Arquivos esperados

| Arquivo | Onde aparece | Proporção sugerida |
|---|---|---|
| `hero-desktop.webp` | Primeira tela no computador (acima de 1024 px) | 16:9 |
| `hero-mobile.webp` | Primeira tela em celular e tablet (até 1024 px) | 9:16 |
| `sobre.jpg` | Seção Sobre (estabelecimento e equipe) | 3:4 ou 4:5 |
| `servico-lavagem.jpg` | Card Lavagem detalhada | 16:10 |
| `servico-higienizacao.jpg` | Card Higienização interna | 16:10 |
| `servico-polimento.jpg` | Card Polimento | 16:10 |
| `servico-vitrificacao.jpg` | Card Vitrificação | 16:10 |
| `galeria-01.jpg` a `galeria-06.jpg` | Galeria (fotos simples) | 4:3 |
| `comparativo-01-antes.jpg` / `comparativo-01-depois.jpg` | Galeria, antes e depois | 16:9, mesmo enquadramento |
| `og-capa.jpg` | Pré-visualização em redes sociais | 1200 × 630 |

## Boas práticas

- Formato JPG ou WebP. Largura de 1600 a 2000 px para o hero e 1200 a 1600 px nas demais.
- Mantenha o mesmo enquadramento nos dois lados do comparativo antes/depois.
- Use nomes sem espaços, vírgulas ou acentos. Mantenha os nomes exatos. Para adicionar novos trabalhos à galeria, use a lista
  `galeria` em `assets/js/config.js` e aponte para novos arquivos.
- Comprima as imagens antes de publicar (o site não faz isso automaticamente).
- Use apenas fotos da própria MOVE CAR, ou com autorização por escrito de quem as fez.
