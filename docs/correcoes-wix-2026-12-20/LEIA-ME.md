# Correções da loja publicada: o que o Ney faz no painel Wix

> **Status em 20/12/2026 (autorização do Ney, 01:12): aplicado na loja publicada pela API da Wix.**
> - Feito: produto duplicado "Jogo de Pesca" escondido (não apagado); Instagram corrigido no CMS `EcomHome` (também corrige o ícone do rodapé) e no Código personalizado; WhatsApp pessoal retirado (campo `whatsappUrl` do CMS apagado e "Fale com a gente" trocado para `mailto:suporte@brincabrinquedos.com`); estrelas importadas escondidas e selos tirados na Pesca e no Alfabeto; Pesca abre no kit de 15 peixinhos (R$ 136,90); FAQ de prazo trocado para 8 a 20 dias corridos; promessas sem prova retiradas da home.
> - Páginas de venda novas na Mídia: Pesca `298499_b8c3140d95f64707ad66ed6eb313726a.txt` e Alfabeto `298499_d3ce2bef78944306b87eed8de1b5ae25.txt` (os arquivos desta pasta são cópias delas). O Alfabeto continua abrindo no Kit Completo: trocar para "a partir de R$ 39,90" é decisão do Ney.
> - Ainda é com o Ney: apagar de vez as avaliações dentro do Kudobuzz (passo 1a); o link do Facebook; as decisões em aberto (fontes, "12x sem juros"/"troca em 7 dias", regra ×2 nas variantes, kit padrão do Alfabeto).
> - O Código personalizado diz "Gerado por home-nova/build.mjs", e esse gerador não está neste repositório. Se alguém rodar o build de novo a partir da cópia antiga, as correções voltam.

Varredura de 20/12/2026, comparando o cofre (Agency-Machine › Brinca-Brinquedos), a loja publicada (brincabrinquedos.com) e este repositório.
Tudo aqui depende do painel ou do Editor da Wix (login do Ney). **Nenhum preço oficial muda.** Só se corrige o que aparece errado.

A maior parte da loja nova não está no repositório. Ela vem do **Código personalizado** (painel › Configurações › Avançado › Código personalizado). Os blocos são reconhecidos pelo começo do texto, indicado em cada passo. Para editar: abra o bloco, use Ctrl/Cmd+F, troque o texto, salve. O site publica sozinho.

Ordem sugerida, da mais urgente para a menos urgente.

---

## 1. Avaliações importadas e selos "Mais vendido" / "Mais pedido" (URGENTE)

A loja não tem venda real, mas a Pesca mostra **4.9 (201 Reviews)** e o Alfabeto **4.9 (87 Reviews)**. Uma das avaliações fala até em "alfabeto inglês", sinal de importação do fornecedor. Os selos "Mais vendido" e "Mais pedido" também não têm base. Isso fere a regra 6 do cofre (nunca inventar avaliação) e pode dar problema com o CDC.

**1a. Apagar as avaliações importadas**
Painel › Apps › app de avaliações (Kudobuzz) › Reviews/Avaliações › filtre por "Pesca Magnética de Madeira" e por "Alfabeto, Números e Formas de Madeira" › selecione todas › Excluir. Se o app tiver "importar do AliExpress" ligado, desligue.

**1b. Esconder as estrelas e tirar os selos já (enquanto 1a não acontece)**
Código personalizado › bloco que começa com `(function () { var VENDAS = {` ›

Localizar:
```
var SEMAV = [],
```
Trocar por:
```
var SEMAV = ["pesca-magnética-de-madeira","alfabeto-números-e-formas-de-madeira"],
```
Localizar (o trecho inteiro, de `var SELOS = {` até o `};` dele):
```
var SELOS = {"alfabeto-números-e-formas-de-madeira":[["Kit Completo — Letras + Números + Formas","Mais pedido"]],"pesca-magnética-de-madeira":[["31 peixinhos + 2 varinhas","Mais vendido"]]}
```
Trocar por:
```
var SELOS = {}
```

**1c. Páginas de venda sem selo e com o kit de entrada já marcado**
Na página da Pesca, o kit marcado ao abrir é o de **31 peixinhos (R$ 266,90, de R$ 369,90)**, mas a barra fixa de compra mostra **R$ 136,90**: a mesma página mostra dois preços. No Alfabeto, o kit marcado é o Completo (R$ 144,90), e a regra 7 pede ancorar em "a partir de R$ 39,90".
Os arquivos corrigidos estão nesta pasta. Sem selo, a Pesca abre no kit de 15 peixinhos (R$ 136,90, de R$ 189,90) e o Alfabeto abre no Tabuleiro Letras A–Z (R$ 39,90, de R$ 54,90):
- `venda-pesca-magnetica-de-madeira.txt`
- `venda-alfabeto-numeros-e-formas.txt`

Passo a passo: painel › Mídia do site › Carregar › suba os dois arquivos › clique em cada um › Copiar URL. Depois, Código personalizado › bloco `var VENDAS = {` › troque a URL de cada produto:
- `"pesca-magnética-de-madeira":"https://f7644a30-…/ugd/298499_5e79b15f80b5493689980c7bbb9fc0de.txt"` → a URL nova da Pesca
- `"alfabeto-números-e-formas-de-madeira":"https://f7644a30-…/ugd/298499_afed932e6fd94c5b93ce00fb525a1d99.txt"` → a URL nova do Alfabeto

> Decisão do Ney: se preferir que o Alfabeto continue abrindo no Kit Completo, use o arquivo original e faça só o 1b (sem selo).

---

## 2. Pesca por R$ 159,00 (de R$ 222,90) na home

Não é a Pesca Magnética com preço errado. É um **produto duplicado e antigo, "Jogo de Pesca"** (`/p-gina-de-produto/jogo-de-pesca`), com fotos de outro fornecedor e o texto "Material ecológico e seguro", sem prova. A Pesca Magnética oficial já aparece certa: R$ 136,90 (de R$ 189,90).

**2a.** Painel › Loja › Produtos › "Jogo de Pesca" › desligue **"Mostrar na loja"** (ocultar; não exclua, para preservar o histórico).

**2b.** Código personalizado › bloco que começa com `(function () { var PRODUTOS = [["Mala Educativa"` › apague este item, com a vírgula do fim:
```
["Jogo de Pesca","jogo-de-pesca",222.9,159,"875e67_6efafad646534da88326b9042cc12374~mv2.webp","brinquedos 1-3 3-5",1],
```

**2c. Alfabeto no preço de entrada (regra 7: "a partir de R$ 39,90")**: hoje a home mostra o kit (R$ 199,90 → R$ 144,90).
No mesmo bloco `var PRODUTOS = [["Mala Educativa"`, localizar:
```
"alfabeto-números-e-formas-de-madeira",199.9,144.9,
```
Trocar por:
```
"alfabeto-números-e-formas-de-madeira",54.9,39.9,
```
Faça a mesma troca no bloco que começa com `(function () { if (window.bbCarro) return;` (carrossel do topo).

---

## 3. Instagram errado (@brincabrinquedos, que leva a instagram.com/brincaBrinquedos)

O certo é **@brincabrinquedos_**, no endereço `https://www.instagram.com/brincabrinquedos_/`. Ele aparece em 3 lugares:

**3a. CMS (o código do rodapé lê daqui):** Painel › CMS › coleção **EcomHome** › o único item › campo **instagramUrl** › `https://www.instagram.com/brincabrinquedos_/` › Salvar.

**3b. Ícone do rodapé (Editor):** Editor › rodapé › ícone do Instagram › Link › Endereço web › `https://www.instagram.com/brincabrinquedos_/` › abrir em nova aba › Publicar. (Se o ícone for o `#btnInstagram`, o 3a já resolve, mas confira.)

**3c. Seção "A loja" da home nova:** Código personalizado › bloco com `<div id="bb-nova"` (dentro de `<template>`) ›

Localizar:
```
<a href="https://instagram.com/brincaBrinquedos" target="_blank" rel="noopener">@brincabrinquedos</a>
```
Trocar por:
```
<a href="https://www.instagram.com/brincabrinquedos_/" target="_blank" rel="noopener">@brincabrinquedos_</a>
```
Se o mesmo texto aparecer com barras invertidas (`<a href=\"https:\/\/instagram.com\/brincaBrinquedos\"…`), troque também, mantendo as barras.

Opcional: a loja não tem link para o TikTok @brincabrinquedos_ (`https://www.tiktok.com/@brincabrinquedos_`).

---

## 4. Prazo de entrega contraditório

O FAQ da home diz **"Enviamos em até 2 dias úteis. O prazo total aparece no carrinho…"**. O prazo oficial (cofre) e as páginas de venda dizem **8 a 20 dias corridos**.
Editor › Início › app **Perguntas frequentes** › "Qual o prazo de entrega?" › resposta:
```
O prazo estimado é de 8 a 20 dias corridos, com frete grátis para todo o Brasil. Você acompanha o pedido pelo código de rastreio enviado por e-mail.
```
Na página de venda da Lousa ("O prazo de entrega é calculado na página do produto, a partir do seu CEP") vale alinhar ao mesmo texto quando ela for reeditada.

---

## 5. Promessas sem prova na home nova (regras 1 e 6)

Código personalizado › bloco com `<div id="bb-nova"` › trocas (se aparecerem duas vezes, com e sem barras invertidas, troque as duas):

| Localizar | Trocar por |
|---|---|
| `Brinquedos seguros, educativos e divertidos para todas as idades. Cada um passou pelas nossas mãos antes de chegar à prateleira.` | `Brinquedos educativos para brincar longe da tela: mãos ocupadas, cabeça trabalhando.` |
| `A gente recusa muito mais do que aceita. Antes de ir pra prateleira, todo brinquedo precisa passar por quatro perguntas.` | `Antes de ir pra prateleira, a gente olha cada brinquedo por quatro perguntas.` |
| `Materiais atóxicos e peças do tamanho certo pra idade indicada.` | `Idade indicada e avisos de segurança (como peças pequenas) em cada página de produto.` |

O texto `#text31` da página Início nativa ("Brinquedos seguros, educativos e divertidos…") já foi corrigido no código do repositório: vale quando o repositório for publicado (item 8).

---

## 6. Cores e fonte da marca

A loja publicada usa a paleta antiga (`#1F2A48`, `#FBF5EC`, `#EE6C4D`/`#E0603F`, `#F4C13D`, `#7FC4A4`/`#3E9E78`) e Fredoka no logo. As páginas de venda usam uma terceira paleta (`#22304F`, `#FFF8EF`, `#FF6B4A`, `#FFC53D`, `#6FC7A6`). A oficial (cofre, "manter em TODOS os lugares") é:
creme `#FAF5ED` · coral `#DE7456` · marinho `#212A46` · amarelo `#ECC358` · verde-menta `#599C7B` · logo "brinca" em **Baloo 2**.

- Editor › Design do site › Cores: troque pelas oficiais. Fontes › carregar **Baloo 2**.
- Código personalizado, blocos `#bb-nova`, `#bb-topo` e `.bb-slogan`/carrossel: Localizar/Substituir `#1F2A48`→`#212A46`, `#FBF5EC`→`#FAF5ED`, `#EE6C4D`→`#DE7456`, `#E0603F`→`#DE7456`, `#F4C13D`→`#ECC358`, `#7FC4A4`→`#599C7B`, `#3E9E78`→`#599C7B`. Mantenha `#C8492E` (coral escuro dos botões com texto branco).
- Páginas de venda: na próxima reedição, use as variáveis `--navy:#212A46; --cream:#FAF5ED; --coral:#DE7456; --yellow:#ECC358; --mint:#599C7B`.
- `home.html`, `masterPage.js` e `Início.js` já estão na paleta oficial (item 8).

---

## 7. Nome do site, SEO e textos antigos

- **Nome sem espaço:** a aba e os produtos antigos aparecem como "… | **BrincaBrinquedos**". Painel › Configurações › Informações do site › Nome do site: `Brinca Brinquedos`. Depois, Marketing e SEO › Ferramentas de SEO › Padrões de SEO › Páginas de produto: confira o modelo de título.
- **Sitemap fora do ar:** `brincabrinquedos.com/sitemap.xml` dá 404. Marketing e SEO › Configurações de SEO › confira se "Permitir que mecanismos de busca indexem o site" está ligado. Depois, conecte o Google Search Console pelo próprio painel.
- **Descrições antigas com promessa sem prova:** "Material seguro", "Design seguro", "Peças coloridas e seguras", "Material ecológico e seguro", "Conforto garantido". Aparecem em Mala Educativa, Jogo de Pesca, Pianinho, Abelhinha, Kit Ovinhos, Radinho e Sapatinhos. Reescrever quando as especificações forem conferidas no fornecedor.
- **Foto do fornecedor com texto em inglês** na Pesca ("31 fish 2 fishing rod (No box.)"): Loja › Produtos › Pesca › Mídia › trocar pela foto sem texto.

---

## 8. Publicar o código do repositório

As correções de `home.html`, `src/pages/masterPage.js`, `src/pages/Início.c1dmp.js` e `docs/guia-layout.md` estão na branch de trabalho, **ainda não publicadas**. O site acompanha a branch principal (README): só vai ao ar depois do merge em `master` e do push, ou de `wix publish`, com o ok do Ney.

---

## Decisões que esperam o Ney (nada foi mudado)

1. **Roupa de bebê:** a loja vende 11 roupinhas (Sapatinhos, Macacões, Vestidos, Body, Conjuntos) e tem o menu "Roupa de bebê", mas o cofre define a Brinca como loja de brinquedos educativos. Elas ficam, ou saem do ar?
2. **Produtos fora do Catálogo oficial** e no ar: Mala Educativa, Mini Bateria, Pianinho, Radinho, Abelhinha, Kit Ovinhos, Dinossauro T-Rex e Mochila (elétricos e musicais, fora do ângulo "madeira, sem tela").
3. **WhatsApp (16) 99716-2434** em "Fale com a gente": é linha da loja? Se for pessoal, troque por `mailto:suporte@brincabrinquedos.com` (regra 10).
4. **"Parcele em até 12x sem juros"** e **"Trocas em até 7 dias"**: confirmar que valem (Wix Payments, política de troca).
5. **Variantes maiores da Pesca** (20 a 82 peixinhos, R$ 201,90 a R$ 530,90) e **tabuleiros avulsos do Alfabeto** (Números R$ 47,90; Formas R$ 43,90): estão no ar, mas não foram passados como preço oficial. Confirmar se seguem a regra (custo AliExpress × 2).
