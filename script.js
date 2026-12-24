const $=s=>document.querySelector(s);

const quote='https://wa.me/556294847384?text=';
document.querySelectorAll('[data-quote]').forEach(a=>a.href=quote+encodeURIComponent('Olá, SEU Studio! Gostaria de pedir um orçamento para minha empresa.'));
function menu(open){
 $('#menu').classList.toggle('open',open);
 $('.hamb').setAttribute('aria-expanded',open);
 $('.hamb').textContent=open?'×':'☰';
}
document.addEventListener('click',e=>menu(e.target.matches('.hamb')&&!$('#menu').classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const services=[
 ['Design gráfico','Criamos a identidade visual da sua marca e aplicamos as cores, a tipografia e o logo em embalagens, apresentações e materiais impressos.'],
 ['Web design e UI/UX','Planejamos o caminho do visitante até o contato e criamos landing pages, sites institucionais e interfaces para celular e desktop.'],
 ['Vídeo e imagem','Editamos Reels, cortes de podcast e vídeos institucionais, com animação, tratamento de cor e ritmo pensado para cada canal.'],
 ['Social media','Transformamos as pautas do mês em carrosséis, posts e anúncios que mantêm a identidade da marca em todo o feed.']
];
const steps=[
 ['Alinhamento','Você envia o pedido. Juntos, definimos os formatos, o orçamento e as datas de entrega.'],
 ['Criação','A equipe desenvolve o layout, o protótipo ou a primeira edição do vídeo com base nas referências aprovadas.'],
 ['Revisão','Você recebe uma prévia, confere os detalhes e indica o que precisa de ajuste antes da aprovação.'],
 ['Entrega','Organizamos os arquivos na nuvem e entregamos as versões prontas para publicar ou imprimir.']
];
