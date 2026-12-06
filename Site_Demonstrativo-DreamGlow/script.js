const LUNA="luna.jpg";
const head=(t,c)=>`<div class="hd"><img src="${LUNA}" alt=""><div><b>L.U.N.A.</b><span>Orientação e acolhimento</span></div><span class="tag ${c||''}">${t}</span></div>`;
const idle=()=>head('Protegida')+`<div class="idle"><img src="${LUNA}" alt=""><h4>Estou acompanhando sua navegação</h4><p>Com a sua permissão, leio o conteúdo da página e aviso quando algo parecer perigoso.</p></div>`;
const scan=t=>head('Analisando','w')+`<div class="idle"><h4 class="pulse" style="color:#d6459b">${t}</h4><p>Procurando sinais de ofensa, humilhação ou golpe.</p></div>`;
const D={
d1:{app:`<div class="post"><div class="who"><div class="dot" style="background:#8b5cf6">AS</div><div><b>Ana Souza</b><s>2 h · Público</s></div></div>A vida fica mais leve com amigas 💜<div class="ph"></div>
<div class="cm"><div class="dot" style="background:#1fae8b">M</div><div><b>Mariana</b>Que foto linda! 💕</div></div>
<div class="cm" id="bad"><div class="dot" style="background:#d2305f">J</div><div><b>João123</b><span id="bt">Você é muito feia para querer chamar atenção.</span></div></div></div>`,
steps:[
{h:idle(),a:2200},
{h:scan('Analisando comentário…'),a:2200,fx(e){e.querySelector('#bad').style.background='#f7eaf5'}},
{h:head('Comentário sinalizado','r')+`<h4>Identificamos um comentário potencialmente ofensivo.</h4><p><b>O que fizemos?</b> O comentário foi sinalizado para moderação e ocultado da sua visualização, quando a integração com a plataforma permitir.</p><button class="cta" data-n>Entender o alerta</button>`,fx(e){e.querySelector('#bad').style.background='';e.querySelector('#bad').className='cm hid';e.querySelector('#bt').textContent='⛔ Comentário ocultado pela L.U.N.A.';e.querySelector('.badge').classList.add('on')}},
{h:head('Vamos aprender?','w')+`<h4>Vamos aprender?</h4><p>Identificamos uma possível manifestação de humilhação.</p><div class="q">“Você é muito feia para querer chamar atenção.”</div><p>Essa mensagem usa a aparência física para diminuir e constranger você.</p><button class="cta" data-n>Quero entender</button>`},
{h:head('Apoio educativo')+`<h4>Você não merece ser tratada dessa maneira.</h4><ul><li>Você não precisa mudar sua aparência para ser respeitada.</li><li>Ninguém tem o direito de usar seu corpo para humilhar você.</li><li>Você pode escolher quem acessa suas publicações.</li><li>Você não é obrigada a responder comentários ofensivos.</li></ul><b>Como deseja se proteger?</b><div class="chips"><button class="chip">Ocultar ou restringir</button><button class="chip">Aprender a denunciar</button><button class="chip">Preservar evidências</button><button class="chip">Outras formas de violência verbal</button></div>`,full:1}]},
d2:{app:`<div class="post"><div class="who"><div class="dot" style="background:#8b5cf6">AS</div><div><b>Ana Souza</b><s>2 h · Público</s></div></div>A vida fica mais leve com amigas 💜</div>
<div class="ad" id="ad"><div class="who"><div class="dot" style="background:#e08a1b">TF</div><div><b>Trabalho Fácil</b><s>Patrocinado</s></div></div><div class="box"><b>Ganhe R$ 5.000 por mês trabalhando de casa!</b>Pague apenas R$ 49,90 para garantir sua vaga.<br><u>Quero minha vaga</u></div></div>`,
steps:[
{h:idle(),a:2200},
{h:scan('Analisando anúncio…'),a:2200,fx(e){e.querySelector('#ad').classList.add('scan')}},
{h:head('Possível fraude','r')+`<h4>Cuidado com este anúncio!</h4><p>Identificamos características frequentemente associadas a falsas oportunidades de emprego.</p><div class="q">“Ganhe R$ 5.000 por mês trabalhando de casa! Pague apenas R$ 49,90 para garantir sua vaga.”</div><b>Por que estamos alertando?</b><ul><li>Exigência de pagamento antecipado.</li><li>Promessa de remuneração sem informações verificáveis.</li><li>Possível tentativa de obter dinheiro por meio de uma falsa contratação.</li></ul><p><b>Nossa recomendação:</b> verifique a empresa por canais oficiais antes de fornecer informações ou realizar pagamentos.</p><button class="cta" data-n>Aprender a identificar golpes</button>`,fx(e){e.querySelector('#ad').className='ad blur';e.querySelector('.badge').classList.add('on')},full:1},
{h:head('Guia educativo')+`<h4>O que fazer ao encontrar um anúncio suspeito?</h4><ol><li>Não clique imediatamente. Verifique a origem antes.</li><li>Pesquise a empresa em canais oficiais.</li><li>Não forneça dados pessoais ou bancários.</li><li>Não faça pagamentos antecipados.</li><li>Denuncie o anúncio na rede social.</li><li>Guarde evidências: capturas de tela e endereços.</li></ol>`,full:1}]}};
const timers={};
function show(id,i){const d=D[id],e=document.getElementById(id),s=d.steps[i];
e.querySelector('.sheet').innerHTML=s.h;e.querySelector('.sheet').classList.toggle('full',!!s.full);e.querySelector('.sheet').scrollTop=0;
if(s.fx)s.fx(e);
const n=e.querySelector('[data-n]');if(n)n.onclick=()=>show(id,i+1);
clearTimeout(timers[id]);if(s.a)timers[id]=setTimeout(()=>show(id,i+1),s.a)}
function build(id){const e=document.getElementById(id);
e.innerHTML=`<div class="notch"></div><div class="app"><div class="bar"><span><i>R</i>RedeSocial</span><span style="position:relative"><img class="av" src="${LUNA}" alt=""><span class="badge">1</span></span></div>${D[id].app}</div><div class="sheet"></div>`;show(id,0)}
const started={};
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting&&!started[x.target.id]){started[x.target.id]=1;build(x.target.id)}}),{threshold:.5});
['d1','d2'].forEach(id=>{build(id);clearTimeout(timers[id]);io.observe(document.getElementById(id))});
document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>build(b.dataset.r));
document.getElementById('again').onclick=()=>{['d1','d2'].forEach(build);document.getElementById('demo').scrollIntoView()};
