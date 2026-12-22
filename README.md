# Ponto 22 · A pizzaria do Goti

Vitrine interativa da Ponto 22 em Itapira, SP. Escolha um sabor, gire a pizza em 3D e combine duas metades antes de revisar o pedido.

[**Abrir o site**](https://valterfute-debug.github.io/ponto-22/) · [Manutenção](docs/manutencao.md) · [Testes e publicação](docs/publicacao.md)

> **Demonstração.** O Pix é ilustrativo. Nenhum pagamento é processado e nenhum pedido é enviado à pizzaria. Para consultar o atendimento da loja, acesse o [cardápio oficial](https://ponto22.agilizae.com.br/home).

<p align="center">
  <img src="assets/images/meio-a-meio.jpg" width="29%" alt="Pizza meio a meio da Ponto 22">
  <img src="assets/images/logo.jpg" width="24%" alt="Ponto 22">
  <img src="assets/images/fachada.jpg" width="22%" alt="Fachada da pizzaria em Itapira">
</p>

## Experiência

- **Cardápio** com 35 sabores de pizza, 29 bebidas, favoritos locais, busca e ordenação por preço ou nome.
- **Bebidas em 3D** com copo já servido, giro por arraste e animação opcional. O cliente pode adicionar a bebida durante a animação.
- **Monte sua Pizza** com uma a cinco escolhas entre 18 ingredientes. A seleção atualiza a cobertura ilustrativa. Os sabores prontos têm adicionais de acordo com o tamanho e o produto.
- **Fonte** · [Agilizaê](https://ponto22.agilizae.com.br/home), consulta de 22/12/2026. O catálogo é uma fotografia da oferta e não sincroniza estoque automaticamente.
- **Montador** com tamanhos grande e broto, giro por toque ou mouse e alternativa 2D quando o WebGL está indisponível.
- **Carrinho** com edição de quantidade, observações, cálculo do subtotal e cópia da lista.
- **Checkout demonstrativo** com entrega ou retirada, revisão, Pix simulado e acompanhamento das etapas.

## Executar localmente

O site é estático e inclui o Three.js, as fontes e as imagens no repositório. Não exige compilação. Com Git e Python disponíveis, rode os comandos abaixo.

```sh
git clone https://github.com/valterfute-debug/ponto-22.git
cd ponto-22
python -m http.server 8000 --bind 127.0.0.1
```

Abra [localhost:8000](http://127.0.0.1:8000/). As dependências de testes são opcionais para navegar.

## Onde editar

| Caminho | Responsabilidade |
| --- | --- |
| [index.html](index.html) | Conteúdo, navegação e estrutura dos painéis |
| [css](css/) | Layout, identidade visual, loja e montador |
| [js/inicio.js](js/inicio.js) e [js/imagens.js](js/imagens.js) | Carrossel, atalhos e referências das fotos |
| [js/cardapio.js](js/cardapio.js) | Sabores, ingredientes e preços em centavos |
| [js/escolhas.js](js/escolhas.js) | Favoritos, ingredientes e adicionais |
| [js/loja.js](js/loja.js) | Busca, personalização, regras de preço e carrinho |
| [js/coberturas.js](js/coberturas.js) | Ingredientes em 3D, sombras, trajetórias e pouso por metade |
| [js/pizza-3d.js](js/pizza-3d.js) | Massa, cobertura ilustrativa, câmera e gestos |
| [js/bebidas.js](js/bebidas.js) e [css/bebidas.css](css/bebidas.css) | Modelos, rótulos, líquido, gestos e alternativa estática |
| [js/checkout.js](js/checkout.js) | Validação dos campos, taxa e simulação do pedido |
| [assets](assets/) | Imagens, fontes e QR ilustrativo |
| [vendor](vendor/) | Three.js e licença MIT |
| [tests](tests/) | Testes de navegador com Playwright |

## Créditos

Marca e fotos de referência da [Ponto 22](https://www.instagram.com/ponto_22oficial/). O crédito do retrato de Yuri22 está na seção dedicada a ele no site. As ilustrações do montador são aproximações dos ingredientes. As fontes Anton e Barlow Condensed acompanham suas [licenças](assets/fonts/). Consulte os respectivos titulares antes de reutilizar as imagens ou a marca.

Consulte as [fontes dos rótulos e instruções de manutenção](docs/bebidas.md). As embalagens são ilustrativas.
