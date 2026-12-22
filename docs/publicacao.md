# Testes e publicação

[Início](../README.md) · [Manutenção](manutencao.md)

## Rodar os testes

Na raiz do projeto, com Python 3.10 ou superior, crie um ambiente virtual.

```sh
python -m venv .venv
source .venv/bin/activate
python -m pip install -r tests/requirements.txt
python -m playwright install chromium
python tests/test_site.py
python tests/test_catalogo.py
python tests/test_3d.py
python tests/test_bebidas.py
```

No PowerShell, use `.\.venv\Scripts\Activate.ps1` para ativar o ambiente. A variável opcional `CHROME_BIN` indica o executável de um Chromium já instalado. Defina `SITE_URL` para testar a versão hospedada em vez do arquivo local.

O [teste de navegador](../tests/test_site.py) usa um contexto isolado por largura. Ele percorre o carrossel, troca tamanho e sabores, gira a pizza, edita a observação e simula o pedido até o avanço de etapa.

| Largura em pixels | Fluxo |
| --- | --- |
| 320 | Retirada com WebGL desativado |
| 390 | Retirada e controles por toque emulados |
| 768 e 1366 | Entrega com endereço de teste |

O [teste de catálogo](../tests/test_catalogo.py) valida os limites de ingredientes, favoritos, adicionais, valores por metade e gin em duas larguras. Atualize os valores de referência quando o cardápio mudar.

O teste de navegação também verifica carregamento de imagens, erros de página e rolagem horizontal. Antes de publicar, confira visualmente a pizza, o enquadramento das fotos e a navegação por teclado.

## Atualizar o GitHub Pages

A branch de desenvolvimento é `main`. O Pages publica a raiz de `gh-pages`. Depois de integrar e testar uma mudança em `main`, confira a diferença e avance a branch de publicação.

```sh
git fetch origin
git diff --stat origin/gh-pages origin/main
git push origin refs/remotes/origin/main:refs/heads/gh-pages
```

Se as branches divergirem, revise os commits antes de prosseguir. Não force a atualização. Acompanhe **pages build and deployment** em [Actions](https://github.com/valterfute-debug/ponto-22/actions). Confirme que a [página pública](https://valterfute-debug.github.io/ponto-22/) carrega imagens, estilos e scripts em seu subdiretório.

Para reverter uma alteração, use `git revert` com o identificador do commit em `main`. Revise e teste o resultado antes de repetir a publicação.

Para verificar o WebGL no Chromium, execute também `python tests/test_3d.py`. O teste acompanha as posições dos ingredientes ao trocar a metade direita e verifica que o modo de movimento reduzido pula a queda.

O [teste de bebidas](../tests/test_bebidas.py) verifica a ilustração estática sem WebGL em 360 px e a compra em 390 e 1366 px. Confere se o copo abre pronto, se a quantidade preserva a cena e a observação e se o carrinho aceita o pedido durante a animação.
