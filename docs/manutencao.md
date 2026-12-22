# Manutenção da Ponto 22

[Início](../README.md) · [Testes e publicação](publicacao.md)

## Atualizar o cardápio

A referência é o [Agilizaê da Ponto 22](https://ponto22.agilizae.com.br/home). Em 22/12/2026, foram conferidas 98 ofertas, contando separadamente 34 grandes, 34 brotos, uma montagem personalizada e 29 bebidas. Há 35 sabores distintos. A loja indicava falta de comunicação durante a consulta. Confira preços e disponibilidade antes de cada publicação.

1. Edite [cardapio.js](../js/cardapio.js). Os campos `g` e `b` guardam centavos para grande e broto. Zero desativa o tamanho. Bebidas usam apenas `g`. As descrições por tamanho ficam em `desc` e `bDesc`.
2. Preserve os índices de produtos e adicionais. O carrinho e os favoritos locais dependem dessas posições. Para novos produtos, revise também os atalhos em [index.html](../index.html), os filtros em [loja.js](../js/loja.js) e as contagens nos testes. Mantenha a montagem personalizada na última posição ou atualize `customId`.
3. Confira os preços em `paid22` e os tamanhos que habilitam cada conjunto de adicionais. O simulador calcula metade do adicional para cada metade, conforme o indicador de cobrança proporcional no catálogo. O grupo de montagem personalizada usa `ingredients22` e admite repetições até cinco escolhas.
4. Teste a busca com e sem acentos, as opções por tamanho, o preço do carrinho e a retenção dos favoritos na chave `favoritos22`.

## Regras da demonstração

| Escolha | Comportamento |
| --- | --- |
| Grande | Um ou dois sabores. Na combinação, prevalece o maior preço. |
| Broto | Apenas um sabor. |
| Entrega | A função `fee` em [checkout.js](../js/checkout.js) acrescenta R$ 6,00 simulados. |
| Retirada | Sem taxa de entrega. |
| Pix | QR ilustrativo e confirmação manual simulada. |

O carrinho usa a chave `p22` no armazenamento local. O resumo do pedido simulado usa `demo22` no armazenamento da sessão. Use dados de teste nos formulários. Pedidos reais exigiriam integração com a loja e validação do pagamento no servidor.

## Interface e arquivos

O HTML carrega as folhas de estilo na ordem base, loja, montador e identidade. Ajuste cores e tipografia em [identidade.css](../css/identidade.css). As fontes usam caminhos relativos à pasta CSS. Os caminhos definidos pelos scripts para fotos partem do HTML.

Preserve a ordem dos scripts em [index.html](../index.html). O montador utiliza o Three.js local e um canvas de textura. Para revisar a alternativa 2D, execute o teste de 320 pixels, que desativa o WebGL apenas naquele contexto.

## Ingredientes em movimento

O montador usa uma textura ilustrativa de massa gerada por IA em `assets/images/massa.webp`. Sirva o site por HTTP para vê-la. Ao abrir o HTML via protocolo file, o canvas utiliza a base procedural para evitar restrições de origem. Sem WebGL, o site mantém a prévia plana.

Em [coberturas.js](../js/coberturas.js), cada ingrediente recebe uma posição reproduzível a partir do lado, do sabor e do número da porção. Alterar a outra metade preserva os objetos já posicionados. A animação calcula a altura em função do tempo e interrompe a renderização quando os ingredientes assentam. A preferência do sistema por menos movimento pula a queda.
