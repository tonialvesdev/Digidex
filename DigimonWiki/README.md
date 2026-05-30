# DigiDex

DigiDex é uma enciclopédia de Digimon construída com React, Vite e JavaScript. O projeto consome a [Digi-API](https://digi-api.com/) para listar e detalhar Digimons, e também inclui dados locais de Tamers e Digivices para complementar a experiência.

## Recursos

- Busca por nome com debounce.
- Listagem paginada com carregamento incremental.
- Cards responsivos com imagens e estados de loading.
- Modal de detalhes com nível, tipo, atributo, descrição e habilidades.
- Tratamento de erro, estado vazio e botão de voltar ao topo.
- Seções locais para Tamers e Digivices.
- Header e favicon personalizados com Tailmon.

## Stack

- React
- Vite
- JavaScript
- CSS responsivo sem framework

## Estrutura de assets

- `public/images/brand`: favicon e recorte da Tailmon usados pela interface.
- `public/images/tamers`: imagens locais dos Tamers.
- `public/images/digivices`: imagens locais dos Digivices.
- `assets/source`: arquivos originais ou auxiliares que não precisam ser servidos diretamente pelo app.

## Como rodar

```bash
npm install
npm run dev
```

Depois acesse o endereço exibido pelo Vite no terminal.

## Scripts

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a build de produção.
- `npm run preview`: visualiza a build localmente.

## Fontes e créditos

Dados principais fornecidos pela [Digi-API](https://digi-api.com/). Informações e referências visuais citam Wikimon, DigimonWiki e assets locais criados para estudo/portfólio.

Digimon e imagens pertencem aos seus respectivos proprietários. Este projeto foi criado para fins de portfólio e estudo.
