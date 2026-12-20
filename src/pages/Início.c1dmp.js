// Brinca Brinquedos — código da página Início (home)
// Identidade da marca (novo layout, ver docs/guia-layout.md):
//   creme #FAF5ED · azul-marinho #212A46 · coral #DE7456 (botão #C8492E)
//   amarelo #ECC358 · verde-menta #599C7B (paleta oficial, cofre Marca/Identidade.md)
//   Fontes: Baloo 2 (logo) · Fredoka (títulos) + Nunito Sans (texto).
// O layout visual (seções, posições, galerias da loja) vive no editor da Wix;
// este arquivo só ajusta conteúdo e estilo de elementos que já existem.
// Tudo é opcional: se um elemento não existir na página, o código só pula.
import wixWindow from 'wix-window-frontend';

const COR = {
  marinho: '#212A46',
  texto: '#3A4563',
  coral: '#DE7456',
  botao: '#C8492E',
  botaoHover: '#A93C25',
  creme: '#FAF5ED',
};

// Executa sem quebrar o resto se o elemento não existir
function el(id, fn) {
  try {
    const e = $w(id);
    if (e && e.id) fn(e);
  } catch (err) {
    // elemento ausente nesta página
  }
}

// Estilo de botão da marca. Só cores, bordas e raio: tamanho e posição
// continuam os do editor. Nem todo desenho de botão aceita todos os estilos;
// cada um vai num try para um estilo recusado não derrubar os outros.
function estiloBotao(b, tipo) {
  const s = tipo === 'secundario'
    ? { fundo: 'rgba(0,0,0,0)', texto: COR.marinho, borda: COR.marinho, hover: COR.marinho, hoverTexto: COR.creme }
    : tipo === 'escuro'
      ? { fundo: COR.marinho, texto: COR.creme, borda: COR.marinho, hover: '#121A30', hoverTexto: COR.creme }
      : { fundo: COR.botao, texto: '#FFFFFF', borda: COR.botao, hover: COR.botaoHover, hoverTexto: '#FFFFFF' };
  const passos = [
    () => (b.style.backgroundColor = s.fundo),
    () => (b.style.color = s.texto),
    () => (b.style.borderColor = s.borda),
    () => (b.style.borderWidth = tipo === 'secundario' ? '2px' : '0px'),
    () => (b.style.borderRadius = '14px'),
    () => (b.style.hover.backgroundColor = s.hover),
    () => (b.style.hover.color = s.hoverTexto),
  ];
  passos.forEach((p) => {
    try { p(); } catch (e) {}
  });
}

// Botões da home, pelo texto atual deles (os IDs mudam entre templates).
// rotulo: texto novo (null = mantém); tipo: primario | secundario | escuro.
const BOTOES = {
  'confira nossas ofertas': { rotulo: 'Explorar os brinquedos', tipo: 'primario' },
  'explore nossa loja': { rotulo: 'Explorar os brinquedos', tipo: 'primario' },
  'explorar os brinquedos': { rotulo: null, tipo: 'primario' },
  'adicionar ao carrinho': { rotulo: null, tipo: 'primario' },
  'ver produto': { rotulo: null, tipo: 'secundario' },
  'cadastrar': { rotulo: null, tipo: 'escuro' },
};

// Textos de exemplo que sobraram do template e aparecem no site publicado
const SOBRA_TEMPLATE = /^\s*(sou um par[aá]grafo|i'?m a paragraph)/i;

// Títulos de seção que já existem no editor, com o texto do novo layout
const TITULOS = [
  { de: /^\W*produtos? (em )?destaque\W*$/i, para: 'Na prateleira' },
  { de: /^\W*perguntas frequentes\W*$/i, para: 'Perguntas frequentes' },
];

function tituloSecao(texto) {
  return `<h2 style="font-family:Fredoka,sans-serif;font-size:44px;line-height:1.05;color:${COR.marinho};font-weight:600;margin:0">${texto}</h2>`;
}

$w.onReady(() => {
  // Hero — título e descrição nativos, ao lado do banner.
  // Sem transform: a posição certa é a do editor (um translate antigo
  // empurrava o texto para trás da galeria e ele sumia no site publicado).
  el('#text30', (titulo) => {
    titulo.html = `<h1 style="font-family:Fredoka,sans-serif;font-size:56px;line-height:1;letter-spacing:-0.01em;color:${COR.marinho};font-weight:600;margin:0">Brincar é coisa <span style="color:${COR.coral}">séria.</span></h1>`;
    titulo.show();
    titulo.expand();
  });

  el('#text31', (descricao) => {
    descricao.html = `<p style="font-family:'Nunito Sans',sans-serif;font-size:20px;line-height:1.5;color:${COR.texto};margin:0">Brinquedos educativos para brincar longe da tela: mãos ocupadas, cabeça trabalhando.</p>`;
    descricao.show();
    descricao.expand();
  });

  // Topo antigo só na home: faixa preta de frete grátis e menu
  // "Início / Loja / Meus pedidos". Nas outras páginas o cabeçalho
  // nativo continua, para o checkout não quebrar.
  el('#topbarHtml', (e) => e.hide());
  el('#horizontalMenu1', (e) => e.hide());

  // Some com o texto de exemplo do template ("Sou um parágrafo...")
  // e põe os títulos de seção no texto e na fonte do novo layout.
  try {
    $w('Text').forEach((t) => {
      try {
        if (t.id === 'text30' || t.id === 'text31') return;
        const texto = (t.text || '').trim();
        if (SOBRA_TEMPLATE.test(texto)) {
          t.collapse();
          return;
        }
        const titulo = TITULOS.find((r) => r.de.test(texto));
        if (titulo) t.html = tituloSecao(titulo.para);
      } catch (e) {}
    });
  } catch (e) {}

  // Botões na cor da marca (e rótulos novos onde o layout pede)
  try {
    $w('Button').forEach((b) => {
      try {
        const regra = BOTOES[(b.label || '').trim().toLowerCase()];
        if (!regra) return;
        if (regra.rotulo) b.label = regra.rotulo;
        estiloBotao(b, regra.tipo);
      } catch (e) {}
    });
  } catch (e) {}

  // No celular o hero fica em 1 coluna (texto primeiro, banner depois)
  // — o posicionamento é do editor; aqui só registramos o formato.
  void wixWindow.formFactor;
});
