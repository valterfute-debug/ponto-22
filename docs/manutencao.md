# Manutenção da Ponto 22

[Início](../README.md) · [Testes e publicação](publicacao.md)

## Atualizar o cardápio

Edite [js/cardapio.js](../js/cardapio.js). Uma pizza ocupa uma linha com nome, preço da grande, preço da broto e descrição, separados por barras verticais.

```text
Calabresa|6600|4330|Calabresa, muçarela, cebola e orégano
```

Os valores são inteiros em centavos. Nesse exemplo, a grande custa R$ 66,00 e a broto R$ 43,30. Zero desabilita um tamanho. Bebidas têm apenas nome e preço.

1. Confira os valores e a disponibilidade com a loja. Se alterar uma oferta em destaque, revise também os atalhos em [index.html](../index.html).
2. Preserve a ordem das linhas existentes. A posição define o identificador do item, usado pelos atalhos, pelo carrinho salvo e pelas coberturas. Os doces começam no índice 25 e bebidas são identificadas pela ausência de descrição.
3. Para incluir ou reordenar itens, revise a classificação, os índices nos scripts, os testes e a compatibilidade dos carrinhos existentes. Confira também as palavras de ingredientes reconhecidas pela função `sauce` em [pizza-3d.js](../js/pizza-3d.js).
4. Teste a busca com e sem acentos, os dois tamanhos e o total do carrinho.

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
