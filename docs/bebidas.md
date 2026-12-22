# Bebidas em 3D

[Início](../README.md) · [Testes](publicacao.md) · [Catálogo](../js/cardapio.js)

## Fluxo de compra

O painel abre com o copo cheio. **Servir** inicia a animação opcional e **Pular** retorna ao estado final. O botão de compra permanece disponível. Sem WebGL, a miniatura vetorial mantém o produto identificável. O preço vem do catálogo e independe do modelo exibido.

## Manutenção

- Em [bebidas.js](../js/bebidas.js), a função `profile` define recipiente, cor e sabor. Os nomes são convertidos para minúsculas sem acentos. Ao renomear uma bebida, revise também a correspondência de marca em `mount`.
- Guarde os PNGs em [assets/images/bebidas](../assets/images/bebidas/). O desenho do rótulo combina logotipo, fundo e textos em uma textura cilíndrica. Se o arquivo falhar, o nome desenhado permanece disponível.
- A função `pour` aproxima a trajetória do líquido sob gravidade. A superfície, as gotas e o gelo seguem o tempo da cena. O renderizador é reutilizado e as geometrias são descartadas ao fechar o painel.
- Para testar, sirva a raiz com `python -m http.server 8000` e abra [localhost](http://localhost:8000/). Confira giro, quantidade e compra imediata. Rode também a [suíte automatizada](publicacao.md).

## Referências visuais

As embalagens são reconstruções ilustrativas. As marcas pertencem aos respectivos titulares. Os arquivos locais permitem visualizar os rótulos sem buscar recursos externos durante a compra.

| Marca | Referência do logotipo |
| --- | --- |
| Tanqueray | [Site da marca](https://www.tanqueray.com/pt-br) |
| Fanta | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fanta_2023.svg) |
| Guaraná Antarctica | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Guarana-antarctica_2020.svg) |
| Spaten | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Spaten_logo.svg) |
| Red Bull | [Wikipédia](https://en.wikipedia.org/wiki/File:RedBullEnergyDrink.svg) |
| Coca-Cola | [Worldvectorlogo](https://cdn.worldvectorlogo.com/logos/coca-cola-2021.svg) |
| Brahma | [Worldvectorlogo](https://cdn.worldvectorlogo.com/logos/brahma.svg) |
| Budweiser | [Worldvectorlogo](https://cdn.worldvectorlogo.com/logos/budweiser-1.svg) |
| Corona | [Worldvectorlogo](https://cdn.worldvectorlogo.com/logos/corona-extra.svg) |
| Sprite | [Worldvectorlogo](https://cdn.worldvectorlogo.com/logos/sprite-4.svg) |
