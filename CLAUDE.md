# Site DAKZA

Site institucional da DAKZA, em uma página, português do Brasil. A versão no ar é a "Versão anterior azul" do projeto de design "Novo site DAKZA"; a outra, mais nova, está no commit `4991eb4`. O topo (cabeçalho e banner claro) vem do arquivo `Dakza-banner_hero.html` do cliente, com o celular refeito para leitura; Clientes atendidos e Diagnóstico vêm do `Dakza-Her-Clientes-Diagnostico.html` (o diagnóstico com prédio e porcentagem está no commit `53924f4`; o da mesa 3D, no `ba60ce5`; o atual, com a rua e os clientes, foi criado e aprovado em seguida); de Soluções até o rodapé, vem do `Dakza-Equipe-Gestao.html` (as seções anteriores estão no commit `4b5d6c5`); o banner azul anterior está no commit `c0cb203`. HTML, CSS e JavaScript puros: sem dependências e sem build.

## Rodar
Abra `index.html` no navegador ou use `python3 -m http.server 8000`.

## Publicar
Toda alteração do site que chega à branch `main` vai sozinha para o cPanel, por FTP (`.github/workflows/publicar.yml`). Página ou pasta nova precisa entrar na lista desse arquivo.

## Marcos
Versões que o cliente pediu para guardar. Para voltar, restaure os arquivos do site a partir do commit e publique como alteração nova, sem apagar o histórico: o que veio depois continua guardado.
- **Marco 1**, 31/12/2026, commit `595ded1`: rua 3D no diagnóstico, resultados sem identificar clientes e sem os selos.

## Arquivos
- `index.html`: estrutura da página, dentro de `<template id="modelo">`.
- `site.js`: textos dos nichos, logos, e a interação do topo, do banner e dos clientes. `renderVals()` devolve o que o HTML mostra em `{{chaves}}`.
- `diagnostico.js`: perguntas, rua 3D, resultado, mensagem do WhatsApp e PDF. Cada pergunta é um cliente na porta da loja (`falas`): com "Sim", ele atravessa a rua; com "Não", entra. O selo, a barra (`barra()`) e "Diagnóstico concluído" existem para deixar claro que é um diagnóstico: pedido do cliente, não tirar. No resultado, tocar em um cliente (`curtos` são as etiquetas) mostra a ação e o traz de volta. `arruma()` decide o lugar de cada pessoa e `quadro()`, o enquadramento. Mexe sozinho dentro de `#tripe` (marcado com `data-livre`, que o motor não redesenha) e avisa a página com `site.setState({ diag })`: com o resultado pronto, os botões gerais de WhatsApp levam a mesma mensagem.
  Depois da pergunta 10, pede o nome da empresa (opcional), que vai para o PDF e a mensagem. A mensagem leva só os pontos de atenção; o PDF, as 10 respostas. A rua tem 6 lojas (`LOJAS`), na ordem do banner por `SEGMENTO`, e abre na do segmento escolhido (`site.visita`).
- `solucoes.js` e `solucoes.css`: Soluções (Dakza OS, DakzaGO e as três simulações), método, resultados, mensagem editável do WhatsApp e rodapé. Mexe sozinho dentro de `#solucoes`, `#df-end` e `#rodape` (`data-livre`). A mensagem junta as escolhas do visitante: `dakza:segmento` vem do `site.js`; `dakza:answers`, do `diagnostico.js`; `dakza:restart` refaz o diagnóstico. Em `cases`, `simulated: true` mostra "Exemplo ilustrativo" abaixo do setor, que não pode sair enquanto o número não for real (os selos "Dados simulados" e "Caso real" saíram a pedido do cliente). Por pedido do cliente, os resultados não identificam ninguém: sem nome, logo, faturamento ou volume, só setor e proporções a cada 100. O `antes` do caso real está vazio à espera do dado do cliente: não inventar.
- Medição: `MEDIR`, no fim do `site.js`, recebe o código do Google Analytics e o do pixel da Meta. Os dois estão ligados (pixel "Dakza 2027"). A coleta automática da Meta fica desligada (`autoConfig`) e o link do WhatsApp perde o texto durante o clique (`semTexto`), para a mensagem e as respostas não irem ao Google nem à Meta: manter assim. Nada é carregado antes de o visitante aceitar o aviso de cookies (`decide`); o link Cookies, no rodapé, reabre o aviso. Eventos: `diagnostico_inicio`, `diagnostico_fim`, `diagnostico_pdf` e `whatsapp_clique`. O nome da empresa nunca é enviado.
- `motor.js`: motor mínimo de template (`{{valor}}`, `<sc-for>`, `<sc-if>`, `setState`). No HTML, endereço com `{{valor}}` vai em `:href` e `:src`: em `href`, o Google tenta abrir `/{{wa}}` e registra erro 404.
- `styles.css`: estilos, animações e versão de celular. Parte do estilo está inline no `index.html`.
- `assets/`: fotos do topo, logos e, em `solucoes/`, a foto da equipe e os objetos 3D. `cartao.jpg` é a imagem do link compartilhado; `icone-180.png`, o ícone do iPhone.
- `assets/lib/`: Three.js (carrega perto do diagnóstico), jsPDF e fontes do PDF (carregam no resultado). `assets/rua.webp` é a imagem da rua enquanto o 3D carrega ou se o aparelho não tiver 3D.
- `politica-de-privacidade.html` e `termos-de-uso.html`: páginas estáticas. Razão social, CNPJ e cidade vêm do cartão CNPJ; rua, telefones e e-mail pessoal do cartão não vão para o site. O canal para dados é contato@dakza.com.br, sem nome de encarregado. A política descreve o que `diagnostico.js` e `MEDIR` fazem, então mudou lá, revise aqui. Campo por preencher vai em `<mark>`, e a publicação para enquanto houver algum.
- `robots.txt` e `sitemap.xml`: para os buscadores. O domínio é `https://dakza.com.br/`.

No banner, `NICHOS` tem foto, posição da pessoa (`f`) e as 5 perguntas de cada segmento; `INI` é o segmento que abre a página, e a foto dele é a do `preload` no `index.html`. No CSS, `--u` é 1% da largura.

## Regras da marca
- Cores: `#05308C` azul escuro, `#0066FF` azul vivo, `#F7F2EB` bege claro, `#F0E8DD` areia, e branco. A versão azul também usa `#A9C8FF`, `#0059E0` e `#042870`, entre outros tons do desenho original. O banner, os clientes e o diagnóstico usam os tons dos arquivos deles (fundo claro, `#0846b9`, `#0d1934`, entre outros). Não criar outras.
- Todo destaque usa `#0066FF`. Texto pequeno em `#0066FF` sobre `#05308C` tem pouco contraste: use bloco `#0066FF` com texto branco.
- Fontes do site: Outfit (títulos) e Mulish (textos), do Google. O manual pede Bauhaus e Visby CF; a Bauhaus foi testada no ar (commit `905787a`) e o cliente preferiu voltar para a Outfit. Não trocar sem pedido.
- Logo: não alterar proporção, desenho ou efeito. Mínimo de 146 px de largura (38,6 mm no manual), sem contar a assinatura. No topo, `dakza-logo-topo.webp` (logo com Posicionamento, Fidelização e Vendas ao lado), montado em alta a partir da imagem pequena que o cliente enviou; em telas com menos de 350 px e no rodapé, `dakza-logo-azul.png`.
- Não inventar nem redesenhar logos de clientes.
- Referência visual: https://equipeiahub.com (painéis claros flutuando sobre fundo escuro com grade, janelas de aplicativo, brilho, objetos 3D).

## Conteúdo
- Pouca leitura, muita interação, e todo caminho leva ao WhatsApp (54) 99635-7707.
- Não mudar textos nem números sem pedido.
- O manual da marca e as versões anteriores ficam fora deste repositório, em `referencia/` (ignorada pelo git).
