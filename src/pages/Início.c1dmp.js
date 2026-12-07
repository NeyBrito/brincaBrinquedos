// Depoimentos rodando: 3 por vez no computador, 1 no celular, troca a cada 5s
import wixWindow from 'wix-window-frontend';

$w.onReady(function () {
  const ds = $w('#depoimentosDataset');
  const lista = $w('#repeaterDepoimentos');
  ds.onReady(async () => {
    if (wixWindow.formFactor === 'Mobile') await ds.setPageSize(1);
    setInterval(async () => {
      try {
        await lista.hide('fade', { duration: 300 });
        if (ds.hasNextPage()) await ds.nextPage();
        else await ds.loadPage(1);
        await lista.show('fade', { duration: 300 });
      } catch (err) {
        lista.show();
      }
    }, 5000);
  });
});// brinca-teste
;

$w.onReady(()=>{try{$w('#text25').text='BANNER: '+$w('#image2').src;}catch(e){$w('#text25').text='ERRO: '+e.message;}});
$w.onReady(()=>{try{var u=$w('#image2').src;var id=u.split('/')[3];document.title='BANNERID:'+id;}catch(e){}});

// Hero: título nativo e topo antigo oculto só na home
$w.onReady(() => {
  try { $w('#text30').html = '<h2 style="font-family:Fredoka,sans-serif;font-size:40px;line-height:1.15;color:#22304F;font-weight:700;margin:0">Brincar é coisa séria</h2>'; } catch (e) {}

  try { $w('#topbarHtml').hide(); } catch (e) {}
  try { $w('#horizontalMenu1').hide(); } catch (e) {}
});



$w.onReady(()=>{try{$w('#text31').html='<p style="font-family:Fredoka;font-size:20px;color:#22304F;margin:0">Brinquedos que fazem a imaginação voar!</p>'}catch(e){}});
$w.onReady(()=>{if(wixWindow.formFactor==='Desktop'){try{$w('#text30').html='<h2 style="font-family:Fredoka,sans-serif;font-size:40px;line-height:1.15;color:#22304F;font-weight:700;margin:0;transform:translate(250px,-65px)">Brincar é coisa séria</h2>'}catch(e){}}});
$w.onReady(()=>{if(wixWindow.formFactor==='Desktop'){try{$w('#text31').html='<p style="font-family:Fredoka;font-size:20px;color:#22304F;margin:0;transform:translate(250px,95px)">Brinquedos que fazem a imaginação voar!</p>'}catch(e){}}});