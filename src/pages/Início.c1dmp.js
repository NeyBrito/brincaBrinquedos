// Brinca Brinquedos — código da página Início (home)
// Identidade da marca: creme #FFF8EF, azul-marinho #22304F, coral #FF6B4A,
// amarelo #FFC53D, menta #6FC7A6. Slogan: "Brincar é coisa séria".
// O layout visual (cabeçalho, menu em pílula, hero, categorias, produtos)
// vive no editor da Wix; este arquivo só ajusta comportamento na home:
// esconde o topo antigo só aqui e garante o texto do hero visível.
import wixWindow from 'wix-window-frontend';

$w.onReady(() => {
  // Texto do hero — título e descrição nativos, ao lado do banner.
  // Sem transform: o deslocamento por translate(250px, ...) da versão
  // anterior empurrava o texto para trás da galeria do banner e ele
  // não aparecia no site publicado. A posição certa é a do editor;
  // aqui só garantimos o conteúdo, a cor e que os elementos apareçam.
  try {
    const titulo = $w('#text30');
    titulo.html = '<h2 style="font-family:Fredoka,sans-serif;font-size:40px;line-height:1.15;color:#22304F;font-weight:700;margin:0">Brincar é coisa séria</h2>';
    titulo.show();
    titulo.expand();
  } catch (e) {}

  try {
    const descricao = $w('#text31');
    descricao.html = '<p style="font-family:Fredoka,sans-serif;font-size:20px;line-height:1.4;color:#22304F;margin:0">Brinquedos que fazem a imaginação voar!</p>';
    descricao.show();
    descricao.expand();
  } catch (e) {}

  // Topo antigo só na home: faixa preta de frete grátis e menu
  // "Início / Loja / Meus pedidos". Nas outras páginas o cabeçalho
  // nativo continua, para o checkout não quebrar.
  try { $w('#topbarHtml').hide(); } catch (e) {}
  try { $w('#horizontalMenu1').hide(); } catch (e) {}

  // No celular o hero fica em 1 coluna (texto primeiro, banner depois)
  // — o posicionamento é do editor; aqui só registramos o formato.
  void wixWindow.formFactor;
});
