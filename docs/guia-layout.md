# Novo layout da Brinca Brinquedos: o que fazer no Editor

O código deste repositório só mexe em textos, cores e visibilidade de elementos
que já existem. As seções, a ordem e as posições ficam no Editor da Wix, então
essa parte é manual. Referência visual exata: `home.html` (abre em qualquer navegador).

## O que não pode ser apagado

Estes elementos são usados pelo código. Se forem apagados ou tiverem o ID
trocado, a parte correspondente para de funcionar sem mostrar erro.

| ID no Editor | Onde | Usado por |
|---|---|---|
| `#logoImg` | cabeçalho | `masterPage.js` (logo vinda do CMS) |
| `#topbarHtml` | topo | `masterPage.js` (frases e cor da barra) |
| `#promoHtml`, `#promoLetreiro`, `#promoBarra` | letreiro promocional | `masterPage.js` |
| `#rodape`, `#rodapeHtml`, `#rodapeNome`, `#rodapeMissao`, `#copyText` | rodapé | `masterPage.js` |
| `#btnInstagram`, `#btnWhatsapp` | rodapé | `masterPage.js` (links do CMS) |
| `#bannerDesktop`, `#bannerMobile` | home | `masterPage.js` (versão por aparelho) |
| `#beneficiosDesktop`, `#beneficiosMobile` | home | `masterPage.js` (versão por aparelho) |
| `#text30`, `#text31` | hero da home | `Início.js` (título e frase) |

Também não apague os widgets nativos da Wix Stores (galerias de produto, carrinho,
ícone da sacola, login/membros), nem as páginas de produto, categoria, carrinho,
checkout, meus pedidos e lista de desejos. São eles que fazem a loja funcionar.

## Antes de começar

1. **Cores do site** (Design do site › Cores): creme `#FBF5EC` (fundo),
   azul-marinho `#1F2A48` (texto e títulos), coral `#EE6C4D` (marca),
   coral escuro `#C8492E` (botões), amarelo `#F4C13D`, menta `#7FC4A4`, verde `#3E9E78`.
2. **Fontes** (Design do site › Textos › Fontes › Carregar fontes): adicione
   **Fredoka** (títulos) e **Nunito Sans** (texto), ambas gratuitas no Google Fonts.
   Sem a Fredoka carregada, o título do hero aparece numa fonte substituta.
3. Fundo de todas as faixas da home: creme `#FBF5EC`, a não ser onde está indicado abaixo.

## Home, de cima para baixo

| Ordem | Seção nova | O que fazer com o que existe hoje |
|---|---|---|
| 1 | Barra do topo (marinho, texto creme 14px) | Manter `#topbarHtml`/letreiro. As frases continuam vindo do CMS `EcomHome`. |
| 2 | Cabeçalho: logo, menu, busca, sacola | Deixar **um** menu só. Hoje existem dois quase iguais (menu principal e barra de categorias): mantenha a barra de categorias e apague o outro menu da home. |
| 3 | Hero: título grande à esquerda, ilustração ou banner à direita | Manter `#text30`/`#text31` (o código põe o texto novo). Apagar o parágrafo "Sou um parágrafo..." (o código já o esconde, mas o certo é removê-lo). Botão principal coral, raio 14px. |
| 4 | Faixa de benefícios | Manter `#beneficiosDesktop`/`#beneficiosMobile`. Texto marinho sobre creme, sem ícones em círculo colorido. |
| 5 | "Pra quem é o presente?" (fundo branco, linha marinho 2px em cima e embaixo) | Substitui "Nossas Categorias". Os cartões arredondados (20px) levam às categorias reais: Pelúcias, Carrinhos, Bonecas, Blocos de Montar, Jogos, Educativos, Madeira, Promoções. |
| 6 | "Na prateleira" | A galeria de "Produtos em Destaque" fica aqui. Fotos com cantos de 24px, nome em Fredoka 22px, preço em negrito. **Apagar a segunda lista de produtos ("Brinquedos")**, que hoje repete os mesmos itens. |
| 7 | "Como um brinquedo entra na nossa loja" (fundo `#F3E4CF`) | Seção nova: lista numerada 01–04 com linhas marinho. Conferir se as promessas (selo Inmetro etc.) valem para todos os produtos antes de publicar. |
| 8 | Perguntas frequentes | Manter o FAQ atual; só trocar as cores para marinho sobre creme. |
| 9 | Newsletter (fundo menta `#7FC4A4`, cantos 32px) | Manter o formulário atual. O botão "Cadastrar" fica marinho (o código já aplica). |
| 10 | Rodapé (marinho) | Manter tudo. A cor vem do CMS; sem cor lá, o código usa o marinho da marca. |

A seção "Lista de presentes" do `home.html` depende de um recurso que a loja
ainda não tem: deixe-a de fora até existir.

## No celular

No Editor, troque para a visualização de celular e confira:
o hero em uma coluna (texto primeiro), os cartões de idade/categoria em 2 colunas,
os produtos em 2 colunas e nenhum texto cortado.

## Depois de aplicar

Rode `wix dev` (ou visualize no Editor) e confira: adicionar ao carrinho,
abrir o carrinho, ir ao checkout, login e "Meus pedidos".
