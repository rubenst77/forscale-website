# Homepage — Technology in Motion

A página inicial portuguesa parte de `origin/main` e substitui a sequência anterior (`HomeSequence` e `fold.module.css`).

## Conceito

Papel quente, tinta e o coral do símbolo. Instrument Sans nos títulos da homepage. Geist no texto. O símbolo só aparece na abertura, em camadas, e não se repete nos capítulos.

O scroll é curto: o hero tem 140vh e os três pilares 360vh, num palco sticky. Não há scroll-jack.

## Capítulos

1. Comercial. A imagem real `xlead-product.webp` está numa moldura. O scroll percorre pesquisa de empresas, identificação de contactos e listas comerciais.
2. Eficiência. A informação passa de uma superfície para uma ação pronta a rever. Não é um ecrã de gestão.
3. Presença digital. Uma peça ilustrativa de website reenquadra-se e um pedido aparece ao lado. Não é um projeto de cliente.

Todas as demonstrações dizem que são ilustrativas. Não há clientes, métricas nem referências inventadas.

## Movimento

Desktop largo anima com o scroll, via `motion/react`. Até 980px, cada demonstração corre uma vez ao entrar no ecrã. Com `prefers-reduced-motion`, tudo fica no estado final, empilhado e legível.

O cabeçalho passa a um único tom escuro quando o palco ou o convite final está por baixo.
