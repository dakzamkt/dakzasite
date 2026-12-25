# Site DAKZA

Site institucional da DAKZA, em uma página, português do Brasil. A versão no ar é a "Versão anterior azul" do projeto de design "Novo site DAKZA"; a outra, mais nova, está no commit `4991eb4`. HTML, CSS e JavaScript puros: sem dependências e sem build.

## Rodar
Abra `index.html` no navegador ou use `python3 -m http.server 8000`.

## Publicar
Toda alteração do site que chega à branch `main` vai sozinha para o cPanel, por FTP (`.github/workflows/publicar.yml`). Página ou pasta nova precisa entrar na lista desse arquivo.

## Arquivos
- `index.html`: estrutura da página, dentro de `<template id="modelo">`.
- `site.js`: textos dos nichos, perguntas do diagnóstico, recursos do DAKZA OS, logos e toda a interação. `renderVals()` devolve o que o HTML mostra em `{{chaves}}`.
- `motor.js`: motor mínimo de template (`{{valor}}`, `<sc-for>`, `<sc-if>`, `setState`).
- `styles.css`: estilos, animações e versão de celular. Parte do estilo está inline no `index.html`.
- `assets/`: fotos do topo, objetos 3D, logos. `cartao.jpg` é a imagem do link compartilhado; `icone-180.png`, o ícone do iPhone.
- `robots.txt` e `sitemap.xml`: para os buscadores. O domínio é `https://dakza.com.br/`.

`predio-0..3.webp` são grades 4x4: o arquivo é o nível de Vendas; a linha, Posicionamento; a coluna, Fidelização.

## Regras da marca
- Cores: `#05308C` azul escuro, `#0066FF` azul vivo, `#F7F2EB` bege claro, `#F0E8DD` areia, e branco. A versão azul também usa `#A9C8FF`, `#0059E0` e `#042870`, entre outros tons do desenho original. Não criar outras.
- Todo destaque usa `#0066FF`. Texto pequeno em `#0066FF` sobre `#05308C` tem pouco contraste: use bloco `#0066FF` com texto branco.
- Fontes do manual: Bauhaus (títulos) e Visby CF (textos). A Bauhaus Bold está em `assets/bauhaus-bold.woff2`, gerada do arquivo oficial com a estrutura consertada para abrir no navegador e o Ô e o Õ, que vinham trocados, no lugar certo. Nos textos segue a Mulish, do Google, até chegar a Visby CF.
- Logo: não alterar proporção, desenho ou efeito. Mínimo de 146 px de largura (38,6 mm no manual), que é a medida no topo e no rodapé. Usar `dakza-logo-azul.png`.
- Não inventar nem redesenhar logos de clientes.
- Referência visual: https://equipeiahub.com (painéis claros flutuando sobre fundo escuro com grade, janelas de aplicativo, brilho, objetos 3D).

## Conteúdo
- Pouca leitura, muita interação, e todo caminho leva ao WhatsApp (54) 99635-7707.
- Não mudar textos nem números sem pedido.
- O manual da marca e as versões anteriores ficam fora deste repositório, em `referencia/` (ignorada pelo git).
