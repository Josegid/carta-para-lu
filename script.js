// Personalize this object before sharing your page.
const SITE_CONFIG={from:'Gu',to:'Lu',startDate:'2026-08-16',letter:`Minha Lu,\n\nHoje completamos quatro meses, e eu só consigo agradecer por ter você na minha vida. Desde que você chegou, tantos momentos simples ganharam um brilho diferente. Seu carinho, seu jeito e a alegria de compartilhar os dias com você fazem de você alguém muito especial para mim.\n\nEu sei que, como todo casal, às vezes a gente tem pequenas discussões. Mas elas não diminuem o que sinto por você. O que importa é que a gente continue firme, escolhendo conversar e se entender, mesmo quando o assunto é difícil.\n\nA cada conversa sincera, a cada vez que a gente escuta o outro com carinho e encontra um caminho juntos, nosso relacionamento fica mais forte. Quero continuar aprendendo com você, cuidando do que temos e construindo, lado a lado, uma história cada vez mais bonita.\n\nObrigado por esses quatro meses e por ser tão especial na minha vida. Que venham muitos outros, com amor, parceria, risadas e conversas que sempre nos aproximem.\n\nTe amo muito muito muito, lu!`,memories:[
{image:'assets/foto-01.jpg',caption:'a gente combinandinhos no seu aniversário',alt:'Gu e Lu combinando no aniversário'},
{image:'assets/foto-02.jpg',caption:'seu aniversário caótico, mas que foi super legal e cheio de aventuras',alt:'Comemoração do aniversário da Lu'},
{image:'assets/foto-03.jpg',caption:'seu buquê de namoro',alt:'Buquê de rosas vermelhas'},
{image:'assets/foto-04.jpg',caption:'o primeiro potão de Nutella da lu',alt:'Lu com seu primeiro potão de Nutella'},
{image:'assets/foto-05.jpg',caption:'nossa primeira foto pós pedido',alt:'Gu e Lu juntos depois do pedido de namoro'},
{image:'assets/foto-06.jpg',caption:'zequinha quando chegou',alt:'Zequinha, o presente de pelúcia'},
{image:'assets/foto-07.jpg',caption:'sua primeira vez na minha casinha',alt:'Gu e Lu compartilhando um momento em casa'},
{image:'assets/foto-08.jpg',caption:'nosso primeiro mês de namoro',alt:'Gu e Lu juntinhos no primeiro mês de namoro'},
{image:'assets/foto-09.jpg',caption:'a lu dodói',alt:'Lu descansando enquanto está dodói'},
{image:'assets/foto-10.jpg',caption:'a gente após uma semana de luta distantes',alt:'Gu e Lu juntos depois de uma semana longe'},
{image:'assets/foto-11.jpg',caption:'primeira vez oficialmente na minha casinha',alt:'Gu e Lu no elevador a caminho de casa'},
{image:'assets/foto-12.jpg',caption:'aquele passeio cultural que tem que ter',alt:'Gu e Lu em um passeio cultural'},
{image:'assets/foto-13.jpg',caption:'cineminha sem nossa pet pessoa favorita (futura namorada de josé)',alt:'Gu e Lu no cineminha'},
{image:'assets/foto-14.jpg',caption:'conhecendo Miguelzinho e seu papis',alt:'Gu e Lu conhecendo Miguelzinho e o pai dele'},
{image:'assets/foto-15.jpg',caption:'nosso primeiro passeio com jake',alt:'Gu e Lu passeando com Jake'},
{image:'assets/foto-16.jpg',caption:'eu e meu parceiro máximo jake',alt:'Gu e Jake, parceiros máximos'},
{image:'assets/nossa-historia-01.jpeg',caption:'Eu e Jake de novo, porque a gente pode 😎',alt:'Gu e Lu ao lado de Jake'},
{image:'assets/nossa-historia-02.jpeg',caption:'Nossa corridinha super cansativa',alt:'Gu e Lu depois da corrida à noite'},
{image:'assets/nossa-historia-03.jpeg',caption:'A Lu aprendendo a andar de bicicleta',alt:'Lu pedalando em um caminho no parque'},
{image:'assets/nossa-historia-04.jpeg',caption:'Aquele passeio cultural que tem que ter, parte 2',alt:'Lu explorando uma atividade interativa em uma exposição'},
{image:'assets/nossa-historia-05.jpeg',caption:'Suas primeiras flores',alt:'Buquê de flores cor-de-rosa dado a Lu'},
{image:'assets/nossa-historia-06.jpeg',caption:'Onde tudo começou',alt:'Captura da primeira conversa entre Gu e Lu'}
]};
const $=(s)=>document.querySelector(s);const $$=(s)=>document.querySelectorAll(s);
function renderConfig(){ $$('[data-config="from"]').forEach(e=>e.textContent=SITE_CONFIG.from);$$('[data-config="to"]').forEach(e=>e.textContent=SITE_CONFIG.to);const gallery=$('#gallery');gallery.innerHTML=SITE_CONFIG.memories.map((m,i)=>`<figure class="polaroid" style="--tilt:${[-3,2,-1][i%3]}deg"><img src="${m.image}" alt="${m.alt}"><figcaption>${m.caption}</figcaption></figure>`).join('');const d=new Date(SITE_CONFIG.startDate+'T00:00:00');$('#start-date-label').textContent=new Intl.DateTimeFormat('pt-BR',{day:'numeric',month:'long',year:'numeric'}).format(d);const days=Math.max(0,Math.floor((new Date().setHours(0,0,0,0)-d.getTime())/86400000));$('#days').textContent=days.toLocaleString('pt-BR');$('#today-date').textContent=new Intl.DateTimeFormat('pt-BR',{day:'numeric',month:'long',year:'numeric'}).format(new Date())}
let typingTimer;function typeLetter(){clearInterval(typingTimer);const target=$('#letter-body');target.classList.remove('done');target.textContent='';let i=0;const message=SITE_CONFIG.letter;typingTimer=setInterval(()=>{target.textContent=message.slice(0,i++);if(i>message.length){clearInterval(typingTimer);target.classList.add('done')}},26)}
function openLetter(){const env=$('#envelope');env.classList.add('is-open');$('#envelope-scene').classList.add('opened');$('#carta').scrollIntoView({behavior:'smooth',block:'start'});setTimeout(typeLetter,850)}
$('#open-letter').addEventListener('click',openLetter);$('#replay-letter').addEventListener('click',typeLetter);
const audio=$('#love-song'),musicButton=$('#music-toggle');musicButton.addEventListener('click',async()=>{if(audio.paused){try{await audio.play();musicButton.setAttribute('aria-pressed','true');$('#music-label').textContent='Pausar música'}catch{$('#music-label').textContent='Adicione sua música'}}else{audio.pause();musicButton.setAttribute('aria-pressed','false');$('#music-label').textContent='Ligar música'}});
function makePetal(){const p=document.createElement('span');p.className='petal '+(Math.random()>.55?'heart':'');p.textContent=p.classList.contains('heart')?'♥':'✿';p.style.left=Math.random()*100+'vw';p.style.fontSize=(10+Math.random()*15)+'px';p.style.animationDuration=(8+Math.random()*10)+'s';$('#petals').appendChild(p);setTimeout(()=>p.remove(),19000)}setInterval(makePetal,950);
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});$$('.section-heading,.letter-card,.polaroid,.together-card').forEach(e=>{e.classList.add('reveal');observer.observe(e)});
renderConfig();


