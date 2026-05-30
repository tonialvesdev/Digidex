# DigiDex Assets para Portfólio

Este pacote contém imagens placeholder originais para usar no seu projeto React DigiDex.

## Importante
As imagens oficiais de Digimon, Tamers e Digivices pertencem aos respectivos donos da marca.
Por isso, este ZIP não redistribui artes oficiais. Ele inclui placeholders criados para estudo/portfólio.

## Estrutura
public/images/tamers/
public/images/digivices/
src/data/tamers.js
src/data/digivices.js

## Como usar no React
Copie as pastas `public` e `src/data` para dentro do seu projeto.

Exemplo:
```jsx
import { tamers } from "./data/tamers";

function TamerCard({ tamer }) {
  return (
    <article>
      <img src={tamer.image} alt={`Imagem de ${tamer.name}`} />
      <h3>{tamer.name}</h3>
      <p>Parceiro: {tamer.partner}</p>
    </article>
  );
}
```

## Footer recomendado
Projeto criado para fins de portfólio/estudo. Digimon pertence aos seus respectivos proprietários.
