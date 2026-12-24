const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Fundo: ondas nas cores do Java, em baixa resolução para não pesar. Sem WebGL, fica o degradê do CSS.
addEventListener('load',()=>setTimeout(()=>{const c=$('#fundo'),g=c.getContext('webgl',{antialias:false,powerPreference:'low-power'});if(!g)return;
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x},p=g.createProgram();
g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));
g.attachShader(p,sh(g.FRAGMENT_SHADER,`precision mediump float;uniform vec2 r;uniform float t;void main(){vec2 u=gl_FragCoord.xy/r.y*1.3;vec2 q=u;for(int i=1;i<4;i++){float k=float(i);q.x+=.55/k*sin(k*1.7*q.y+t+k);q.y+=.5/k*cos(k*1.5*q.x-t*.8);}
float a=smoothstep(.45,1.,sin(q.x*1.9+q.y)),b=smoothstep(.5,1.,sin(q.y*2.1-q.x*.8+2.));vec3 f=vec3(.031,.035,.051);f+=a*vec3(.04,.19,.42)+b*(1.-a)*(1.-a)*vec3(.27,.105,.015);gl_FragColor=vec4(f,1);}`));
g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return;g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'a');g.vertexAttribPointer(g.getAttribLocation(p,'a'),2,g.FLOAT,false,0,0);
const R=g.getUniformLocation(p,'r'),T=g.getUniformLocation(p,'t');let ult=0;
const des=t=>{g.uniform1f(T,t/9000+2);g.drawArrays(g.TRIANGLES,0,3)},tam=()=>{c.width=innerWidth/10|0;c.height=innerHeight/10|0;g.viewport(0,0,c.width,c.height);g.uniform2f(R,c.width,c.height);des(ult)};
tam();addEventListener('resize',tam);if(!calmo)setTimeout(()=>requestAnimationFrame(function q(t){if(t-ult>66){ult=t;des(t)}requestAnimationFrame(q)}),1500)},600));
// Aparição na rolagem e menu
const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');ob.unobserve(e.target)}}),{rootMargin:'0px 0px -8%'});$$('.rev').forEach(e=>ob.observe(e));
const links=$$('nav a'),on=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('aqui',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50%'});$$('main section').forEach(s=>on.observe(s));
const nav=$('#nav'),menu=$('#menu'),abre=v=>{nav.classList.toggle('aberto',v);menu.setAttribute('aria-expanded',v);menu.textContent=v?'Fechar':'Menu'};menu.onclick=()=>abre(!nav.classList.contains('aberto'));nav.onclick=()=>abre(false);addEventListener('keydown',e=>{if(e.key==='Escape')abre(false)});
const pal=$$('#acende span'),rola=()=>{document.body.classList.toggle('rola',scrollY>500);const b=$('#acende').getBoundingClientRect(),v=(innerHeight*.9-b.top)/(innerHeight*.45);pal.forEach((s,i)=>s.classList.toggle('on',calmo||i/pal.length<v))};addEventListener('scroll',rola,{passive:true});rola();
const hora=()=>$('#hora').textContent=new Date().toLocaleTimeString('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit'});hora();setInterval(hora,30000);
// Transferência com e sem chave de idempotência
let saldo=500,chave=false,ocupado=false;const mostra=()=>$('#saldo').textContent=saldo.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const linha=(a,b='',c='')=>{const li=document.createElement('li'),x=document.createElement('span'),y=document.createElement('span');x.textContent=a;y.textContent=b;y.className=c;li.append(x,y);$('#log').append(li)};
const zerar=()=>{if(ocupado)return;saldo=500;mostra();$('#log').replaceChildren();linha('$ pronto para transferir')},modo=c=>{if(ocupado)return;chave=c;$('#com').setAttribute('aria-pressed',c);$('#sem').setAttribute('aria-pressed',!c);zerar()};
$('#com').onclick=()=>modo(true);$('#sem').onclick=()=>modo(false);$('#zerar').onclick=zerar;
$('#enviar').onclick=()=>{if(ocupado)return;$('#log').replaceChildren();if(saldo<200)return linha('Saldo baixo. Recomece.');ocupado=true;saldo-=100;mostra();linha('1º clique','- R$ 100,00','g');
setTimeout(()=>{if(chave)linha('2º clique, mesma chave','nada debitado','g');else{saldo-=100;mostra();linha('2º clique','- R$ 100,00 de novo','r')}ocupado=false},700)};
// Módulos da Barbearia
const M={agenda:['conta','cep','privacidade'],pagamento:['agenda','privacidade'],conta:['cep','privacidade'],cep:[],admin:['agenda','pagamento','conta','privacidade'],privacidade:[]},faz={agenda:'Serviços, horários e reservas.',pagamento:'Cobrança por Pix ou cartão.',conta:'Cadastro, login e sessão.',cep:'Endereço pelo CEP, com serviço reserva.',admin:'Painel da barbearia.',privacidade:'Consentimento e exclusão de dados (LGPD).'};
const ver=m=>{for(const b of $('#mods').children){const n=b.textContent;b.setAttribute('aria-pressed',n===m);b.className=n===m?'':M[m].includes(n)?'usa':'nao'}const h=document.createElement('h3'),p=document.createElement('p'),q=document.createElement('p');h.textContent=m;p.textContent=faz[m];q.textContent=M[m].length?'Usa: '+M[m].join(', ')+'.':'Não usa nenhum dos outros cinco.';$('#info').replaceChildren(h,p,q);if(m==='agenda'){const r=document.createElement('p');r.textContent='Não conhece o pagamento: quando uma reserva expira, ela publica um evento.';$('#info').append(r)}};
for(const m in M){const b=document.createElement('button');b.type='button';b.textContent=m;b.onclick=()=>ver(m);$('#mods').append(b)}ver('agenda');
$('#filtros').onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const x of $('#filtros').children)x.setAttribute('aria-pressed',x===b);for(const l of $('#tec').children)l.hidden=b.dataset.f!=='todas'&&l.dataset.g!==b.dataset.f};
