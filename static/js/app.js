/* Луна · app.js — клиент мессенджера. Шифрование и подпись запросов выполняются здесь, в браузере. */
{
const $=s=>document.querySelector(s);
const app=$('#app'),list=$('#list'),ch=$('#ch'),msgs=$('#msgs'),foot=$('#foot'),cmp=$('#cmp'),ta=$('#ta'),go=$('#go'),att=$('#att'),stp=$('#stp'),rpl=$('#rpl'),inw=$('#inw'),dr=$('#dr'),ov=$('#ov'),toastEl=$('#toast'),root=document.documentElement,pinb=$('#pinb'),mbar=$('#mbar'),chb=$('#chb');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I={
menu:'M5.5 7.5h13M5.5 12h13M5.5 16.5h13',send:'M4.5 11.6 20 4.5 15.2 20l-3.4-6.5zM11.8 13.5 20 4.5',
search:'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM20 20l-4.8-4.8',back:'M15 5l-7 7 7 7',close:'M6 6l12 12M18 6 6 18',
phone:'M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4z',
at:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM16 12v1.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-3.5 7.1',
info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 7.6v.01',bell:'M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0',
mute:'M4 10v4h3l5 4V6l-5 4zM16 9.5l5 5M21 9.5l-5 5',pin:'M9 4h6l-1 5 3 3v1.5H7V12l3-3-1-5zM12 13.5V20',
check:'M5 12.5l4.5 4.5L19 7.5',checks:'M2.5 12.5 7 17l9.5-9.5M11.5 16.5l.5.5 9.5-9.5',
image:'M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.5L20 17M15.5 9.5v.01',file:'M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8zM14 3v5h5',
smile:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.5 14a4.5 4.5 0 0 0 7 0M9 9.5v.01M15 9.5v.01',reply:'M10 6 4 12l6 6M4 12h10a6 6 0 0 1 6 6v1',
copy:'M9 9h11v11H9zM5 15H4V4h11v1',trash:'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20a7.5 7.5 0 0 1 15 0',bookmark:'M6.5 3.5h11V21L12 17l-5.5 4z',
users:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6.5 6.5 0 0 1 3.5 6',
mega:'M4 10v4h3l7 4V6l-7 4zM17.5 9a4 4 0 0 1 0 6',
gift:'M4 11h16v9H4zM3 7.5h18V11H3zM12 7.5V20M12 7.5C10 3.5 6 4 6.8 6.5 7.3 8 12 7.5 12 7.5zm0 0c2-4 6-3.5 5.2-1 -.5 1.5-5.2 1-5.2 1z',
pen:'M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4',cam:'M4 8h3l2-2.5h6L17 8h3v11H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
palette:'M12 21a9 9 0 1 1 9-9c0 2.5-2 3.5-4 3.5h-2a2 2 0 0 0-1.4 3.4A1.3 1.3 0 0 1 12 21zM7.5 11.5v.01M10 7.5v.01M14.5 7.5v.01M17 11v.01',
moon:'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z',sun:'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4',
spark:'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z',enter:'M20 5v7a3 3 0 0 1-3 3H5M9 11l-4 4 4 4',
eye:'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
eyeoff:'M3 3l18 18M10.6 6A10 10 0 0 1 12 5.5C18 5.5 21.5 12 21.5 12a17 17 0 0 1-2.8 3.6M6.2 7.5A16 16 0 0 0 2.5 12S6 18.5 12 18.5a9.5 9.5 0 0 0 4-.9M9.9 9.9a3 3 0 0 0 4.2 4.2',
up:'M12 19V6M6 11.5 12 5.5l6 6',share:'M12 15V4M7.5 8.5 12 4l4.5 4.5M5 13v6h14v-6',upload:'M12 16V5M7 9.5 12 4.5l5 5M5 19.5h14',dots:'M12 5.5v.01M12 12v.01M12 18.5v.01',tag:'M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5zM8 8.5v.01',
plus:'M12 5v14M5 12h14',chat:'M5 5h14v10H9l-4 4z',logout:'M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10',
adduser:'M10 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3 20a7 7 0 0 1 12.5-4.3M18 14v6M15 17h6',link:'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
cloud:'M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.6 1.6A3.3 3.3 0 0 0 7 18z',crown2:'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z',shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',ban:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8',poll:'M5 20V10M12 20V4M19 20v-7',fwd:'M14 6l6 6-6 6M20 12H10a6 6 0 0 0-6 6v1',key:'M14.5 9.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0zM13 13l7 7M17 17l2-2M15 19l2-2',hash:'M5 9h14M5 15h14M10 4 8 20M16 4l-2 16',star2:'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z',clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2'
};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const STARP='M12 2.2l2.95 6.1 6.7.9-4.9 4.65 1.2 6.65L12 17.3 6.05 20.5l1.2-6.65L2.35 9.2l6.7-.9z';
const star=()=>`<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="${STARP}" fill="#ffb627" stroke="#e8890c" stroke-width="1.3" stroke-linejoin="round"/><path d="M12 5.2l1.9 3.9" stroke="#fff3c4" stroke-width="1.4" stroke-linecap="round"/></svg>`;
const fmt=n=>Number(n||0).toLocaleString('ru-RU');
const pick=a=>a[Math.random()*a.length|0];
const hash=s=>[...String(s)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const plural=(n,f)=>{const a=Math.abs(n)%100,b=a%10;return f[a>10&&a<20?2:b===1?0:b>=2&&b<=4?1:2]};
const nid=()=>'m'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);

/* символы для узоров */
const SYMP={
star:STARP,heart:'M12 21 3.6 12.7A5 5 0 0 1 12 6.1a5 5 0 0 1 8.4 6.6z',moon:'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z',
bolt:'M13.5 2 4 14h7l-1.5 8L19 10h-7z',crown:'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z',
clover:'M12 4a4 4 0 0 1 0 8a4 4 0 0 1 0-8zM12 12a4 4 0 0 1 0 8a4 4 0 0 1 0-8zM4 12a4 4 0 0 1 8 0a4 4 0 0 1-8 0zM12 12a4 4 0 0 1 8 0a4 4 0 0 1-8 0z',
note:'M9 18a3 3 0 1 1-2-2.8V5l12-2v11a3 3 0 1 1-2-2.8V6.3L9 7.8z',
flower:'M12 2a3.6 3.6 0 0 1 3.4 4.5A3.6 3.6 0 0 1 20 10a3.6 3.6 0 0 1-2.6 5.6A3.6 3.6 0 0 1 12 20a3.6 3.6 0 0 1-5.4-4.4A3.6 3.6 0 0 1 4 10a3.6 3.6 0 0 1 4.6-3.5A3.6 3.6 0 0 1 12 2z'
};
const SYMN={star:'Звезда',heart:'Сердце',moon:'Луна',bolt:'Молния',crown:'Корона',clover:'Клевер',note:'Нота',flower:'Цветок'};
const SYMR={star:'20%',heart:'18%',note:'16%',bolt:'14%',moon:'12%',flower:'10%',clover:'6%',crown:'4%'};
function patt(sym,cx=200,cy=150,col='#000',{k=1,op=.26,vh=300,cl=74}={}){
  const P=SYMP[sym];let h='';const dx=50*k,dy=44*k,sz=21*k;
  for(let r=-1;r*dy<vh+dy;r++)for(let c=-1;c*dx<400+dx;c++){
    const x=c*dx+(r&1?dx/2:0)+10,y=r*dy+12,d=Math.hypot(x-cx,(y-cy)*1.15);if(d<cl)continue;
    const o=op*Math.max(0,1-d/(420*k))+.05;
    h+=`<path d="${P}" transform="translate(${(x-sz/2).toFixed(1)} ${(y-sz/2).toFixed(1)}) scale(${(sz/24).toFixed(3)})" fill="${col}" opacity="${o.toFixed(2)}"/>`}
  return `<svg class="pat" viewBox="0 0 400 ${vh}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${h}</svg>`;
}
function rng(seed){let s=seed%2147483647||7;return()=>(s=s*16807%2147483647)/2147483647}
function sparks(n,seed,col='#fff',vb='0 0 400 300'){
  const r=rng(seed),[,,w,h]=vb.split(' ').map(Number);let s='';
  for(let i=0;i<n;i++)s+=`<g class="tw" style="animation-delay:${(r()*2.2).toFixed(2)}s"><path d="${SPK}" transform="translate(${(r()*w).toFixed(0)} ${(r()*h).toFixed(0)}) scale(${(.5+r()*1.1).toFixed(2)})" fill="${col}" opacity="${(.4+r()*.6).toFixed(2)}"/></g>`;
  return `<svg class="pat spk" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
}

/* каталог подарков */
const GIFTS=[
 {k:'snowman',n:'Снеговик',p:35,c:'#7fb8ff',lim:50000,left:18420,nw:1},{k:'tree',n:'Ёлка',p:75,c:'#3ccf7a',lim:30000,left:6702,nw:1},
 {k:'heart',n:'Сердце',p:15,c:'#ff5c8a'},{k:'bear',n:'Мишка',p:15,c:'#d08b55'},{k:'box',n:'Подарок',p:25,c:'#ff5d8f'},
 {k:'rose',n:'Роза',p:25,c:'#ff4d6d'},{k:'cake',n:'Торт',p:50,c:'#ff9ec0'},{k:'rocket',n:'Ракета',p:50,c:'#5aa8ff'},
 {k:'duck',n:'Уточка',p:20,c:'#ffd23f'},{k:'cat',n:'Котик',p:35,c:'#f5a04a'},{k:'bouquet',n:'Букет',p:40,c:'#f27fae'},{k:'champagne',n:'Шампанское',p:50,c:'#3fae6a'},{k:'ufo',n:'НЛО',p:75,c:'#7fd8ff',lim:20000,left:15210,nw:1},{k:'trophy',n:'Кубок',p:100,c:'#ffc23d'},{k:'crown',n:'Корона',p:150,c:'#ffcf3f',lim:3000,left:1240},{k:'pearl',n:'Жемчужина',p:300,c:'#f5b6d2'},{k:'goldbar',n:'Золотой слиток',p:500,c:'#ffcf3f'},{k:'lamp',n:'Волшебная лампа',p:750,c:'#b98cff'},{k:'orb',n:'Магический шар',p:1000,c:'#9b6cff',lim:8000,left:3120},{k:'chest',n:'Сундук сокровищ',p:1500,c:'#e9a21c',lim:4000,left:1877},{k:'moon',n:'Луна',p:2000,c:'#ffe27a',lim:1000,left:412,nw:1},{k:'egg',n:'Драконье яйцо',p:2500,c:'#2fcf8a',lim:500,left:96,nw:1},{k:'diamond',n:'Бриллиант',p:100,c:'#4cc3f5',lim:10000,left:2391},{k:'ring',n:'Кольцо',p:250,c:'#ffd36b',lim:5000,left:0}
];
const GF=k=>GIFTS.find(g=>g.k===k)||GIFTS[2];
const BACKS=[{n:'Бирюза',c:'#86bcbd',e:'#3f7279',p:'#2f5d63',r:'22%'},{n:'Полночь',c:'#6f73d6',e:'#2a2e78',p:'#1f2260',r:'15%'},{n:'Коралл',c:'#f29a88',e:'#a8474f',p:'#8a333c',r:'18%'},{n:'Мята',c:'#86d9ae',e:'#2f8163',p:'#21644b',r:'20%'},{n:'Золото',c:'#ecc977',e:'#a46d20',p:'#7f5113',r:'4%'},{n:'Сакура',c:'#f3a8c9',e:'#ab4a7d',p:'#893561',r:'12%'},{n:'Графит',c:'#97a0b0',e:'#434a58',p:'#2e343f',r:'9%'}];
const MODELS=[{n:'Классика',f:'',r:'50%'},{n:'Неон',f:'hue-rotate(120deg) saturate(1.3)',r:'12%'},{n:'Аврора',f:'hue-rotate(200deg) saturate(1.2)',r:'8%'},{n:'Карамель',f:'hue-rotate(-30deg) saturate(1.1)',r:'20%'},{n:'Призрак',f:'grayscale(1) brightness(1.25)',r:'5%'},{n:'Негатив',f:'invert(1) hue-rotate(180deg)',r:'2.5%'},{n:'Радуга',f:'',cls:'mrb',r:'1.5%'},{n:'Чистое золото',f:'sepia(1) saturate(3.2) hue-rotate(-12deg) brightness(1.05)',r:'1%'}];
const pickW=(arr,w)=>{const t=arr.reduce((a,x)=>a+w(x),0);let r=Math.random()*t;for(let i=0;i<arr.length;i++){r-=w(arr[i]);if(r<=0)return i}return arr.length-1};
const rollU=()=>({num:1+Math.floor(Math.random()*25000),m:pickW(MODELS,x=>parseFloat(x.r)),b:pickW(BACKS,x=>parseFloat(x.r)),s:SYMS[pickW(SYMS,x=>parseFloat(SYMR[x]))]});
const SYMS=Object.keys(SYMP);
const upCost=g=>Math.max(25,Math.round(GF(g.k).p*.6));
const convVal=g=>Math.round(GF(g.k).p*.85);
const gTitle=g=>GF(g.k).n+(g.u?' #'+fmt(g.u.num):'');
const gSvg=g=>{const M=g.u&&MODELS[g.u.m];const v=giftSVG(g.k,M?M.f:'');return M&&M.cls?v.replace('class="gf"',`class="gf ${M.cls}"`):v};
const gVal=g=>g.sale||g.soldFor||Math.round(GF(g.k).p*3+upCost(g)*5+(g.u?g.u.num%137:0)+40);
const gTotal=k=>{const f=GF(k);return f.lim||20000+hash(k)%40000};
function gBg(g,cx=200,cy=150,seed=1){
  if(g.u){const B=BACKS[g.u.b];return{style:`background:radial-gradient(circle at 50% 50%,${B.c},${B.e} 82%)`,inner:patt(g.u.s,cx,cy,B.p,{op:.55,cl:62})}}
  const c=GF(g.k).c;return{style:`background:radial-gradient(circle at 50% 55%,color-mix(in srgb,${c} 55%,transparent),transparent 72%)`,inner:sparks(16,seed+hash(g.k),c)};
}

/* аватарки */
const GR=[['#ff8a65','#e8566e'],['#7b8cff','#5d5fef'],['#4fd1a5','#2a9d8f'],['#f6c453','#ee8f3b'],['#c084fc','#8b5cf6'],['#5ec8f2','#3b82f6'],['#f472b6','#db2777'],['#6d5a86','#33283f']];
function av(c,s,dot=false){
  let bg='',inner;
  if(c.photo)inner=`<img src="${esc(c.photo)}" alt="">`;
  else if(c.av==='saved'){bg='linear-gradient(135deg,var(--acc),var(--accd))';inner=ic('bookmark')}
  else{const g=GR[(c.g??hash(c.name))%GR.length];bg=`linear-gradient(135deg,${g[0]},${g[1]})`;inner=esc(String(c.name||'?').split(/\s+/).filter(Boolean).slice(0,2).map(w=>[...w][0]).join('').toUpperCase())}
  return `<span class="av" style="width:${s}px;height:${s}px;font-size:${Math.round(s*.38)}px;${bg?'background:'+bg:''}">${inner}${dot?'<i class="on-dot"></i>':''}</span>`;
}

/* оформление */
const THEMES=[{id:'violet',n:'Фиолетовая',acc:'#a395f0',accd:'#8774e1',m1:'#766ac8',m2:'#8774e1'},{id:'ocean',n:'Синяя',acc:'#6ab2f2',accd:'#3390ec',m1:'#2f6ea5',m2:'#3390ec'},{id:'mint',n:'Зелёная',acc:'#6fd38f',accd:'#4fae4e',m1:'#3e8e4a',m2:'#4fae4e'},{id:'sunset',n:'Закат',acc:'#ffa476',accd:'#e0723c',m1:'#c25c35',m2:'#e0723c'},{id:'rose',n:'Розовая',acc:'#ff8fbf',accd:'#d65d93',m1:'#b54b7e',m2:'#d65d93'},{id:'graphite',n:'Графит',acc:'#b8c0cf',accd:'#6b7a90',m1:'#4d5868',m2:'#6b7a90'}];
const BANNERS=[{a:'#9a7cf6',b:'#4a2fa8',s:'star'},{a:'#5cb2ff',b:'#1d4f9e',s:'moon'},{a:'#4fdaa6',b:'#13715a',s:'clover'},{a:'#ffa06a',b:'#b8402f',s:'bolt'},{a:'#ff9ac7',b:'#a8305f',s:'heart'},{a:'#ffd36e',b:'#b0661a',s:'crown'},{a:'#7f8aa2',b:'#2b313d',s:'note'},{a:'#cf8cff',b:'#6c2bb0',s:'flower'}];
const WALLS=[['#dbddbb','#6ba587','#d5d88d','#88b884'],['#fec496','#dd6cb9','#962fbf','#4f5bd5'],['#85d685','#67a3f2','#8fe1d6','#dceb92'],['#8adbf2','#888dec','#e39fea','#679ced'],['#b9e2ff','#eccbff','#a2b4ff','#daeacb'],['#ffc3b0','#ff8fa3','#ffd98e','#e7a0ff'],['#24435e','#4b3470','#1d5559','#5b3a3a']];
const DOOD=c=>`<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M30 40l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z"/><path d="M150 30c-6-8-18-2-14 7l14 13 14-13c4-9-8-15-14-7z"/><circle cx="100" cy="110" r="12"/><path d="M165 120q10-10 20 0t20 0"/><path d="M36 162q8-14 16 0t16 0"/><path d="M118 176a14 14 0 1 0 15-19 11 11 0 0 1-15 19z"/><path d="M188 186l8 8M196 186l-8 8M80 38l8 8M88 38l-8 8"/><rect x="18" y="96" width="20" height="15" rx="4"/><path d="M60 92l6-6M200 70v10M195 75h10"/><path d="M110 60h14v10H110zM112 60v-3h10v3"/></svg>`;
const DC={};const dURL=c=>DC[c]||(DC[c]=`url("data:image/svg+xml,${encodeURIComponent(DOOD(c))}")`);

/* эмодзи */
const EMOJI=[
 ['😀','Смайлы','😀 😃 😄 😁 😆 😅 🤣 😂 🙂 🙃 🫠 😉 😊 😇 🥰 😍 🤩 😘 😗 ☺️ 😚 😙 🥲 😋 😛 😜 🤪 😝 🤑 🤗 🤭 🫢 🤫 🤔 🫡 🤐 🤨 😐 😑 😶 🫥 😏 😒 🙄 😬 😮‍💨 🤥 😌 😔 😪 🤤 😴 😷 🤒 🤕 🤢 🤮 🤧 🥵 🥶 🥴 😵 🤯 🤠 🥳 🥸 😎 🤓 🧐 😕 🫤 😟 🙁 😮 😯 😲 😳 🥺 🥹 😦 😧 😨 😰 😥 😢 😭 😱 😖 😣 😞 😓 😩 😫 🥱 😤 😡 😠 🤬 😈 👿 💀 👻 👽 🤖 💩 😺 😸 😹 😻 😼 😽 🙀 😿 😾'],
 ['👋','Люди','👋 🤚 🖐️ ✋ 🖖 👌 🤌 🤏 ✌️ 🤞 🫰 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 🫶 👐 🤲 🤝 🙏 💅 🤳 💪 🦾 👀 👁️ 👅 👄 🫦 👶 🧒 👦 👧 🧑 👱 👨 🧔 👩 🧓 👴 👵 🙍 🙎 🙅 🙆 💁 🙋 🧏 🙇 🤦 🤷 👮 🕵️ 💂 👷 🤴 👸 🧕 🤵 👰 🤰 🎅 🤶 🦸 🦹 🧙 🧚 🧛 🧜 🧝 💃 🕺 👯 🧖 🧘 👫 👭 👬 💏 💑 👪'],
 ['🐶','Природа','🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐻‍❄️ 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🙈 🙉 🙊 🐔 🐧 🐦 🐤 🦆 🦅 🦉 🦇 🐺 🐗 🐴 🦄 🐝 🐛 🦋 🐌 🐞 🐢 🐍 🦎 🐙 🦑 🦐 🦀 🐡 🐠 🐟 🐬 🐳 🐋 🦈 🐊 🐅 🐆 🦓 🦍 🐘 🦒 🦘 🐪 🐫 🐄 🐎 🐖 🐑 🐐 🦌 🐕 🐩 🐈 🐓 🦃 🦚 🦜 🦢 🕊️ 🐇 🦝 🦔 🌵 🎄 🌲 🌳 🌴 🌱 🌿 ☘️ 🍀 🍁 🍂 🍃 🌷 🌹 🥀 🌺 🌸 🌼 🌻 🌞 🌝 🌚 🌙 ⭐ 🌟 ✨ ⚡ 🔥 🌈 ☀️ ⛅ ☁️ 🌧️ ⛈️ ❄️ ☃️ ⛄ 💧 🌊'],
 ['🍔','Еда','🍏 🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍈 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🥑 🍆 🥔 🥕 🌽 🌶️ 🥒 🥬 🥦 🧄 🧅 🍄 🥜 🍞 🥐 🥖 🥨 🥯 🥞 🧇 🧀 🍖 🍗 🥩 🥓 🍔 🍟 🍕 🌭 🥪 🌮 🌯 🥙 🧆 🥚 🍳 🥘 🍲 🥣 🥗 🍿 🧈 🧂 🥫 🍱 🍘 🍙 🍚 🍛 🍜 🍝 🍠 🍢 🍣 🍤 🍥 🥮 🍡 🥟 🥠 🥡 🍦 🍧 🍨 🍩 🍪 🎂 🍰 🧁 🥧 🍫 🍬 🍭 🍮 🍯 🍼 🥛 ☕ 🍵 🧃 🥤 🧋 🍶 🍺 🍻 🥂 🍷 🥃 🍸 🍹 🧉 🍾'],
 ['⚽','Занятия','⚽ 🏀 🏈 ⚾ 🥎 🎾 🏐 🏉 🥏 🎱 🏓 🏸 🏒 🏑 🥍 🏏 🥅 ⛳ 🏹 🎣 🥊 🥋 🎽 🛹 🛼 ⛸️ 🥌 🎿 ⛷️ 🏂 🏋️ 🤸 ⛹️ 🤺 🤾 🏌️ 🏇 🧗 🚴 🏊 🏄 🏆 🥇 🥈 🥉 🏅 🎖️ 🎗️ 🎫 🎟️ 🎪 🤹 🎭 🎨 🎬 🎤 🎧 🎼 🎹 🥁 🎷 🎺 🎸 🪕 🎻 🎲 ♟️ 🎯 🎳 🎮 🎰 🧩 🎉 🎊 🎈 🎁 🎀 🪅 🪩'],
 ['🚗','Места','🚗 🚕 🚙 🚌 🚎 🏎️ 🚓 🚑 🚒 🚐 🛻 🚚 🚛 🚜 🏍️ 🛵 🚲 🛴 🚨 🚔 🚍 🚘 🚖 🚡 🚠 🚟 🚃 🚋 🚞 🚝 🚄 🚅 🚈 🚂 🚆 🚇 🚊 🚉 ✈️ 🛫 🛬 🛩️ 💺 🛰️ 🚀 🛸 🚁 🛶 ⛵ 🚤 🛥️ 🛳️ ⛴️ 🚢 ⚓ 🗼 🗽 🗿 🏰 🏯 🏟️ 🎡 🎢 🎠 ⛲ ⛱️ 🏖️ 🏝️ 🏜️ 🌋 ⛰️ 🏔️ 🗻 🏕️ ⛺ 🏠 🏡 🏘️ 🏗️ 🏭 🏢 🏬 🏣 🏥 🏦 🏨 🏪 🏫 🏩 💒 🏛️ ⛪ 🕌 🕍 🌃 🏙️ 🌄 🌅 🌆 🌇 🌉 🌌 🎆 🎇'],
 ['💡','Предметы','⌚ 📱 💻 ⌨️ 🖥️ 🖨️ 🖱️ 💽 💾 💿 📀 📷 📸 📹 🎥 📞 ☎️ 📺 📻 🎙️ ⏰ ⏳ 📡 🔋 🔌 💡 🔦 🕯️ 💸 💵 💴 💶 💷 💰 💳 💎 ⚖️ 🧰 🔧 🔨 ⚒️ 🛠️ ⛏️ 🔩 ⚙️ 🧱 🔫 💣 🔪 🗡️ ⚔️ 🛡️ 🔮 📿 🧿 💈 🔭 🔬 💊 💉 🧬 🦠 🧪 🌡️ 🧹 🧺 🧻 🚽 🛁 🧼 🪥 🧽 🔑 🗝️ 🚪 🪑 🛋️ 🛏️ 🧸 🖼️ 🛍️ 🛒 🎁 🎈 🎏 🎀 ✉️ 📩 📨 📧 💌 📦 🏷️ 📜 📄 📑 📊 📈 📉 📅 📆 📇 📋 📁 📂 📰 📓 📔 📒 📕 📗 📘 📙 📚 📖 🔖 📎 🖇️ 📐 📏 📌 📍 ✂️ 🖊️ 🖋️ ✒️ 🖌️ 🖍️ 📝 ✏️ 🔍 🔎 🔏 🔐 🔒 🔓'],
 ['❤️','Символы','❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 💔 ❤️‍🔥 ❤️‍🩹 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 ☮️ ✝️ ☪️ 🕉️ ☯️ 🔯 ♈ ♉ ♊ ♋ ♌ ♍ ♎ ♏ ♐ ♑ ♒ ♓ ⛎ 🆔 ⚛️ 📴 📳 🈶 🈚 🆚 💮 🉐 ㊙️ ㊗️ 🅰️ 🅱️ 🆎 🆑 🅾️ 🆘 ❌ ⭕ 🛑 ⛔ 📛 🚫 💯 💢 ♨️ 🚷 🚯 🚳 🚱 🔞 📵 🚭 ❗ ❕ ❓ ❔ ‼️ ⁉️ 🔅 🔆 〽️ ⚠️ 🚸 🔱 ⚜️ 🔰 ♻️ ✅ 💹 ❇️ ✳️ ❎ 🌐 💠 Ⓜ️ 🌀 💤 🏧 🚾 ♿ 🅿️ 🆗 🆙 🆒 🆕 🆓 🔟 #️⃣ *️⃣ ▶️ ⏸️ ⏯️ ⏹️ ⏺️ ⏭️ ⏮️ ⏩ ⏪ 🔀 🔁 🔂 ◀️ 🔼 🔽 ➡️ ⬅️ ⬆️ ⬇️ ↗️ ↘️ ↙️ ↖️ ↕️ ↔️ 🔄 ➕ ➖ ➗ ✖️ ♾️ 💲 💱 ™️ ©️ ®️ 〰️ ➰ ➿ 🔚 🔙 🔛 🔝 🔜 ✔️ ☑️ 🔘 🔴 🟠 🟡 🟢 🔵 🟣 ⚫ ⚪ 🟤 🔺 🔻 🔸 🔹 🔶 🔷 🔳 🔲 ▪️ ▫️ ◾ ◽ ◼️ ◻️ 🟥 🟧 🟨 🟩 🟦 🟪 ⬛ ⬜ 🟫 🔈 🔇 🔉 🔊 🔔 🔕 📣 📢 💬 💭 🗯️ ♠️ ♣️ ♥️ ♦️ 🃏 🎴 🀄'],
 ['🏁','Флаги','🏁 🚩 🎌 🏴 🏳️ 🏳️‍🌈 🇺🇦 🇵🇱 🇩🇪 🇫🇷 🇮🇹 🇪🇸 🇬🇧 🇺🇸 🇨🇦 🇯🇵 🇰🇷 🇨🇳 🇮🇳 🇧🇷 🇦🇷 🇲🇽 🇹🇷 🇬🇪 🇰🇿 🇦🇿 🇦🇲 🇲🇩 🇱🇹 🇱🇻 🇪🇪 🇫🇮 🇸🇪 🇳🇴 🇩🇰 🇳🇱 🇧🇪 🇨🇭 🇦🇹 🇨🇿 🇸🇰 🇭🇺 🇷🇴 🇧🇬 🇬🇷 🇵🇹 🇮🇪 🇮🇱 🇪🇬 🇦🇪 🇦🇺 🇳🇿']
].map(([i,n,s])=>({i,n,e:s.split(' ')}));
const RXS=['👍','❤️','😂','🔥','😮','😢','🎉','👏'];
let SEG=null;try{SEG=new Intl.Segmenter('ru',{granularity:'grapheme'})}catch(e){}
function jumbo(t){
  if(!t||t.length>40)return 0;const s=t.replace(/\s/g,'');if(!s)return 0;
  if(!/^(?:\p{Extended_Pictographic}|\p{Emoji_Modifier}|\p{Regional_Indicator}|️|‍|⃣|[#*0-9])+$/u.test(s))return 0;
  if(/^[#*0-9]+$/.test(s))return 0;
  const n=SEG?[...SEG.segment(s)].length:[...s].length;return n<=3?n:0;
}

/* локальная база: работает, если общая база недоступна (и для двух вкладок) */
function LocalDB(key){
  let store={};const load=()=>{try{store=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){store={}}};load();
  const subs=new Set();let bc=null,q=0;
  const fire=()=>{if(q)return;q=1;setTimeout(()=>{q=0;subs.forEach(f=>{try{f()}catch(e){console.error(e)}})},0)};
  try{bc=new BroadcastChannel(key);bc.onmessage=()=>{load();fire()}}catch(e){}
  addEventListener('storage',e=>{if(e.key===key){load();fire()}});
  const persist=()=>{try{localStorage.setItem(key,JSON.stringify(store))}catch(e){toast('В браузере не хватает места');throw{code:'quota_exceeded',message:'local storage full'}}bc&&bc.postMessage(1);fire()};
  const meta={fromCache:false,hasPendingWrites:false};
  const cl=v=>v==null?v:JSON.parse(JSON.stringify(v));
  const snap=p=>{const d=store[p];return{id:p.split('/').pop(),exists:!!d,data:()=>cl(d),metadata:meta}};
  const merge=(a,b)=>{for(const k in b){const v=b[k];if(v&&typeof v==='object'&&!Array.isArray(v)&&a[k]&&typeof a[k]==='object'&&!Array.isArray(a[k]))merge(a[k],v);else a[k]=v}return a};
  const mid=()=>'d'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
  const doc=p=>({id:p.split('/').pop(),path:p,get:async()=>snap(p),
    set:async d=>{load();store[p]=cl(d);persist()},
    update:async d=>{load();if(!store[p])throw{code:'invalid_argument',message:'missing'};merge(store[p],cl(d));persist()},
    delete:async()=>{load();delete store[p];persist()},
    onSnapshot:n=>{let last;const f=()=>{const s=JSON.stringify(store[p]);if(s===last)return;last=s;n(snap(p))};subs.add(f);setTimeout(f,0);return()=>subs.delete(f)},
    collection:c=>col(p+'/'+c)});
  const col=(p,F=[],O=null,L=0)=>{
    const run=()=>{const pre=p+'/',dep=p.split('/').length+1;
      let ds=Object.keys(store).filter(k=>k.startsWith(pre)&&k.split('/').length===dep);
      F.forEach(([f,op,v])=>{ds=ds.filter(k=>{const x=store[k][f];switch(op){case '==':return x===v;case '!=':return x!==v;case 'array-contains':return Array.isArray(x)&&x.includes(v);case 'in':return v.includes(x);case '<':return x<v;case '>':return x>v;case '<=':return x<=v;case '>=':return x>=v}return true})});
      if(O){const[f,dir]=O;ds.sort((a,b)=>{const x=store[a][f],y=store[b][f];return((x>y)-(x<y))*(dir==='desc'?-1:1)})}else ds.sort();
      if(L)ds=ds.slice(0,L);const docs=ds.map(snap);return{docs,size:docs.length,empty:!docs.length,docChanges:()=>[],metadata:meta}};
    return{path:p,where:(f,op,v)=>col(p,[...F,[f,op,v]],O,L),orderBy:(f,d='asc')=>col(p,F,[f,d],L),limit:n=>col(p,F,O,n),get:async()=>run(),
      onSnapshot:n=>{let last;const f=()=>{const r=run(),s=JSON.stringify(r.docs.map(d=>[d.id,d.data()]));if(s===last)return;last=s;n(r)};subs.add(f);setTimeout(f,0);return()=>subs.delete(f)},
      doc:id=>doc(p+'/'+(id||mid())),add:async d=>{const r=doc(p+'/'+mid());await r.set(d);return r}};
  };
  return{doc,collection:p=>col(p)};
}

/* свой сервер: бесплатный Firebase (работает в скачанном файле, без аккаунта Claude) */
const FIREBASE_CONFIG=null; /* можно вписать сюда объект firebaseConfig, тогда друзьям ничего вводить не нужно */
const FBV='10.12.2';
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('не загрузился '+src));document.head.append(s)})}
function parseFbCfg(t){
  if(!t)return null;if(typeof t==='object')return t.apiKey&&t.projectId?t:null;
  const o={};['apiKey','authDomain','projectId','storageBucket','messagingSenderId','appId','measurementId'].forEach(k=>{const m=String(t).match(new RegExp(k+'["\']?\\s*:\\s*["\']([^"\']+)["\']'));if(m)o[k]=m[1]});
  return o.apiKey&&o.projectId?o:null;
}
function getFbCfg(){
  try{const m=location.hash.match(/fb=([A-Za-z0-9_\-+/=]+)/);if(m){const c=parseFbCfg(JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g,'+').replace(/_/g,'/'))))));if(c){localStorage.setItem('luna-fb',JSON.stringify(c));history.replaceState(null,'',location.pathname+location.search)}}}catch(e){}
  if(FIREBASE_CONFIG)return parseFbCfg(FIREBASE_CONFIG);
  try{return parseFbCfg(JSON.parse(localStorage.getItem('luna-fb')||'null'))}catch(e){return null}
}
const fbLink=c=>{const b=btoa(unescape(encodeURIComponent(JSON.stringify(c)))).replace(/\+/g,'-').replace(/\//g,'_');return location.href.split('#')[0]+'#fb='+b};
async function FirebaseDB(cfg){
  const base=`https://cdn.jsdelivr.net/npm/firebase@${FBV}/`;
  await loadScript(base+'firebase-app-compat.js');await Promise.all([loadScript(base+'firebase-auth-compat.js'),loadScript(base+'firebase-firestore-compat.js')]);
  const fb=window.firebase;const app=fb.apps.length?fb.app():fb.initializeApp(cfg);
  const auth=fb.auth(app);const me=()=>auth.currentUser&&auth.currentUser.uid;
  const fs=fb.firestore(app),FP=fb.firestore.FieldPath;
  const code=er=>({'permission-denied':'invalid_argument','not-found':'invalid_argument','invalid-argument':'invalid_argument','resource-exhausted':'resource_exhausted','failed-precondition':'invalid_argument'})[er&&er.code]||'unavailable';
  const E=p=>p.catch(er=>{throw{code:code(er),message:er&&er.message}});
  const flat=(o,pre=[],out=[])=>{for(const k in o){const v=o[k];if(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length)flat(v,[...pre,k],out);else out.push([[...pre,k],v===undefined?null:v])}return out};
  const sD=s=>({id:s.id,exists:s.exists,data:()=>s.data(),metadata:{fromCache:s.metadata.fromCache,hasPendingWrites:s.metadata.hasPendingWrites}});
  const sQ=s=>({docs:s.docs.map(sD),size:s.size,empty:s.empty,docChanges:()=>[],metadata:{fromCache:s.metadata.fromCache,hasPendingWrites:s.metadata.hasPendingWrites}});
  const D=ref=>({id:ref.id,path:ref.path,get:()=>E(ref.get()).then(sD),set:d=>E(ref.set(d)),
    update:d=>{const f=flat(d);if(!f.length)return Promise.resolve();const a=[];f.forEach(([p,v])=>a.push(new FP(...p),v));return E(ref.update(...a))},
    delete:()=>E(ref.delete()),onSnapshot:(n,e)=>ref.onSnapshot(s=>n(sD(s)),er=>e&&e({code:code(er),message:er.message})),collection:p=>C(ref.collection(p))});
  const C=q=>({path:q.path,where:(f,o,v)=>C(q.where(f,o,v)),orderBy:(f,d)=>C(q.orderBy(f,d||'asc')),limit:n=>C(q.limit(n)),get:()=>E(q.get()).then(sQ),
    onSnapshot:(n,e)=>q.onSnapshot(s=>n(sQ(s)),er=>e&&e({code:code(er),message:er.message})),doc:id=>D(id?q.doc(id):q.doc()),add:d=>E(q.add(d)).then(D)});
  const db={doc:p=>D(fs.doc(p)),collection:p=>C(fs.collection(p))};
  let mine={t:Date.now(),typing:null};
  const put=()=>me()?fs.doc('presence/'+me()).set(mine).catch(()=>{}):Promise.resolve();
  const room={presence:p=>{mine={...mine,...p,t:Date.now()};delete mine.uid;return put()},
    onPeers:cb=>{let last=[];const emit=()=>{const n=Date.now();cb({peers:last.filter(x=>n-(x.t||0)<80000).map(x=>({by:x.id,isMe:x.id===me(),presence:{uid:x.id,typing:x.typing||null}}))})};
      fs.collection('presence').onSnapshot(s=>{last=s.docs.map(d=>({...d.data(),id:d.id}));emit()},()=>{});setInterval(emit,30000);return()=>{}}};
  put();setInterval(()=>{if(!document.hidden){mine.t=Date.now();put()}},40000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){mine.t=Date.now();put()}});
  addEventListener('pagehide',()=>{mine.t=0;put()});
  auth.onAuthStateChanged(()=>put());
  return{db,auth,room};
}
const FB_RULES=`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function signed() { return request.auth != null; }
    function me() { return request.auth.uid; }
    function owner() {
      return exists(/databases/$(database)/documents/meta/owner)
        && get(/databases/$(database)/documents/meta/owner).data.uid == me();
    }
    function member(rid) { return me() in get(/databases/$(database)/documents/rooms/$(rid)).data.members; }
    match /users/{uid} { allow read: if signed(); allow write: if signed() && me() == uid; }
    match /priv/{uid} { allow read, write: if signed() && me() == uid; }
    match /names/{un} {
      allow read: if signed();
      allow create: if signed() && request.resource.data.uid == me();
      allow delete: if signed() && resource.data.uid == me();
    }
    match /presence/{uid} { allow read: if signed(); allow write: if signed() && me() == uid; }
    match /meta/owner {
      allow read: if signed();
      allow create: if signed() && request.resource.data.uid == me()
        && request.auth.token.email == 'backmounta@luna-users.web.app';
    }
    match /meta/stock { allow read, write: if signed(); }
    match /grants/{id} { allow read: if signed() && (resource.data.to == me() || owner()); allow create: if owner(); }
    match /transfers/{id} {
      allow read: if signed() && (resource.data.to == me() || resource.data.from == me());
      allow create: if signed() && request.resource.data.from == me();
    }
    match /gifts/{id} { allow read, update: if signed(); allow create: if signed() && (request.resource.data.from == me() || request.resource.data.by == me()); }
    match /stories/{id} {
      allow read: if signed();
      allow create: if signed() && request.resource.data.by == me();
      allow update, delete: if signed() && resource.data.by == me();
    }
    match /sv/{id} { allow read, create, delete: if signed(); }
    match /rooms/{rid} {
      allow read: if signed() && (me() in resource.data.members || resource.data.pub == true);
      allow create: if signed() && me() in request.resource.data.members;
      allow update: if signed() && (me() in resource.data.members || resource.data.pub == true);
      match /msgs/{mid} {
        allow read: if signed() && member(rid);
        allow create: if signed() && member(rid) && request.resource.data.from == me();
        allow update: if signed() && member(rid);
        allow delete: if signed() && member(rid);
      }
    }
  }
}`;

/* рисунки подарков — собственные, в объёмном «стикерном» стиле */
let GID=0;
const SPK='M0-6C.6-1.2 1.2-.6 6 0 1.2.6.6 1.2 0 6-.6 1.2-1.2.6-6 0-1.2-.6-.6-1.2 0-6z';
const HEART='M60 102C38 88 15 68 15 44c0-14 10.5-25 24-25 9 0 16 4.6 21 12 5-7.4 12-12 21-12 13.5 0 24 11 24 25 0 24-23 44-45 58z';
function giftSVG0(k,filter=''){
  const u='g'+(++GID);
  const st=s=>s.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('');
  const RG=(id,s,cx=.38,cy=.32,r=.85)=>`<radialGradient id="${u}${id}" cx="${cx}" cy="${cy}" r="${r}">${st(s)}</radialGradient>`;
  const LG=(id,s,x1=0,y1=0,x2=0,y2=1)=>`<linearGradient id="${u}${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st(s)}</linearGradient>`;
  const U=id=>`url(#${u}${id})`;
  const F=`<radialGradient id="${u}S"><stop offset="0" stop-color="#000" stop-opacity=".42"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><radialGradient id="${u}H"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="${u}G"><stop offset="0" stop-color="#ffd36b" stop-opacity=".7"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient>`;
  const sh=(cx=60,cy=109,rx=30,ry=5.5)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx*1.15}" ry="${ry*1.5}" fill="${U('S')}"/>`;
  const hl=(cx,cy,rx,ry,rot=0,o=.85)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx*1.3}" ry="${ry*1.3}" fill="${U('H')}" opacity="${o}" transform="rotate(${rot} ${cx} ${cy})"/>`;
  const tw=(x,y,s,d,c='#fff')=>`<g class="tw" style="animation-delay:${d}s"><path d="${SPK}" transform="translate(${x} ${y}) scale(${s})" fill="${c}"/></g>`;
  const flare=(x,y,s=1,d=0)=>`<g class="flr" style="animation-delay:${d}s"><path d="M0-14 2-2 14 0 2 2 0 14-2 2-14 0-2-2z" transform="translate(${x} ${y}) scale(${s})" fill="#fff"/></g>`;
  const snow=xs=>xs.map(([x,dl,r])=>`<g class="snw" style="animation-delay:${dl}s"><circle cx="${x}" cy="4" r="${r}" fill="#fff" opacity=".95"/></g>`).join('');
  let d='',b='';
  switch(k){
  case 'heart':
    d=RG('a',[[0,'#ffb3c6'],[.33,'#ff4f7d'],[.72,'#e0164f'],[1,'#9c0935']],.34,.28,.9)+`<clipPath id="${u}c"><path d="${HEART}"/></clipPath>`;
    b=sh(60,108,30,5)+`<g class="beat"><path d="${HEART}" fill="${U('a')}"/><g clip-path="${U('c')}"><ellipse cx="78" cy="86" rx="34" ry="22" fill="#6d0424" opacity=".22"/><path d="M90 64c-7 13-17 23-28 31" stroke="#ff9cb7" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6"/><g class="shine"><rect x="18" y="-10" width="13" height="140" fill="#fff" opacity=".32" transform="rotate(24 25 60)"/></g></g>${hl(37,38,11,6.5,-38,.95)}<circle cx="52" cy="28.5" r="2.6" fill="#fff" opacity=".9"/></g>`+
      [[96,40,.26,0],[22,54,.2,.9],[90,78,.18,1.7]].map(([x,y,s,dl])=>`<g class="up" style="animation-delay:${dl}s"><path d="${HEART}" transform="translate(${x-60*s} ${y-60*s}) scale(${s})" fill="#ff7aa2"/></g>`).join('')+tw(28,26,.8,.4)+tw(100,66,.6,1.2);
    break;
  case 'bear':
    d=RG('f',[[0,'#f3c08c'],[.5,'#c98448'],[1,'#83491f']],.4,.3,.85)+RG('m',[[0,'#fff6e8'],[1,'#e6bf94']],.45,.35,.8)+RG('h',[[0,'#ff9db3'],[.5,'#ff3d6b'],[1,'#c4103f']],.35,.3,.8)+RG('n',[[0,'#8a5a40'],[1,'#22110a']],.35,.3,.8)+RG('e',[[0,'#4a4a52'],[1,'#0c0c10']],.35,.3,.8);
    b=sh(60,109,34,5)+`<g class="sq">
<ellipse cx="40" cy="100" rx="11" ry="7.5" fill="${U('f')}"/><ellipse cx="80" cy="100" rx="11" ry="7.5" fill="${U('f')}"/><ellipse cx="40" cy="101" rx="5.5" ry="3.6" fill="#f2cfa6"/><ellipse cx="80" cy="101" rx="5.5" ry="3.6" fill="#f2cfa6"/>
<ellipse cx="60" cy="86" rx="27" ry="22" fill="${U('f')}"/><ellipse cx="60" cy="90" rx="16" ry="13" fill="${U('m')}"/>
<g class="beat"><path d="M60 101c-10.5-6.3-14-11.5-11.6-15.8 2.2-4 8.3-4.2 11.6 0 3.3-4.2 9.4-4 11.6 0 2.4 4.3-1.1 9.5-11.6 15.8z" fill="${U('h')}"/><ellipse cx="54" cy="87" rx="2.6" ry="1.6" fill="#fff" opacity=".8" transform="rotate(-30 54 87)"/></g>
<ellipse cx="43" cy="87" rx="7.5" ry="12" fill="${U('f')}" transform="rotate(-38 43 87)"/><ellipse cx="77" cy="87" rx="7.5" ry="12" fill="${U('f')}" transform="rotate(38 77 87)"/>
<g class="tilt"><circle cx="35.5" cy="29" r="12.5" fill="${U('f')}"/><circle cx="35.5" cy="29.5" r="6.5" fill="#f0c49a"/><circle cx="84.5" cy="29" r="12.5" fill="${U('f')}"/><circle cx="84.5" cy="29.5" r="6.5" fill="#f0c49a"/>
<path d="M85 18.5l-10-6.5v13zM85 18.5l10-6.5v13z" fill="#ff4d6d"/><circle cx="85" cy="18.5" r="3.2" fill="#d81b4a"/>
<circle cx="60" cy="50" r="29" fill="${U('f')}"/>${hl(47,32,10,5,-25,.45)}
<ellipse cx="60" cy="62" rx="14" ry="10.5" fill="${U('m')}"/><ellipse cx="60" cy="56.5" rx="6" ry="4.4" fill="${U('n')}"/><circle cx="58" cy="55" r="1.4" fill="#fff" opacity=".85"/>
<path d="M60 61v3.4M55 66q5 3.6 10 0" stroke="#3a2316" stroke-width="2" fill="none" stroke-linecap="round"/>
<g class="blk"><circle cx="47" cy="47" r="4.2" fill="${U('e')}"/><circle cx="73" cy="47" r="4.2" fill="${U('e')}"/><circle cx="48.5" cy="45.4" r="1.5" fill="#fff"/><circle cx="74.5" cy="45.4" r="1.5" fill="#fff"/></g>
<ellipse cx="40" cy="58" rx="5" ry="3" fill="#ff8fa8" opacity=".55"/><ellipse cx="80" cy="58" rx="5" ry="3" fill="#ff8fa8" opacity=".55"/></g></g>`+tw(22,40,.7,.3)+tw(100,58,.6,1.1);
    break;
  case 'box':
    d=LG('fr',[[0,'#ff8fb6'],[1,'#de2f74']])+LG('lf',[[0,'#ffa6c6'],[1,'#ef4d88']])+LG('sd',[[0,'#c22a66'],[1,'#86123f']])+LG('lt',[[0,'#ffc4d9'],[1,'#ff80ac']],0,0,1,1)+LG('rb',[[0,'#fff3b8'],[.45,'#ffcd4e'],[1,'#e39a1b']],0,0,1,0)+LG('rb2',[[0,'#f2b23a'],[1,'#b07010']]);
    const conf=[[-22,-34,'#ff5c8a',0],[18,-40,'#5ec8f2',.02],[-6,-46,'#ffd36b',.04],[28,-24,'#7cf0b4',.01],[-30,-18,'#b38cff',.03],[8,-30,'#ff9a62',.05]].map(([x,y,c,dl])=>`<g transform="translate(60 54)"><g class="pp" style="--x:${x}px;--y:${y}px;animation-delay:${dl}s"><rect x="-2.5" y="-1.5" width="5" height="3" rx="1" fill="${c}"/></g></g>`).join('');
    b=sh(62,110,38,5)+`<g class="wig">
<polygon points="24,60 40,52 96,52 80,60" fill="#7b0f38"/>${conf}
<rect x="24" y="60" width="56" height="46" rx="4" fill="${U('fr')}"/><polygon points="80,60 96,52 96,98 80,106" fill="${U('sd')}"/>
<rect x="24" y="78" width="56" height="10" fill="${U('rb')}"/><polygon points="80,78 96,70 96,80 80,88" fill="${U('rb2')}"/><rect x="46" y="60" width="12" height="46" fill="${U('rb')}"/>
<rect x="28" y="64" width="6" height="38" rx="3" fill="#fff" opacity=".28"/>
<g class="lid"><polygon points="20,46 38,38 100,38 82,46" fill="${U('lt')}"/><rect x="20" y="46" width="62" height="16" rx="3" fill="${U('lf')}"/><polygon points="82,46 100,38 100,54 82,62" fill="${U('sd')}"/>
<rect x="46" y="46" width="12" height="16" fill="${U('rb')}"/><polygon points="46,46 64,38 76,38 58,46" fill="${U('rb')}"/><polygon points="82,51 100,43 100,49 82,57" fill="${U('rb2')}"/>
<rect x="24" y="48.5" width="30" height="3" rx="1.5" fill="#fff" opacity=".4"/>
<path d="M60 42c-11-15-30-14-26-2 2 6 15 6 26 2z" fill="${U('rb')}"/><path d="M62 42c11-15 30-14 26-2-2 6-15 6-26 2z" fill="${U('rb')}"/>
<path d="M58 41c-8-9-18-10-19-5" stroke="#c07a12" stroke-width="2" fill="none" opacity=".55"/><path d="M64 41c8-9 18-10 19-5" stroke="#c07a12" stroke-width="2" fill="none" opacity=".55"/>
<path d="M59 44l-9 13 7-1.4 3.4 5.4z" fill="${U('rb2')}"/><path d="M63 44l9 13-7-1.4-3.4 5.4z" fill="${U('rb2')}"/>
<ellipse cx="61" cy="42" rx="5.6" ry="4.4" fill="#f5ac26"/>${hl(42,32,4,2,-20,.8)}${hl(80,32,4,2,20,.6)}</g></g>`+tw(18,30,.9,0)+tw(104,30,.7,.7)+tw(100,92,.6,1.3);
    break;
  case 'rose':
    d=RG('p',[[0,'#ff90a5'],[.5,'#f0204e'],[1,'#9e072c']],.45,.35,.78)+RG('p2',[[0,'#ff6d87'],[1,'#a80b31']],.5,.3,.8)+LG('st',[[0,'#66d683'],[1,'#22803d']],0,0,1,0)+LG('lf',[[0,'#86e898'],[1,'#25903f']],0,0,1,1);
    b=sh(60,110,22,4)+`<g class="swy"><path d="M60 108C57 92 63 80 60 64" stroke="${U('st')}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M58.5 96l-5-2 5-2zM61.5 82l5-2-5-2z" fill="#2a8a46"/>
<path d="M59 92c-16-1-24-10-24-18 12 0 21 7 24 18z" fill="${U('lf')}"/><path d="M58 91c-7-4-13-9-17-15" stroke="#1f7a3a" stroke-width="1.4" fill="none" opacity=".6"/>
<path d="M61 84c13-6 23-4 27 3-9 5-20 4-27-3z" fill="${U('lf')}"/><path d="M62 84c8-1 15 0 22 2.6" stroke="#1f7a3a" stroke-width="1.4" fill="none" opacity=".6"/>
<path d="M52 64l8-6 8 6-8 4z" fill="#2f9a52"/>
<path d="M34 44c-2 14 10 26 26 26s28-12 26-26c-6 6-16 8-26 8s-20-2-26-8z" fill="${U('p2')}"/>
<path d="M36 42c0-15 11-24 24-24s24 9 24 24c0 15-11 26-24 26S36 57 36 42z" fill="${U('p')}"/>
<path d="M48 34c4-8 18-10 24-2-6-2-12 0-14 6 6-1 10 3 9 8-3-4-8-5-12-2" stroke="#8e0828" stroke-width="2.4" fill="none" opacity=".75" stroke-linecap="round"/>
<path d="M40 46c6 8 30 10 40-2" stroke="#a50e33" stroke-width="2.4" fill="none" opacity=".5"/>
<path d="M40 50c4 14 36 14 40 0-4 10-12 15-20 15s-16-5-20-15z" fill="#d61444"/>${hl(47,29,8,4,-30,.65)}
<g class="tw" style="animation-delay:.5s"><circle cx="73" cy="37" r="2.2" fill="#fff"/></g></g>
<g class="fall"><path d="M82 58c4-3 9-2 9 2s-6 6-9 4-3-4 0-6z" fill="#ff4d6d"/></g><g class="fall" style="animation-delay:1.7s"><path d="M30 62c4-3 8-1 8 2s-5 5-8 3-3-3 0-5z" fill="#ff6b85"/></g>`;
    break;
  case 'cake':
    d=LG('ck',[[0,'#ffd3e0'],[1,'#ff86ab']])+LG('cr',[[0,'#fffaf0'],[1,'#f3d6a4']])+RG('gz',[[0,'#ffb0cb'],[1,'#e5487f']],.4,.2,.9)+RG('br',[[0,'#ff8a9c'],[.6,'#e0213f'],[1,'#9e0c2a']],.35,.3,.8)+LG('cd',[[0,'#bfe9ff'],[1,'#3f9fe6']],0,0,1,0)+RG('fl',[[0,'#fff7c2'],[.55,'#ffc23a'],[1,'#ff6a1f']],.5,.7,.7);
    const spr=[[30,86,'#5ec8f2',20],[42,94,'#ffd36b',-30],[56,88,'#7cf0b4',40],[72,95,'#b38cff',-10],[86,86,'#fff',30],[46,64,'#ff5c8a',10],[66,66,'#5ec8f2',-40],[76,62,'#ffd36b',15]].map(([x,y,c,r])=>`<rect x="${x}" y="${y}" width="5" height="2" rx="1" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`).join('');
    b=sh(60,109,44,5)+`<ellipse cx="60" cy="104" rx="45" ry="8" fill="#eef0f8"/><ellipse cx="60" cy="103" rx="45" ry="7" fill="none" stroke="#c9cde0" stroke-width="1.2"/>
<rect x="22" y="72" width="76" height="30" rx="8" fill="${U('ck')}"/><path d="M76 72h14a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8H76z" fill="#b8265a" opacity=".16"/>
<path d="M22 79c0-4 3-7 7-7h62c4 0 7 3 7 7v3c-4 0-4 7-8 7s-4-7-8-7-4 9-8 9-4-9-8-9-4 7-8 7-4-7-8-7-4 9-8 9-4-9-8-9-4 7-8 7z" fill="#fff4f7"/>
<rect x="34" y="50" width="52" height="25" rx="7" fill="${U('cr')}"/><path d="M34 57c0-4 3-7 7-7h38c4 0 7 3 7 7v2c-3 0-3 5-6.5 5s-3-5-6.5-5-3 6-6.5 6-3-6-6.5-6-3 5-6.5 5-3-5-6.5-5-3 6-6.5 6-3-6-6.5-6z" fill="${U('gz')}"/>
${spr}<rect x="26" y="76" width="5" height="22" rx="2.5" fill="#fff" opacity=".35"/><rect x="37" y="61" width="4" height="11" rx="2" fill="#fff" opacity=".4"/>
<circle cx="43" cy="50" r="5" fill="${U('br')}"/><circle cx="77" cy="50" r="5" fill="${U('br')}"/><circle cx="41.5" cy="48.4" r="1.4" fill="#fff" opacity=".9"/><circle cx="75.5" cy="48.4" r="1.4" fill="#fff" opacity=".9"/>
<rect x="56.5" y="28" width="7" height="23" rx="2" fill="${U('cd')}"/><path d="M56.5 35l7-3M56.5 41l7-3M56.5 47l7-3" stroke="#fff" stroke-width="1.6"/><path d="M60 28v-3" stroke="#444" stroke-width="1.3"/>
<g class="glw"><circle cx="60" cy="18" r="14" fill="${U('G')}"/></g>
<g class="flame"><path d="M60 26c-6.5-4.5-6.5-11 0-19 6.5 8 6.5 14.5 0 19z" fill="${U('fl')}"/><path d="M60 25c-3.4-2.6-3.4-6.6 0-11 3.4 4.4 3.4 8.4 0 11z" fill="#ffef9a"/><ellipse cx="60" cy="23" rx="1.3" ry="2.2" fill="#fff"/></g>`+tw(24,40,.8,.2)+tw(98,44,.7,1);
    break;
  case 'rocket':
    d=LG('bd',[[0,'#ffffff'],[.55,'#e3e8f3'],[1,'#a3aec6']],0,0,1,0)+LG('rd',[[0,'#ff8475'],[.5,'#e5382d'],[1,'#a01c16']],0,0,1,0)+RG('wn',[[0,'#d4f6ff'],[.45,'#4fb4f5'],[1,'#1a5fb4']],.35,.3,.8)+LG('rm',[[0,'#f5f7fc'],[1,'#8792aa']],0,0,1,1)+LG('f1',[[0,'#fff8c4'],[.4,'#ffb52b'],[1,'#ff3d1f',0]]);
    b=[[22,22,0],[98,30,.35],[28,72,.6],[94,78,.15]].map(([x,y,dl])=>`<g class="strk" style="animation-delay:${dl}s"><path d="M${x} ${y}v14" stroke="#fff" stroke-opacity=".75" stroke-width="2" stroke-linecap="round"/></g>`).join('')+
    [[44,104,0],[60,110,.5],[76,104,1]].map(([x,y,dl])=>`<g class="smk" style="animation-delay:${dl}s"><circle cx="${x}" cy="${y}" r="7" fill="#eef1f7" opacity=".9"/></g>`).join('')+
    `<g class="hov"><g class="shk"><path d="M44 68 26 86l3-22 15-10z" fill="${U('rd')}"/><path d="M76 68l18 18-3-22-15-10z" fill="#b8251d"/>
<path d="M60 6c18 15 22 40 17 70H43c-5-30-1-55 17-70z" fill="${U('bd')}"/><path d="M60 6c18 15 22 40 17 70H65c4-28 2-52-5-70z" fill="#5d6a86" opacity=".22"/>
<path d="M60 6c7 6 12 13 15 21H45c3-8 8-15 15-21z" fill="${U('rd')}"/>${hl(53,17,2.6,6,20,.7)}
<path d="M44.4 60h31.2l-.5 6.5H44.9z" fill="${U('rd')}"/>
<circle cx="60" cy="42" r="11.5" fill="${U('rm')}"/><circle cx="60" cy="42" r="8.2" fill="${U('wn')}"/><ellipse cx="56.6" cy="38.6" rx="3" ry="2" fill="#fff" opacity=".9" transform="rotate(-30 56.6 38.6)"/>
<circle cx="60" cy="30.8" r="1" fill="#8792aa"/><circle cx="71.2" cy="42" r="1" fill="#8792aa"/><circle cx="48.8" cy="42" r="1" fill="#8792aa"/><circle cx="60" cy="53.2" r="1" fill="#8792aa"/>
<path d="M50 30c-3 12-3 28-1 44" stroke="#fff" stroke-width="3.5" fill="none" opacity=".7"/>
<path d="M48 76h24l-3 7H51z" fill="#5d667d"/>
<g class="jet"><path d="M50 83h20c0 13-5 22-10 29-5-7-10-16-10-29z" fill="${U('f1')}"/><path d="M54 83h12c0 8-3 14-6 18-3-4-6-10-6-18z" fill="#fff6c0"/></g></g></g>`;
    break;
  case 'trophy':
    d=LG('g',[[0,'#fff6c2'],[.3,'#ffd34d'],[.7,'#e9a21c'],[1,'#a86a08']],0,0,1,.3)+LG('g2',[[0,'#ffe27a'],[1,'#c98a12']])+LG('wd',[[0,'#7a4a24'],[1,'#3f230e']])+`<clipPath id="${u}k"><path d="M34 20h52v18c0 20-11 33-26 33S34 58 34 38z"/></clipPath>`;
    b=sh(60,108,30,5)+`<g class="hov"><path d="M37 28H25c-1 18 8 27 19 28M83 28h12c1 18-8 27-19 28" stroke="${U('g2')}" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M34 20h52v18c0 20-11 33-26 33S34 58 34 38z" fill="${U('g')}"/>
<g clip-path="${U('k')}"><path d="M66 20h22v18c0 20-12 33-27 33 8-9 12-21 12-35z" fill="#7a4806" opacity=".22"/><g class="shine"><rect x="40" y="0" width="12" height="90" fill="#fff" opacity=".6" transform="rotate(20 46 45)"/></g></g>
<ellipse cx="60" cy="20" rx="26" ry="5" fill="#fff0a6"/><ellipse cx="60" cy="21" rx="22" ry="3.2" fill="#b87a0c" opacity=".7"/>
<path d="M12 2.2l2.95 6.1 6.7.9-4.9 4.65 1.2 6.65L12 17.3 6.05 20.5l1.2-6.65L2.35 9.2l6.7-.9z" transform="translate(48 30)" fill="#fff8d0" stroke="#d9930f" stroke-width="1"/>
${hl(41,36,2.6,9,0,.7)}<path d="M54 70h12l2 10H52z" fill="${U('g2')}"/><ellipse cx="60" cy="80" rx="11" ry="3" fill="#f2b52e"/>
<path d="M40 82h40l4 20H36z" fill="${U('wd')}"/><rect x="38" y="81" width="44" height="3" rx="1.5" fill="#9a6232"/><rect x="50" y="88" width="20" height="8" rx="1.5" fill="#ffd25a"/><path d="M54 91h12M56 93.5h8" stroke="#a8730c" stroke-width="1"/></g>`+tw(24,16,.9,0)+tw(98,22,.8,.8)+tw(96,70,.6,1.4)+flare(82,34,.7,.6);
    break;
  case 'diamond':
    b=sh(60,108,26,4)+`<g class="hov"><path d="M30 46 44 26h32l14 20z" fill="#b8f4ff"/>
<path d="M44 26 30 46h18z" fill="#e4fcff" class="fct"/><path d="M76 26l14 20H72z" fill="#8ae3ff" class="fct d2"/><path d="M48 46l12-20 12 20z" fill="#cdf8ff" class="fct d1"/><path d="M44 26l4 20 12-20z" fill="#a2eeff"/><path d="M76 26l-4 20-12-20z" fill="#7cd9fb"/>
<path d="M30 46h60l-30 58z" fill="#3fb6f0"/><path d="M30 46h18l12 58z" fill="#82d9fd" class="fct"/><path d="M90 46H72l-12 58z" fill="#1d82d3" class="fct d2"/><path d="M48 46h24l-12 58z" fill="#55c7f8" class="fct d1"/>
<path d="M30 46h60M44 26l4 20 12-20 12 20 4-20M48 46l12 58 12-58" stroke="#fff" stroke-opacity=".6" stroke-width="1.1" fill="none" stroke-linejoin="round"/>${hl(45,33,5,2,-30,.9)}</g>`+flare(80,30,1,0)+flare(40,72,.6,1.2)+tw(22,26,.9,.3)+tw(98,62,.7,.9)+tw(28,84,.6,1.6);
    break;
  case 'ring':
    d=LG('gd',[[0,'#fff4b8'],[.35,'#f2b93a'],[.7,'#b87a10'],[1,'#ffe07a']],0,0,1,1);
    b=sh(60,108,30,4.5)+`<ellipse cx="60" cy="80" rx="28" ry="25" fill="none" stroke="${U('gd')}" stroke-width="9"/><ellipse cx="60" cy="81.5" rx="22.5" ry="19.5" fill="none" stroke="#6e4304" stroke-opacity=".35" stroke-width="2"/>
<ellipse cx="60" cy="80" rx="28" ry="25" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.4" stroke-dasharray="22 160" class="rsh"/>
<path d="M49 59l5-10h12l5 10z" fill="#e8a628"/><path d="M52 57l3.5-7h2" stroke="#fff3b0" stroke-width="1.4" fill="none"/>
<g class="hov"><g transform="translate(36 2) scale(.4)"><path d="M30 46 44 26h32l14 20z" fill="#b8f4ff"/><path d="M48 46l12-20 12 20z" fill="#e4fcff" class="fct"/><path d="M30 46h60l-30 58z" fill="#3fb6f0"/><path d="M30 46h18l12 58z" fill="#82d9fd" class="fct d1"/><path d="M90 46H72l-12 58z" fill="#1d82d3" class="fct d2"/><path d="M30 46h60M48 46l12 58 12-58" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none"/></g></g>`+flare(70,16,.8,0)+tw(24,34,.9,.5)+tw(96,44,.8,1.1)+tw(92,100,.6,1.6);
    break;
  case 'snowman':
    d=RG('sn',[[0,'#ffffff'],[.6,'#e9f1ff'],[1,'#a7c2ea']],.38,.3,.85)+LG('sc',[[0,'#ff6b6b'],[1,'#d62839']],0,0,1,0)+LG('ht',[[0,'#55557a'],[1,'#1d1d2e']],0,0,1,0)+LG('cr',[[0,'#ffbb73'],[1,'#ff6f17']],0,0,1,0);
    b=snow([[20,0,2],[98,.8,2.4],[38,1.5,1.8],[84,2.2,2],[66,.4,1.6],[28,2.8,2.2]])+sh(60,110,30,5)+
    `<g class="wave" style="transform-origin:39px 74px"><path d="M39 74 20 60M24 63l-5-6M23 62l-7 1" stroke="#7a4e2c" stroke-width="3" stroke-linecap="round" fill="none"/></g><path d="M81 74l17-13M94 64l5-6M95 63l6 1" stroke="#7a4e2c" stroke-width="3" stroke-linecap="round" fill="none"/>
<circle cx="60" cy="88" r="25" fill="${U('sn')}"/>${hl(49,74,6,3.5,-30,.8)}
${[78,89,100].map(y=>`<circle cx="60" cy="${y}" r="2.9" fill="#2b2b38"/><circle cx="59.1" cy="${y-1}" r=".9" fill="#fff" opacity=".7"/>`).join('')}
<path d="M40 66q20 9 40 0l1 7q-21 9-42 0z" fill="${U('sc')}"/><path d="M46 69l-1 6M54 71l-.5 6M62 71.4v6M70 70l.6 6" stroke="#fff" stroke-width="1.4" opacity=".7"/>
<g class="swg" style="transform-origin:69px 71px"><path d="M66 71l10 20-8 3-6-22z" fill="${U('sc')}"/><path d="M69 89l7-2.4M70 93l6-2" stroke="#ffd36b" stroke-width="1.5"/></g>
<g class="tilt"><circle cx="60" cy="50" r="19" fill="${U('sn')}"/>${hl(52,42,5,3,-30,.8)}
<g class="blk"><circle cx="53.5" cy="46" r="2.8" fill="#22222e"/><circle cx="66.5" cy="46" r="2.8" fill="#22222e"/><circle cx="54.4" cy="45" r=".9" fill="#fff"/><circle cx="67.4" cy="45" r=".9" fill="#fff"/></g>
<path d="M59 51l18 4-18 3.6z" fill="${U('cr')}"/>${[52,55.5,59.5,63.5,67].map((x,i)=>`<circle cx="${x}" cy="${59+[0,1.6,2.2,1.6,0][i]}" r="1.1" fill="#2b2b38"/>`).join('')}
<ellipse cx="46" cy="54" rx="4" ry="2.5" fill="#ff9fb3" opacity=".6"/><ellipse cx="74" cy="54" rx="4" ry="2.5" fill="#ff9fb3" opacity=".6"/>
<ellipse cx="60" cy="33" rx="21" ry="4.5" fill="${U('ht')}"/><rect x="47" y="12" width="26" height="21" rx="3" fill="${U('ht')}"/><rect x="47" y="27" width="26" height="5" fill="#e63946"/><rect x="50" y="15" width="3" height="11" rx="1.5" fill="#fff" opacity=".22"/>
<path d="M68 27c3-4 7-4 8-1-3 2-6 2-8 1z" fill="#2f9a52"/><circle cx="68" cy="28" r="1.8" fill="#ff2d4a"/></g>`;
    break;
  case 'cat':
    d=RG('f',[[0,'#ffd49a'],[.5,'#f59a3c'],[1,'#b35a12']],.4,.3,.85)+RG('w',[[0,'#ffffff'],[1,'#f0dfcc']],.45,.35,.8)+RG('e',[[0,'#b8ff8f'],[.55,'#3fb84a'],[1,'#1d6b2a']],.4,.35,.7);
    b=sh(60,109,32,5)+`<g class="tail" style="transform-origin:82px 100px"><path d="M80 101c19 3 28-10 24-25-2-7-9-6-8 0 3 10-3 17-16 16z" fill="${U('f')}"/><path d="M98 80l6 1M99 88l5 2" stroke="#c46a1c" stroke-width="2.4" stroke-linecap="round"/></g>
<g class="sq"><path d="M35 105c-4-24 6-42 25-42s29 18 25 42z" fill="${U('f')}"/><path d="M40 80l8 3M38 90l8 1M80 80l-8 3M82 90l-8 1" stroke="#c46a1c" stroke-width="2.4" stroke-linecap="round"/>
<ellipse cx="60" cy="90" rx="12" ry="15" fill="${U('w')}"/><ellipse cx="48" cy="104" rx="8.5" ry="5" fill="${U('w')}"/><ellipse cx="72" cy="104" rx="8.5" ry="5" fill="${U('w')}"/>
<g class="tilt"><path d="M37 40 33 13l21 14z" fill="${U('f')}"/><path d="M39 36l-3-16 11 9z" fill="#ffb3b8"/>
<g class="ear" style="transform-origin:76px 32px"><path d="M83 40l4-27-21 14z" fill="${U('f')}"/><path d="M81 36l3-16-11 9z" fill="#ffb3b8"/></g>
<ellipse cx="60" cy="48" rx="27.5" ry="23" fill="${U('f')}"/>${hl(48,33,9,4.5,-20,.5)}
<path d="M54 27l2 8M60 25.5v9M66 27l-2 8" stroke="#c46a1c" stroke-width="2.4" stroke-linecap="round"/>
<ellipse cx="60" cy="58" rx="13" ry="9" fill="${U('w')}"/><path d="M56.6 53.6h6.8L60 57.4z" fill="#ff7a8a"/><path d="M60 57.4v2.4M60 59.8q-3.2 3.2-6.4 1M60 59.8q3.2 3.2 6.4 1" stroke="#7a3d10" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<g class="blk"><ellipse cx="48.5" cy="47" rx="5.4" ry="6.4" fill="${U('e')}"/><ellipse cx="71.5" cy="47" rx="5.4" ry="6.4" fill="${U('e')}"/><ellipse cx="48.5" cy="47.5" rx="1.9" ry="4.8" fill="#111"/><ellipse cx="71.5" cy="47.5" rx="1.9" ry="4.8" fill="#111"/><circle cx="50.2" cy="44.6" r="1.6" fill="#fff"/><circle cx="73.2" cy="44.6" r="1.6" fill="#fff"/></g>
<path d="M46 58l-15-2.4M46 61l-14 3.4M74 58l15-2.4M74 61l14 3.4" stroke="#fff" stroke-width="1.3" opacity=".85" stroke-linecap="round"/>
<ellipse cx="40" cy="57" rx="4.6" ry="2.8" fill="#ff8fa8" opacity=".55"/><ellipse cx="80" cy="57" rx="4.6" ry="2.8" fill="#ff8fa8" opacity=".55"/></g></g>`+
    [[96,34,.2,0],[22,46,.16,1.3]].map(([x,y,s2,dl])=>`<g class="up" style="animation-delay:${dl}s"><path d="${HEART}" transform="translate(${x-60*s2} ${y-60*s2}) scale(${s2})" fill="#ff7aa2"/></g>`).join('');
    break;
  case 'champagne':
    d=LG('gl',[[0,'#4fc07c'],[.5,'#1e7a45'],[1,'#0b3f22']],0,0,1,0)+LG('fo',[[0,'#fff6c8'],[.5,'#ffd24f'],[1,'#c98a12']],0,0,1,0)+RG('fm',[[0,'#ffffff'],[1,'#fff0b8']],.5,.5,.6);
    const bub=[[56,0],[62,.5],[59,1],[64,1.5],[55,2]].map(([x,dl])=>`<g class="bub" style="animation-delay:${dl}s"><circle cx="${x}" cy="22" r="1.8" fill="#fff6c8"/></g>`).join('');
    b=sh(60,110,20,4)+`<g class="botw"><path d="M47 108V62c0-8 7-12 7-21V24h12v17c0 9 7 13 7 21v46z" fill="${U('gl')}"/><path d="M52.5 104V63c0-6 4.5-10 4.5-17" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>
<path d="M66 104V64c0-6-3-10-3-14" stroke="#000" stroke-width="5" fill="none" opacity=".18"/>
<rect x="49.5" y="72" width="21" height="19" rx="2.5" fill="#fff4dc"/><rect x="49.5" y="72" width="21" height="3" fill="${U('fo')}"/><rect x="49.5" y="88" width="21" height="3" fill="${U('fo')}"/><path d="${STARP}" transform="translate(54.4 75.6) scale(.47)" fill="#e0a21c"/>
<path d="M54 24h12v18c-2 2-10 2-12 0z" fill="${U('fo')}"/><path d="M55 30h10" stroke="#b07010" stroke-width="1" opacity=".6"/>
<g class="crk"><rect x="55.5" y="13" width="9" height="12" rx="2.5" fill="#d9a46a"/><rect x="55" y="20" width="10" height="5" rx="1.5" fill="${U('fo')}"/></g></g>
<g class="foam"><circle cx="60" cy="18" r="9" fill="${U('fm')}"/><circle cx="52" cy="14" r="5" fill="#fff"/><circle cx="69" cy="13" r="6" fill="#fff8d8"/><circle cx="60" cy="8" r="5" fill="#fff"/></g>${bub}`+tw(26,30,.8,.3)+tw(96,40,.7,1)+tw(30,82,.6,1.6);
    break;
  case 'crown':
    d=LG('g',[[0,'#fff4b8'],[.4,'#ffcf3f'],[.75,'#e39b16'],[1,'#9e5f08']],0,0,1,.4)+RG('r',[[0,'#ffa3b0'],[.6,'#e0213f'],[1,'#7e0a1f']],.35,.3,.8)+RG('bl',[[0,'#b4e8ff'],[.6,'#2f8fe0'],[1,'#123f8a']],.35,.3,.8)+RG('em',[[0,'#b0ffd6'],[.6,'#1fbf6a'],[1,'#0b5f31']],.35,.3,.8)+`<clipPath id="${u}k"><path d="M22 96 15 44l23 19 22-33 22 33 23-19-7 52z"/></clipPath>`;
    b=sh(60,108,40,5)+`<g class="hov"><path d="M22 96 15 44l23 19 22-33 22 33 23-19-7 52z" fill="${U('g')}"/>
<g clip-path="${U('k')}"><path d="M60 30l22 33 23-19-7 52H60z" fill="#7a4806" opacity=".2"/><g class="shine"><rect x="40" y="0" width="12" height="120" fill="#fff" opacity=".55" transform="rotate(20 46 60)"/></g></g>
<rect x="20" y="82" width="80" height="14" rx="3" fill="#d48a12"/><rect x="20" y="82" width="80" height="3" rx="1.5" fill="#ffe27a"/>
<circle cx="15" cy="44" r="5.5" fill="${U('g')}"/><circle cx="60" cy="29" r="6.5" fill="${U('g')}"/><circle cx="105" cy="44" r="5.5" fill="${U('g')}"/><circle cx="13.5" cy="42.5" r="1.6" fill="#fff"/><circle cx="58" cy="27" r="1.8" fill="#fff"/><circle cx="103.5" cy="42.5" r="1.6" fill="#fff"/>
<circle cx="60" cy="60" r="6.5" fill="${U('r')}"/><circle cx="58" cy="58" r="1.8" fill="#fff" opacity=".9"/>
<ellipse cx="60" cy="89" rx="7.5" ry="5" fill="${U('r')}"/><ellipse cx="38" cy="89" rx="5.5" ry="4" fill="${U('bl')}"/><ellipse cx="82" cy="89" rx="5.5" ry="4" fill="${U('em')}"/><circle cx="58" cy="87.5" r="1.5" fill="#fff"/><circle cx="36.6" cy="88" r="1.2" fill="#fff"/><circle cx="80.6" cy="88" r="1.2" fill="#fff"/>
${hl(30,62,2.4,9,-12,.6)}</g>`+flare(60,24,.9,0)+flare(100,40,.6,1.1)+tw(20,24,.8,.5)+tw(96,100,.6,1.5)+tw(26,104,.5,.9);
    break;
  case 'bouquet':
    d=LG('wr',[[0,'#ffe3ee'],[1,'#f29bbf']],0,0,1,0)+RG('t1',[[0,'#ff9cb0'],[.6,'#ef2f5f'],[1,'#9e0c35']],.4,.3,.85)+RG('t2',[[0,'#fff3a6'],[.6,'#ffc21f'],[1,'#d98200']],.4,.3,.85)+RG('t3',[[0,'#e6c4ff'],[.6,'#a35af0'],[1,'#5b1fa8']],.4,.3,.85)+LG('lf',[[0,'#86e898'],[1,'#25903f']],0,0,1,1);
    const tl=(x,y,g,dl)=>`<g class="tlp" style="transform-origin:${x}px ${y+12}px;animation-delay:${dl}s"><path d="M${x-9} ${y}c0-10 4-16 9-16s9 6 9 16c0 7-4 11-9 11s-9-4-9-11z" fill="${U(g)}"/><path d="M${x-9} ${y-12}l4 6 5-8 5 8 4-6" stroke="#fff" stroke-opacity=".25" stroke-width="1.4" fill="none"/><path d="M${x} ${y-12}v18" stroke="#000" stroke-opacity=".15" stroke-width="2"/>${hl(x-4,y-6,2,4,0,.6)}</g>`;
    b=sh(60,110,26,4)+`<g class="swy"><path d="M60 92 44 48M60 92V40M60 92l16-44" stroke="#2f9a52" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M50 72c-12-4-16-14-14-20 9 3 14 10 14 20z" fill="${U('lf')}"/><path d="M70 72c12-4 16-14 14-20-9 3-14 10-14 20z" fill="${U('lf')}"/>
${tl(44,44,'t1',0)}${tl(76,44,'t3',.4)}${tl(60,36,'t2',.8)}
<path d="M32 64l28 46 28-46-28 12z" fill="${U('wr')}"/><path d="M32 64l28 12v34z" fill="#e47aa5" opacity=".55"/><path d="M42 72l18 30" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>
<path d="M60 84c-9-9-20-7-17 0 2 4 10 3 17 0zM60 84c9-9 20-7 17 0-2 4-10 3-17 0z" fill="#e0215a"/><circle cx="60" cy="84" r="3.6" fill="#b5123f"/><path d="M58 86l-5 12 4-1 3 4zM62 86l5 12-4-1-3 4z" fill="#c4174a"/></g>
<g class="fall"><path d="M86 60c4-3 9-2 9 2s-6 6-9 4-3-4 0-6z" fill="#ef2f5f"/></g><g class="fall" style="animation-delay:1.8s"><path d="M28 56c4-3 8-1 8 2s-5 5-8 3-3-3 0-5z" fill="#a35af0"/></g>`;
    break;
  case 'ufo':
    d=LG('m',[[0,'#f5f8ff'],[.5,'#b9c3dc'],[1,'#5f6b88']])+RG('dm',[[0,'#e6fbff',.95],[.6,'#7fd8ff',.75],[1,'#2f86e0',.65]],.4,.3,.8)+LG('bm',[[0,'#fff6a8',.85],[1,'#fff6a8',0]])+RG('al',[[0,'#c8ffb0'],[1,'#3fae4f']],.4,.3,.8);
    b=`<g class="beam"><path d="M46 66 26 110h68L74 66z" fill="${U('bm')}"/></g>`+tw(14,22,.7,0)+tw(106,30,.8,.7)+tw(20,96,.5,1.4)+tw(100,92,.6,.4)+
    `<g class="ufo"><g class="tilt"><ellipse cx="60" cy="48" rx="17" ry="16" fill="${U('dm')}"/><circle cx="60" cy="52" r="7" fill="${U('al')}"/><g class="blk"><ellipse cx="57" cy="51" rx="1.8" ry="2.6" fill="#1a2a1a"/><ellipse cx="63" cy="51" rx="1.8" ry="2.6" fill="#1a2a1a"/></g><path d="M57 55.5q3 2 6 0" stroke="#1a2a1a" stroke-width="1.2" fill="none" stroke-linecap="round"/>${hl(53,40,4,2.2,-30,.9)}
<ellipse cx="60" cy="62" rx="39" ry="11" fill="${U('m')}"/><ellipse cx="60" cy="59" rx="39" ry="6" fill="#eef2fb"/><ellipse cx="60" cy="67" rx="21" ry="5" fill="#4f5a74"/>
${[[30,62,'#ffd36b',0],[44,65,'#7fd8ff',.3],[60,66,'#ff7aa2',.6],[76,65,'#7cf0b4',.9],[90,62,'#ffd36b',1.2]].map(([x,y,c,dl])=>`<g class="blink" style="animation-delay:${dl}s"><circle cx="${x}" cy="${y}" r="2.6" fill="${c}"/></g>`).join('')}</g></g>`;
    break;
  case 'duck':
    d=RG('y',[[0,'#fff6b0'],[.5,'#ffd23f'],[1,'#e08f0a']],.38,.3,.85)+LG('wt',[[0,'#8fdcff'],[1,'#2f86e0']]);
    b=`<ellipse cx="60" cy="101" rx="46" ry="9" fill="${U('wt')}" opacity=".9"/>`+[0,.9,1.8].map(dl=>`<g class="rip" style="animation-delay:${dl}s"><ellipse cx="60" cy="101" rx="30" ry="5" fill="none" stroke="#fff" stroke-width="1.6"/></g>`).join('')+
    `<g class="bob"><path d="M84 76c10-4 15-13 13-19-6 6-12 8-17 8z" fill="${U('y')}"/>
<path d="M30 83c0-16 14-24 32-24 14 0 27 6 27 20 0 14-14 22-31 22S30 97 30 83z" fill="${U('y')}"/><path d="M56 75c8-2 17 2 19 10-9 2-17 0-19-10z" fill="#f0b014" opacity=".9"/>
<circle cx="44" cy="52" r="17" fill="${U('y')}"/>${hl(39,42,5,3,-30,.8)}${hl(48,70,8,3,-10,.5)}
<path d="M26 53c-7 0-11 2-11 4.5s4 4.5 11 4.5c4 0 6.5-2 6.5-4.5S30 53 26 53z" fill="#ff8a1c"/><path d="M16 57.5h15" stroke="#c45a00" stroke-width="1.2" opacity=".7"/>
<g class="blk"><circle cx="42" cy="48" r="3.7" fill="#1a1a1a"/><circle cx="43.2" cy="46.8" r="1.2" fill="#fff"/></g><ellipse cx="34" cy="60" rx="3.6" ry="2.2" fill="#ff8f6a" opacity=".55"/></g>`+tw(92,30,.8,.2)+tw(22,28,.6,1.1);
    break;
  case 'pearl':
    d=LG('sh',[[0,'#ffe6f1'],[.5,'#f5b6d2'],[1,'#b9688f']])+RG('p',[[0,'#ffffff'],[.5,'#f4efff'],[.8,'#d6ccf0'],[1,'#a99bd8']],.35,.3,.8)+RG('gw',[[0,'#fff',.85],[1,'#fff',0]],.5,.5,.5);
    b=sh(60,110,40,5)+`<path d="M16 82c4 18 22 26 44 26s40-8 44-26c-14 6-29 8-44 8s-30-2-44-8z" fill="${U('sh')}"/><path d="M30 92l6 10M45 96l3 10M60 97v10M75 96l-3 10M90 92l-6 10" stroke="#fff" stroke-opacity=".4" stroke-width="1.6"/>
<g class="glw"><circle cx="60" cy="76" r="24" fill="${U('gw')}"/></g><circle cx="60" cy="78" r="14" fill="${U('p')}"/>${hl(55,72,4.5,3,-30,.95)}<circle cx="66" cy="83" r="2" fill="#fff" opacity=".5"/>
<g class="shl"><path d="M16 80c0-30 20-52 44-52s44 22 44 52c-14-6-29-8-44-8s-30 2-44 8z" fill="${U('sh')}"/><path d="M60 30v40M44 34l7 37M76 34l-7 37M30 46l15 28M90 46l-15 28M20 62l22 14M100 62l-22 14" stroke="#fff" stroke-opacity=".45" stroke-width="1.8" fill="none"/>${hl(40,42,7,3.5,-35,.6)}</g>`+flare(78,70,.7,.3)+tw(22,30,.8,.9)+tw(100,34,.7,1.5);
    break;
  case 'goldbar':
    d=LG('gt',[[0,'#fff7c8'],[1,'#ffd24a']])+LG('gf',[[0,'#f7b92f'],[1,'#b07008']])+`<clipPath id="${u}k"><path d="M26 56h36l6 10H20zM18 66h52v12H18zM58 56h36l6 10H52zM50 66h52v12H50zM42 34h36l6 10H36zM34 44h52v12H34z"/></clipPath>`;
    const bar=(x,y)=>`<path d="M${x+8} ${y}h36l6 10H${x+2}z" fill="${U('gt')}"/><path d="M${x} ${y+10}h52v12H${x}z" fill="${U('gf')}"/><path d="M${x+44} ${y}l6 10v12" stroke="#8a5508" stroke-opacity=".35" stroke-width="1.2" fill="none"/><text x="${x+26}" y="${y+19.5}" text-anchor="middle" font-family="Roboto,sans-serif" font-size="7" font-weight="700" fill="#8a5508" opacity=".7">999.9</text>`;
    b=sh(60,108,46,5)+`<g class="hov">${bar(16,74)}${bar(52,74)}${bar(34,52)}<g clip-path="${U('k')}"><g class="shine"><rect x="34" y="0" width="12" height="120" fill="#fff" opacity=".55" transform="rotate(25 40 60)"/></g></g>
<circle cx="24" cy="100" r="8" fill="${U('gt')}" stroke="#c98a12" stroke-width="1.6"/><path d="${STARP}" transform="translate(18.5 94.5) scale(.46)" fill="#c98a12"/><circle cx="98" cy="102" r="7" fill="${U('gt')}" stroke="#c98a12" stroke-width="1.6"/></g>`+flare(80,50,.9,0)+flare(30,72,.6,1.1)+tw(100,30,.8,.5)+tw(20,40,.6,1.6);
    break;
  case 'lamp':
    d=LG('l',[[0,'#fff3b0'],[.4,'#ffc93c'],[1,'#9e5f08']],0,0,1,.4)+LG('sm',[[0,'#c9a2ff',0],[.5,'#b98cff',.85],[1,'#7a4ef0',0]],0,0,0,1)+RG('r',[[0,'#ffa3b0'],[.6,'#e0213f'],[1,'#7e0a1f']],.35,.3,.8);
    b=`<g class="smk2"><path d="M100 52c-7-8 7-14 0-22s7-14 2-22" stroke="${U('sm')}" stroke-width="7" stroke-linecap="round" fill="none"/></g>`+tw(88,18,.8,.2,'#e6d0ff')+tw(108,30,.6,.9,'#e6d0ff')+tw(94,6,.5,1.5,'#e6d0ff')+sh(58,108,34,4.5)+
    `<g class="hov"><path d="M86 70c8-2 13-8 18-16 1 10-6 21-17 25z" fill="${U('l')}"/><path d="M24 72c-11-2-15 8-9 14 4 4 10 2 12-2" stroke="${U('l')}" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M22 78c0-12 15-18 34-18s34 6 34 18c0 8-10 14-22 16H44c-12-2-22-8-22-16z" fill="${U('l')}"/><path d="M60 62c16 2 30 7 30 16 0 8-10 14-22 16h-8c12-4 18-10 18-16 0-7-8-13-18-16z" fill="#7a4806" opacity=".22"/>
<ellipse cx="56" cy="62" rx="16" ry="5" fill="#ffe27a"/><circle cx="56" cy="54" r="5" fill="${U('l')}"/><circle cx="54.5" cy="52.5" r="1.5" fill="#fff"/>
<path d="M44 94h24l4 9H40z" fill="#c98a12"/><ellipse cx="56" cy="79" rx="5.5" ry="4.2" fill="${U('r')}"/><circle cx="54.5" cy="77.8" r="1.3" fill="#fff"/>${hl(34,72,3,7,-20,.7)}</g>`;
    break;
  case 'orb':
    d=RG('o',[[0,'#f0e6ff'],[.35,'#a77bff'],[.8,'#4a1fb5'],[1,'#1e0d55']],.38,.32,.85)+RG('neb',[[0,'#ff7ad9',.7],[1,'#ff7ad9',0]],.5,.5,.5)+RG('gw',[[0,'#b98cff',.6],[1,'#b98cff',0]],.5,.5,.5)+LG('wd',[[0,'#7a4a24'],[1,'#3a200c']])+`<clipPath id="${u}k"><circle cx="60" cy="50" r="33"/></clipPath>`;
    const gal=Array.from({length:14},(_,i)=>{const a=i*.9,r=6+i*1.8;return `<circle cx="${(60+Math.cos(a)*r).toFixed(1)}" cy="${(50+Math.sin(a)*r).toFixed(1)}" r="${(1.6-i*.06).toFixed(2)}" fill="#fff" opacity="${(.95-i*.04).toFixed(2)}"/>`}).join('');
    b=sh(60,108,32,4.5)+`<g class="glw"><circle cx="60" cy="50" r="44" fill="${U('gw')}"/></g><circle cx="60" cy="50" r="33" fill="${U('o')}"/>
<g clip-path="${U('k')}"><g class="spn"><ellipse cx="50" cy="56" rx="18" ry="10" fill="${U('neb')}"/><ellipse cx="70" cy="42" rx="14" ry="8" fill="${U('neb')}"/><path d="M60 50c8-6 16 2 10 10s-20 4-22-6 10-20 24-14" stroke="#fff" stroke-opacity=".45" stroke-width="1.4" fill="none"/>${gal}</g>
${tw(48,38,.5,.2)}${tw(72,60,.4,1)}${tw(66,34,.35,1.6)}</g><ellipse cx="47" cy="33" rx="11" ry="6" fill="#fff" opacity=".55" transform="rotate(-35 47 33)"/><path d="M84 62a30 30 0 0 1-18 18" stroke="#fff" stroke-opacity=".35" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<ellipse cx="60" cy="84" rx="25" ry="5" fill="#e9a21c"/><path d="M34 86c4-3 14-4 26-4s22 1 26 4l7 16H27z" fill="${U('wd')}"/><rect x="30" y="98" width="60" height="4" rx="2" fill="#c98a12"/>`+flare(92,24,.8,.5)+tw(22,28,.7,1.2);
    break;
  case 'chest':
    d=LG('wd',[[0,'#b07440'],[1,'#5a3014']])+LG('wd2',[[0,'#d08e58'],[1,'#7a4422']])+LG('gm',[[0,'#fff3b0'],[1,'#d8901a']],0,0,1,0)+RG('gl',[[0,'#fff6b0',.95],[1,'#ffcf3f',0]],.5,.5,.5);
    const coins=[[-24,-40,0],[20,-46,.03],[-6,-54,.06],[30,-30,.02],[-32,-26,.05]].map(([x,y,dl])=>`<g transform="translate(60 60)"><g class="pp" style="--x:${x}px;--y:${y}px;animation-delay:${dl}s"><circle r="4" fill="${U('gm')}" stroke="#b07010" stroke-width="1"/></g></g>`).join('');
    b=sh(60,110,40,5)+`<g class="cg"><ellipse cx="60" cy="62" rx="44" ry="20" fill="${U('gl')}"/></g>${coins}
<g class="wig"><rect x="22" y="62" width="76" height="44" rx="5" fill="${U('wd')}"/><path d="M22 76h76M22 90h76" stroke="#3a1e08" stroke-opacity=".35" stroke-width="1.4"/>
<rect x="28" y="62" width="7" height="44" fill="${U('gm')}"/><rect x="85" y="62" width="7" height="44" fill="${U('gm')}"/><rect x="22" y="62" width="76" height="5" fill="${U('gm')}"/>
<rect x="53" y="70" width="14" height="16" rx="2.5" fill="${U('gm')}"/><circle cx="60" cy="77" r="2.4" fill="#5a3014"/><path d="M60 78v4" stroke="#5a3014" stroke-width="2"/>
<g class="lid2" style="transform-origin:22px 62px"><path d="M22 62c0-16 17-26 38-26s38 10 38 26z" fill="${U('wd2')}"/><path d="M28 62c0-13 2-22 4-24M85 38c2 2 7 11 7 24" stroke="${U('gm')}" stroke-width="7" fill="none"/>${hl(40,46,10,3,-12,.45)}</g></g>`+flare(92,40,.8,.8)+tw(18,48,.7,.4)+tw(104,70,.6,1.4);
    break;
  case 'moon':
    d=RG('m',[[0,'#fffbe0'],[.6,'#ffe27a'],[1,'#d9941a']],.35,.3,.85)+RG('gl',[[0,'#fff2b0',.7],[1,'#fff2b0',0]],.5,.5,.5)+RG('ng',[[0,'#3a2f7a'],[1,'#140f33']],.5,.5,.7);
    b=`<g class="glw"><circle cx="58" cy="58" r="50" fill="${U('gl')}"/></g><g class="orb2"><g transform="translate(60 58)">${[0,120,240].map((a,i)=>`<path d="${STARP}" transform="rotate(${a}) translate(44 -6) scale(${.5-i*.08})" fill="#fff6c8"/>`).join('')}</g></g>
<g class="tilt"><path d="M70 16A42 42 0 1 0 102 84 34 34 0 1 1 70 16z" fill="${U('m')}"/><path d="M84 80a34 34 0 0 1-48-4" stroke="#b8740c" stroke-opacity=".25" stroke-width="6" fill="none" stroke-linecap="round"/>
<circle cx="40" cy="40" r="3.4" fill="#e9b23a" opacity=".55"/><circle cx="30" cy="62" r="4.4" fill="#e9b23a" opacity=".45"/><circle cx="48" cy="80" r="2.6" fill="#e9b23a" opacity=".5"/>
<path d="M44 54q4 3.4 8 0" stroke="#9e5f08" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M47 66q5 4 10 0" stroke="#9e5f08" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="40" cy="61" rx="4" ry="2.4" fill="#ff9f7a" opacity=".5"/>
${hl(36,34,6,3.5,-40,.8)}<g transform="translate(68 30)"><text class="zz" font-family="Roboto,sans-serif" font-weight="700" font-size="11" fill="#fff6c8">z</text></g></g>`+tw(16,20,.8,.1)+tw(104,22,.7,.8)+tw(98,104,.6,1.4)+tw(18,96,.5,2);
    break;
  case 'egg':
    d=RG('e',[[0,'#bfffdf'],[.4,'#2fcf8a'],[.85,'#0e6545'],[1,'#053523']],.38,.3,.85)+LG('cr',[[0,'#fff6b0'],[1,'#ff7a1c']])+RG('gl',[[0,'#ff9a3c',.65],[1,'#ff9a3c',0]],.5,.5,.5)+`<clipPath id="${u}k"><path d="M60 12c22 0 38 34 38 60 0 22-17 36-38 36S22 94 22 72c0-26 16-60 38-60z"/></clipPath>`;
    let sc2='';for(let r=0;r<8;r++)for(let c=0;c<7;c++){const x=18+c*13+(r&1?6.5:0),y=20+r*11;sc2+=`<path d="M${x} ${y}q6.5 7 13 0" stroke="#063d29" stroke-opacity=".45" stroke-width="1.6" fill="none"/>`}
    b=`<ellipse cx="60" cy="106" rx="40" ry="8" fill="#6b4420"/><path d="M24 104q10-8 20 0M40 108q12-8 24 0M64 104q10-8 22 0M80 108q8-6 16 0" stroke="#a8743a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<g class="glw"><ellipse cx="60" cy="64" rx="44" ry="48" fill="${U('gl')}"/></g>
<g class="wob"><path d="M60 12c22 0 38 34 38 60 0 22-17 36-38 36S22 94 22 72c0-26 16-60 38-60z" fill="${U('e')}"/><g clip-path="${U('k')}">${sc2}<path d="M74 14c20 10 26 44 22 70-4 20-20 26-30 26 14-6 24-20 24-40 0-24-6-46-16-56z" fill="#000" opacity=".16"/></g>
<g class="crg"><path d="M46 38l7 9-5 8 8 7-4 9M68 58l-6 7 6 6-5 8" stroke="${U('cr')}" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>${hl(44,32,7,12,-25,.55)}</g>`+
    [[54,0],[64,.8],[50,1.6]].map(([x,dl])=>`<g class="up" style="animation-delay:${dl}s"><circle cx="${x}" cy="56" r="1.8" fill="#ffd36b"/></g>`).join('')+tw(18,30,.8,.5,'#b8ffd9')+tw(102,40,.7,1.2,'#b8ffd9');
    break;
  case 'tree':
    d=LG('t1',[[0,'#86e693'],[1,'#25924d']],0,0,1,1)+LG('t2',[[0,'#66d37a'],[1,'#1c7a3d']],0,0,1,1);
    const orn=[[50,44,'#ff4d6d',0],[70,40,'#4fa8ff',.4],[42,64,'#ffd36b',.8],[68,62,'#ff4d6d',1.2],[82,70,'#b38cff',.2],[34,86,'#4fa8ff',1],[56,84,'#ffd36b',.6],[80,88,'#ff4d6d',1.4]].map(([x,y,c,dl])=>`<g class="blink" style="animation-delay:${dl}s"><circle cx="${x}" cy="${y}" r="4.2" fill="${c}"/><circle cx="${x-1.4}" cy="${y-1.4}" r="1.3" fill="#fff" opacity=".85"/></g>`).join('');
    const sc=(x0,x1,y,n)=>{const w=(x1-x0)/n;let p=`M${x0} ${y-3}L${x1} ${y-3}L${x1} ${y}`;for(let i=0;i<n;i++)p+=`q${-w/2} ${w*.42} ${-w} 0`;return `<path d="${p}z" fill="#f2f8ff"/>`};
    b=snow([[16,0,1.8],[104,.9,2.2],[30,1.7,1.6],[92,2.4,1.9]])+sh(60,109,40,5)+`<rect x="22" y="94" width="14" height="12" rx="2" fill="#5ec8f2"/><rect x="28" y="94" width="2.6" height="12" fill="#fff"/><rect x="86" y="96" width="12" height="10" rx="2" fill="#ff5c8a"/><rect x="91" y="96" width="2.4" height="10" fill="#ffd36b"/>
<rect x="54" y="92" width="12" height="14" rx="2" fill="#8a5a33"/>
<path d="M60 48l42 48H18z" fill="${U('t2')}"/><path d="M60 48l42 48H62z" fill="#000" opacity=".1"/>${sc(18,102,96,7)}
<path d="M60 30l34 44H26z" fill="${U('t1')}"/><path d="M60 30l34 44H62z" fill="#000" opacity=".08"/>${sc(26,94,74,6)}
<path d="M60 14l26 36H34z" fill="${U('t1')}"/><path d="M60 14l26 36H62z" fill="#000" opacity=".08"/>${sc(34,86,50,5)}
<path d="M38 46q22 10 44-2M30 68q30 12 58-4M24 90q36 10 72-6" stroke="#ffd36b" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="1 5"/>${orn}
<g class="glw"><circle cx="60" cy="13" r="15" fill="${U('G')}"/></g><g class="spn"><path d="M12 2.2l2.95 6.1 6.7.9-4.9 4.65 1.2 6.65L12 17.3 6.05 20.5l1.2-6.65L2.35 9.2l6.7-.9z" transform="translate(50.5 2.5) scale(.8)" fill="#ffd23f" stroke="#e8a020" stroke-width="1"/></g>`;
    break;
  }
  return `<svg class="gf" viewBox="0 0 120 120" aria-hidden="true"${filter?` style="filter:${filter}"`:''}><defs>${F}${d}</defs>${b}</svg>`;
}
const GM={};const giftSVG=(k,f='')=>GM[k+'|'+f]||(GM[k+'|'+f]=giftSVG0(k,f));

/* ================= безопасность: шифрование, сейф ключей, вход по паролю ================= */
const te=new TextEncoder(),td=new TextDecoder(),CS=crypto.subtle;
const b64=u=>{const a=u instanceof Uint8Array?u:new Uint8Array(u);let s='';for(let i=0;i<a.length;i+=0x8000)s+=String.fromCharCode.apply(null,a.subarray(i,i+0x8000));return btoa(s)};
const ub64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
const PBK=310000;
async function pbkdf(pass,salt,it=PBK){const k=await CS.importKey('raw',te.encode(pass),'PBKDF2',false,['deriveKey']);return CS.deriveKey({name:'PBKDF2',salt,iterations:it,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function pbkdfBits(pass,salt,it){const k=await CS.importKey('raw',te.encode(pass),'PBKDF2',false,['deriveBits']);return new Uint8Array(await CS.deriveBits({name:'PBKDF2',salt:te.encode(salt),iterations:it,hash:'SHA-256'},k,256))}
const gcm=(iv,aad)=>aad?{name:'AES-GCM',iv,additionalData:te.encode(aad)}:{name:'AES-GCM',iv};
async function aesEnc(key,bytes,aad){const iv=rnd(12);return{iv:b64(iv),ct:b64(await CS.encrypt(gcm(iv,aad),key,bytes))}}
async function aesDec(key,o,aad){return new Uint8Array(await CS.decrypt(gcm(ub64(o.iv),aad),key,ub64(o.ct)))}
const encJ=(k,o,aad)=>aesEnc(k,te.encode(JSON.stringify(o)),aad);
const decJ=async(k,o,aad)=>JSON.parse(td.decode(await aesDec(k,o,aad)));
const ECP={name:'ECDH',namedCurve:'P-256'};
async function kidOf(pub){const h=new Uint8Array(await CS.digest('SHA-256',te.encode(pub.x+'.'+pub.y)));return b64(h).replace(/[^A-Za-z0-9]/g,'').slice(0,12)}
async function genKeys(){const kp=await CS.generateKey(ECP,true,['deriveBits']);const pub=await CS.exportKey('jwk',kp.publicKey),priv=await CS.exportKey('jwk',kp.privateKey);const p={kty:pub.kty,crv:pub.crv,x:pub.x,y:pub.y};return{pub:p,priv,kid:await kidOf(p)}}
const SEC={privs:{},cur:null,pass:null};      /* ключи живут только в памяти и пропадают при блокировке */
const KC=new Map();
const impPriv=jwk=>CS.importKey('jwk',jwk,ECP,false,['deriveBits']);
const impPub=jwk=>CS.importKey('jwk',{kty:jwk.kty,crv:jwk.crv,x:jwk.x,y:jwk.y},ECP,true,[]);
async function shared(myKid,pubJwk,info){
  const ck=myKid+'|'+pubJwk.x+'|'+info;if(KC.has(ck))return KC.get(ck);
  const p=(async()=>{const pr=SEC.privs[myKid];if(!pr)throw new Error('nokey');const bits=await CS.deriveBits({name:'ECDH',public:await impPub(pubJwk)},await impPriv(pr),256);
    const hk=await CS.importKey('raw',bits,'HKDF',false,['deriveKey']);return CS.deriveKey({name:'HKDF',hash:'SHA-256',salt:te.encode('luna-e2e-v1'),info:te.encode(info)},hk,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])})();
  KC.set(ck,p);p.catch(()=>KC.delete(ck));return p;
}
const pubOf=(uid,kid)=>{const u=S.users[uid];if(!u)return null;if(kid&&u.pubs&&u.pubs[kid])return u.pubs[kid];return kid&&u.kid!==kid?null:u.pub||null};
const curKid=()=>SEC.cur;
/* ключ для пары людей (личные чаты, подарки, звёзды) */
async function pairKey(otherUid,myKid,otherKid,info){const p=pubOf(otherUid,otherKid);if(!p)throw new Error('nopub');return shared(myKid,p,info)}
/* сейф: приватные ключи, зашифрованные паролем */
async function sealVault(pass,data){const salt=rnd(16);const k=await pbkdf(pass,salt);const e=await encJ(k,data,'vault');return{v:1,salt:b64(salt),it:PBK,...e}}
async function openVault(pass,v){const k=await pbkdf(pass,ub64(v.salt),v.it||PBK);return decJ(k,v,'vault')}
const authPass=(un,pass)=>pbkdfBits(pass,'luna-auth:'+un,150000).then(b=>b64(b).replace(/[^A-Za-z0-9]/g,'').slice(0,40)+'Aa1!');
const authMail=un=>un+'@luna-users.web.app';
function passScore(p){let s=0;if(p.length>=8)s++;if(p.length>=12)s++;if(/[a-zа-я]/.test(p)&&/[A-ZА-Я]/.test(p))s++;if(/\d/.test(p))s++;if(/[^\wа-яА-Я]/.test(p))s++;if(/^(.)\1+$/.test(p)||/^(12345678|password|qwerty|11111111|пароль)/i.test(p))s=0;return Math.min(4,s)}
const SCN=['очень слабый','слабый','средний','хороший','надёжный'];

/* приватные данные пользователя (видит только он сам) */
const privPath=()=>S.mode==='online'?`data/users/${S.me}/priv`:`priv/${S.me}`;
let PRIV=null;
const myStars=()=>PRIV?PRIV.stars||0:0;
function setStars(v){const old=myStars();if(PRIV)PRIV.stars=v;document.querySelectorAll('[data-stars]').forEach(el=>animNum(el,old,v));return U(privPath(),{stars:v})}
const privSet=(k,v)=>{if(PRIV)PRIV[k]=v;return U(privPath(),{[k]:v}).catch(()=>{})};
const pv=(k,d)=>PRIV&&PRIV[k]!=null?PRIV[k]:d;

/* ====== шифрование комнат ====== */
async function roomKey(r,kv){
  if(r.type==='dm'||r.type==='saved')return null;
  const ck='rk|'+r.id+'|'+kv;if(KC.has(ck))return KC.get(ck);
  const w=r.k&&r.k[kv]&&r.k[kv][S.me];if(!w)throw new Error('nowrap');
  const p=(async()=>{const wk=await pairKey(w.by,w.rk,w.bk,'wrap:'+r.id);const raw=await aesDec(wk,w.w,'rk');return CS.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt'])})();
  KC.set(ck,p);p.catch(()=>KC.delete(ck));return p;
}
async function msgKey(r,m){
  if(r.type==='saved')return shared(m.ks,pubOf(S.me,m.ks)||S.users[S.me].pub,'dm');
  if(r.type==='dm'){const o=other(r);const mine=m.from===S.me;const myK=mine?m.ks:m.kr,oK=mine?m.kr:m.ks;return pairKey(o,myK,oK,'dm')}
  return roomKey(r,m.kv);
}
const encRoom=r=>r&&(r.type==='dm'||r.type==='saved'||(r.enc&&r.kv));
async function sealFor(r,payload){
  if(r.type==='saved'){const k=SEC.cur;return{ks:k,kr:k,c:await encJ(await shared(k,S.users[S.me].pub,'dm'),payload,'m')}}
  if(r.type==='dm'){const o=other(r),ou=S.users[o];if(!ou||!ou.pub)throw new Error('nopub');const k=await pairKey(o,SEC.cur,ou.kid,'dm');return{ks:SEC.cur,kr:ou.kid,c:await encJ(k,payload,'m')}}
  if(r.enc&&r.kv){const k=await roomKey(r,r.kv);return{kv:r.kv,c:await encJ(k,payload,'m')}}
  return payload; /* публичный канал: открытый */
}
async function newRoomKeyWraps(rid,members,raw,kv){
  const out={};
  for(const uid of members){const u=S.users[uid];if(!u||!u.pub)continue;const wk=await shared(SEC.cur,u.pub,'wrap:'+rid);out[uid]={by:S.me,bk:SEC.cur,rk:u.kid,w:await aesEnc(wk,raw,'rk')}}
  return out;
}
async function rawRoomKey(r,kv){
  const w=r.k&&r.k[kv]&&r.k[kv][S.me];if(!w)return null;
  const wk=await pairKey(w.by,w.rk,w.bk,'wrap:'+r.id);return aesDec(wk,w.w,'rk');
}
/* выдать ключи новым участникам (все версии, чтобы была видна история) */
async function wrapForNew(r,uids){
  if(!r.enc||!r.k)return;const patch={};
  for(const kv of Object.keys(r.k)){let raw;try{raw=await rawRoomKey(r,kv)}catch(e){continue}if(!raw)continue;
    const need=uids.filter(u=>!(r.k[kv]||{})[u]);if(!need.length)continue;patch[kv]=await newRoomKeyWraps(r.id,need,raw,kv)}
  if(Object.keys(patch).length)await U('rooms/'+r.id,{k:patch});
}
/* новый ключ после выхода или исключения участника */
async function rotateKey(r,members){
  if(!r.enc)return;const raw=rnd(32),kv=(r.kv||0)+1;const wr=await newRoomKeyWraps(r.id,members,raw,kv);
  const k=await CS.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);KC.set('rk|'+r.id+'|'+kv,Promise.resolve(k));
  const info=await encJ(k,rinfoPlain(r),'info');
  await U('rooms/'+r.id,{kv,k:{[kv]:wr},info:{kv,...info}});
}
const RINFO={};
const rinfoPlain=r=>{const i=r.enc?RINFO[r.id]||{}:r;return{title:i.title||'',about:i.about||'',photo:i.photo||null}};
async function setRoomInfo(r,patch){
  if(!r.enc)return U('rooms/'+r.id,patch);
  const nv={...rinfoPlain(r),...patch};const k=await roomKey(r,r.kv);const e=await encJ(k,nv,'info');RINFO[r.id]=nv;return U('rooms/'+r.id,{info:{kv:r.kv,...e}});
}
async function decRoomInfo(r){
  if(!r.enc||!r.info)return;const key=r.id+r.info.iv;if(decRoomInfo.d[r.id]===key)return;
  try{const k=await roomKey(r,r.info.kv);RINFO[r.id]=await decJ(k,r.info,'info');decRoomInfo.d[r.id]=key;schedule()}catch(e){}
}
decRoomInfo.d={};

/* ====== расшифровка сообщений ====== */
const MC=new Map();
async function openMsg(r,raw){
  const base={id:raw.id,from:raw.from,t:raw.t,kv:raw.kv,ks:raw.ks,kr:raw.kr,ed:raw.ed,_raw:raw};
  if(!raw.c)return{...raw,_plain:1};                         /* старые и публичные сообщения */
  const ck=raw.id+'|'+raw.c.iv;let pl=MC.get(ck);
  if(!pl){try{pl=await decJ(await msgKey(r,raw),raw.c,'m')}catch(e){pl={_bad:1}}MC.set(ck,pl)}
  const m={...base,...pl,e2e:1};
  if(raw.rxE||raw.votesE){let k=null;try{k=await msgKey(r,raw)}catch(e){}
    const rx={};for(const[u,o]of Object.entries(raw.rxE||{})){if(!o)continue;const c2=raw.id+'|rx|'+u+'|'+o.iv;let v=MC.get(c2);if(v===undefined){try{v=k?await decJ(k,o,'rx'):[]}catch(e){v=[]}MC.set(c2,v)}(v||[]).forEach(em=>{(rx[em]=rx[em]||[]).push(u)})}
    m.rx=rx;
    if(m.poll){const vo={};for(const[u,o]of Object.entries(raw.votesE||{})){if(!o)continue;const c2=raw.id+'|v|'+u+'|'+o.iv;let v=MC.get(c2);if(v===undefined){try{v=k?await decJ(k,o,'vote'):[]}catch(e){v=[]}MC.set(c2,v)}vo[u]=v}m.votes=vo}}
  else if(m.poll)m.votes={};
  return m;
}
async function sendTo(rid,payload){
  const r=roomOf(rid);if(!r)return;
  const doc={from:S.me,t:Date.now()};
  let body;try{body=encRoom(r)?await sealFor(r,payload):payload}catch(e){toast(e.message==='nopub'?'У собеседника ещё не настроено шифрование — он должен войти в новую версию':'Не удалось зашифровать сообщение');throw e}
  Object.assign(doc,body);
  return W(db.collection(`rooms/${rid}/msgs`).add(doc));
}
async function setMine(rid,m,field,val,aad,key=S.me){
  const r=roomOf(rid);const raw=m._raw||m;
  if(!raw.c){return U(`rooms/${rid}/msgs/${m.id}`,{[field==='rxE'?'rx':'votes']:field==='rxE'?Object.fromEntries(Object.entries(m.rx||{})):{[S.me]:val}})}
  const k=await msgKey(r,raw);return U(`rooms/${rid}/msgs/${m.id}`,{[field]:{[key]:await encJ(k,val,aad)}});
}

/* ====== экраны входа и блокировки ====== */
let lockEl=null,unlocked=false,idleT=null,fails=+(localStorage.getItem('luna-fails')||0),waitUntil=+(localStorage.getItem('luna-wait')||0);
function lockScreen(html){
  if(!lockEl){lockEl=document.createElement('div');lockEl.className='lock';document.body.append(lockEl)}
  app.classList.add('locked');lockEl.innerHTML=`<div class="lkbox">${html}</div>`;lockEl.hidden=false;
  setTimeout(()=>{const i=lockEl.querySelector('input');if(i)i.focus()},60);
}
function hideLock(){if(lockEl){lockEl.hidden=true;lockEl.innerHTML=''}app.classList.remove('locked')}
const lkHead=(t,s)=>`<div class="lkh">${sparks(20,3,'#fff','0 0 400 200')}<div class="lkl">${ic('shield')}</div><h2>${t}</h2><p>${s}</p></div>`;
const passFields=(id='lP',conf=true)=>`<div class="lab">Пароль</div><div class="grp pwd"><input class="fld" id="${id}" type="password" autocomplete="new-password" minlength="8" placeholder="Не меньше 8 символов"><button class="ib" data-a="eye" aria-label="Показать пароль">${ic('eye')}</button></div><div class="pmeter"><i></i><span></span></div>${conf?`<div class="lab">Повторите пароль</div><div class="grp"><input class="fld" id="${id}2" type="password" autocomplete="new-password" placeholder="Ещё раз"></div>`:''}`;
function bindPassMeter(root,id='lP'){
  const i=root.querySelector('#'+id),m=root.querySelector('.pmeter');if(!i||!m)return;
  i.addEventListener('input',()=>{const s=passScore(i.value);m.querySelector('i').style.cssText=`width:${(s+1)*20}%;background:${['#ff5c6c','#ff9a4a','#ffd24a','#7cd67c','#3fcf8e'][s]}`;m.querySelector('span').textContent=i.value?'Пароль: '+SCN[s]:''});
}
function lockClick(e){
  const eye=e.target.closest('[data-a="eye"]');if(eye){const i=eye.parentNode.querySelector('input');i.type=i.type==='password'?'text':'password';return true}
  return false;
}
async function finishUnlock(vaultData,pass){
  if(S.mode==='srv'&&vaultData.sign)await setSignKey(S.me,vaultData.sign);
  SEC.privs=vaultData.privs||{};SEC.cur=vaultData.cur;SEC.pass=null;unlocked=true;
  if(S.mode==='srv')await setRememberedLocked(false);
  fails=0;localStorage.setItem('luna-fails','0');
  hideLock();startData();resetIdle();
}
/* регистрация и вход */
function regScreen(mig){
  const u0=S.users[S.me]||{};
  lockScreen(`${lkHead(mig?'Защитите аккаунт':'Добро пожаловать в Луну',mig?'Теперь переписка шифруется на вашем устройстве. Придумайте пароль — без него никто не прочитает ваши сообщения.':'Придумайте своё имя пользователя и пароль. Пароль никуда не отправляется и не хранится на сервере.')}
${mig?'':`<div class="lab">Имя</div><div class="grp"><input class="fld" id="rN" maxlength="32" placeholder="Как вас будут видеть друзья" autocomplete="nickname"></div>`}
${`<div class="lab">Имя пользователя</div><div class="grp sp2"><span class="atp">@</span><input class="fld" id="rU" maxlength="24" placeholder="латиницей, например kiyo_night" autocomplete="username" value="${mig&&u0.user&&!validUser(u0.user)?esc(u0.user):''}"></div><p class="hint">У каждого своё, занятое выбрать нельзя. Telegram для регистрации не нужен.</p>`}
${passFields('lP',true)}<p class="hint err" id="rE"></p>
<div class="btns"><button class="pbtn" data-a="reg">${mig?'Включить защиту':'Создать аккаунт'}</button></div>
${S.mode==='fb'&&!mig?`<p class="lksw">Уже есть аккаунт? <button data-a="tologin">Войти</button></p>`:''}
${S.mode==='local'?`<p class="hint lkw">Это локальная копия: всё хранится только в этом браузере. Чтобы общаться с друзьями, откройте мессенджер по ссылке в Claude или подключите свой сервер.</p>`:''}`);
  bindPassMeter(lockEl);
  lockEl.onclick=async e=>{if(lockClick(e))return;const a=e.target.closest('[data-a]')?.dataset.a;if(a==='tologin')return loginScreen();if(a!=='reg')return;
    const er=t=>{lockEl.querySelector('#rE').textContent=t};
    const n=mig?(u0.name||'Без имени'):(lockEl.querySelector('#rN').value.trim());if(!n)return er('Введите имя');
    const ui=lockEl.querySelector('#rU');const un=ui?ui.value.trim().toLowerCase().replace(/^@/,''):(u0.user||'');
    const v=validUser(un);if(v)return er(v);
    const p1=lockEl.querySelector('#lP').value,p2=lockEl.querySelector('#lP2').value;
    if(p1.length<8)return er('Пароль должен быть не короче 8 символов');if(passScore(p1)<2)return er('Слишком простой пароль: добавьте цифры, заглавные буквы или знаки');if(p1!==p2)return er('Пароли не совпадают');
    const b=e.target.closest('button');b.disabled=true;b.textContent='Создаём ключи…';
    try{
      if(S.mode==='fb'&&!mig){await fbAuth.createUserWithEmailAndPassword(authMail(un),await authPass(un,p1));S.me=fbAuth.currentUser.uid;
        if(subs.users)subs.users();subs.users=db.collection('users').onSnapshot(sn=>{const o={};sn.docs.forEach(d=>{o[d.id]=d.data()});S.users=o;readyUsers=true;if(unlocked){claimStars();maint()}schedule()},()=>{})}
      if(await nameTaken(un))throw new Error('taken');
      const ks=await genKeys();const vault=await sealVault(p1,{privs:{[ks.kid]:ks.priv},cur:ks.kid});
      const pubs={...(u0.pubs||{}),[ks.kid]:ks.pub};
      const doc={...(mig?{}:{name:n,bio:'',photo:null,g:hash(S.me)%8,banner:{i:hash(S.me)%BANNERS.length},wear:null,t:Date.now()}),user:un,pub:ks.pub,kid:ks.kid,pubs,seen:Date.now(),v:4,stars:null,got:null};
      if(mig)await U('users/'+S.me,doc);else await SET('users/'+S.me,doc);
      S.users[S.me]={...(S.users[S.me]||{}),...doc};
      await SET(privPath(),{vault,stars:mig?(u0.stars||0):0,got:mig?(u0.got||[]):[],close:[],set:{}});
      await claimName(un);
      PRIV=(await db.doc(privPath()).get()).data()||{};
      await finishUnlock({privs:{[ks.kid]:ks.priv},cur:ks.kid},p1);
      toast(`${ic('shield')} Аккаунт защищён сквозным шифрованием`);
    }catch(x){b.disabled=false;b.textContent=mig?'Включить защиту':'Создать аккаунт';
      const c=x&&x.code||x&&x.message;er(c==='taken'||c==='auth/email-already-in-use'?'Это имя уже занято':c==='auth/operation-not-allowed'?'На сервере не включён вход по почте и паролю (Authentication → Email/Password)':'Не получилось: '+(x&&x.message||'ошибка'))}};
}
async function nameTaken(un){try{const s=await db.doc('names/'+un).get();return s.exists&&s.data().uid!==S.me}catch(e){return false}}
async function claimName(un,old){try{await SET('names/'+un,{uid:S.me});if(old&&old!==un)await W(db.doc('names/'+old).delete())}catch(e){}}
function loginScreen(){
  lockScreen(`${lkHead('Вход','Введите имя пользователя и пароль')}
<div class="lab">Имя пользователя</div><div class="grp sp2"><span class="atp">@</span><input class="fld" id="lU" maxlength="24" autocomplete="username"></div>
${passFields('lP',false)}<p class="hint err" id="rE"></p><div class="btns"><button class="pbtn" data-a="in">Войти</button></div><p class="lksw">Нет аккаунта? <button data-a="toreg">Создать</button></p>`);
  lockEl.querySelector('.pmeter').remove();
  lockEl.onclick=async e=>{if(lockClick(e))return;const a=e.target.closest('[data-a]')?.dataset.a;if(a==='toreg')return regScreen(false);if(a!=='in')return;
    const er=t=>{lockEl.querySelector('#rE').textContent=t};const un=lockEl.querySelector('#lU').value.trim().toLowerCase().replace(/^@/,''),p=lockEl.querySelector('#lP').value;
    if(Date.now()<waitUntil)return er(`Слишком много попыток. Подождите ${Math.ceil((waitUntil-Date.now())/1000)} с`);
    const b=e.target.closest('button');b.disabled=true;b.textContent='Проверяем…';
    try{await fbAuth.signInWithEmailAndPassword(authMail(un),await authPass(un,p));S.me=fbAuth.currentUser.uid;await afterAuth(p)}
    catch(x){b.disabled=false;b.textContent='Войти';badTry();er('Неверное имя пользователя или пароль')}};
  lockEl.addEventListener('keydown',e=>{if(e.key==='Enter')lockEl.querySelector('[data-a="in"]')?.click()});
}
function badTry(){fails++;localStorage.setItem('luna-fails',fails);if(fails>=3){waitUntil=Date.now()+Math.min(300,2**(fails-2))*1000;localStorage.setItem('luna-wait',waitUntil)}}
function unlockScreen(){
  const u=S.users[S.me]||{};
  lockScreen(`<div class="lkme">${av(uAv(S.me),88)}<h2>${esc(u.name||'')}</h2><p>@${esc(u.user||'')}</p></div>
<div class="grp pwd"><input class="fld" id="lP" type="password" autocomplete="current-password" placeholder="Пароль"><button class="ib" data-a="eye" aria-label="Показать пароль">${ic('eye')}</button></div><p class="hint err" id="rE"></p>
<div class="btns"><button class="pbtn" data-a="un">${ic('key')}Разблокировать</button></div>
<p class="lksw"><button data-a="forgot">Забыли пароль?</button>${S.mode==='fb'||S.mode==='srv'?` · <button data-a="out">Выйти</button>`:''}</p>`);
  lockEl.onclick=async e=>{if(lockClick(e))return;const a=e.target.closest('[data-a]')?.dataset.a;
    if(a==='out'){if(S.mode==='fb')await fbAuth.signOut();if(S.mode==='srv')await forgetRememberedSession();location.reload();return}
    if(a==='forgot')return S.mode==='srv'?forgotServerScreen('identifier',{identifier:'@'+(S.users[S.me]?.user||'')}):forgotScreen();
    if(a!=='un')return;const er=t=>{lockEl.querySelector('#rE').textContent=t};
    if(Date.now()<waitUntil)return er(`Слишком много попыток. Подождите ${Math.ceil((waitUntil-Date.now())/1000)} с`);
    const b=e.target.closest('button');b.disabled=true;b.innerHTML='Проверяем…';
    try{await unlockWith(lockEl.querySelector('#lP').value)}catch(x){b.disabled=false;b.innerHTML=ic('key')+'Разблокировать';badTry();er(fails>=3?`Неверный пароль. Следующая попытка через ${Math.ceil((waitUntil-Date.now())/1000)} с`:'Неверный пароль')}};
  lockEl.addEventListener('keydown',e=>{if(e.key==='Enter')lockEl.querySelector('[data-a="un"]')?.click()});
}
async function unlockWith(p){
  if(!PRIV)PRIV=(await db.doc(privPath()).get()).data()||null;
  if(!PRIV||!PRIV.vault)throw new Error('novault');
  const data=await openVault(p,PRIV.vault);await finishUnlock(data,p);
}
function forgotScreen(){
  lockScreen(`${lkHead('Забыли пароль?','Пароль нельзя восстановить: его знаете только вы, и только он открывает ключи шифрования.')}
<p class="hint lkw">Можно создать новые ключи. Профиль, подарки и звёзды останутся, но старые зашифрованные сообщения прочитать не получится.</p>
${passFields('lP',true)}<p class="hint err" id="rE"></p>
<div class="btns two"><button class="sbtn" data-a="back">Назад</button><button class="sbtn on" data-a="reset">Новые ключи</button></div>`);
  bindPassMeter(lockEl);
  lockEl.onclick=async e=>{if(lockClick(e))return;const a=e.target.closest('[data-a]')?.dataset.a;if(a==='back')return unlockScreen();if(a!=='reset')return;
    const er=t=>{lockEl.querySelector('#rE').textContent=t};const p1=lockEl.querySelector('#lP').value,p2=lockEl.querySelector('#lP2').value;
    if(p1.length<8||passScore(p1)<2)return er('Нужен пароль от 8 символов с цифрами или заглавными');if(p1!==p2)return er('Пароли не совпадают');
    if(S.mode==='fb'||S.mode==='srv')return er('На своём сервере сбросить пароль нельзя: ключи открываются только старым паролем');
    const ks=await genKeys();const u=S.users[S.me]||{};
    await U('users/'+S.me,{pub:ks.pub,kid:ks.kid,pubs:{...(u.pubs||{}),[ks.kid]:ks.pub}});
    await U(privPath(),{vault:await sealVault(p1,{privs:{[ks.kid]:ks.priv},cur:ks.kid})});
    PRIV.vault=null;await finishUnlock({privs:{[ks.kid]:ks.priv},cur:ks.kid},p1);toast('Созданы новые ключи шифрования')};
}
function lockNow(){
  if(!unlocked)return;unlocked=false;SEC.privs={};SEC.cur=null;if(S.mode==='srv'){setRememberedLocked(true);SRVS.key=null;}KC.clear();MC.clear();
  Object.keys(subs).forEach(k=>{if(k!=='users'&&k!=='own'){try{subs[k]()}catch(e){}delete subs[k]}});
  closeSV();S.rooms={};S.msgs={};S.loaded={};S.pub={};S.gifts={};S.stories=[];S.rawSt=[];STC.clear();Object.keys(RAW).forEach(k=>delete RAW[k]);S.grants=[];S.transfers=[];Object.keys(RINFO).forEach(k=>delete RINFO[k]);decRoomInfo.d={};GMSG.clear();
  cur=null;closeAll();closeDrawer();app.classList.remove('open','inf');renderAll();unlockScreen();
}
function resetIdle(){clearTimeout(idleT);const m=+pv('lock',opt.autolock??15);if(unlocked&&m>0)idleT=setTimeout(lockNow,m*60000)}
['pointerdown','keydown','wheel','touchstart'].forEach(ev=>addEventListener(ev,()=>{if(unlocked)resetIdle()},{passive:true}));

/* ====== настройки конфиденциальности и безопасности ====== */
function openSecurity(){
  closeDrawer();const sh=openModal('nw sec');let view='main';
  const row=(i,l,s,a,v='')=>`<button class="irow tg rp" data-a="${a}">${ic(i)}<div>${l}${s?`<small>${s}</small>`:''}</div>${v?`<span class="rv">${v}</span>`:''}</button>`;
  sh._render=()=>{const st=pv('set',{});
    if(view==='main')sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Конфиденциальность</b></div>
<div class="secb">${ic('shield')}<div><b>Сквозное шифрование включено</b><small>Сообщения, фото, реакции, опросы, истории и суммы звёзд шифруются на вашем устройстве. Сервер видит только шифр.</small></div></div>
<div class="lab">Безопасность</div><div class="grp">${row('key','Сменить пароль','','pw')}${S.mode==='srv'?row('user','Аккаунт и способы входа','Почта, телефон и Telegram для восстановления','account'):''}${row('clock','Автоблокировка','Попросить пароль после бездействия','al',(m=>m?m+' мин':'никогда')(+pv('lock',15)))}${row('logout','Заблокировать сейчас','','lk')}${row('hash','Мой ключ','Сверьте с другом в его профиле → «Шифрование»','fp')}</div>
<div class="lab">Кто что видит</div><div class="grp">${tgl('eye','Показывать «в сети» и время визита','seen',st.seen!==false,'Если выключить, вы тоже не увидите это у других')}${tgl('checks','Отчёты о прочтении','read',st.read!==false,'Галочки «прочитано» у собеседников')}${tgl('pen','Показывать «печатает…»','typing',st.typing!==false)}${tgl('bell','Текст в уведомлениях','prev',st.prev!==false,'Иначе — просто «Новое сообщение»')}${row('users','Близкие друзья','Для историй только для своих','close',(pv('close',[])||[]).length+'')}</div>
<div class="lab">Сервер</div><div class="grp">${row('cloud','Свой сервер (Firebase)','Чтобы общаться без аккаунта Claude','fb',S.mode==='fb'?'подключён':'')}</div>
<div class="lab">Опасная зона</div><div class="grp">${S.mode==='fb'?row('logout','Выйти из аккаунта','','out'):S.mode==='srv'?row('logout','Забыть это устройство','Удалить сохранённый вход на этом устройстве','out'):''}${row('trash','Удалить аккаунт','Профиль, истории и ключи будут удалены','del')}</div>
<p class="hint" style="padding:6px 22px 18px">Что видно серверу: кто с кем переписывается и когда, имена и фото профилей, подарки в профилях. Содержимое переписки и историй — нет.</p>`;
    else if(view==='pw'){sh.html=`<div class="mh"><button class="ib rp" data-a="back" aria-label="Назад">${ic('back')}</button><b>Смена пароля</b></div>
<div class="lab">Текущий пароль</div><div class="grp pwd"><input class="fld" id="oP" type="password" autocomplete="current-password"><button class="ib" data-a="eye">${ic('eye')}</button></div>${passFields('nP',true)}<p class="hint">Посмотреть старый пароль нельзя: он не хранится в открытом виде. Здесь можно задать новый пароль, подтвердив текущий.</p><p class="hint err" id="pE"></p><div class="btns"><button class="pbtn" data-a="pwok">Сменить пароль</button></div>`;setTimeout(()=>bindPassMeter(sh,'nP'),0)}
    else if(view==='account')sh.html=`<div class="mh"><button class="ib rp" data-a="back" aria-label="Назад">${ic('back')}</button><b>Аккаунт и способы входа</b></div>
<p class="hint" style="padding:4px 22px">Войти можно по нику Luna, почте или телефону и паролю. Telegram нужен только для восстановления забытого пароля.</p>
<div class="lab">Почта (Gmail) — необязательно</div><div class="grp"><input class="fld" id="accountEmail" type="email" autocomplete="email" placeholder="name@gmail.com"></div>
<div class="lab">Telegram username — необязательно</div><div class="grp"><input class="fld" id="accountTelegramUsername" autocomplete="off" placeholder="например, my_telegram"></div>
<div class="lab">Телефон — необязательно</div><div class="grp"><input class="fld" id="accountPhone" type="tel" autocomplete="tel" placeholder="+380…"></div>
<p class="hint">Почта и телефон становятся дополнительными вариантами входа вместе с паролем. Почта/SMS сейчас не подтверждаются. Telegram username — только имя для привязки; восстановление заработает после подтверждения через бота.</p>
<div class="btns"><button class="pbtn" data-a="save-identifiers">Сохранить данные</button></div>
<div class="lab">ID аккаунта</div><div class="grp"><input class="fld" id="accountUid" readonly aria-label="ID аккаунта"></div>
<p class="hint">Пароль нельзя посмотреть в готовом виде: в базе хранится только его стойкий производный хеш. Его можно сменить, подтвердив текущий пароль.</p>
<div class="lab">Восстановление пароля</div><div class="secb"><div><b id="telegramRecoveryState">Проверяем привязку…</b><small>Подключите Telegram один раз, пока вы авторизованы. Позже бот сможет отправить код восстановления.</small></div></div>
<div class="btns"><button class="pbtn" data-a="link-recovery-telegram">${ic('send')}Подключить @Luna_2Code_bot</button></div>
<p class="hint"><a href="https://t.me/Luna_2Code_bot" target="_blank" rel="noopener noreferrer">Открыть @Luna_2Code_bot</a></p>
<p class="hint err" id="accountError"></p>`;
    else if(view==='account-link')sh.html=`<div class="mh"><button class="ib rp" data-a="back-account" aria-label="Назад">${ic('back')}</button><b>Подключение Telegram</b></div>
<p class="hint" style="padding:4px 22px">Откройте бота по персональной ссылке и нажмите Start. Бот сохранит Telegram для восстановления пароля, а не для обычного входа.</p>
<div class="btns"><a class="pbtn" id="recoveryBotLink" href="#" target="_blank" rel="noopener noreferrer">${ic('send')}Открыть @Luna_2Code_bot</a></div>
<p class="hint" id="recoveryLinkState">Ожидаем подтверждения…</p><p class="hint err" id="accountError"></p>
<div class="btns"><button class="sbtn on" data-a="check-recovery-link">Проверить подключение</button></div>`;
    else if(view==='al')sh.html=`<div class="mh"><button class="ib rp" data-a="back" aria-label="Назад">${ic('back')}</button><b>Автоблокировка</b></div><div class="grp">${[[1,'через 1 минуту'],[5,'через 5 минут'],[15,'через 15 минут'],[60,'через час'],[0,'никогда']].map(([v,l])=>`<button class="irow tg rp" data-al="${v}"><div>${l}</div><i class="ck ${+pv('lock',15)===v?'on':''}">${ic('check')}</i></button>`).join('')}</div>`;
    else if(view==='fp')sh.html=`<div class="mh"><button class="ib rp" data-a="back" aria-label="Назад">${ic('back')}</button><b>Мой ключ</b></div><div class="fpbig" id="fpv">…</div><p class="hint" style="padding:0 22px 18px;text-align:center">Это отпечаток вашего ключа шифрования. Если он изменится без вашего ведома — значит, ключи сброшены.</p>`;
    else if(view==='close'){const cl=new Set(pv('close',[]));sh.html=`<div class="mh"><button class="ib rp" data-a="back" aria-label="Назад">${ic('back')}</button><b>Близкие друзья</b></div><div class="ul">${Object.entries(S.users).filter(([id])=>id!==S.me).map(([id,u])=>`<button class="urow rp" data-cl="${esc(id)}">${av(uAv(id),42)}<span><b>${esc(u.name||'Пользователь')}</b><small>@${esc(u.user||'')}</small></span><i class="ck ${cl.has(id)?'on':''}">${ic('check')}</i></button>`).join('')||'<p class="empty">Пока никого нет</p>'}</div>`}
    else if(view==='del')sh.html=`<div class="mh"><button class="ib rp" data-a="back" aria-label="Назад">${ic('back')}</button><b>Удаление аккаунта</b></div><p class="hint" style="padding:4px 22px">Профиль, ключи и ваши истории будут удалены. Подарки исчезнут из вашего профиля. Это нельзя отменить.</p><div class="lab">Пароль для подтверждения</div><div class="grp"><input class="fld" id="dP" type="password"></div><p class="hint err" id="dE"></p><div class="btns"><button class="pbtn dng" data-a="delok">Удалить навсегда</button></div>`;
  };
  sh._render();
  if(view==='fp')showFp();
  if(view==='account')loadAccountSettings();
  async function showFp(){const u=S.users[S.me];const el=sh.querySelector('#fpv');if(el&&u&&u.pub)el.textContent=await fpEmoji([u.pub.x+u.pub.y])}
  async function loadAccountSettings(){
    try{const j=await srvCall('/api/account/identifiers',{action:'get'});const em=sh.querySelector('#accountEmail'),ph=sh.querySelector('#accountPhone'),tg=sh.querySelector('#accountTelegramUsername'),uid=sh.querySelector('#accountUid'),st=sh.querySelector('#telegramRecoveryState');if(em)em.value=j.email||'';if(ph)ph.value=j.phone||'';if(tg)tg.value=j.telegram_username||'';if(uid)uid.value=j.uid||'';if(st)st.textContent=j.telegram_linked?'Telegram подключён для восстановления ✓':'Telegram ещё не подключён';}
    catch(e){const er=sh.querySelector('#accountError');if(er)er.textContent=e.message||'Не удалось загрузить данные аккаунта'}
  }
  let recoveryLinkToken='';
  sh.onclick=async e=>{
    if(lockClick(e))return;
    const k=e.target.closest('[data-k]');if(k){const st={...pv('set',{})};st[k.dataset.k]=st[k.dataset.k]===false;privSet('set',st);k.querySelector('.sw').classList.toggle('on',st[k.dataset.k]!==false);if(k.dataset.k==='seen'&&room)room.presence({uid:st.seen===false?null:S.me}).catch(()=>{});return}
    const al=e.target.closest('[data-al]');if(al){privSet('lock',+al.dataset.al);resetIdle();view='main';sh._render();return}
    const cl=e.target.closest('[data-cl]');if(cl){const s2=new Set(pv('close',[]));s2.has(cl.dataset.cl)?s2.delete(cl.dataset.cl):s2.add(cl.dataset.cl);privSet('close',[...s2]);cl.querySelector('.ck').classList.toggle('on');return}
    const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
    if(a==='x')return closeModal();if(a==='back'){view='main';sh._render();return}
    if(['pw','al','fp','close','del','account'].includes(a)){view=a;sh._render();if(a==='fp')showFp();if(a==='account')loadAccountSettings();return}
    if(a==='lk'){closeModal();lockNow();return}
    if(a==='fb'){openFb();return}
    if(a==='out'){if(S.mode==='fb')await fbAuth.signOut();if(S.mode==='srv')await forgetRememberedSession();location.reload();return}
    if(a==='back-account'){view='account';sh._render();loadAccountSettings();return}
    if(a==='save-identifiers'){
      const er=t=>{const el=sh.querySelector('#accountError');if(el)el.textContent=t};
      try{const j=await srvCall('/api/account/identifiers',{action:'save',email:sh.querySelector('#accountEmail')?.value.trim()||'',phone:sh.querySelector('#accountPhone')?.value.trim()||'',telegram_username:sh.querySelector('#accountTelegramUsername')?.value.trim()||''});toast('Данные аккаунта сохранены');const el=sh.querySelector('#accountError');if(el)el.textContent='';}
      catch(x){er(x.message||'Не удалось сохранить контакты')}return;
    }
    if(a==='link-recovery-telegram'){
      const er=t=>{const el=sh.querySelector('#accountError');if(el)el.textContent=t};
      const username=sh.querySelector('#accountTelegramUsername')?.value.trim().replace(/^@/,'')||'';
      if(!/^[A-Za-z0-9_]{5,32}$/.test(username))return er('Введите свой Telegram username (без @ или с @)');
      try{await srvCall('/api/account/identifiers',{action:'save',email:sh.querySelector('#accountEmail')?.value.trim()||'',phone:sh.querySelector('#accountPhone')?.value.trim()||'',telegram_username:username});const j=await srvCall('/api/account/telegram-link',{telegram_username:username});recoveryLinkToken=j.link_token;view='account-link';sh._render();const link=sh.querySelector('#recoveryBotLink');if(link)link.href=j.bot_url;const state=sh.querySelector('#recoveryLinkState');if(state)state.textContent='Откройте ссылку, нажмите Start, затем нажмите «Проверить подключение».';}
      catch(x){er(x.message||'Не удалось создать ссылку')}return;
    }
    if(a==='check-recovery-link'){
      const er=t=>{const el=sh.querySelector('#accountError');if(el)el.textContent=t};
      try{const j=await srvCall('/api/account/telegram-link-status',{link_token:recoveryLinkToken});const state=sh.querySelector('#recoveryLinkState');if(j.status==='verified'){if(state)state.textContent='✅ Telegram подключён. Теперь его можно использовать для восстановления пароля.';toast('Telegram подключён для восстановления');}else if(state)state.textContent='Пока не подтверждено. Откройте бота и нажмите Start.';}
      catch(x){er(x.message||'Не удалось проверить подключение')}return;
    }
    if(a==='pwok'){const er=t=>{sh.querySelector('#pE').textContent=t};const o=sh.querySelector('#oP').value,n1=sh.querySelector('#nP').value,n2=sh.querySelector('#nP2').value;
      if(n1.length<8||passScore(n1)<2)return er('Новый пароль слишком простой');if(n1!==n2)return er('Пароли не совпадают');
      let data;try{data=await openVault(o,PRIV.vault)}catch(x){return er('Текущий пароль неверный')}
      try{if(S.mode==='fb')await fbAuth.currentUser.updatePassword(await authPass(meU().user,n1));const v=await sealVault(n1,data);if(S.mode==='srv')await srvCall('/api/auth/password',{vault:v,auth:await accountAuth(SRVS.account,n1),current_auth:await accountAuth(SRVS.account,o)});else await U(privPath(),{vault:v});PRIV.vault=v;toast('Пароль изменён');view='main';sh._render()}catch(x){er('Не удалось сменить пароль: '+(x.message||''))}}
    if(a==='delok'){const er=t=>{sh.querySelector('#dE').textContent=t};try{await openVault(sh.querySelector('#dP').value,PRIV.vault)}catch(x){return er('Неверный пароль')}
      try{for(const s2 of (S.stories||[]).filter(x=>x.by===S.me))await W(db.doc('stories/'+s2.id).delete());if(S.mode==='srv'){await srvCall('/api/auth/delete',{});toast('Аккаунт удалён');setTimeout(()=>location.reload(),800);return}if(meU().user)await W(db.doc('names/'+meU().user).delete()).catch(()=>{});await W(db.doc(privPath()).delete());await W(db.doc('users/'+S.me).delete());if(S.mode==='fb')await fbAuth.currentUser.delete().catch(()=>{});toast('Аккаунт удалён');setTimeout(()=>location.reload(),800)}catch(x){er('Не удалось удалить')}}
  };
}
async function fpEmoji(parts){
  const E=['🍎','🍊','🍋','🍉','🍇','🍓','🥝','🍒','🌵','🌲','🌸','🌻','🍄','🐶','🐱','🦊','🐼','🐨','🦁','🐸','🐵','🐧','🐢','🐙','🦋','🐝','🌙','🔥','🌈','🎈','🎁','🎵','🎲','🚀','🏠','🔑','💎','🧩','🎯','🪐','🌊','🍀','🦄','🐳','🍩','🍪','🧁','🍿','🏀','🎸','🎧','📷','💡','📚','🔔','🧲','🧭','🐬','🦉','🍕','🎨','🌋','🏆','🦀'];
  const h=new Uint8Array(await CS.digest('SHA-256',te.encode(parts.sort().join('|'))));return Array.from(h.slice(0,8)).map(x=>E[x%E.length]).join(' ');
}

/* ================= свой сервер (Flask): вход по нику / почте / телефону + паролю ================= */
Object.assign(I,{mail:'M4 6.5h16v11H4zM4.5 7l7.5 6 7.5-6',video:'M3.5 7h11.5v10H3.5zM15 10.5l5.5-3v9l-5.5-3',play:'M8.5 5.5v13l10-6.5z'});
const SRV=document.body&&document.body.dataset.api==='1';
const SRVS={uid:null,key:null,account:null,skew:0};        /* ключ подписи живёт только в памяти */
const ECS={name:'ECDSA',namedCurve:'P-256'};
const DEVICE_SESSION_DB='luna-device-session-v1';
let deviceSessionDbPromise=null;
function deviceSessionDb(){
  if(!('indexedDB' in window))return Promise.reject(new Error('IndexedDB недоступен'));
  if(!deviceSessionDbPromise)deviceSessionDbPromise=new Promise((resolve,reject)=>{
    const req=indexedDB.open(DEVICE_SESSION_DB,1);
    req.onupgradeneeded=()=>{const d=req.result;if(!d.objectStoreNames.contains('sessions'))d.createObjectStore('sessions',{keyPath:'id'});};
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error||new Error('Не удалось открыть локальное хранилище'));
    req.onblocked=()=>reject(new Error('Локальное хранилище занято другой вкладкой'));
  });
  return deviceSessionDbPromise;
}
async function deviceSessionOp(mode,method,value){
  const d=await deviceSessionDb();
  return new Promise((resolve,reject)=>{
    const tx=d.transaction('sessions',mode),store=tx.objectStore('sessions');
    const req=method==='get'?store.get('current'):method==='delete'?store.delete('current'):store.put(value);
    let result,failed=false;
    req.onsuccess=()=>{result=req.result};
    req.onerror=()=>{failed=true;reject(req.error||new Error('Ошибка локального хранилища'))};
    tx.oncomplete=()=>{if(!failed)resolve(result)};
    tx.onerror=()=>{failed=true;reject(tx.error||new Error('Ошибка транзакции локального хранилища'))};
    tx.onabort=()=>{failed=true;reject(tx.error||new Error('Транзакция локального хранилища отменена'))};
  });
}
async function readRememberedSession(){
  const row=await deviceSessionOp('readonly','get');
  if(!row||!row.deviceKey||!row.iv||!row.cipher)return null;
  const raw=await CS.decrypt({name:'AES-GCM',iv:ub64(row.iv)},row.deviceKey,ub64(row.cipher));
  const payload=JSON.parse(td.decode(raw));
  if(payload.v!==1||!payload.uid||!(payload.authIdentity||payload.telegramId)||!payload.data||!payload.data.sign)throw new Error('Повреждён сохранённый вход');
  payload.authIdentity=payload.authIdentity||payload.telegramId; // migrate old Telegram-only sessions
  return payload;
}
async function writeRememberedSession(payload){
  const previous=await deviceSessionOp('readonly','get').catch(()=>null);
  const deviceKey=previous&&previous.uid===payload.uid&&previous.deviceKey
    ?previous.deviceKey
    :await CS.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  const iv=rnd(12),plain=te.encode(JSON.stringify({v:1,...payload,savedAt:Date.now()}));
  const cipher=await CS.encrypt({name:'AES-GCM',iv},deviceKey,plain);
  await deviceSessionOp('readwrite','put',{id:'current',uid:payload.uid,deviceKey,iv:b64(iv),cipher:b64(cipher),updated:Date.now()});
}
async function setRememberedLocked(locked){
  try{const payload=await readRememberedSession();if(payload){payload.locked=!!locked;await writeRememberedSession(payload);}}catch(e){console.warn('[LUNA DEVICE SESSION]',e);}
}
async function forgetRememberedSession(){
  try{await deviceSessionOp('readwrite','delete');}catch(e){console.warn('[LUNA DEVICE SESSION]',e);}
}

/* Long chat drafts live only in this browser's IndexedDB, never in the server DB. */
const LOCAL_CACHE_DB='luna-local-cache-v1';
let localCachePromise=null, draftTimer=null, pendingDraftWrite=null;
const localDrafts=Object.create(null);
function localCacheDb(){
  if(!('indexedDB' in window))return Promise.reject(new Error('IndexedDB недоступен'));
  if(!localCachePromise)localCachePromise=new Promise((resolve,reject)=>{
    const req=indexedDB.open(LOCAL_CACHE_DB,1);
    req.onupgradeneeded=()=>{const d=req.result;if(!d.objectStoreNames.contains('drafts'))d.createObjectStore('drafts',{keyPath:'id'});};
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error||new Error('Не удалось открыть локальный кэш'));
    req.onblocked=()=>reject(new Error('Локальный кэш занят другой вкладкой'));
  });
  return localCachePromise;
}
async function localDraftOp(mode,action,value){
  const d=await localCacheDb();
  return new Promise((resolve,reject)=>{
    const tx=d.transaction('drafts',mode),store=tx.objectStore('drafts');
    const req=action==='all'?store.getAll():action==='delete'?store.delete(value):store.put(value);
    let result;
    if(req){req.onsuccess=()=>{result=req.result};req.onerror=()=>reject(req.error||new Error('Ошибка локального кэша'));}
    tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error||new Error('Ошибка локального кэша'));
    tx.onabort=()=>reject(tx.error||new Error('Локальная транзакция отменена'));
  });
}
async function flushDraftSave(){
  if(!pendingDraftWrite)return;
  const item=pendingDraftWrite;pendingDraftWrite=null;clearTimeout(draftTimer);
  try{if(item.text)await localDraftOp('readwrite','put',{id:item.id,text:item.text,updated:Date.now()});else await localDraftOp('readwrite','delete',item.id);}
  catch(error){console.warn('[LUNA LOCAL DRAFT]',error);}
}
function queueDraftSave(chatId,text){
  if(!chatId)return;
  const value=String(text||'');
  if(value)localDrafts[chatId]=value;else delete localDrafts[chatId];
  pendingDraftWrite={id:chatId,text:value};
  clearTimeout(draftTimer);
  draftTimer=setTimeout(()=>{flushDraftSave().then(renderList);},250);
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flushDraftSave();});
window.addEventListener('pagehide',()=>{flushDraftSave();});
async function loadLocalDrafts(){
  const legacy={...(opt.drafts||{})};
  try{
    const rows=await localDraftOp('readonly','all');
    (rows||[]).forEach(row=>{if(row&&typeof row.id==='string'&&typeof row.text==='string')localDrafts[row.id]=row.text;});
    for(const [id,text] of Object.entries(legacy)){
      if(!Object.prototype.hasOwnProperty.call(localDrafts,id)&&typeof text==='string'&&text){
        localDrafts[id]=text;await localDraftOp('readwrite','put',{id,text,updated:Date.now()});
      }
    }
    if(Object.prototype.hasOwnProperty.call(opt,'drafts')){delete opt.drafts;saveOpt();}
  }catch(error){
    Object.assign(localDrafts,legacy);
    console.warn('[LUNA LOCAL DRAFT] IndexedDB unavailable; using temporary in-memory drafts:',error);
  }
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function genSign(){const kp=await CS.generateKey(ECS,true,['sign','verify']);const pub=await CS.exportKey('jwk',kp.publicKey),priv=await CS.exportKey('jwk',kp.privateKey);return{pub:{kty:pub.kty,crv:pub.crv,x:pub.x,y:pub.y},priv}}
async function setSignKey(uid,jwk){SRVS.uid=uid;SRVS.key=jwk?await CS.importKey('jwk',jwk,ECS,false,['sign']):null}
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
/* виртуальная подпись: МЕТОД · путь · время · одноразовое число · хэш тела */
function resolveLunaApiUrl(path){
  if(typeof window.lunaApiUrl!=='function')throw new Error('Не настроен адрес LunaHost. Откройте config.js сайта.');
  return window.lunaApiUrl(path);
}
async function srvFetch(path,bodyBytes,extra={}){
  const h={'Content-Type':'application/json',...extra};
  if(SRVS.key){const ts=String(Date.now()+SRVS.skew),nonce=b64(rnd(16)).replace(/[^A-Za-z0-9]/g,'');
    const msg=`POST\n${path}\n${ts}\n${nonce}\n${hex(await CS.digest('SHA-256',bodyBytes))}`;
    const sig=await CS.sign({name:'ECDSA',hash:'SHA-256'},SRVS.key,te.encode(msg));
    Object.assign(h,{'X-Luna-Uid':SRVS.uid,'X-Luna-Ts':ts,'X-Luna-Nonce':nonce,'X-Luna-Sig':b64(sig)})}
  const r=await fetch(resolveLunaApiUrl(path),{method:'POST',headers:h,body:bodyBytes,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer'});
  const st=+r.headers.get('X-Luna-Time');if(st)SRVS.skew=Math.round(st-Date.now());
  let j={};try{j=await r.json()}catch(e){}
  if(!r.ok)throw{code:r.status===403?'denied':r.status===429?'resource_exhausted':r.status===401?'unsigned':'unavailable',status:r.status,message:j.error||('Ошибка '+r.status)};
  return j;
}
const srvCall=(path,obj)=>srvFetch(path,te.encode(JSON.stringify(obj||{})));
async function srvUpload(bytes,type,kind){if(!SRVS.key)throw new Error('locked');const j=await srvFetch('/api/blob',bytes instanceof Uint8Array?bytes:new Uint8Array(bytes),{'Content-Type':'application/octet-stream','X-Blob-Type':type,'X-Blob-Kind':kind});return{...j,url:resolveLunaApiUrl(j.url)}}
const accountAuth=(username,pass)=>pbkdfBits(pass,'luna-auth:'+username,150000).then(b=>b64(b));

function ServerDB(){
  const L=new Set();let since=null,pv=0,peersCb=null,started=false;
  const call=async(p,o)=>{while(!SRVS.key)await sleep(400);return srvCall(p,o)};
  const snapD=(path,j)=>({id:path.split('/').pop(),exists:!!j.exists,data:()=>j.data||undefined,metadata:{fromCache:false}});
  const snapQ=j=>({docs:j.docs.map(d=>({id:d.id,exists:true,data:()=>d.data})),size:j.docs.length,empty:!j.docs.length,docChanges:()=>[],metadata:{fromCache:false}});
  async function refresh(l){if(l.busy){l.again=true;return}l.busy=true;
    try{do{l.again=false;const j=l.kind==='doc'?await call('/api/db/get',{path:l.path}):await call('/api/db/query',{coll:l.coll,where:l.wh,orderBy:l.ob,limit:l.lim});
      if(l.off)return;const key=JSON.stringify(j);if(key!==l.last){l.last=key;l.cb(l.kind==='doc'?snapD(l.path,j):snapQ(j))}}while(l.again)}
    catch(e){if(!l.off&&l.err&&e.code!=='unavailable')l.err(e)}finally{l.busy=false}}
  function listen(l){L.add(l);refresh(l);loop();return()=>{l.off=true;L.delete(l)}}
  async function loop(){if(started)return;started=true;
    for(;;){if(!SRVS.key){await sleep(600);continue}
      let r;try{r=await srvCall('/api/db/changes',{since,pv})}catch(e){await sleep(e.code==='unsigned'?3000:1500);continue}
      const first=since===null;since=r.seq;
      if(r.pv!==pv){pv=r.pv;if(peersCb)peersCb({peers:Object.entries(r.peers||{}).map(([u,v])=>({by:u,isMe:u===SRVS.uid,presence:{uid:u,typing:v.typing||null}}))})}
      if(first){L.forEach(refresh);continue}
      const paths=new Set(r.paths||[]),colls=new Set([...paths].map(p=>p.slice(0,p.lastIndexOf('/'))));
      L.forEach(l=>{if(l.kind==='doc'?paths.has(l.path):colls.has(l.coll))refresh(l)});
    }}
  const D=path=>({id:path.split('/').pop(),path,
    get:()=>call('/api/db/get',{path}).then(j=>snapD(path,j)),
    set:d=>call('/api/db/set',{path,data:d}),update:d=>call('/api/db/update',{path,data:d}),delete:()=>call('/api/db/delete',{path}),
    onSnapshot:(cb,err)=>listen({kind:'doc',path,cb,err}),collection:c=>C(path+'/'+c)});
  const C=(coll,wh=[],ob=null,lim=null)=>({path:coll,where:(f,o,v)=>C(coll,[...wh,[f,o,v]],ob,lim),orderBy:(f,d)=>C(coll,wh,[f,d||'asc'],lim),limit:n=>C(coll,wh,ob,n),
    get:()=>call('/api/db/query',{coll,where:wh,orderBy:ob,limit:lim}).then(snapQ),
    onSnapshot:(cb,err)=>listen({kind:'q',coll,wh,ob,lim,cb,err}),
    doc:id=>D(coll+'/'+(id||('x'+nid()))),add:d=>call('/api/db/add',{coll,data:d}).then(j=>D(coll+'/'+j.id))});
  let mine={typing:null,hidden:false};const put=()=>SRVS.key?srvCall('/api/presence',mine).catch(()=>{}):Promise.resolve();
  setInterval(()=>{if(!document.hidden)put()},30000);
  const room={presence:p=>{if('uid' in p)mine.hidden=!p.uid;if('typing' in p)mine.typing=p.typing;return put()},onPeers:cb=>{peersCb=cb;pv=-1;return()=>{peersCb=null}}};
  return{db:{doc:D,collection:C},room};
}

/* ---------- авторизация сервера: ник / email / телефон + пароль ---------- */
const LUNA_BOT_URL='https://t.me/Luna_2Code_bot';
let srvFlow={tab:'login',authIdentity:'',uid:'',remember:true,restoreError:''};
function srvScreen(message=''){
  const f=srvFlow,reg=f.tab==='reg';
  const botNote=`<p class="hint lkw">Telegram нужен только для восстановления забытого пароля. Бот: <a href="${LUNA_BOT_URL}" target="_blank" rel="noopener noreferrer">@Luna_2Code_bot</a>.</p>`;
  if(!reg){
    lockScreen(`${lkHead('Вход в Луну','Войдите по нику, адресу почты или номеру телефона и паролю.')}
<div class="seg lkseg"><button data-t="login" class="on">Вход</button><button data-t="reg">Регистрация</button></div>
<div class="lab">Ник Luna / Gmail / телефон</div><div class="grp"><input class="fld" id="sIdentifier" type="text" maxlength="254" autocomplete="username" autocapitalize="none" placeholder="@nickname, name@gmail.com или +380…"></div>
<div class="lab">Пароль</div><div class="grp pwd"><input class="fld" id="sPassword" type="password" autocomplete="current-password" placeholder="Ваш пароль"><button class="ib" data-a="eye" aria-label="Показать пароль">${ic('eye')}</button></div>
<label class="hint" style="display:flex;align-items:center;gap:9px;margin:12px 0 4px"><input id="sRemember" type="checkbox" checked style="width:17px;height:17px;accent-color:var(--acc)"><span>Запомнить вход на этом устройстве</span></label>
${f.restoreError?`<p class="hint err">${esc(f.restoreError)}</p>`:''}${message?`<p class="hint err">${esc(message)}</p>`:''}<p class="hint err" id="rE"></p>
<div class="btns"><button class="pbtn" data-a="in">${ic('key')}Войти</button></div>
<p class="lksw"><button data-a="forgot">Забыли пароль?</button> · Нет аккаунта? <button data-t="reg">Создать</button></p>${botNote}`);
  }else{
    lockScreen(`${lkHead('Создать аккаунт','Только имя, ник Luna и пароль. Контакты можно добавить сейчас или позже.')}
<div class="seg lkseg"><button data-t="login">Вход</button><button data-t="reg" class="on">Регистрация</button></div>
<div class="lab">Ваше имя</div><div class="grp"><input class="fld" id="rName" maxlength="32" placeholder="Как вас будут видеть друзья" autocomplete="name"></div>
<div class="lab">Ник Luna</div><div class="grp sp2"><span class="atp">@</span><input class="fld" id="rUsername" maxlength="24" placeholder="например, luna_user" autocomplete="username" autocapitalize="none"></div>
${passFields('rPass',false)}
<div class="confirm-reveal" id="rConfirmWrap" aria-hidden="true"><div class="lab">Повторите пароль</div><div class="grp"><input class="fld" id="rPass2" type="password" autocomplete="new-password" placeholder="Введите пароль ещё раз" disabled></div></div>
<button class="reg-extra-toggle" type="button" data-a="toggle-extra" aria-expanded="false"><span>Добавить данные</span><span class="reg-extra-arrow">⌄</span></button>
<div class="reg-extra" id="rExtra" aria-hidden="true">
  <div class="lab">Почта — необязательно</div><div class="grp"><input class="fld" id="rEmail" type="email" maxlength="254" placeholder="name@gmail.com" autocomplete="email"></div>
  <div class="lab">Telegram username — необязательно</div><div class="grp"><input class="fld" id="rTelegram" maxlength="32" placeholder="например, my_telegram" autocomplete="off"></div>
  <div class="lab">Номер телефона — необязательно</div><div class="grp"><input class="fld" id="rPhone" type="tel" maxlength="24" placeholder="+380…" autocomplete="tel"></div>
  <p class="hint">Почту и телефон можно использовать для входа с паролем, но пока они не подтверждаются кодом. Telegram потребуется отдельно подключить через бота для восстановления пароля.</p>
</div>
<label class="hint remember-label"><input id="sRemember" type="checkbox" checked><span>Оставаться в аккаунте на этом устройстве</span></label>
<p class="hint err" id="rE"></p><div class="btns"><button class="pbtn" data-a="reg">Создать аккаунт</button></div>
<p class="lksw">Уже есть аккаунт? <button data-t="login">Войти</button></p>${botNote}`);
    bindPassMeter(lockEl,'rPass');
    const ui=lockEl.querySelector('#rUsername');
    ui?.addEventListener('input',()=>{ui.value=ui.value.toLowerCase().replace(/[^a-z0-9_.]/g,'')});
    const pass=lockEl.querySelector('#rPass'),confirmWrap=lockEl.querySelector('#rConfirmWrap'),confirm=lockEl.querySelector('#rPass2');
    pass?.addEventListener('input',()=>{const opened=!!pass.value;confirmWrap?.classList.toggle('is-open',opened);confirmWrap?.setAttribute('aria-hidden',String(!opened));if(confirm)confirm.disabled=!opened;if(!opened&&confirm)confirm.value=''});
  }
  const er=t=>{const el=lockEl.querySelector('#rE');if(el)el.textContent=t};
  lockEl.onkeydown=e=>{if(e.key==='Enter')lockEl.querySelector('.pbtn')?.click()};
  lockEl.onclick=async e=>{
    if(lockClick(e))return;
    const tab=e.target.closest('[data-t]');
    if(tab){srvFlow.tab=tab.dataset.t;srvScreen();return}
    const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
    if(a==='toggle-extra'){
      const extra=lockEl.querySelector('#rExtra'),toggle=lockEl.querySelector('[data-a="toggle-extra"]');
      const opened=!extra?.classList.contains('is-open');extra?.classList.toggle('is-open',opened);extra?.setAttribute('aria-hidden',String(!opened));
      toggle?.setAttribute('aria-expanded',String(opened));if(toggle?.firstElementChild)toggle.firstElementChild.textContent=opened?'Скрыть данные':'Добавить данные';return;
    }
    const b=e.target.closest('button');
    const busy=(v,txt)=>{if(b&&b.classList.contains('pbtn')){b.disabled=v;if(txt)b.innerHTML=txt}};
    if(a==='eye'){const inp=lockEl.querySelector('#sPassword')||lockEl.querySelector('#rPass');if(inp)inp.type=inp.type==='password'?'text':'password';return}
    if(a==='forgot'){forgotServerScreen();return}
    if(a==='in'){
      const identifier=lockEl.querySelector('#sIdentifier')?.value.trim()||'';
      const password=lockEl.querySelector('#sPassword')?.value||'';
      if(!identifier)return er('Введите ник, почту или телефон');
      if(!password)return er('Введите пароль');
      srvFlow.remember=lockEl.querySelector('#sRemember')?.checked!==false;
      busy(true,'Проверяем…');
      try{
        const info=await srvCall('/api/auth/login-info',{identifier});
        const auth=await accountAuth(info.auth_identity,password);
        const j=await srvCall('/api/auth/login',{identifier,auth});
        let data;try{data=await openVault(password,j.vault)}catch(x){throw{message:'Пароль верный для входа, но не удалось открыть зашифрованный сейф. Возможно, он был создан старым паролем.'}}
        await srvEnter(j.uid,data,{authIdentity:j.auth_identity});
      }catch(x){busy(false,ic('key')+'Войти');er(x.message||'Не удалось войти')}
      return;
    }
    if(a==='reg'){
      const name=lockEl.querySelector('#rName')?.value.trim()||'';
      const username=lockEl.querySelector('#rUsername')?.value.trim().toLowerCase().replace(/^@/,'')||'';
      const email=lockEl.querySelector('#rEmail')?.value.trim()||'';
      const phone=lockEl.querySelector('#rPhone')?.value.trim()||'';
      const telegram_username=lockEl.querySelector('#rTelegram')?.value.trim().replace(/^@/,'')||'';
      const password=lockEl.querySelector('#rPass')?.value||'',confirm=lockEl.querySelector('#rPass2')?.value||'';
      if(!name)return er('Введите имя');
      if(!/^[a-z0-9_.]{3,24}$/.test(username))return er('Ник Luna: латиница, цифры, «_» и «.», от 3 до 24 символов');
      if(password.length<8||passScore(password)<2)return er('Пароль должен быть от 8 символов и достаточно сложным');
      if(password!==confirm)return er('Пароли не совпадают');
      srvFlow.remember=lockEl.querySelector('#sRemember')?.checked!==false;
      busy(true,'Создаём ключи…');
      try{
        const uid='u'+hex(rnd(10));
        const ks=await genKeys(),sg=await genSign();
        const data={privs:{[ks.kid]:ks.priv},cur:ks.kid,sign:sg.priv};
        const vault=await sealVault(password,data),auth=await accountAuth(uid,password);
        const j=await srvCall('/api/auth/register',{uid,name,username,email,phone,telegram_username,auth,vault,pub:ks.pub,kid:ks.kid,sign_pub:sg.pub});
        await srvEnter(j.uid,data,{authIdentity:j.auth_identity||uid});
        toast(`${ic('shield')} Аккаунт создан. Подключите Telegram в настройках для восстановления пароля.`);
      }catch(x){busy(false,'Создать аккаунт');er(x.message||'Не удалось создать аккаунт')}
      return;
    }
  };
}

function forgotServerScreen(stage='identifier', state={}){
  const s={...state};
  const draw=()=>{
    if(stage==='identifier'){
      lockScreen(`${lkHead('Восстановление пароля','Укажите ник Luna, Gmail или телефон. Код придёт в Telegram, если он заранее подключён к аккаунту.')}
<div class="lab">Ник / почта / телефон</div><div class="grp"><input class="fld" id="fIdentifier" maxlength="254" autocomplete="username" placeholder="@nickname, name@gmail.com или +380…" value="${esc(s.identifier||'')}"></div>
<p class="hint">Telegram используется только для восстановления забытого пароля. Аккаунт нужно заранее привязать к <a href="${LUNA_BOT_URL}" target="_blank" rel="noopener noreferrer">@Luna_2Code_bot</a> в настройках.</p><p class="hint err" id="rE"></p>
<div class="btns two"><button class="sbtn" data-a="back">Назад</button><button class="sbtn on" data-a="send">Получить код</button></div>`);
    }else{
      lockScreen(`${lkHead('Новый пароль','Введите код из личного чата с @Luna_2Code_bot и задайте новый пароль.')}
<div class="lab">Код из Telegram</div><div class="grp"><input class="fld code" id="fCode" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="••••••"></div>
${passFields('fPass',true)}
<div class="secb" style="margin-top:12px"><div><b>Важно про шифрование</b><small>Для безопасности старый пароль защищал ключи шифрования. После сброса будут созданы новые ключи: профиль и аккаунт сохранятся, но старые зашифрованные сообщения и секретные данные прочитать не получится.</small></div></div>
<p class="hint err" id="rE"></p><div class="btns two"><button class="sbtn" data-a="back">Назад</button><button class="sbtn on" data-a="reset">Сбросить пароль</button></div>`);
      bindPassMeter(lockEl,'fPass');
    }
    const er=t=>{const el=lockEl.querySelector('#rE');if(el)el.textContent=t};
    lockEl.onclick=async e=>{
      if(lockClick(e))return;
      const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
      if(a==='back'){if(stage==='code')return forgotServerScreen('identifier',s);srvScreen();return}
      const b=e.target.closest('button');
      const busy=(v,txt)=>{if(b){b.disabled=v;b.textContent=txt}};
      if(a==='send'){
        s.identifier=lockEl.querySelector('#fIdentifier')?.value.trim()||'';
        if(!s.identifier)return er('Введите ник, почту или телефон');
        busy(true,'Отправляем…');
        try{const j=await srvCall('/api/auth/forgot-start',{identifier:s.identifier});s.uid=j.uid;s.authIdentity=j.auth_identity;stage='code';draw();}
        catch(x){busy(false,'Получить код');er(x.message||'Не удалось отправить код')}
      }
      if(a==='reset'){
        const code=lockEl.querySelector('#fCode')?.value.trim()||'';
        const p1=lockEl.querySelector('#fPass')?.value||'',p2=lockEl.querySelector('#fPass2')?.value||'';
        if(!/^\d{6}$/.test(code))return er('Введите 6 цифр из Telegram');
        if(p1.length<8||passScore(p1)<2)return er('Новый пароль должен быть от 8 символов и достаточно сложным');
        if(p1!==p2)return er('Пароли не совпадают');
        busy(true,'Создаём новые ключи…');
        try{
          const ks=await genKeys(),sg=await genSign();
          const data={privs:{[ks.kid]:ks.priv},cur:ks.kid,sign:sg.priv};
          const vault=await sealVault(p1,data),auth=await accountAuth(s.authIdentity,p1);
          const j=await srvCall('/api/auth/forgot-reset',{identifier:s.identifier,code,auth,vault,pub:ks.pub,kid:ks.kid,sign_pub:sg.pub});
          srvFlow.remember=true;
          await srvEnter(j.uid,data,{authIdentity:j.auth_identity||s.authIdentity});
          toast('Пароль восстановлен. Старые E2EE-ключи сброшены.');
        }catch(x){busy(false,'Сбросить пароль');er(x.message||'Не удалось восстановить пароль')}
      }
    };
  };
  draw();
}

/* после входа: ключ подписи в память, подписки, разблокировка */
async function srvEnter(uid,data,options={}){
  S.me=uid;
  if(options.authIdentity)srvFlow.authIdentity=options.authIdentity;
  SRVS.account=srvFlow.authIdentity || uid;await setSignKey(uid,data.sign);
  if(subs.users)subs.users();
  await new Promise(ok=>{let done=false;subs.users=db.collection('users').onSnapshot(sn=>{const o={};sn.docs.forEach(d=>{o[d.id]=d.data()});S.users=o;readyUsers=true;if(!done){done=true;ok()}if(unlocked){claimStars();maint()}schedule()},()=>{if(!done){done=true;ok()}})});
  subs.own=db.doc('meta/owner').onSnapshot(s=>{S.ownerUid=s.exists?s.data().uid:null;S.owner=!!S.ownerUid&&S.ownerUid===S.me;schedule()},()=>{});
  PRIV=(await db.doc(privPath()).get()).data()||{};
  if(options.restored&&options.locked){unlocked=false;SEC.privs={};SEC.cur=null;unlockScreen();return;}
  if(!options.restored){
    if(srvFlow.remember){
      try{await writeRememberedSession({uid,authIdentity:srvFlow.authIdentity||uid,data,locked:false});}
      catch(e){console.warn('[LUNA DEVICE SESSION]',e);toast('Не удалось сохранить вход на этом устройстве. Проверьте настройки браузера.');}
    }else await forgetRememberedSession();
  }
  await finishUnlock(data);
}

/* ================= видео: баннер и истории ================= */
const VTYPES=['video/mp4','video/webm','video/quicktime'];
const safeVid=u=>{
  if(typeof u!=='string')return false;
  if(/^\/blob\/[A-Za-z0-9_-]{20,64}$/.test(u)||/^data:video\/(mp4|webm|quicktime);base64,[A-Za-z0-9+/=]+$/.test(u))return true;
  try{const parsed=new URL(u),api=new URL(window.LUNA_API_BASE);return parsed.origin===api.origin&&/^\/blob\/[A-Za-z0-9_-]{20,64}$/.test(parsed.pathname)}catch(e){return false}
};
const fileData=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>no(r.error);r.readAsDataURL(f)});
let vIn=null;
function pickVideo(maxMB,maxSec,cb){
  if(!vIn){vIn=document.createElement('input');vIn.type='file';vIn.accept='video/mp4,video/webm,video/quicktime';vIn.hidden=true;document.body.append(vIn)}
  vIn.value='';vIn.onchange=()=>{const f=vIn.files[0];if(!f)return;
    if(!VTYPES.includes(f.type))return toast('Нужен файл MP4, WebM или MOV');
    if(f.size>maxMB*1048576)return toast(`Видео слишком большое: до ${String(maxMB).replace('.',',')} МБ`);
    const u=URL.createObjectURL(f),v=document.createElement('video');v.preload='metadata';v.muted=true;
    v.onloadedmetadata=()=>{const d=v.duration;URL.revokeObjectURL(u);if(!(d>0))return toast('Не получилось прочитать видео');if(d>maxSec+0.5)return toast(`Видео длиннее ${maxSec} секунд — обрежьте его`);cb(f,d)};
    v.onerror=()=>{URL.revokeObjectURL(u);toast('Этот формат видео браузер не открывает')};v.src=u};
  vIn.click();
}
/* открытое видео (баннер): на сервер файлом, иначе — внутрь документа */
async function videoURL(f,kind){
  if(S.mode==='srv'){const j=await srvUpload(await f.arrayBuffer(),f.type,kind);return j.url}
  const d=await fileData(f);if(!safeVid(d))throw new Error('формат');return d;
}
/* видео истории шифруется тем же ключом, что и сама история */
async function sealStoryVideo(k,f){
  if(S.mode==='srv'){const iv=rnd(12);const ct=await CS.encrypt({name:'AES-GCM',iv,additionalData:te.encode('vid')},k,await f.arrayBuffer());
    const j=await srvUpload(new Uint8Array(ct),'application/octet-stream','story');return{b:j.id,iv:b64(iv),t:f.type}}
  return{d:await fileData(f)};
}
const VURL=new Map();
async function openStoryVideo(x){
  const v=x.vid;if(!v)return null;if(v.d)return safeVid(v.d)?v.d:null;
  if(VURL.has(x.id))return VURL.get(x.id);
  const p=(async()=>{const raw=await storyRawKey(x._raw);const k=await CS.importKey('raw',raw,'AES-GCM',false,['decrypt']);
    const r=await fetch(resolveLunaApiUrl('/blob/'+encodeURIComponent(v.b)),{cache:'force-cache',credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw new Error('нет файла');
    const pt=await CS.decrypt({name:'AES-GCM',iv:ub64(v.iv),additionalData:te.encode('vid')},k,await r.arrayBuffer());
    return URL.createObjectURL(new Blob([pt],{type:VTYPES.includes(v.t)?v.t:'video/mp4'}))})();
  VURL.set(x.id,p);p.catch(()=>VURL.delete(x.id));return p;
}

/* настройки этого браузера */
const OKEY='luna-opt-v4';
const opt={anim:true,enter:true,theme:'violet',mode:root.dataset.theme==='light'?'light':'dark',doodle:true,wall:'theme',wallImg:null,dim:true,muted:{},recent:[]};
try{Object.assign(opt,JSON.parse(localStorage.getItem(OKEY)||'{}'))}catch(e){}
let oT;function saveOpt(){clearTimeout(oT);oT=setTimeout(()=>{try{localStorage.setItem(OKEY,JSON.stringify(opt))}catch(e){try{const o={...opt,wallImg:null};localStorage.setItem(OKEY,JSON.stringify(o));toast('Своё фото фона не поместилось в память браузера')}catch(e2){}}},250)}

/* состояние */
const S={owner:false,grants:[],transfers:[],me:null,mode:'connecting',canWrite:true,users:{},rooms:{},pub:{},msgs:{},loaded:{},gifts:{},stock:{},online:new Set(),typing:{},seen:new Set()};
let db=null,usr=null,room=null,cur=null,q='',replyTo=null,editId=null,ctxEl=null,infoTab='gifts',readyUsers=false,readyRooms=false;
const subs={};
const meU=()=>S.users[S.me]||{name:'Вы',g:7};
const starAdmin=()=>!!S.owner;
function validUser(un){
  if(!/^[a-z0-9_.]{3,24}$/.test(un))return 'Только латиница, цифры, «_» и «.» — от 3 до 24 символов';
  if(Object.entries(S.users).some(([id,u])=>id!==S.me&&(u.user||'').toLowerCase()===un))return 'Это имя уже занято';
  return '';
}
const DEFP={send:true,media:true,poll:true,add:true,pin:false,info:false};
function can(r,right){
  if(!r)return false;if(r.type==='dm'||r.type==='saved')return true;if(!isMember(r))return false;
  if(r.owner===S.me)return true;
  if((r.admins||[]).includes(S.me)){if(['send','media','poll'].includes(right))return true;const a=(r.adm||{})[S.me];return a?!!a[right]:['del','pin','info','add'].includes(right)}
  if(r.type==='channel')return false;
  const mp=(r.mp||{})[S.me];if(mp&&right in mp)return !!mp[right];
  if((r.restr||{})[S.me]&&['send','media','poll'].includes(right))return false;
  return !!({...DEFP,...(r.perms||{})})[right];
}
function roleTag(r,uid){
  if(!r||r.type==='dm'||r.type==='saved')return '';
  if(r.owner===uid)return ((r.adm||{})[uid]||{}).title||'владелец';
  if((r.admins||[]).includes(uid))return ((r.adm||{})[uid]||{}).title||'админ';
  return (r.tags||{})[uid]||'';
}
const giftTo=r=>r?r.type==='saved'?S.me:r.type==='dm'?other(r):null:null;
const uname=id=>id===S.me?(meU().name||'Вы'):(S.users[id]?.name||'Пользователь');
const uAv=id=>{const u=S.users[id]||{};return{name:u.name||'?',g:u.g??hash(id),photo:u.photo||null}};
const roomOf=id=>S.rooms[id]||S.pub[id];
const other=r=>r&&r.type==='dm'?(r.members||[]).find(x=>x!==S.me)||S.me:null;
const ri=r=>r.enc?(RINFO[r.id]||{title:'🔒 Группа',about:'',photo:null}):r;
const rTitle=r=>!r?'':r.type==='saved'?'Избранное':r.type==='dm'?uname(other(r)):(ri(r).title||'Без названия');
const rAv=r=>r.type==='saved'?{av:'saved'}:r.type==='dm'?uAv(other(r)):{name:ri(r).title||'?',g:r.g??hash(r.id),photo:ri(r).photo||null};
const isAdmin=r=>r&&(r.type==='dm'||r.type==='saved'||r.owner===S.me||(r.admins||[]).includes(S.me));
const isMember=r=>r&&(r.members||[]).includes(S.me);
const mList=rid=>S.msgs[rid]||[];
const lastM=r=>{const m=mList(r.id);return m[m.length-1]};
const lastT=r=>lastM(r)?.t||r.t||0;
const unread=r=>{const rd=(r.read||{})[S.me]||0;return mList(r.id).filter(m=>m.from!==S.me&&m.t>rd&&!m.svc).length};
const pad=n=>String(n).padStart(2,'0');
const hm=t=>{const d=new Date(t);return pad(d.getHours())+':'+pad(d.getMinutes())};
const sameDay=(a,b)=>new Date(a).toDateString()===new Date(b).toDateString();
function dayLabel(t){const n=Date.now();if(sameDay(t,n))return 'Сегодня';if(sameDay(t,n-864e5))return 'Вчера';return new Date(t).toLocaleDateString('ru-RU',{day:'numeric',month:'long'})}
const fullDate=t=>new Date(t).toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'})+' в '+hm(t);
function listTime(t){if(!t)return '';const d=new Date(t);if(sameDay(t,Date.now()))return hm(t);if(Date.now()-t<6*864e5)return d.toLocaleDateString('ru-RU',{weekday:'short'});return d.toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit'})}
function seenText(id){if(S.online.has(id))return{t:'в сети',live:true};const s=S.users[id]?.seen;if(!s)return{t:'был(а) недавно'};return{t:sameDay(s,Date.now())?'был(а) в '+hm(s):'был(а) '+dayLabel(s).toLowerCase()+' в '+hm(s)}}
function status(r){
  if(!r)return{t:''};
  const ty=Object.entries(S.typing).filter(([u,rid])=>rid===r.id&&u!==S.me).map(([u])=>u);
  if(ty.length&&r.type!=='channel')return{t:r.type==='dm'?'печатает…':uname(ty[0])+' печатает…',live:true};
  if(r.type==='saved')return{t:'заметки для себя'};
  if(r.type==='dm')return seenText(other(r));
  const n=(r.members||[]).length,on=(r.members||[]).filter(x=>S.online.has(x)).length;
  if(r.type==='channel')return{t:`${fmt(n)} ${plural(n,['подписчик','подписчика','подписчиков'])}`};
  return{t:`${n} ${plural(n,['участник','участника','участников'])}`+(on?`, ${on} в сети`:'')};
}
const snip=m=>m.svc?m.svc:m.story&&m.text?'Ответ на историю: '+m.text:m.poll?'📊 '+m.poll.q:m.stars?'⭐ '+m.stars+' звёзд':m.gift?'Подарок':m.img?'Фото':m.file?'Файл: '+m.file.name:m.text||'';
function setH(el,h){if(el._h===h)return false;el._h=h;el.innerHTML=h;return true}
function toast(t){toastEl.innerHTML=t;toastEl.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>toastEl.classList.remove('show'),2400)}
const mi=(i,l,a,cls='',extra='')=>`<button class="mi rp ${cls}" data-a="${a}">${ic(i)}<span>${l}</span>${extra}</button>`;
const tgl=(i,l,k,on,sub='')=>`<button class="irow tg rp" data-k="${k}">${ic(i)}<div>${l}${sub?`<small>${sub}</small>`:''}</div><span class="sw ${on?'on':''}"></span></button>`;

/* запись в базу с понятными ошибками */
function W(p){return Promise.resolve(p).catch(e=>{const c=e&&e.code;
  if(c==='invalid_argument'&&S.mode!=='local'){S.canWrite=false;schedule();toast('Нет прав на запись. Попросите владельца дать доступ «Редактор»')}
  else if(c==='denied')toast('Нет прав на это действие');
  else if(c==='unsigned')toast('Сервер отклонил запрос без подписи — войдите заново');
  else if(c==='quota_exceeded')toast('База переполнена — удалите старые сообщения или фото');
  else if(c==='resource_exhausted')toast('Слишком часто — подождите секунду');
  else toast('Не удалось сохранить. Проверьте соединение');
  throw e})}
const U=(path,d)=>W(db.doc(path).update(d));
const SET=(path,d)=>W(db.doc(path).set(d));

/* темы и фон */
function wallCSS(w=opt.wall){
  const dark=opt.mode==='dark',L=[],Sz=[],Rp=[];let col;
  const img=w==='img'&&opt.wallImg,isT=!img&&typeof w!=='number';
  const add=(l,sz='100% 100%',r='no-repeat')=>{L.push(l);Sz.push(sz);Rp.push(r)};
  if(opt.doodle&&!img)add(dURL(isT?(dark?'rgba(255,255,255,.05)':'rgba(60,40,100,.09)'):'rgba(0,0,0,.13)'),'220px 220px','repeat');
  if(!isT&&dark&&opt.dim)add('linear-gradient(rgba(0,0,0,.42),rgba(0,0,0,.42))');
  if(img){add(`url("${opt.wallImg}")`,'cover');col='#1a1a1a'}
  else if(!isT){const c=WALLS[w]||WALLS[0];[[15,20],[85,15],[85,85],[15,85]].forEach(([x,y],i)=>add(`radial-gradient(circle at ${x}% ${y}%,${c[i]},transparent 62%)`));col=c[0]}
  else{col=dark?'#0f0f0f':'color-mix(in srgb,var(--acc) 12%,#e6ebee)';add('radial-gradient(60% 50% at 88% 12%,var(--g1),transparent 70%)');add('radial-gradient(50% 60% at 4% 96%,var(--g2),transparent 70%)')}
  return `background-color:${col};background-image:${L.join(',')};background-size:${Sz.join(',')};background-repeat:${Rp.join(',')};background-position:center`;
}
function applyTheme(){
  const t=THEMES.find(x=>x.id===opt.theme)||THEMES[0];
  root.dataset.mode=opt.mode;
  root.style.setProperty('--acc',opt.mode==='light'?t.accd:t.acc);
  root.style.setProperty('--accd',t.accd);root.style.setProperty('--me1',t.m1);root.style.setProperty('--me2',t.m2);
  $('#chat').style.cssText=wallCSS();
  document.body.classList.toggle('noanim',!opt.anim);
}

/* баннер профиля: подарок, фото или цвет */
function hero(p,{h,d,btns=''}={}){
  const bn=p.banner||{i:0};let st='',inner='',cls='hero';
  const cx=d?62:200,cy=d?140:h?100:150,gx=d?'18%':'50%',gy=d?'58%':h?'42%':'50%';
  const wg=p.wear&&S.gifts[p.wear];let badge='';
  if(wg&&wg.u&&wg.to===p.uid){const B=BACKS[wg.u.b];st=`background:radial-gradient(circle at ${gx} ${gy},${B.c},${B.e} 92%)`;inner=patt(wg.u.s,cx,cy,B.p,{op:.55,cl:d?52:h?64:84});badge=`<span class="wb">${gSvg(wg)}</span>`}
  else if(bn.vid&&safeVid(bn.vid)){const bannerVideoUrl=bn.vid.startsWith('/blob/')?resolveLunaApiUrl(bn.vid):bn.vid;inner=`<video class="bimg" src="${esc(bannerVideoUrl)}" autoplay muted loop playsinline preload="auto" aria-hidden="true"></video>`;cls+=' img vid';st='background:#111'}
  else if(bn.img){inner=`<img class="bimg" src="${esc(bn.img)}" alt="">`;cls+=' img';st='background:#222'}
  else{const B=BANNERS[(bn.i||0)%BANNERS.length];st=`background:radial-gradient(circle at ${gx} ${gy},${B.a},${B.b} 90%)`;inner=patt(B.s,cx,cy,'#000',{op:.3,cl:d?52:h?64:84})}
  return `<div class="${cls}" style="${st}">${inner}${btns}${p.avHTML}<h2>${esc(p.name)}${badge}</h2><p>${esc(p.sub)}</p></div>`;
}

/* общий перерисовщик */
let rq=0;
function schedule(){if(rq)return;rq=requestAnimationFrame(()=>{rq=0;renderAll()})}
function renderAll(){
  renderBars();renderStories();renderList();renderChips();
  if(cur){renderHead();renderFoot();const nb=nearBottom();keepRenderMsgs(nb);renderPin()}else renderChat();
  renderInfo();if(dr.classList.contains('show'))renderDrawer();
  stack.forEach(w=>{const s=w.firstElementChild;if(s._render&&!s._busy&&!s.contains(document.activeElement))s._render()});
}
function renderBars(){
  let h='';
  if(S.mode==='local')h=`<div class="mb">${ic('cloud')}<span>Локальный режим: общая база недоступна в этом просмотре — переписка хранится только в этом браузере.</span></div>`;
  else if(S.mode==='online'&&!S.canWrite)h=`<div class="mb">${ic('eye')}<span>Только просмотр. Чтобы писать, попросите владельца дать вам доступ «Редактор».</span></div>`;
  else if(S.mode==='fb'&&!S.canWrite)h=`<div class="mb">${ic('eye')}<span>Сервер отклонил запись. Проверьте правила Firestore и включённый вход по email.</span></div>`;
  else if(S.mode==='connecting')h=`<div class="mb">${ic('clock')}<span>Подключаемся…</span></div>`;
  setH(mbar,h);
}

/* список чатов */
function renderList(intro){
  const mine=Object.values(S.rooms).filter(isMember);
  const ql=q.toLowerCase();
  let arr=mine.filter(r=>!ql||rTitle(r).toLowerCase().includes(ql)||mList(r.id).some(m=>(m.text||'').toLowerCase().includes(ql))).sort((a,b)=>lastT(b)-lastT(a));
  let h=arr.map((r,i)=>{
    const l=lastM(r),st=status(r),typing=st.live&&st.t.includes('печатает');
    let pv='',cls='pv';
    if(typing){pv=esc(st.t);cls+=' ty'}
    else if(r.id!==cur&&(localDrafts[r.id]||opt.drafts?.[r.id]))pv=`<em class="dft">Черновик: </em>${esc(localDrafts[r.id]||opt.drafts?.[r.id]||'')}`;
    else if(l){const who=l.svc?'':l.from===S.me&&r.type!=='saved'&&r.type!=='channel'?'Вы: ':r.type==='group'&&l.from!==S.me?uname(l.from)+': ':'';pv=(who?`<em>${esc(who)}</em>`:'')+esc(l.gift?'🎁 Подарок':snip(l))}
    else pv=r.type==='saved'?'Сохраняйте сюда заметки и файлы':'Нет сообщений';
    const mine2=l&&l.from===S.me&&r.type!=='saved'&&!l.svc;
    const n=unread(r),mu=opt.muted[r.id];
    const kI=r.type==='group'?ic('users'):r.type==='channel'?ic('mega'):'';
    const online=r.type==='dm'&&S.online.has(other(r));
    const sg=r.type==='dm'&&userHasStory(other(r))||r.type==='channel'&&storyGroups().find(o=>o.ch&&o.key===r.id);
    return `<div class="ci rp${r.id===cur?' on':''}" data-id="${esc(r.id)}" role="button" tabindex="0" style="animation-delay:${i*35}ms">${sg?`<span class="ring sm ${sg.unseen?'on':'seen'}">${av(rAv(r),48,online)}</span>`:av(rAv(r),54,online)}<div class="cm"><div class="r1"><b>${kI}<span>${esc(rTitle(r))}</span>${mu?ic('mute','mu'):''}</b><span class="tm">${mine2?ic(readBy(r,l)?'checks':'check'):''}${listTime(l?.t||r.t)}</span></div><div class="r2"><span class="${cls}">${pv}</span>${n?`<span class="bd ${mu?'mu':''}">${n}</span>`:''}</div></div></div>`;
  }).join('');
  if(ql){
    const known=new Set(mine.filter(r=>r.type==='dm').map(other));
    const ppl=Object.entries(S.users).filter(([id,u])=>id!==S.me&&!known.has(id)&&((u.name||'').toLowerCase().includes(ql)||(u.user||'').toLowerCase().includes(ql)));
    if(ppl.length)h+=`<div class="lsec">Люди</div>`+ppl.map(([id,u])=>`<div class="ci rp" data-user="${esc(id)}" role="button" tabindex="0">${av(uAv(id),48,S.online.has(id))}<div class="cm"><div class="r1"><b><span>${esc(u.name||'Пользователь')}</span></b></div><div class="r2"><span class="pv">@${esc(u.user||'')}</span></div></div></div>`).join('');
    const ch2=Object.values(S.pub).filter(r=>!isMember(r)&&(r.title||'').toLowerCase().includes(ql));
    if(ch2.length)h+=`<div class="lsec">Каналы</div>`+ch2.map(r=>`<div class="ci rp" data-id="${esc(r.id)}" role="button" tabindex="0">${av(rAv(r),48)}<div class="cm"><div class="r1"><b>${ic('mega')}<span>${esc(r.title)}</span></b></div><div class="r2"><span class="pv">${esc(status(r).t)}</span></div></div></div>`).join('');
  }
  if(!h)h=S.mode==='connecting'?'<p class="empty">Загружаем чаты…</p>':ql?'<p class="empty">Ничего не найдено</p>':`<div class="emp">${ic('chat')}<b>Пока нет чатов</b><p>Нажмите карандаш внизу, чтобы написать другу, создать группу или канал.</p></div>`;
  list.classList.toggle('intro',!!intro);
  setH(list,h);
}
const readBy=(r,m)=>m&&Object.entries(r.read||{}).some(([u,t])=>u!==S.me&&t>=m.t);

/* сообщения */
function giftMsg(r,m){
  const g=S.gifts[m.gift],mine=m.from===S.me;
  const rx=rxHTML(m);
  if(!g)return `<div class="gm" data-m="${esc(m.id)}"><div class="gsv">Подарок превращён в звёзды</div></div>`;
  const bg=gBg(g,200,150,hash(g.id)),f=GF(g.k);
  const svc=m.give?(mine?'Вы передали подарок':`${esc(uname(m.from))} передал(а) вам подарок`):r.type==='saved'?`Вы подарили себе подарок за ${f.p} ${star()}`:mine?`Вы отправили подарок за ${f.p} ${star()}`:`${esc(g.anon?'Неизвестный':uname(m.from))} отправил(а) вам подарок`;
  const sub=g.u?'Коллекционный подарок':r.type==='saved'?'Подарок в вашем профиле':mine?`${esc(rTitle(r))} может оставить его в профиле`:`Оставьте в профиле или превратите в ${convVal(g)} ${star()}`;
  return `<div class="gm${m._n?' new':''}" data-m="${esc(m.id)}"><div class="gsv">${svc}</div><div class="gcard" data-gift="${esc(g.id)}" role="button" tabindex="0"><div class="gtop" style="${bg.style}">${bg.inner}<i class="rays"></i>${gSvg(g)}</div><b>${esc(gTitle(g))}</b><p>${sub}</p>${gMsg(g)&&gMsg(g).msg?`<p class="gq">${esc(gMsg(g).msg)}</p>`:''}<span class="gbtn">Посмотреть</span></div>${rx}<span class="gtime">${hm(m.t)}${mine?ic(readBy(r,m)?'checks':'check'):''}</span></div>`;
}
function starMsg(r,m){
  const mine=m.from===S.me;
  return `<div class="gm${m._n?' new':''}" data-m="${esc(m.id)}"><div class="gsv">${mine?'Вы подарили звёзды':esc(uname(m.from))+' подарил(а) вам звёзды'}</div><div class="gcard sc"><div class="gtop" style="background:radial-gradient(circle at 50% 55%,rgba(255,182,39,.55),transparent 72%)">${sparks(18,hash(m.id),'#ffd36b')}<i class="rays"></i><svg class="bigstar" viewBox="0 0 24 24"><path d="${STARP}" fill="#ffb627" stroke="#e8890c" stroke-width="1"/><path d="M12 5.2l1.9 3.9" stroke="#fff3c4" stroke-width="1.2" stroke-linecap="round"/></svg></div><b>${fmt(m.stars)} ${plural(m.stars,['звезда','звезды','звёзд'])}</b><p>${mine?'Звёзды уже у '+esc(rTitle(r)):'Зачислены на ваш баланс'}</p></div>${rxHTML(m)}<span class="gtime">${hm(m.t)}</span></div>`;
}
function pollHTML(r,m){
  const P=m.poll,V=m.votes||{},my=V[voteKey(m,false)]||V[S.me]||[],cnt=P.o.map((_,i)=>Object.values(V).filter(a=>Array.isArray(a)&&a.includes(i)).length),voters=Object.values(V).filter(a=>Array.isArray(a)&&a.length).length,show=my.length>0,mx=Math.max(1,...cnt);
  return `<div class="poll"><b class="pq">${esc(P.q)}</b><small>${P.anon?'Анонимный опрос':'Публичный опрос'}${P.multi?' · можно выбрать несколько':''}</small>${P.o.map((o,i)=>{const pc=voters?Math.round(cnt[i]/voters*100):0;return `<button class="po ${show?'res':''} ${my.includes(i)?'my':''}" data-pv="${i}"><span class="pbar" style="width:${show?pc:0}%;opacity:${cnt[i]===mx?1:.6}"></span>${show?`<em>${pc}%</em>`:`<i class="pc"></i>`}<span class="pt2">${esc(o)}</span>${show&&my.includes(i)?ic('check'):''}</button>`}).join('')}
<div class="pf"><span>${voters?`${voters} ${plural(voters,['голос','голоса','голосов'])}`:'Пока нет голосов'}</span>${show?'<button data-pv="x">Отменить голос</button>':''}</div>${!P.anon&&voters?`<div class="pvs">${Object.entries(V).filter(([,a])=>Array.isArray(a)&&a.length).slice(0,6).map(([u])=>av(uAv(u),20)).join('')}</div>`:''}</div>`;
}
function rxHTML(m,sp=''){
  const e=Object.entries(m.rx||{}).filter(([,a])=>Array.isArray(a)&&a.length);if(!e.length)return '';
  return `<div class="rx">${e.map(([k,a])=>`<button class="${a.includes(S.me)?'my':''}" data-rx="${esc(k)}">${esc(k)}${a.length>1?`<i>${a.length}</i>`:''}</button>`).join('')}${sp}</div>`;
}
function bubble(r,m,gap,tl){
  if(m.svc)return `<div class="svc" data-m="${esc(m.id)}"><span>${esc(m.svc)}</span></div>`;
  if(m.gift)return giftMsg(r,m);
  if(m.stars)return starMsg(r,m);
  const mine=m.from===S.me||(r.type==='channel'&&false);
  const chan=r.type==='channel';
  const cls=['b',mine&&!chan?'me':'th'];if(gap)cls.push('gap');if(tl)cls.push('tl');if(m.img)cls.push('im');if(m._n)cls.push('new');if(m.poll)cls.push('pl');if(m.fx)cls.push('fxm');
  const jm=!m.img&&!m.file&&!m.re&&!m.poll&&!m.fwd&&jumbo(m.text);if(jm)cls.push('jm','j'+jm);
  let qt='';
  if(m.re){const o=mList(r.id).find(x=>x.id===m.re);qt=`<span class="q" data-go="${esc(m.re)}"><b>${esc(o?uname(o.from):'Сообщение')}</b>${esc(o?snip(o):'удалено')}</span>`}
  const tg=roleTag(r,m.from),sn=(gap&&r.type==='group'&&!mine)?`<span class="sn" style="color:${['#ff9e7a','#7fd6ff','#9ef0a8','#ffd36b','#d7a6ff','#ff8fbf'][hash(m.from)%6]}">${esc(uname(m.from))}${tg?`<i class="tagc">${esc(tg)}</i>`:''}</span>`:chan&&gap?`<span class="sn" style="color:var(--acc)">${esc(rTitle(r))}</span>`:'';
  const checks=mine&&r.type!=='saved'&&!chan?ic(readBy(r,m)?'checks':'check'):'';
  const meta=`<span class="meta">${m.ed?'изм. ':''}${hm(m.t)}${checks}</span>`;
  const sp=`<span class="sp" style="width:${(checks?58:40)+(m.ed?34:0)}px"></span>`;
  let body;
  if(m.img)body=`<img src="${esc(m.img)}" alt="Фото">${m.text?`<span class="tx cap">${esc(m.text)}</span>`:''}`;
  else if(m.file)body=`<span class="fl"><span class="fi">${ic('file')}</span><span><b>${esc(m.file.name)}</b><small>${esc(m.file.size)}</small></span></span>`;
  else if(m.poll)body=pollHTML(r,m);
  else if(m._bad)body=`<span class="tx bad">🔒 Не удалось расшифровать: сообщение зашифровано старым ключом</span>`;
  else body=`<span class="tx">${esc(m.text)}</span>`;
  if(m.story)body=`<span class="q sq2"><b>Ответ на историю</b>${esc(m.story.txt||'')}</span>`+body;
  if(m.fwd)body=`<span class="fw">${ic('fwd')}Переслано от <b>${esc(m.fwd)}</b></span>`+body;
  const rx=rxHTML(m,sp);
  const side=sn&&r.type==='group'&&!mine&&tl?'':'';
  const qa=m._bad?'':`<span class="qa">${can(r,'send')&&(r.type!=='channel'||isAdmin(r))?`<button data-qa="re" aria-label="Ответить">${ic('reply')}</button>`:''}<button data-qa="fw" aria-label="Переслать">${ic('fwd')}</button></span>`;
  return `<div class="${cls.join(' ')}" data-m="${esc(m.id)}">${sn}${qt}${body}${m.img&&!m.text||rx||jm||m.poll?'':sp}${rx}${meta}${qa}</div>${side}`;
}
function renderMsgs(){
  const r=roomOf(cur);if(!r)return;
  if(!S.loaded[cur]){setH(msgs,'<div class="welcome">Загружаем сообщения…</div>');return}
  const ms=mList(cur);
  if(!ms.length){setH(msgs,`<div class="welcome">${r.type==='saved'?'Здесь можно хранить заметки, фото и файлы':r.type==='channel'?'В канале пока нет постов':'Сообщений пока нет — напишите первым'}</div>`);return}
  let h=encRoom(r)?`<div class="e2e"><span>${ic('shield')}${r.type==='saved'?'Заметки зашифрованы — прочитать их можете только вы':'Сообщения защищены сквозным шифрованием. Прочитать их могут только '+(r.type==='dm'?'вы и собеседник':'участники')+', даже сервер их не видит'}</span></div>`:'',pd=null;
  ms.forEach((m,i)=>{
    const nd=!pd||!sameDay(pd,m.t);if(nd){h+=`<div class="day">${dayLabel(m.t)}</div>`;pd=m.t}
    const p=ms[i-1],n=ms[i+1];
    const gap=nd||!p||p.from!==m.from||!!p.gift||!!p.svc;
    const tl=!n||n.from!==m.from||!!n.gift||!!n.svc||!sameDay(n.t,m.t);
    h+=bubble(r,m,gap,tl);
  });
  const ty=r.type!=='channel'&&Object.entries(S.typing).some(([u,rid])=>rid===cur&&u!==S.me);
  if(ty)h+='<div class="typing"><i></i><i></i><i></i></div>';
  const fxs=ms.filter(m=>m._n&&m.fx);
  setH(msgs,h);
  ms.forEach(m=>delete m._n);
  fxs.forEach(m=>setTimeout(()=>playFx(msgs.querySelector(`[data-m="${CSS.escape(m.id)}"]`),m.fx),120));
}
const nearBottom=()=>msgs.scrollHeight-msgs.scrollTop-msgs.clientHeight<200;
const scrollBottom=smooth=>requestAnimationFrame(()=>msgs.scrollTo({top:msgs.scrollHeight,behavior:smooth&&opt.anim?'smooth':'auto'}));
function keepRenderMsgs(stick){const s=msgs.scrollTop,h0=msgs.scrollHeight;renderMsgs();if(stick){if(msgs.scrollHeight!==h0)scrollBottom(true)}else msgs.scrollTop=s}
function renderHead(){
  const r=roomOf(cur);if(!r)return;const st=status(r),dm=r.type==='dm'&&other(r)!==S.me,sv=r.type==='saved';
  const h=`<button class="ib rp back" data-a="back" aria-label="Назад">${ic('back')}</button><div class="who rp" data-a="info" role="button" tabindex="0">${av(rAv(r),42,dm&&S.online.has(other(r)))}<div><div class="nm">${esc(rTitle(r))}</div><div class="st ${st.live?'live':''}">${esc(st.t)}</div></div></div>${dm||sv?`<button class="ib rp" data-a="gift" aria-label="${sv?'Подарить себе':'Отправить подарок'}">${ic('gift')}</button>`:''}${dm?`<button class="ib rp" data-a="call" aria-label="Позвонить">${ic('phone')}</button>`:''}<button class="ib rp" data-a="info" aria-label="Профиль">${ic('info')}</button>`;
  setH(ch,h);
}
function renderPin(){
  const r=roomOf(cur),m=r&&r.pin&&mList(cur).find(x=>x.id===r.pin);
  const h=m?`<button class="pinb rp" data-go="${esc(m.id)}"><span class="pl"></span><span class="pt"><b>Закреплённое сообщение</b><span>${esc(snip(m))}</span></span>${isAdmin(r)&&S.canWrite?`<span class="ib" data-a="unpin" role="button" aria-label="Открепить">${ic('close')}</span>`:''}</button>`:'';
  setH(pinb,h);
}
function renderFoot(){
  const r=roomOf(cur);if(!r)return;
  let mode='cmp';
  if(!S.canWrite)mode='ro';else if(r.type==='channel'&&!isMember(r))mode='join';else if(r.type==='channel'&&!isAdmin(r))mode='mute';else if(r.type==='group'&&!isMember(r))mode='gone';else if(!can(r,'send'))mode='lim';
  cmp.hidden=mode!=='cmp';chb.hidden=mode==='cmp';
  if(mode==='ro')chb.textContent='Только просмотр';
  if(mode==='join')chb.textContent='Подписаться';
  if(mode==='mute')chb.textContent=opt.muted[r.id]?'Включить звук':'Выключить звук';
  if(mode==='lim')chb.textContent='Администраторы ограничили отправку сообщений';
  if(mode==='gone')chb.textContent='Вы больше не участник группы';
  chb.dataset.m=mode;
}
function renderChat(){
  const r=roomOf(cur);
  if(!r){ch.hidden=true;foot.hidden=true;setH(pinb,'');setH(msgs,'<div class="welcome">Выберите чат, чтобы начать переписку</div>');return}
  ch.hidden=false;foot.hidden=false;renderHead();renderFoot();renderPin();
  msgs.classList.remove('swap');void msgs.offsetWidth;msgs.classList.add('swap');
  renderMsgs();scrollBottom(false);
}
function openChat(id){
  const r=roomOf(id);if(!r)return;
  if(cur&&cur!==id)setTyping(null);
  cur=id;clearReply();closePops();ensureMsgs(id);
  ta.value=localDrafts[id]??opt.drafts?.[id]??'';sizeTa();app.classList.add('open');
  renderList();renderChat();renderInfo();markRead();
  if(matchMedia('(min-width:761px)').matches&&!cmp.hidden)ta.focus({preventScroll:true});
}

/* подписки на базу */
function notify(rid,m){
  if(m.from===S.me||m.svc)return;
  const r=roomOf(rid);if(!r||opt.muted[rid])return;
  if(rid===cur&&!document.hidden)return;
  if(m.gift&&S.gifts[m.gift]&&S.gifts[m.gift].to===S.me){toast(`${ic('gift')} ${esc(uname(m.from))} отправил(а) вам подарок`);return}
  toast(`<b>${esc(rTitle(r))}</b>&nbsp;${esc((r.type==='group'?uname(m.from)+': ':'')+snip(m)).slice(0,60)}`);
}
function syncRoomSubs(){
  const ids=new Set(Object.values(S.rooms).filter(isMember).map(r=>r.id));
  ids.forEach(ensureMsgs);
  Object.keys(subs).filter(k=>k[0]==='m').forEach(k=>{const rid=k.slice(1);if(!ids.has(rid)&&rid!==cur){subs[k]();delete subs[k];delete S.msgs[rid];delete S.loaded[rid]}});
}

/* отправка */
function sizeTa(){ta.style.height='auto';ta.style.height=Math.min(ta.scrollHeight,160)+'px';cmp.classList.toggle('has',!!ta.value.trim())}
function doSend(){const t=ta.value.trim();if(!t)return;ta.value='';if(cur)queueDraftSave(cur,'');sizeTa();send({text:t});ta.focus()}
let tyT;function setTyping(rid){if(!room)return;if(rid&&pv('set',{}).typing===false)return;if(setTyping.v===rid)return;setTyping.v=rid;room.presence({typing:rid}).catch(()=>{})}
function setReply(m,edit){
  replyTo=edit?null:m.id;editId=edit?m.id:null;
  rpl.innerHTML=`<div class="rpl">${ic(edit?'pen':'reply')}<div><b>${edit?'Редактирование':'В ответ '+esc(uname(m.from))}</b><span>${esc(snip(m))}</span></div><button class="ib rp" data-a="rpx" aria-label="Отменить">${ic('close')}</button></div>`;
  if(edit){ta.value=m.text||'';sizeTa()}
  ta.focus();
}
function clearReply(){if(editId){ta.value='';sizeTa()}replyTo=null;editId=null;rpl.innerHTML=''}
function del(id){
  const el=msgs.querySelector(`[data-m="${CSS.escape(id)}"]`);if(el)el.classList.add('out');
  setTimeout(()=>W(db.doc(`rooms/${cur}/msgs/${id}`).delete()).catch(()=>{}),opt.anim?200:0);
  const r=roomOf(cur);if(r&&r.pin===id)U('rooms/'+cur,{pin:null}).catch(()=>{});
}
function jump(id){const el=msgs.querySelector(`[data-m="${CSS.escape(id)}"]`);if(!el)return toast('Сообщение слишком старое или удалено');el.scrollIntoView({block:'center',behavior:opt.anim?'smooth':'auto'});el.classList.remove('flash','new');void el.offsetWidth;el.classList.add('flash')}

/* конфетти и звёзды */
function confetti(x,y,cols){
  if(!opt.anim)return;
  const cv=document.createElement('canvas');cv.className='cf';const dpr=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;document.body.append(cv);
  const g=cv.getContext('2d');g.scale(dpr,dpr);
  const C=cols||[getComputedStyle(root).getPropertyValue('--acc').trim()||'#b39cff','#ffd36b','#ff6b9a','#6cd4ff','#ffffff','#7cf0b4'];
  const P=Array.from({length:150},()=>{const a=Math.random()*Math.PI*2,v=3+Math.random()*10;return{x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-6,r:Math.random()*6,vr:(Math.random()-.5)*.5,w:5+Math.random()*7,h:3+Math.random()*5,c:C[Math.random()*C.length|0],s:Math.random()<.3}});
  const t0=performance.now();
  (function f(t){const k=(t-t0)/2000;g.clearRect(0,0,innerWidth,innerHeight);
    P.forEach(p=>{p.vy+=.3;p.vx*=.985;p.vy*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.globalAlpha=Math.max(0,1-k*k);g.fillStyle=p.c;
      if(p.s){g.beginPath();g.arc(0,0,p.h*.7,0,7);g.fill()}else g.fillRect(-p.w/2,-p.h/2,p.w,p.h*Math.abs(Math.cos(p.r*2))+1);g.restore()});
    k<1?requestAnimationFrame(f):cv.remove()})(t0);
}
function burstAt(el,cols){const r=el.getBoundingClientRect();confetti(r.left+r.width/2,r.top+r.height/2,cols)}
function emojiBurst(el,e){
  if(!opt.anim)return;const r=el.getBoundingClientRect();
  for(let i=0;i<10;i++){const s=document.createElement('span');s.className='eb';s.textContent=e;const a=Math.random()*Math.PI*2,d=60+Math.random()*90;
    s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d-40}px;--r:${(Math.random()-.5)*120}deg;animation-delay:${i*25}ms`;document.body.append(s);setTimeout(()=>s.remove(),1300)}
}
function animNum(el,from,to){if(!opt.anim||from===to){el.textContent=fmt(to);return}const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/700),e=1-Math.pow(1-k,3);el.textContent=fmt(Math.round(from+(to-from)*e));if(k<1)requestAnimationFrame(f)})(t0)}
const bal=()=>`<span class="bal">${star()}<b data-stars>${fmt(myStars())}</b></span>`;
function topup(){toast(`${star()} Звёзды выдаёт владелец Luna. Ещё их дарят друзья и можно получить, продав подарок или превратив его в звёзды`)}
function openGrant(){
  closeDrawer();if(!starAdmin())return;const sh=openModal('nw');let sel=S.me,amt=100,qq='',note='';
  sh._render=()=>{const p=Object.entries(S.users).filter(([id,u])=>!qq||(u.name||'').toLowerCase().includes(qq)||(u.user||'').includes(qq));
    sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Выдать звёзды</b></div>
<div class="gin"><div class="gia">${sparks(14,9,'#ffb627','0 0 150 136')}<svg class="bigstar" viewBox="0 0 24 24"><path d="${STARP}" fill="#ffb627" stroke="#e8890c" stroke-width="1"/></svg></div><p>Выдавать звёзды может только владелец Luna. Звёзды придут получателю сразу.</p></div>
<div class="lab">Сколько</div><div class="grp sp2">${star()}<input class="fld" id="gA" type="number" min="1" max="1000000" inputmode="numeric" value="${amt}"></div>
<div class="chips">${[50,100,500,1000,5000].map(v=>`<button data-v="${v}" class="${v===amt?'on':''}">${fmt(v)}</button>`).join('')}</div>
<div class="lab">Кому</div><div class="grp"><input class="fld" id="gQ" placeholder="Поиск по имени или @юзернейму" value="${esc(qq)}"></div>
<div class="ul">${p.map(([id,u])=>`<button class="urow rp" data-u="${esc(id)}">${av(uAv(id),42,S.online.has(id))}<span><b>${esc(u.name||'Пользователь')}${id===S.me?' (вы)':''}</b><small>@${esc(u.user||'')}</small></span><i class="ck ${sel===id?'on':''}">${ic('check')}</i></button>`).join('')}</div>
<div class="btns"><button class="bbtn" data-a="give"><b>Выдать ${star()} ${fmt(amt)}</b><small>${esc(uname(sel))}</small></button></div>`};
  sh._render();
  sh.oninput=e=>{if(e.target.id==='gA'){amt=Math.max(0,Math.round(+e.target.value||0));const b=sh.querySelector('[data-a="give"]');b.innerHTML=`<b>Выдать ${star()} ${fmt(amt)}</b><small>${esc(uname(sel))}</small>`}if(e.target.id==='gQ'){qq=e.target.value.trim().toLowerCase();sh._render();const i=sh.querySelector('#gQ');i.focus();i.setSelectionRange(i.value.length,i.value.length)}};
  sh.onclick=e=>{const v=e.target.closest('[data-v]');if(v){amt=+v.dataset.v;sh._render();return}
    const u=e.target.closest('[data-u]');if(u){sel=u.dataset.u;sh._render();return}
    const a=e.target.closest('[data-a]')?.dataset.a;if(a==='x')closeModal();
    if(a==='give'){if(!(amt>=1&&amt<=1000000))return toast('Укажите от 1 до 1 000 000');const id='gr'+nid();
      sealAmount(sel,amt,'grant').then(x=>SET('grants/'+id,{to:sel,by:S.me,t:Date.now(),...x})).then(()=>{toast(`${star()} Выдано ${fmt(amt)} → ${esc(uname(sel))}`);const b=sh.querySelector('.bigstar');if(b)burstAt(b,['#ffb627','#ffd36b','#fff'])}).catch(()=>{})}};
}
function openTransfer(uid){
  if(!uid||uid===S.me)return;const sh=openModal('nw');let amt=Math.min(50,myStars());
  sh._render=()=>{sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Подарить звёзды</b>${bal()}</div>
<div class="gin"><div class="gia">${sparks(14,4,'#ffb627','0 0 150 136')}${av(uAv(uid),84)}</div><h3>${esc(uname(uid))}</h3><p>Звёзды спишутся с вашего баланса и придут другу.</p></div>
<div class="lab">Сколько</div><div class="grp sp2">${star()}<input class="fld" id="tA" type="number" min="1" max="${myStars()}" inputmode="numeric" value="${amt}"></div>
<div class="chips">${[10,50,100,500].map(v=>`<button data-v="${v}" class="${v===amt?'on':''}" ${v>myStars()?'disabled':''}>${v}</button>`).join('')}</div>
<div class="btns">${myStars()?`<button class="bbtn" data-a="send"><b>Подарить ${star()} <span id="tV">${fmt(amt)}</span></b><small>Придут в чат вместе с открыткой</small></button>`:`<button class="bbtn off" data-a="topup"><b>У вас пока нет звёзд</b><small>Как их получить?</small></button>`}</div>`};
  sh._render();
  sh.oninput=e=>{if(e.target.id==='tA'){amt=Math.max(0,Math.round(+e.target.value||0));const v=sh.querySelector('#tV');if(v)v.textContent=fmt(amt)}};
  sh.onclick=e=>{const v=e.target.closest('[data-v]');if(v&&!v.disabled){amt=+v.dataset.v;sh._render();return}
    const a=e.target.closest('[data-a]')?.dataset.a;if(a==='x')closeModal();if(a==='topup')topup();
    if(a==='send'){if(!(amt>=1))return toast('Укажите количество');if(amt>myStars())return toast('Столько звёзд у вас нет');sh._busy=1;
      const id='tr'+nid(),rid='dm-'+[S.me,uid].sort().join('-');
      sealAmount(uid,amt,'tr').then(x=>setStars(myStars()-amt).then(()=>SET('transfers/'+id,{to:uid,from:S.me,t:Date.now(),...x}))).then(()=>ensureDM(uid)).then(()=>sendTo(rid,{stars:amt})).then(()=>{closeModal();toast(`${star()} Вы подарили ${fmt(amt)} звёзд`)}).catch(()=>{sh._busy=0})}};
}
claimSales.d={};

/* модальные окна */
const stack=[];
function openModal(cls=''){
  const w=document.createElement('div');w.className='mw';w.innerHTML=`<div class="sheet ${cls}" role="dialog" aria-modal="true"></div>`;
  document.body.append(w);w.addEventListener('click',e=>{if(e.target===w&&!w.firstElementChild._lock)closeModal(w)});stack.push(w);const sh=w.firstElementChild;Object.defineProperty(sh,'html',{set(v){setH(sh,v)}});return sh;
}
function closeModal(w){w=w||stack[stack.length-1];if(!w)return;const i=stack.indexOf(w);if(i>-1)stack.splice(i,1);w.classList.add('closing');setTimeout(()=>w.remove(),opt.anim?230:0)}
function closeAll(){[...stack].forEach(w=>{if(!w.firstElementChild._lock)closeModal(w)})}

/* карточка подарка */
function gcard(g,{price,owner,dl=0}={}){
  const f=GF(g.k);let st=`--gc:${f.c};animation-delay:${dl}ms`,inner='',cls='gc rp';
  if(g.u){const B=BACKS[g.u.b];st+=`;background:radial-gradient(circle at 50% 45%,${B.c},${B.e} 88%)`;inner=patt(g.u.s,200,230,B.p,{op:.55,vh:500,k:1.5,cl:90});cls+=' uq'}
  const left=f.lim?(S.stock[f.k]??f.left):null;
  let rb='';
  if(g.u)rb=`<span class="rb gold">#${fmt(g.u.num)}</span>`;
  else if(price&&f.lim)rb=!left?`<span class="rb red">распродано</span>`:f.nw?`<span class="rb">новинка</span>`:`<span class="rb">ограничен</span>`;
  if(price&&f.lim&&!left)cls+=' sold';
  const bottom=price?`<span class="pr">${star()}${f.p}</span>`:g.sale?`<span class="pr">${star()}${fmt(g.sale)}</span>`:'';
  const from=owner&&!g.u?`<span class="fa">${g.anon?av({name:'?',g:7},22):av(uAv(g.from),22)}</span>`:'';
  const hid=owner&&!g.shown?`<span class="hid">${ic('eyeoff')}</span>`:'';
  return `<button class="${cls}" style="${st}" data-g="${esc(price?g.k:g.id)}" aria-label="${esc(gTitle(g))}">${inner}${rb}${from}${gSvg(g)}${bottom}${hid}</button>`;
}

/* выбор подарка */
function openGiftPicker(uid){
  if(!uid)return toast('Подарок можно отправить из личного чата или себе — из «Избранного»');const self=uid===S.me;
  if(!S.canWrite)return toast('Нет прав на запись');
  closePops();const sh=openModal('gpk');let fil='all',step=1,k=null,msg='',anon=false;
  const grid=()=>GIFTS.filter(f=>{const left=f.lim?(S.stock[f.k]??f.left):1;return fil==='all'||(fil==='lim'?f.lim:left)}).map((f,i)=>gcard({k:f.k,id:f.k},{price:true,dl:i*30})).join('');
  sh._render=()=>{
    if(step===1)sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Подарки</b>${bal()}</div>
<div class="gin"><div class="gia">${sparks(14,7,'var(--acc)','0 0 150 136')}${av(uAv(uid),84)}</div><h3>${self?'Подарок себе':'Отправить подарок'}</h3><p>${self?'Подарок появится в «Избранном» и в вашем профиле.':`Получатель — ${esc(uname(uid))}. Подарок придёт в чат и останется в профиле.`}</p></div>
<div class="gfil">${[['all','Все'],['lim','Ограниченные'],['in','В наличии']].map(([a,l])=>`<button data-f="${a}" class="${a===fil?'on':''}">${l}</button>`).join('')}</div><div class="gg" id="ggrid">${grid()}</div>`;
    else{const f=GF(k),tmp={id:'pv',k,from:S.me,to:uid,msg,shown:true},bg=gBg(tmp,200,150,3),can=myStars()>=f.p;
      sh.html=`<div class="mh"><button class="ib rp" data-a="bk" aria-label="Назад">${ic('back')}</button><b>Отправить подарок</b>${bal()}</div>
<div class="gprev" id="gpv" style="${esc(wallCSS())}"><div class="gm"><div class="gsv">Вы отправили подарок за ${f.p} ${star()}</div><div class="gcard"><div class="gtop" style="${bg.style}">${bg.inner}${giftSVG(k)}</div><b>${esc(f.n)}</b><p>${esc(uname(uid))} может оставить его в профиле</p><p class="gq" id="gpq"${msg?'':' hidden'}>${esc(msg)}</p></div></div></div>
<div class="lab">Сообщение</div><div class="grp"><textarea class="fld" id="gMsg" rows="2" maxlength="128" placeholder="Добавьте пару тёплых слов (необязательно)">${esc(msg)}</textarea></div><span class="cnt" id="gCnt">${msg.length} / 128</span>
<div class="grp">${self?'':tgl('eyeoff','Скрыть моё имя','anon',anon,`${esc(uname(uid))} не узнает, от кого подарок`)}</div>
<div class="btns"><button class="bbtn ${can?'':'off'}" data-a="${can?'send':'topup'}"><b>${can?`${self?'Подарить себе':'Отправить'} за ${star()} ${f.p}`:`Не хватает ${f.p-myStars()} ${star()}`}</b><small>${can?'Подарок появится в чате':'Как получить звёзды?'}</small></button></div>`}
  };
  sh._render();
  sh.oninput=e=>{if(e.target.id==='gMsg'){msg=e.target.value;sh.querySelector('#gCnt').textContent=msg.length+' / 128';const p=sh.querySelector('#gpq');p.textContent=msg.trim();p.hidden=!msg.trim()}};
  sh.onclick=e=>{
    const t=e.target.closest('[data-a],[data-f],[data-g],[data-k]');if(!t)return;
    if(t.dataset.k==='anon'){anon=!anon;t.querySelector('.sw').classList.toggle('on',anon);return}
    const a=t.dataset.a;
    if(a==='x')return closeModal();
    if(a==='topup')return topup();
    if(a==='bk'){step=1;sh._render();return}
    if(t.dataset.f){fil=t.dataset.f;sh._render();return}
    if(t.dataset.g){const f=GF(t.dataset.g);if(f.lim&&!(S.stock[f.k]??f.left))return toast('Этот подарок уже распродан');k=f.k;step=2;sh._render();sh.scrollTop=0;return}
    if(a==='send'){sh._busy=1;sendGift(uid,k,msg.trim(),anon).finally(()=>closeModal())}
  };
}

/* просмотр подарка */
function openGift(id){
  if(!S.gifts[id])return toast('Подарок уже превращён в звёзды');
  const sh=openModal('gvs');let menu=false,sell=false;
  sh._render=()=>{const g=S.gifts[id];if(!g){closeModal(sh.parentNode);return}render(sh,g,menu,sell)};sh._render();
  sh.onclick=e=>{
    const g=S.gifts[id];if(!g)return;const t=e.target.closest('[data-a]');
    if(menu&&!(t&&t.dataset.a==='menu')){menu=false;sh._render()}
    if(!t)return;const a=t.dataset.a,own=g.to===S.me;
    if(a==='x')closeModal();
    else if(a==='menu'){menu=!menu;sh._render()}
    else if(a==='up')upgrade(sh,g);
    else if(a==='give')openGive(g.id);
    else if(a==='buy')buy(sh,g);
    else if(a==='wear'){const v=meU().wear===g.id?null:g.id;U('users/'+S.me,{wear:v}).then(()=>toast(v?'Подарок теперь украшает ваш профиль':'Подарок снят с профиля')).catch(()=>{})}
    else if(a==='show'){U('gifts/'+g.id,{shown:!g.shown}).then(()=>toast(!g.shown?'Подарок снова виден в профиле':'Подарок скрыт из профиля')).catch(()=>{})}
    else if(a==='conv'){const v=convVal(g);sh._busy=1;setStars(myStars()+v).then(()=>W(db.doc('gifts/'+g.id).delete())).then(()=>{if(meU().wear===g.id)U('users/'+S.me,{wear:null});toast(`${star()} +${v} звёзд за подарок`);closeModal()}).catch(()=>{sh._busy=0})}
    else if(a==='sell'){sell=true;menu=false;sh._render();setTimeout(()=>sh.querySelector('#sPrice')?.focus(),50)}
    else if(a==='sellok'){const v=Math.round(+sh.querySelector('#sPrice').value);if(!(v>=1&&v<=100000))return toast('Укажите цену от 1 до 100 000 звёзд');sell=false;U('gifts/'+g.id,{sale:v}).then(()=>toast('Подарок выставлен на продажу')).catch(()=>{})}
    else if(a==='sellno'){sell=false;sh._render()}
    else if(a==='unsell'){U('gifts/'+g.id,{sale:null}).then(()=>toast('Подарок снят с продажи')).catch(()=>{})}
    else if(a==='share'){const txt=g.u?`${gTitle(g)} — модель «${MODELS[g.u.m].n}», фон «${BACKS[g.u.b].n}», узор «${SYMN[g.u.s]}»`:`${GF(g.k).n} — подарок в Луне`;try{navigator.clipboard.writeText(txt).then(()=>toast('Описание подарка скопировано'),()=>toast('Не удалось скопировать'))}catch(err){toast('Не удалось скопировать')}}
    else if(a==='lm')toast('Примерная цена по продажам похожих подарков');
    else if(a==='topup')topup();
  };
}
function topHTML(g){
  const f=GF(g.k);
  if(g.u){const B=BACKS[g.u.b];return{style:`background:radial-gradient(circle at 50% 40%,${B.c},${B.e} 92%)`,html:patt(g.u.s,200,114,B.p,{op:.55,vh:270,cl:86})+`<div class="gvg"><i class="rays"></i>${gSvg(g)}</div><h2>${esc(f.n)} <span>#${fmt(g.u.num)}</span></h2><p>${MODELS[g.u.m].n}</p>`}}
  const sub=g.to===S.me?(g.anon?'Отправитель скрыл имя':'Отправитель — '+uname(g.from)):'Получатель — '+uname(g.to);
  return{style:`background:radial-gradient(circle at 50% 40%,color-mix(in srgb,${f.c} 68%,#1d1d1d),color-mix(in srgb,${f.c} 22%,#141414) 92%)`,html:sparks(18,hash(g.id),'#fff','0 0 400 270')+`<div class="gvg"><i class="rays"></i>${gSvg(g)}</div><h2>${esc(f.n)}</h2><p>${esc(sub)}</p>`};
}
function render(sh,g,menu,sell){
  const f=GF(g.k),u=g.u,own=g.to===S.me,wearing=own&&u&&meU().wear===g.id;
  const who=(id,anon)=>`<span class="who2">${anon?av({name:'?',g:7},24):av(uAv(id),24)}${esc(anon?'Неизвестный':uname(id))}</span>`;
  let rows;
  const left=f.lim?(S.stock[f.k]??f.left):0;
  if(u)rows=`<tr><th>Владелец</th><td>${who(g.to)}</td></tr><tr><th>Модель</th><td><span class="lk">${MODELS[u.m].n}</span><span class="rar">${MODELS[u.m].r}</span></td></tr><tr><th>Фон</th><td><span class="lk">${BACKS[u.b].n}</span><span class="rar">${BACKS[u.b].r}</span></td></tr><tr><th>Узор</th><td><span class="lk">${SYMN[u.s]}</span><span class="rar">${SYMR[u.s]}</span></td></tr><tr><th>Выпущено</th><td>${fmt(Math.min(gTotal(g.k),Math.round(gTotal(g.k)*.74)+u.num%2311))}/${fmt(gTotal(g.k))}</td></tr><tr><th>Стоимость</th><td><span class="pv2">~ ${fmt(gVal(g))} ${star()}<button class="lm" data-a="lm">Подробнее</button></span></td></tr>`;
  else rows=`<tr><th>От</th><td>${who(g.from,g.anon)}</td></tr><tr><th>Дата</th><td>${fullDate(g.t)}</td></tr><tr><th>Стоимость</th><td><span class="pv2">${star()} ${f.p}</span></td></tr>`+(f.lim?`<tr><th>Выпущено</th><td>${fmt(f.lim-left)}/${fmt(f.lim)}</td></tr>`:'');
  let note,btn;
  if(!own&&g.sale){const can=myStars()>=g.sale;note=`<b>${esc(uname(g.to))}</b> продаёт этот подарок, и вы можете его купить.`;btn=`<button class="bbtn" data-a="${can?'buy':'topup'}"><b>Купить за ${star()} ${fmt(g.sale)}</b><small>${can?'Подарок перейдёт в ваш профиль':'Не хватает звёзд — пополнить баланс'}</small></button>`}
  else if(!own){note=u?'Коллекционный подарок — второго такого нет.':`Этот подарок хранится в профиле: <b>${esc(uname(g.to))}</b>.`;btn=`<button class="bbtn" data-a="x"><b>Понятно</b></button>`}
  else if(!u){const uc=upCost(g),can=myStars()>=uc;note='Улучшите подарок — он получит уникальный номер, модель, фон и узор.';btn=`<button class="bbtn" data-a="${can?'up':'topup'}"><b>Улучшить за ${star()} ${uc}</b><small>${can?'Станет коллекционным':'Не хватает звёзд — пополнить баланс'}</small></button>`}
  else if(g.sale){note=`Подарок выставлен на продажу за <b>${fmt(g.sale)}</b> ${star()}. Когда его купят, звёзды придут вам.`;btn=`<button class="bbtn" data-a="unsell"><b>Снять с продажи</b></button>`}
  else{note=wearing?'Фон и узор этого подарка сейчас украшают ваш профиль.':'Наденьте подарок — его фон и узор станут баннером профиля.';btn=`<button class="bbtn" data-a="wear"><b>${wearing?'Снять':'Надеть'}</b><small>${wearing?'Вернуть обычный баннер':'Фон и узор появятся в профиле'}</small></button>`}
  if(sell)btn=`<div class="sellf"><label class="lab" for="sPrice">Цена в звёздах</label><div class="grp sp2">${star()}<input class="fld" id="sPrice" type="number" min="1" max="100000" inputmode="numeric" value="${gVal(g)}"></div><div class="btns two"><button class="sbtn" data-a="sellno">Отмена</button><button class="sbtn on" data-a="sellok">Выставить</button></div></div>`;
  const mItems=(own&&!g.sale?mi('fwd','Передать подарок','give'):'')+mi('share','Поделиться','share')+(own?mi(g.shown?'eyeoff':'eye',g.shown?'Скрыть из профиля':'Показать в профиле','show'):'')+(own&&u?mi('spark',wearing?'Снять с профиля':'Надеть на профиль','wear')+(g.sale?mi('tag','Снять с продажи','unsell'):mi('tag','Выставить на продажу','sell')):'')+(own&&!u?mi('spark',`Превратить в ${convVal(g)} звёзд`,'conv'):'');
  const t=topHTML(g);
  sh.html=`<div class="gvt" style="${t.style}"><div class="gvi">${t.html}</div><button class="hb l" data-a="x" aria-label="Закрыть">${ic('close')}</button><div class="gvr"><span class="vch">${star()}${fmt(u?gVal(g):f.p)}</span><button class="hb" data-a="menu" aria-label="Ещё">${ic('dots','dt')}</button></div>${menu?`<div class="gmn">${mItems}</div>`:''}</div>
<div class="gvb"><table class="gt">${rows}</table>${gMsg(g)&&gMsg(g).msg?`<div class="gmsg"><small>${esc(g.anon?(gMsg(g).from?uname(gMsg(g).from)+' · анонимно':'Неизвестный'):uname(g.from))} · ${ic('shield','tiny')} скрыто от других</small>${esc(gMsg(g).msg)}</div>`:''}<p class="gnote">${note}</p></div><div class="btns">${btn}${own&&!g.sale&&!sell?`<button class="sbtn rp" data-a="give">${ic('fwd')}Передать подарок</button>`:''}</div>`;
}
function buy(sh,g){
  if(myStars()<g.sale)return;const price=g.sale,seller=g.to;sh._busy=1;
  setStars(myStars()-price).then(()=>U('gifts/'+g.id,{to:S.me,seller,soldFor:price,claimed:false,sale:null,t:Date.now(),shown:true})).then(()=>{
    sh._busy=0;sh._render();const t=sh.querySelector('.gvt');if(t){t.classList.add('reveal');burstAt(t,['#ffd36b',BACKS[g.u?g.u.b:0].c,'#fff'])}toast('Подарок теперь ваш!')}).catch(()=>{sh._busy=0});
}
function upgrade(sh,g){
  const uc=upCost(g);if(myStars()<uc)return;sh._busy=1;
  const final=rollU();
  const top=sh.querySelector('.gvt'),inner=top.querySelector('.gvi');sh.querySelectorAll('.btns,.gvb').forEach(b=>b.style.opacity='.45');
  const done=()=>{setStars(myStars()-uc).then(()=>U('gifts/'+g.id,{u:final})).then(()=>{S.gifts[g.id]={...S.gifts[g.id],u:final};sh._busy=0;sh._render();const t=sh.querySelector('.gvt');t.classList.add('reveal');burstAt(t,['#ffd36b',BACKS[final.b].c,'#fff']);toast('Подарок стал коллекционным!')}).catch(()=>{sh._busy=0;sh._render()})};
  if(!opt.anim)return done();
  top.classList.add('roll');let n=0;
  (function step(){
    const tmp={...g,u:{num:Math.floor(Math.random()*25000)+1,m:Math.floor(Math.random()*MODELS.length),b:n%BACKS.length,s:SYMS[n%SYMS.length]}};
    const t=topHTML(tmp);top.style.cssText=t.style;inner.innerHTML=t.html;
    n++;n<16?setTimeout(step,55+n*n*.75):done();
  })();
}

/* мой профиль */
function openMe(){
  closeDrawer();closePops();
  const sh=openModal('pro');let mode='view';
  let wT;const wr=d=>{Object.assign(S.users[S.me],d);clearTimeout(wT);wT=setTimeout(()=>U('users/'+S.me,d).catch(()=>{}),600)};
  sh._render=()=>{
    const me=meU();
    if(mode==='view'){
      const gs=Object.values(S.gifts).filter(g=>g.to===S.me).sort((a,b)=>b.t-a.t);
      sh.html=hero({uid:S.me,name:me.name,sub:'в сети',banner:me.banner,wear:me.wear,avHTML:av(uAv(S.me),110)},{btns:`<button class="hb l" data-a="x" aria-label="Закрыть">${ic('close')}</button><button class="hb r" data-a="edit" aria-label="Изменить профиль">${ic('pen')}</button>`})+
      `<div class="grp">${[['at','@'+(me.user||''),'Имя пользователя'],['info',me.bio,'О себе']].filter(r=>r[1]&&r[1]!=='@').map(([i,v,l])=>`<div class="irow">${ic(i)}<div>${esc(v)}<small>${l}</small></div></div>`).join('')}</div>
<div class="grp"><button class="irow tg rp" data-a="topup">${star()}<div>Звёзды<small>Тратятся на подарки и улучшения · как получить?</small></div><b data-stars>${fmt(myStars())}</b></button>${starAdmin()?`<button class="irow tg rp" data-a="grant">${ic('crown2')}<div>Выдать звёзды<small>Только для владельца</small></div></button>`:''}</div>
<div class="btns"><button class="sbtn rp" data-a="self">${ic('gift')}Подарить подарок себе</button></div>
<div class="ptabs"><button class="ptab on">Подарки · ${gs.length}</button></div>
${gs.length?`<div class="gg">${gs.map(g=>gcard(g,{owner:true})).join('')}</div>`:'<p class="empty">Здесь будут подарки, которые вам отправят</p>'}`;
    }else{
      const bn=me.banner||{i:0},col=Object.values(S.gifts).filter(g=>g.to===S.me&&g.u);
      sh.html=`<div class="mh"><button class="ib rp" data-a="view" aria-label="Назад">${ic('back')}</button><b>Изменить профиль</b><button class="lnk" data-a="view">Готово</button></div>
<div class="eav"><button class="ph" data-a="photo" aria-label="Выбрать фото">${av(uAv(S.me),104)}${ic('cam')}</button><div class="lnks"><button data-a="photo">Выбрать фото</button>${me.photo?'<button class="dg" data-a="delphoto">Удалить</button>':''}</div></div>
<div class="lab">Баннер профиля</div>
<div class="bprev">${hero({uid:S.me,name:me.name,sub:'в сети',banner:bn,wear:me.wear,avHTML:av(uAv(S.me),56)},{h:1})}</div>
<div class="btns two" style="padding:12px 16px 2px"><button class="sbtn rp" data-a="bup">${ic('image')}Фото</button><button class="sbtn rp" data-a="bvid">${ic('video')}Видео</button></div><p class="hint">Видео до ${S.mode==='srv'?'15 МБ':'1,5 МБ'} и 30 секунд — оно будет крутиться на баннере без звука.</p>
${bn.img||bn.vid?`<div class="grp">${mi('trash',bn.vid?'Убрать видео с баннера':'Убрать фото с баннера','bdel','dg')}</div>`:''}
<div class="lab">Цвет</div>
<div class="bsel">${BANNERS.map((B,i)=>`<button data-bn="${i}" class="${!me.wear&&!bn.img&&(bn.i||0)===i?'on':''}" style="background:radial-gradient(circle at 50% 40%,${B.a},${B.b})" aria-label="Баннер ${i+1}"><svg viewBox="0 0 24 24"><path d="${SYMP[B.s]}" fill="#fff" opacity=".85"/></svg></button>`).join('')}</div>
<div class="lab">Из коллекции подарков</div>${col.length?`<div class="wsel">${col.map(g=>{const B=BACKS[g.u.b];return `<button data-wear="${esc(g.id)}" class="${me.wear===g.id?'on':''}" style="background:radial-gradient(circle,${B.c},${B.e})" aria-label="${esc(gTitle(g))}">${gSvg(g)}</button>`}).join('')}</div><p class="hint">Фон и узор подарка станут баннером, а сам подарок появится рядом с именем.</p>`:'<p class="hint">Улучшите любой подарок до коллекционного — и его фон можно будет поставить на баннер.</p>'}
<div class="lab">Имя</div><div class="grp"><input class="fld" id="eName" maxlength="32" value="${esc(me.name)}" aria-label="Имя"></div>
<div class="lab">Имя пользователя</div><div class="grp sp2"><span class="atp">@</span><input class="fld" id="eUser" maxlength="24" value="${esc(me.user)}" aria-label="Имя пользователя"></div><p class="hint err" id="eErr"></p><p class="hint">У каждого своё имя: занятое выбрать нельзя.</p>
<div class="lab">О себе</div><div class="grp"><textarea class="fld" id="eBio" rows="2" maxlength="70" aria-label="О себе">${esc(me.bio)}</textarea></div><p class="hint">Несколько слов о себе — до 70 символов.</p><div style="height:16px"></div>`;
    }
  };
  sh._render();
  sh.oninput=e=>{const id=e.target.id;
    if(id==='eName')wr({name:e.target.value.trim()||'Без имени'});
    if(id==='eUser'){const un=e.target.value.trim().toLowerCase().replace(/^@/,''),er=validUser(un),h=sh.querySelector('#eErr');if(h)h.textContent=er;clearTimeout(sh._ut);if(!er)sh._ut=setTimeout(async()=>{if(await nameTaken(un)){if(h)h.textContent='Это имя уже занято';return}const old=meU().user;wr({user:un});claimName(un,old)},400)}
    if(id==='eBio')wr({bio:e.target.value})};
  sh.onclick=e=>{
    const g=e.target.closest('[data-g]');if(g&&mode==='view')return openGift(g.dataset.g);
    const b=e.target.closest('[data-bn]');if(b){U('users/'+S.me,{banner:{i:+b.dataset.bn,img:null,vid:null},wear:null}).catch(()=>{});return}
    const w=e.target.closest('[data-wear]');if(w){U('users/'+S.me,{wear:meU().wear===w.dataset.wear?null:w.dataset.wear}).catch(()=>{});return}
    const a=e.target.closest('[data-a]')?.dataset.a;
    if(a==='x')closeModal();
    else if(a==='edit'){mode='edit';sh._render();sh.scrollTop=0}
    else if(a==='view'){mode='view';sh._render();sh.scrollTop=0}
    else if(a==='photo')pickImg('#fAv',256,256,src=>{U('users/'+S.me,{photo:src}).then(()=>toast('Фото профиля обновлено')).catch(()=>{})});
    else if(a==='delphoto')U('users/'+S.me,{photo:null}).catch(()=>{});
    else if(a==='bup')pickImg('#fBn',720,420,src=>{U('users/'+S.me,{banner:{img:src,vid:null,i:(meU().banner||{}).i||0},wear:null}).then(()=>toast('Фото поставлено на баннер')).catch(()=>{})});
    else if(a==='bdel')U('users/'+S.me,{banner:{img:null,vid:null,i:(meU().banner||{}).i||0}}).catch(()=>{});
    else if(a==='bvid')pickVideo(S.mode==='srv'?15:1.5,30,async f=>{toast('Загружаем видео…');try{const url=await videoURL(f,'banner');await U('users/'+S.me,{banner:{vid:url,img:null,i:(meU().banner||{}).i||0},wear:null});toast('Видео поставлено на баннер')}catch(x){toast('Не удалось загрузить видео: '+(x.message||''))}});
    else if(a==='topup')topup();
    else if(a==='grant')openGrant();
    else if(a==='self')openGiftPicker(S.me);
  };
}
let imgCb=null;
function pickImg(sel,W2,H2,cb){imgCb={W:W2,H:H2,cb};$(sel).click()}
function cropImg(file,W2,H2,cb){
  const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{
    const cv=document.createElement('canvas');cv.width=W2;cv.height=H2;const s=Math.max(W2/im.width,H2/im.height),w=im.width*s,h=im.height*s;
    cv.getContext('2d').drawImage(im,(W2-w)/2,(H2-h)/2,w,h);cb(cv.toDataURL('image/jpeg',.8))};im.onerror=()=>toast('Не удалось открыть изображение');im.src=r.result};r.readAsDataURL(file);
}
function fitImg(file,max,q2,cb){
  const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);cb(cv.toDataURL('image/jpeg',q2))};im.onerror=()=>toast('Не удалось открыть изображение');im.src=r.result};r.readAsDataURL(file);
}

/* создание групп и каналов, новые чаты */
function openNew(kind){
  closeDrawer();closePops();
  const sh=openModal('nw');let sel=new Set(),title='',about='',pub=true,qq='';
  const people=()=>Object.entries(S.users).filter(([id,u])=>id!==S.me&&(!qq||(u.name||'').toLowerCase().includes(qq)||(u.user||'').toLowerCase().includes(qq)));
  const plist=(check)=>{const p=people();return p.length?p.map(([id,u])=>`<button class="urow rp" data-u="${esc(id)}">${av(uAv(id),42,S.online.has(id))}<span><b>${esc(u.name||'Пользователь')}</b><small>${S.online.has(id)?'в сети':'@'+esc(u.user||'')}</small></span>${check?`<i class="ck ${sel.has(id)?'on':''}">${ic('check')}</i>`:''}</button>`).join(''):`<p class="empty">${qq?'Никого не нашли':'Пока здесь только вы. Отправьте другу ссылку на эту страницу — когда он откроет её и представится, он появится в этом списке.'}</p>`};
  sh._render=()=>{
    if(kind==='dm')sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Новое сообщение</b></div><div class="grp"><input class="fld" id="nQ" placeholder="Поиск людей" value="${esc(qq)}"></div><div class="ul">${plist(false)}</div>`;
    else sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>${kind==='group'?'Новая группа':'Новый канал'}</b></div>
<div class="nwh">${av({name:title||(kind==='group'?'Группа':'Канал'),g:hash(title||kind)%8},72)}<div class="grp" style="flex:1;margin:0"><input class="fld" id="nT" maxlength="40" placeholder="${kind==='group'?'Название группы':'Название канала'}" value="${esc(title)}"></div></div>
<div class="grp"><textarea class="fld" id="nA" rows="2" maxlength="120" placeholder="Описание (необязательно)">${esc(about)}</textarea></div>
${kind==='channel'?`<div class="grp">${tgl('mega','Публичный канал','pub',pub,'Его найдут в поиске все, кто открыл мессенджер')}</div>`:''}
<div class="lab">${kind==='group'?'Участники':'Пригласить подписчиков'}${sel.size?` · ${sel.size}`:''}</div><div class="grp"><input class="fld" id="nQ" placeholder="Поиск людей" value="${esc(qq)}"></div><div class="ul">${plist(true)}</div>
<div class="btns"><button class="pbtn" data-a="create">${kind==='group'?'Создать группу':'Создать канал'}</button></div>`;
  };
  sh._render();
  sh.oninput=e=>{const id=e.target.id;
    if(id==='nQ'){qq=e.target.value.trim().toLowerCase();const ul=sh.querySelector('.ul');ul.innerHTML=plist(kind!=='dm')}
    if(id==='nT'){title=e.target.value;const a=sh.querySelector('.nwh .av');if(a)a.outerHTML=av({name:title||(kind==='group'?'Группа':'Канал'),g:hash(title||kind)%8},72)}
    if(id==='nA')about=e.target.value};
  sh.onclick=e=>{
    const k=e.target.closest('[data-k]');if(k){pub=!pub;k.querySelector('.sw').classList.toggle('on',pub);return}
    const u=e.target.closest('[data-u]');if(u){if(kind==='dm')return openDM(u.dataset.u);sel.has(u.dataset.u)?sel.delete(u.dataset.u):sel.add(u.dataset.u);u.querySelector('.ck').classList.toggle('on');const l=sh.querySelectorAll('.lab')[0];if(l)l.textContent=(kind==='group'?'Участники':'Пригласить подписчиков')+(sel.size?` · ${sel.size}`:'');return}
    const a=e.target.closest('[data-a]')?.dataset.a;
    if(a==='x')closeModal();
    if(a==='create'){const t=title.trim();if(!t)return toast('Введите название');if(!S.canWrite)return toast('Нет прав на запись');
      const members=[S.me,...sel];let id;
      sh._busy=1;
      createRoom(kind,t,about.trim(),members,pub).then(x=>{id=x;return new Promise(ok=>{const w=()=>S.rooms[id]?ok():setTimeout(w,60);w()})}).then(()=>svcMsg(id,`${uname(S.me)} ${kind==='group'?'создал(а) группу':'создал(а) канал'} «${t}»`)).then(()=>{
        const w=()=>{if(S.rooms[id]){closeModal(sh.parentNode);openChat(id);toast(kind==='group'?'Группа создана':'Канал создан')}else setTimeout(w,80)};w()}).catch(()=>{sh._busy=0})}
  };
}
function openAdd(r){
  const sh=openModal('nw');let sel=new Set();
  sh._render=()=>{const p=Object.entries(S.users).filter(([id])=>!(r.members||[]).includes(id));
    sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>${r.type==='channel'?'Пригласить в канал':'Добавить участников'}</b></div><div class="ul">${p.length?p.map(([id,u])=>`<button class="urow rp" data-u="${esc(id)}">${av(uAv(id),42,S.online.has(id))}<span><b>${esc(u.name||'Пользователь')}</b><small>@${esc(u.user||'')}</small></span><i class="ck ${sel.has(id)?'on':''}">${ic('check')}</i></button>`).join(''):'<p class="empty">Все, кто есть в мессенджере, уже здесь</p>'}</div><div class="btns"><button class="pbtn" data-a="add">Добавить</button></div>`};
  sh._render();
  sh.onclick=e=>{const u=e.target.closest('[data-u]');if(u){sel.has(u.dataset.u)?sel.delete(u.dataset.u):sel.add(u.dataset.u);u.querySelector('.ck').classList.toggle('on');return}
    const a=e.target.closest('[data-a]')?.dataset.a;if(a==='x')closeModal();
    if(a==='add'&&sel.size){const rr=roomOf(r.id);const add=[...sel];addMembers(rr,add).then(()=>svcMsg(r.id,`${uname(S.me)} добавил(а): ${add.map(uname).join(', ')}`)).then(()=>{closeModal();toast('Готово')}).catch(()=>{})}};
}
function openInvite(){
  closeDrawer();const sh=openModal('nw');
  sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Пригласить друга</b></div>
<div class="inv">${giftSVG('heart')}<p>Друг пишет вам прямо здесь — без своего сервера.</p></div>
<ol class="steps"><li>Откройте эту страницу в Claude и нажмите «Поделиться».</li><li>Пригласите друга по его почте и дайте ему доступ <b>«Редактор»</b>: с просмотром он сможет только читать.</li><li>Друг входит в свой аккаунт Claude, открывает ссылку и представляется.</li><li>Нажмите карандаш внизу списка чатов → «Новое сообщение» и выберите друга.</li></ol>
<p class="hint">${S.mode==='online'?'Сейчас общая база подключена.':'Сейчас общая база недоступна, поэтому включён локальный режим.'} Друзьям без аккаунта Claude подойдёт свой бесплатный сервер.</p><div class="btns"><button class="sbtn rp" data-a="fb">${ic('cloud')}Свой сервер для друзей без Claude</button></div><div style="height:8px"></div>`;
  sh.onclick=e=>{if(e.target.closest('[data-a="x"]'))closeModal();if(e.target.closest('[data-a="fb"]')){closeModal();openFb()}};
}

/* оформление */
function openTheme(){
  closeDrawer();const sh=openModal('thm');
  sh._render=()=>{sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Оформление</b></div>
<div class="seg"><button data-mode="dark" class="${opt.mode==='dark'?'on':''}">${ic('moon')}Тёмная</button><button data-mode="light" class="${opt.mode==='light'?'on':''}">${ic('sun')}Светлая</button></div>
<div class="lab">Цвет темы</div>
<div class="thg">${THEMES.map(t=>`<button class="thc ${t.id===opt.theme?'on':''}" data-t="${t.id}" style="--acc:${opt.mode==='light'?t.accd:t.acc};--accd:${t.accd};--me1:${t.m1};--me2:${t.m2};--sel:${t.accd}"><i></i><i class="m"></i><i style="width:48%"></i><span>${t.n}</span>${t.id===opt.theme?`<b class="ok">${ic('check')}</b>`:''}</button>`).join('')}</div>
<div class="lab">Фон переписки</div>
<div class="wg"><button class="wt ${opt.wall==='theme'?'on':''}" data-w="theme" style="${esc(wallCSS('theme'))}"><i></i><i class="m"></i><span>Тема</span></button>${WALLS.map((c,i)=>`<button class="wt ${opt.wall===i?'on':''}" data-w="${i}" style="${esc(wallCSS(i))}" aria-label="Фон ${i+1}"><i></i><i class="m"></i></button>`).join('')}${opt.wallImg?`<button class="wt ${opt.wall==='img'?'on':''}" data-w="img" style="${esc(wallCSS('img'))}"><i></i><i class="m"></i><span>Своё фото</span></button>`:''}<button class="wt up rp" data-a="wup">${ic('upload')}<span>${opt.wallImg?'Другое фото':'Своё фото'}</span></button></div>
<div class="grp">${tgl('spark','Узор поверх фона','doodle',opt.doodle)}${tgl('moon','Затемнять фон в тёмной теме','dim',opt.dim)}${tgl('spark','Анимации','anim',opt.anim)}</div><div style="height:12px"></div>`};
  sh._render();
  sh.onclick=e=>{
    const t=e.target.closest('[data-a],[data-mode],[data-t],[data-k],[data-w]');if(!t)return;
    if(t.dataset.a==='x')return closeModal();
    if(t.dataset.a==='wup')return $('#fWall').click();
    if(t.dataset.w){const w=t.dataset.w;opt.wall=w==='theme'||w==='img'?w:+w}
    else if(t.dataset.mode)opt.mode=t.dataset.mode;
    else if(t.dataset.t)opt.theme=t.dataset.t;
    else if(t.dataset.k)opt[t.dataset.k]=!opt[t.dataset.k];
    applyTheme();saveOpt();const sc=sh.scrollTop;sh._render();sh.scrollTop=sc;
  };
}

/* контекстное меню */
function hideCtx(){if(ctxEl){ctxEl.remove();ctxEl=null}}
function showCtx(id,x,y){
  hideCtx();const r=roomOf(cur),m=mList(cur).find(v=>v.id===id);if(!m||m.svc)return;
  const mine=m.from===S.me,adm=isAdmin(r),cw=S.canWrite&&isMember(r),cs=cw&&can(r,'send');
  const d=document.createElement('div');d.className='ctx';
  d.innerHTML=(cw?`<div class="rr">${RXS.map(e=>`<button data-r="${e}" aria-label="Реакция ${e}">${e}</button>`).join('')}</div>`:'')+
    (m.gift&&S.gifts[m.gift]?mi('gift','Посмотреть подарок','gv'):'')+(cs&&(r.type!=='channel'||adm)?mi('reply','Ответить','re'):'')+(cs&&mine&&m.text&&!m.gift&&!m.poll?mi('pen','Изменить','ed'):'')+(cw&&can(r,'pin')?mi('pin',r.pin===id?'Открепить':'Закрепить','pn'):'')+(!m.gift&&!m.stars&&S.canWrite?mi('fwd','Переслать','fw'):'')+(m.text?mi('copy','Копировать текст','cp'):'')+(cw&&(mine||(r.type!=='dm'&&can(r,'del')))?mi('trash','Удалить','del','dg'):'');
  document.body.append(d);const rc=d.getBoundingClientRect();
  d.style.left=Math.max(8,Math.min(x,innerWidth-rc.width-8))+'px';d.style.top=Math.max(8,Math.min(y,innerHeight-rc.height-8))+'px';
  d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.r)react(id,b.dataset.r);
    else if(b.dataset.a==='re')setReply(m);
    else if(b.dataset.a==='ed')setReply(m,true);
    else if(b.dataset.a==='gv')openGift(m.gift);
    else if(b.dataset.a==='fw')openForward(m);
    else if(b.dataset.a==='pn')U('rooms/'+cur,{pin:r.pin===id?null:id}).catch(()=>{});
    else if(b.dataset.a==='cp'){try{navigator.clipboard.writeText(m.text).then(()=>toast('Текст скопирован'),()=>toast('Не удалось скопировать'))}catch(err){toast('Не удалось скопировать')}}
    else if(b.dataset.a==='del')del(id);
    hideCtx()});
  ctxEl=d;
}
function closePops(){att.classList.remove('show');stp.classList.remove('show')}
function togglePop(p,force){const s=force??!p.classList.contains('show');closePops();p.classList.toggle('show',s);if(p===stp&&s)renderEmoji()}

/* эмодзи */
let emoCat=0;
function addRecent(e){opt.recent=[e,...(opt.recent||[]).filter(x=>x!==e)].slice(0,24);saveOpt()}
function renderEmoji(){
  const cats=[{i:'🕘',n:'Недавние',e:opt.recent&&opt.recent.length?opt.recent:['😂','❤️','👍','🔥','🥰','😭','🙏','🎉']},...EMOJI];
  stp.innerHTML=`<div class="etabs">${cats.map((c,i)=>`<button class="${i===emoCat?'on':''}" data-c="${i}" aria-label="${c.n}">${c.i}</button>`).join('')}</div><div class="ehd">${cats[emoCat].n}</div><div class="eg">${cats[emoCat].e.map(e=>`<button data-e="${e}">${e}</button>`).join('')}</div>`;
}

/* профиль чата */
function toggleInfo(force){const s=force??!app.classList.contains('inf');app.classList.toggle('inf',s);if(s)infoTab='gifts';renderInfo()}
function renderInfo(){
  if(!app.classList.contains('inf'))return;
  const r=roomOf(cur);if(!r){app.classList.remove('inf');return}
  const st=status(r),sc=inw.scrollTop,ph=mList(cur).filter(m=>m.img);let h='';
  if(r.type==='dm'){
    const uid=other(r),u=S.users[uid]||{};const gs=Object.values(S.gifts).filter(g=>g.to===uid&&g.shown).sort((a,b)=>b.t-a.t);
    if(infoTab!=='gifts'&&infoTab!=='media')infoTab='gifts';
    const sg=userHasStory(uid);h=hero({uid,name:u.name||'Пользователь',sub:st.t,banner:u.banner,wear:u.wear,avHTML:sg?`<button class="ring big ${sg.unseen?'on':'seen'}" data-stu="${esc(uid)}" aria-label="Истории">${av(uAv(uid),104)}</button>`:av(uAv(uid),110)},{btns:`<button class="hb l" data-a="ix" aria-label="Закрыть">${ic('close')}</button>`})+
      `<div class="acts"><button class="act rp" data-a="nt">${ic(opt.muted[r.id]?'mute':'bell')}${opt.muted[r.id]?'Без звука':'Звук'}</button><button class="act rp" data-a="call">${ic('phone')}Звонок</button><button class="act rp" data-a="gift">${ic('gift')}Подарок</button><button class="act rp" data-a="tr">${ic('star2')}Звёзды</button></div>`+
      `<div class="grp">${[['at',u.user&&'@'+u.user,'Имя пользователя'],['info',u.bio,'О себе']].filter(x=>x[1]).map(([i,v,l])=>`<div class="irow">${ic(i)}<div>${esc(v)}<small>${l}</small></div></div>`).join('')||`<div class="irow">${ic('info')}<div>Пока ничего не рассказал(а) о себе</div></div>`}</div>`+
      `<div class="ptabs"><button class="ptab ${infoTab==='gifts'?'on':''}" data-tab="gifts">Подарки · ${gs.length}</button><button class="ptab ${infoTab==='media'?'on':''}" data-tab="media">Медиа · ${ph.length}</button></div>`+
      (infoTab==='gifts'?(gs.length?`<div class="gg">${gs.map(g=>gcard(g,{owner:true})).join('')}</div>`:'<p class="empty">Пока нет подарков — подарите первый</p>'):media(ph));
  }else{
    const t=r.type,adm=isAdmin(r),mem=isMember(r);
    if(t==='saved')infoTab='media';else if(infoTab==='gifts')infoTab=t==='group'?'members':'media';
    const BN={i:hash(r.id)%BANNERS.length};
    h=hero({name:rTitle(r),sub:st.t,banner:BN,avHTML:(t!=='saved'&&S.canWrite&&can(r,'info')?`<button class="hph" data-a="gph" aria-label="Сменить фото">${av(rAv(r),110)}${ic('cam')}</button>`:av(rAv(r),110))},{btns:`<button class="hb l" data-a="ix" aria-label="Закрыть">${ic('close')}</button>`});
    if(t!=='saved')h+=`<div class="acts"><button class="act rp" data-a="nt">${ic(opt.muted[r.id]?'mute':'bell')}${opt.muted[r.id]?'Без звука':'Звук'}</button>${S.canWrite&&can(r,'add')?`<button class="act rp" data-a="add">${ic('adduser')}${t==='channel'?'Пригласить':'Добавить'}</button>`:''}${S.canWrite&&adm&&t!=='saved'?`<button class="act rp" data-a="mng">${ic('shield')}Управление</button>`:''}${mem?`<button class="act rp dgc" data-a="leave">${ic('logout')}${t==='channel'?'Отписаться':'Выйти'}</button>`:`<button class="act rp" data-a="join">${ic('plus')}Подписаться</button>`}</div>`;
    if(ri(r).about)h+=`<div class="grp"><div class="irow">${ic('info')}<div>${esc(ri(r).about)}<small>Описание</small></div></div></div>`;
    if(t==='channel')h+=`<div class="grp"><div class="irow">${ic('mega')}<div>${r.pub?'Публичный канал':'Частный канал'}<small>${r.pub?'Его можно найти через поиск':'Подписчиков добавляет администратор'}</small></div></div></div>`;
    const tabs=t==='group'?[['members','Участники · '+(r.members||[]).length],['media','Медиа · '+ph.length]]:t==='channel'&&adm?[['members','Подписчики · '+(r.members||[]).length],['media','Медиа · '+ph.length]]:[['media','Медиа · '+ph.length]];
    h+=`<div class="ptabs">${tabs.map(([k,l])=>`<button class="ptab ${infoTab===k?'on':''}" data-tab="${k}">${l}</button>`).join('')}</div>`;
    h+=infoTab==='members'?`<div class="ul">${(r.members||[]).map(id=>`<button class="urow rp" data-dm="${esc(id)}">${av(uAv(id),42,S.online.has(id))}<span><b>${esc(uname(id))}${id===S.me?' (вы)':''}</b><small class="${S.online.has(id)?'live':''}">${esc(seenText(id).t)}</small></span>${roleTag(r,id)?`<i class="adm ${r.owner===id||(r.admins||[]).includes(id)?'':'mt'}">${esc(roleTag(r,id))}</i>`:''}</button>`).join('')}</div>`:media(ph);
  }
  if(setH(inw,h))inw.scrollTop=sc;
}
const media=ph=>ph.length?`<div class="mg">${ph.map(m=>`<button data-go="${esc(m.id)}" aria-label="Показать в чате"><img src="${esc(m.img)}" alt=""></button>`).join('')}</div>`:'<p class="empty">Здесь появятся фото из этого чата</p>';

/* меню и чипы */
function renderChips(){const h=av(uAv(S.me),26)+`<span class="lb">${esc(meU().name||'Вы')}</span>`;setH($('#chipMe'),h)}
function renderDrawer(){
  const me=meU(),mine=Object.values(S.gifts).filter(g=>g.to===S.me).length;
  setH(dr,hero({uid:S.me,name:me.name||'Вы',sub:'@'+(me.user||''),banner:me.banner,wear:me.wear,avHTML:av(uAv(S.me),64)},{d:1,btns:`<button class="moon" data-a="mode" aria-label="Сменить режим">${ic(opt.mode==='dark'?'sun':'moon')}</button>`})+
  `<div class="dm">${mi('user','Мой профиль','me')}${mi('users','Создать группу','ng')}${mi('mega','Создать канал','nc')}${mi('chat','Новое сообщение','nd')}${mi('bookmark','Избранное','sv')}</div>
<div class="dm">${mi('gift','Мои подарки','me','',`<span class="mv">${mine}</span>`)}${mi('gift','Подарить подарок себе','self')}${mi('spark','Звёзды','stars','',`<span class="mv">${star()}<b data-stars>${fmt(myStars())}</b></span>`)}${mi('tag','Рынок подарков','market')}${mi('crown2','Топ коллекций','top')}${starAdmin()?mi('crown2','Выдать звёзды','grant','adm2'):''}${mi('adduser','Пригласить друга','inv')}</div>
<div class="dm">${mi('shield','Конфиденциальность','sec')}${mi('key','Заблокировать сейчас','lk')}</div>
<div class="dm">${mi('palette','Оформление','theme')}${tgl('moon','Ночной режим','mode',opt.mode==='dark')}${tgl('enter','Отправка по Enter','enter',opt.enter)}</div>
${S.mode==='local'?`<div class="dm">${mi('trash','Стереть локальные данные','rs','dg')}</div>`:''}<p class="note">Луна 2.1 · ${S.mode==='online'?'общая база Claude':S.mode==='fb'?'свой сервер Firebase':S.mode==='srv'?'свой сервер · подписанные запросы':'локальный режим'}${starAdmin()?' · вы администратор звёзд':''}</p>`);
}
function openDrawer(){renderDrawer();dr.classList.add('show');ov.classList.add('show')}
function closeDrawer(){dr.classList.remove('show');ov.classList.remove('show')}

/* управление группой: права, админы, теги, блокировки */
const RIGHTS=[['del','Удаление сообщений'],['ban','Блокировка и ограничения'],['pin','Закрепление сообщений'],['info','Изменение профиля группы'],['add','Добавление участников'],['addAdm','Назначение администраторов']];
const PERMS=[['send','Отправка сообщений'],['media','Фото и файлы'],['poll','Опросы'],['add','Добавление участников'],['pin','Закрепление сообщений'],['info','Изменение профиля группы']];
function openManage(rid){
  const sh=openModal('nw mg2');let view='main',who=null,draft=null;const o2=arguments[1]||{};if(o2.who){who=o2.who;view='mem'}
  const R0=()=>roomOf(rid);
  sh._render=()=>{
    const r=R0();if(!r||!isMember(r)){closeModal(sh.parentNode);return}
    const ch=r.type==='channel',P={...DEFP,...(r.perms||{})},own=r.owner===S.me;
    if(view==='main'){
      const admins=[r.owner,...(r.admins||[]).filter(x=>x!==r.owner)].filter(Boolean);
      const mem=(r.members||[]).filter(x=>!admins.includes(x));
      sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Управление ${ch?'каналом':'группой'}</b></div>
${can(r,'info')?`<div class="nwh"><button class="ph2" data-a="rph" aria-label="Сменить фото">${av(rAv(r),68)}${ic('cam')}</button><div class="grp" style="flex:1;margin:0"><input class="fld" id="mT" maxlength="40" value="${esc(ri(r).title||'')}" placeholder="Название"></div></div>
<div class="grp"><textarea class="fld" id="mA" rows="2" maxlength="120" placeholder="Описание">${esc(ri(r).about||'')}</textarea></div><div class="btns"><button class="sbtn rp" data-a="sinfo">${ic('check')}Сохранить название и описание</button></div>`:''}
${!ch&&can(r,'ban')?`<div class="lab">Что могут участники</div><div class="grp">${PERMS.map(([k,l])=>tgl(k==='send'?'chat':k==='media'?'image':k==='poll'?'poll':k==='add'?'adduser':k==='pin'?'pin':'pen',l,'p:'+k,P[k])).join('')}</div><p class="hint">Администраторы могут всё по своим правам, ограничения на них не действуют.</p>`:''}
<div class="lab">Администраторы · ${admins.length}</div><div class="ul">${admins.map(id=>`<button class="urow rp" data-adm="${esc(id)}">${av(uAv(id),42,S.online.has(id))}<span><b>${esc(uname(id))}${id===S.me?' (вы)':''}</b><small>${id===r.owner?'Владелец':esc(rightsText(r,id))}</small></span><i class="adm">${esc(roleTag(r,id))}</i></button>`).join('')}
${can(r,'addAdm')?`<button class="urow rp add" data-a="newadm">${ic('shield')}<span><b>Добавить администратора</b></span></button>`:''}</div>
<div class="lab">${ch?'Подписчики':'Участники'} · ${mem.length}</div><div class="ul">${mem.length?mem.map(id=>`<button class="urow rp" data-mem="${esc(id)}">${av(uAv(id),42,S.online.has(id))}<span><b>${esc(uname(id))}</b><small>${(r.restr||{})[id]?'не может писать':S.online.has(id)?'в сети':'@'+esc((S.users[id]||{}).user||'')}</small></span>${(r.tags||{})[id]?`<i class="adm mt">${esc(r.tags[id])}</i>`:''}</button>`).join(''):'<p class="empty">Больше никого нет</p>'}</div>
${(r.banned||[]).length?`<div class="lab">Заблокированы · ${r.banned.length}</div><div class="ul">${r.banned.map(id=>`<div class="urow">${av(uAv(id),42)}<span><b>${esc(uname(id))}</b><small>заблокирован(а)</small></span>${can(r,'ban')?`<button class="lnk" data-unban="${esc(id)}">Разблокировать</button>`:''}</div>`).join('')}</div>`:''}<div style="height:14px"></div>`;
    }else if(view==='pick'){
      const mem=(r.members||[]).filter(x=>x!==r.owner&&!(r.admins||[]).includes(x)),out=Object.keys(S.users).filter(x=>!(r.members||[]).includes(x)&&!(r.banned||[]).includes(x));
      const row=(id,note)=>`<button class="urow rp" data-adm="${esc(id)}">${av(uAv(id),42,S.online.has(id))}<span><b>${esc(uname(id))}</b><small>${note}</small></span></button>`;
      sh.html=`<div class="mh"><button class="ib rp" data-a="back" aria-label="Назад">${ic('back')}</button><b>Кого назначить?</b></div><div class="lab">Участники</div><div class="ul">${mem.map(id=>row(id,'@'+esc((S.users[id]||{}).user||''))).join('')||'<p class="empty">Все участники уже администраторы</p>'}</div>${out.length?`<div class="lab">Ещё не в ${r.type==='channel'?'канале':'группе'}</div><div class="ul">${out.map(id=>row(id,'будет добавлен(а) и назначен(а)')).join('')}</div>`:''}`;
    }else if(view==='adm'){
      const isA=who===r.owner||(r.admins||[]).includes(who),d=draft;
      sh.html=`<div class="mh"><button class="ib rp" data-a="back" aria-label="Назад">${ic('back')}</button><b>${who===r.owner?'Владелец':'Права администратора'}</b></div>
<div class="who3">${av(uAv(who),72)}<b>${esc(uname(who))}</b><small>@${esc((S.users[who]||{}).user||'')}</small></div>
<div class="lab">Должность (тег у имени)</div><div class="grp"><input class="fld" id="aT" maxlength="16" placeholder="${who===r.owner?'владелец':'админ'}" value="${esc(d.title||'')}"></div><p class="hint">Например: «модератор», «основатель», «дизайнер». До 16 символов.</p>
${who!==r.owner?`<div class="lab">Что может этот администратор</div><div class="grp">${RIGHTS.map(([k,l])=>tgl(k==='del'?'trash':k==='ban'?'ban':k==='pin'?'pin':k==='info'?'pen':k==='add'?'adduser':'shield',l,'r:'+k,!!d[k])).join('')}</div>`:''}
<div class="btns">${can(r,'addAdm')||own?`<button class="pbtn" data-a="sadm">${isA?'Сохранить':'Назначить администратором'}</button>`:''}${isA&&who!==r.owner&&(own||can(r,'addAdm'))?`<button class="sbtn rp dgt" data-a="demote">Снять с должности</button>`:''}</div>`;
    }else if(view==='mem'){
      const rs=!!(r.restr||{})[who];
      sh.html=`<div class="mh"><button class="ib rp" data-a="back" aria-label="Назад">${ic('back')}</button><b>Участник</b></div>
<div class="who3">${av(uAv(who),72,S.online.has(who))}<b>${esc(uname(who))}</b><small>@${esc((S.users[who]||{}).user||'')}</small></div>
${can(r,'ban')?`<div class="lab">Тег участника</div><div class="grp"><input class="fld" id="mTg" maxlength="16" placeholder="например, новичок" value="${esc((r.tags||{})[who]||'')}"></div><div class="btns"><button class="sbtn rp" data-a="stag">${ic('hash')}Сохранить тег</button></div>
${r.type==='group'?`<div class="lab">Права этого участника</div><div class="grp">${PERMS.map(([k,l])=>{const mp=(r.mp||{})[who]||{},own2=k in mp,v=own2?!!mp[k]:(k==='send'||k==='media'||k==='poll')&&rs?false:!!P[k];return tgl(k==='send'?'chat':k==='media'?'image':k==='poll'?'poll':k==='add'?'adduser':k==='pin'?'pin':'pen',l,'m:'+k,v,own2?'настроено лично':'как у всех участников')}).join('')}</div>${(r.mp||{})[who]?`<div class="btns"><button class="sbtn rp" data-a="mreset">Вернуть общие права группы</button></div>`:''}<p class="hint">Личные права важнее общих настроек группы.</p>`:''}`:''}
<div class="btns">${can(r,'addAdm')?`<button class="sbtn rp" data-a="mkadm">${ic('shield')}Сделать администратором</button>`:''}<button class="sbtn rp" data-a="dmw">${ic('chat')}Написать</button>${can(r,'ban')?`<button class="sbtn rp dgt" data-a="kick">${ic('logout')}Удалить из ${r.type==='channel'?'канала':'группы'}</button><button class="sbtn rp dgt" data-a="ban">${ic('ban')}Заблокировать</button>`:''}</div>`;
    }
  };
  sh._render();
  const back=()=>{view='main';who=null;draft=null;sh._render();sh.scrollTop=0};
  const openAdm=id=>{const r=R0();who=id;const a=(r.adm||{})[id]||{};draft={title:a.title||'',...(id===r.owner?{}:{del:a.del??1,ban:a.ban??0,pin:a.pin??1,info:a.info??0,add:a.add??1,addAdm:a.addAdm??0})};view='adm';sh._render();sh.scrollTop=0};
  sh.oninput=e=>{if(e.target.id==='aT'&&draft)draft.title=e.target.value};
  sh.onclick=e=>{
    const r=R0();if(!r)return;
    const k=e.target.closest('[data-k]');
    if(k){const key=k.dataset.k;
      if(key.startsWith('p:')){const p=key.slice(2),v=!({...DEFP,...(r.perms||{})})[p];k.querySelector('.sw').classList.toggle('on',v);U('rooms/'+rid,{perms:{[p]:v}}).catch(()=>{})}
      else if(key.startsWith('r:')){const p=key.slice(2);draft[p]=draft[p]?0:1;k.querySelector('.sw').classList.toggle('on',!!draft[p])}
      else if(key.startsWith('m:')){const p=key.slice(2),mp=(r.mp||{})[who]||{},cur2=p in mp?!!mp[p]:((p==='send'||p==='media'||p==='poll')&&(r.restr||{})[who]?false:!!P2(r)[p]),v=!cur2;k.querySelector('.sw').classList.toggle('on',v);U('rooms/'+rid,{mp:{[who]:{[p]:v}},...((r.restr||{})[who]?{restr:{[who]:false}}:{})}).catch(()=>{})}
      else if(key==='restr'){const v=!(r.restr||{})[who];U('rooms/'+rid,{restr:{[who]:v}}).then(()=>{svcMsg(rid,`${uname(S.me)} ${v?'запретил(а)':'разрешил(а)'} ${uname(who)} писать`);toast(v?'Участник теперь только читает':'Участник снова может писать')}).catch(()=>{})}
      return}
    const ad=e.target.closest('[data-adm]');if(ad){const id=ad.dataset.adm;if(id===r.owner&&!(r.owner===S.me))return toast('Это владелец');if(!can(r,'addAdm')&&r.owner!==S.me&&id!==S.me)return toast('Нет права назначать администраторов');openAdm(id);return}
    const mm=e.target.closest('[data-mem]');if(mm){who=mm.dataset.mem;view='mem';sh._render();sh.scrollTop=0;return}
    const ub=e.target.closest('[data-unban]');if(ub){U('rooms/'+rid,{banned:(r.banned||[]).filter(x=>x!==ub.dataset.unban)}).then(()=>toast('Разблокирован(а)')).catch(()=>{});return}
    const a=e.target.closest('[data-a]')?.dataset.a;
    if(a==='x')closeModal();
    else if(a==='back')back();
    else if(a==='newadm'){view='pick';sh._render()}
    else if(a==='mkadm')openAdm(who);
    else if(a==='dmw'){closeAll();openDM(who)}
    else if(a==='rph')pickImg('#fAv',256,256,src=>setRoomInfo(roomOf(rid),{photo:src}).then(()=>{svcMsg(rid,`${uname(S.me)} обновил(а) фото группы`);toast('Фото обновлено')}).catch(()=>toast('Не удалось обновить фото')));
    else if(a==='sinfo'){const t=sh.querySelector('#mT').value.trim(),ab=sh.querySelector('#mA').value.trim();if(!t)return toast('Введите название');const old=ri(r).title;setRoomInfo(roomOf(rid),{title:t,about:ab}).then(()=>{if(t!==old)svcMsg(rid,`${uname(S.me)} изменил(а) название на «${t}»`);toast('Сохранено')}).catch(()=>{})}
    else if(a==='sadm'){const d={...draft,title:(draft.title||'').trim().slice(0,16)};const was=(r.admins||[]).includes(who)||who===r.owner;
      U('rooms/'+rid,{members:[...new Set([...(r.members||[]),who])],admins:[...new Set([...(r.admins||[]),...(who===r.owner?[]:[who])])],adm:{[who]:d}}).then(()=>{if(!was)svcMsg(rid,`${uname(S.me)} назначил(а) ${uname(who)} администратором${d.title?' — «'+d.title+'»':''}`);toast('Сохранено');back()}).catch(()=>{})}
    else if(a==='demote'){U('rooms/'+rid,{admins:(r.admins||[]).filter(x=>x!==who),adm:{[who]:null}}).then(()=>{svcMsg(rid,`${uname(who)} больше не администратор`);back()}).catch(()=>{})}
    else if(a==='mreset'){U('rooms/'+rid,{mp:{[who]:null},restr:{[who]:false}}).then(()=>toast('Права как у всех участников')).catch(()=>{})}
    else if(a==='stag'){const v=sh.querySelector('#mTg').value.trim().slice(0,16);U('rooms/'+rid,{tags:{[who]:v}}).then(()=>toast(v?'Тег сохранён':'Тег убран')).catch(()=>{})}
    else if(a==='kick'||a==='ban'){if(who===r.owner)return;
      removeMember(roomOf(rid),who,a==='ban').then(()=>{svcMsg(rid,`${uname(S.me)} ${a==='ban'?'заблокировал(а)':'удалил(а)'} ${uname(who)}`);back()}).catch(()=>{})}
  };
}
const P2=r=>({...DEFP,...(r.perms||{})});
function rightsText(r,id){const a=(r.adm||{})[id];if(!a)return 'все обычные права';const n=RIGHTS.filter(([k])=>a[k]).length;return n?`${n} из ${RIGHTS.length} прав`:'без особых прав'}

/* опросы и пересылка */
function openPoll(){
  const sh=openModal('nw');let o=['',''],anon=true,multi=false,qv='';
  sh._render=()=>{sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Новый опрос</b></div>
<div class="lab">Вопрос</div><div class="grp"><input class="fld" id="pQ" maxlength="140" placeholder="Задайте вопрос" value="${esc(qv)}"></div>
<div class="lab">Варианты ответа</div><div class="grp">${o.map((v,i)=>`<div class="por"><input class="fld" data-o="${i}" maxlength="60" placeholder="Вариант ${i+1}" value="${esc(v)}">${o.length>2?`<button class="ib" data-del="${i}" aria-label="Убрать">${ic('close')}</button>`:''}</div>`).join('')}${o.length<8?`<button class="mi rp" data-a="addo">${ic('plus')}<span>Добавить вариант</span></button>`:''}</div>
<div class="grp">${tgl('eyeoff','Анонимное голосование','anon',anon)}${tgl('checks','Несколько ответов','multi',multi)}</div>
<div class="btns"><button class="pbtn" data-a="mk">Отправить опрос</button></div>`};
  sh._render();
  sh.oninput=e=>{if(e.target.id==='pQ')qv=e.target.value;if(e.target.dataset.o!=null)o[+e.target.dataset.o]=e.target.value};
  sh.onclick=e=>{const k=e.target.closest('[data-k]');if(k){if(k.dataset.k==='anon')anon=!anon;else multi=!multi;k.querySelector('.sw').classList.toggle('on',k.dataset.k==='anon'?anon:multi);return}
    const d=e.target.closest('[data-del]');if(d){o.splice(+d.dataset.del,1);sh._render();return}
    const a=e.target.closest('[data-a]')?.dataset.a;if(a==='x')closeModal();
    if(a==='addo'){o.push('');sh._render();sh.querySelectorAll('[data-o]')[o.length-1].focus()}
    if(a==='mk'){const opts=o.map(x=>x.trim()).filter(Boolean);if(!qv.trim())return toast('Напишите вопрос');if(opts.length<2)return toast('Нужно хотя бы два варианта');send({poll:{q:qv.trim(),o:opts,anon,multi},votes:{}});closeModal()}};
}


/* передача подарка */
function openGive(gid){
  const g0=S.gifts[gid];if(!g0||g0.to!==S.me)return;const sh=openModal('nw');let qq='',sel=null;
  sh._render=()=>{const g=S.gifts[gid];if(!g||g.to!==S.me){closeModal(sh.parentNode);return}
    const p=Object.entries(S.users).filter(([id,u])=>id!==S.me&&(!qq||(u.name||'').toLowerCase().includes(qq)||(u.user||'').includes(qq)));
    sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Передать подарок</b></div>
<div class="gvmini" style="${gBg(g).style}">${gBg(g).inner}<i class="rays"></i>${gSvg(g)}</div><div class="gin"><h3>${esc(gTitle(g))}</h3><p>Подарок уйдёт из вашего профиля к другу. Передача бесплатная.</p></div>
<div class="grp"><input class="fld" id="gvQ" placeholder="Поиск по имени или @юзернейму" value="${esc(qq)}"></div>
<div class="ul">${p.length?p.map(([id,u])=>`<button class="urow rp" data-u="${esc(id)}">${av(uAv(id),42,S.online.has(id))}<span><b>${esc(u.name||'Пользователь')}</b><small>@${esc(u.user||'')}</small></span><i class="ck ${sel===id?'on':''}">${ic('check')}</i></button>`).join(''):'<p class="empty">Пока некому передать — пригласите друга</p>'}</div>
<div class="btns"><button class="bbtn ${sel?'':'off'}" data-a="go"><b>${sel?'Передать: '+esc(uname(sel)):'Выберите получателя'}</b><small>Подарок появится в чате и в профиле получателя</small></button></div>`};
  sh._render();
  sh.oninput=e=>{if(e.target.id==='gvQ'){qq=e.target.value.trim().toLowerCase();sh._render();const i=sh.querySelector('#gvQ');i.focus();i.setSelectionRange(i.value.length,i.value.length)}};
  sh.onclick=e=>{const u=e.target.closest('[data-u]');if(u){sel=u.dataset.u;sh._render();return}
    const a=e.target.closest('[data-a]')?.dataset.a;if(a==='x')closeModal();
    if(a==='go'&&sel){sh._busy=1;giveGift(gid,sel).then(()=>closeAll()).catch(()=>{sh._busy=0})}};
}

/* рынок подарков и топ коллекций */
function openMarket(){
  closeDrawer();const sh=openModal('nw mk');let sort='cheap';
  sh._render=()=>{let l=Object.values(S.gifts).filter(g=>g.sale>0);
    const rr=g=>g.u?parseFloat(MODELS[g.u.m].r)*parseFloat(BACKS[g.u.b].r):1e9;
    l.sort(sort==='cheap'?(a,b)=>a.sale-b.sale:sort==='exp'?(a,b)=>b.sale-a.sale:(a,b)=>rr(a)-rr(b));
    sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Рынок подарков</b>${bal()}</div>
<p class="hint" style="padding:0 18px">Коллекционные подарки, которые выставили на продажу. Свой подарок можно выставить в его меню ⋮ → «Выставить на продажу».</p>
<div class="gfil">${[['cheap','Дешевле'],['exp','Дороже'],['rare','Самые редкие']].map(([k,t])=>`<button data-s="${k}" class="${k===sort?'on':''}">${t}</button>`).join('')}</div>
${l.length?`<div class="gg">${l.map(g=>gcard(g,{owner:false})).join('')}</div>`:'<div class="emp">'+ic('tag')+'<b>Пока ничего не продаётся</b><p>Когда кто-то выставит подарок, он появится здесь.</p></div>'}`};
  sh._render();
  sh.onclick=e=>{const s2=e.target.closest('[data-s]');if(s2){sort=s2.dataset.s;sh._render();return}const g=e.target.closest('[data-g]');if(g)return openGift(g.dataset.g);if(e.target.closest('[data-a="x"]'))closeModal()};
}
function openTop(){
  closeDrawer();const sh=openModal('nw');
  sh._render=()=>{const t=Object.entries(S.users).map(([id,u])=>{const gs=Object.values(S.gifts).filter(g=>g.to===id&&g.shown!==false);return{id,u,n:gs.length,v:gs.reduce((a,g)=>a+gVal(g),0),uq:gs.filter(g=>g.u).length,best:gs.sort((a,b)=>gVal(b)-gVal(a))[0]}}).filter(x=>x.n).sort((a,b)=>b.v-a.v);
    sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Топ коллекций</b></div>
<p class="hint" style="padding:0 18px">Место зависит от общей стоимости подарков в профиле.</p>
<div class="ul">${t.length?t.map((x,i)=>`<button class="urow rp top" data-dm="${esc(x.id)}"><i class="rk r${i+1}">${i+1}</i>${av(uAv(x.id),42,S.online.has(x.id))}<span><b>${esc(x.u.name||'Пользователь')}${x.id===S.me?' (вы)':''}</b><small>${x.n} ${plural(x.n,['подарок','подарка','подарков'])}${x.uq?` · ${x.uq} коллекц.`:''} · ~${fmt(x.v)} ★</small></span>${x.best?`<span class="tb">${gSvg(x.best)}</span>`:''}</button>`).join(''):'<p class="empty">Пока ни у кого нет подарков</p>'}</div>`};
  sh._render();
  sh.onclick=e=>{const d=e.target.closest('[data-dm]');if(d){if(d.dataset.dm!==S.me){closeAll();openDM(d.dataset.dm)}else{closeAll();openMe()}return}if(e.target.closest('[data-a="x"]'))closeModal()};
}

/* эффекты сообщений */
const FX={confetti:['🎉','Конфетти'],hearts:['❤️','Сердечки'],fire:['🔥','Огонь'],stars:['⭐','Звёзды'],party:['🥳','Праздник']};
let pendingFx=null;
function setFx(fx){pendingFx=fx;const el=$('#fxb');if(el){el.hidden=!fx;el.innerHTML=fx?`<span>${FX[fx][0]}</span> ${FX[fx][1]} · следующее сообщение<button class="ib" data-a="fxx" aria-label="Убрать эффект">${ic('close')}</button>`:''}}
function playFx(el,fx){
  if(!opt.anim||!el||!FX[fx])return;
  if(fx==='confetti')return burstAt(el);
  emojiBurst(el,FX[fx][0]);setTimeout(()=>emojiBurst(el,FX[fx][0]),220);
}


/* режим без Claude: настройка своего сервера */
function openFb(){
  closeDrawer();const sh=openModal('nw fbm');const inClaude=!!window.claude,c0=getFbCfg();
  sh._render=()=>{sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Общаться без Claude</b></div>
<div class="inv">${giftSVG('ufo')}<p>Свой бесплатный сервер — друзьям не нужен аккаунт Claude</p></div>
${inClaude?`<p class="hint" style="padding:0 18px">Внутри Claude страница может работать только с базой Claude. Для своего сервера скачайте файл мессенджера, выложите его на бесплатный хостинг и откройте там.</p>`:''}
<ol class="steps">
<li>Зайдите на <b>console.firebase.google.com</b> → «Создать проект» (Google-аккаунт нужен только вам). Аналитику можно выключить.</li>
<li>В проекте: значок <b>&lt;/&gt;</b> «Веб-приложение» → любое имя → скопируйте объект <b>firebaseConfig</b>.</li>
<li><b>Build → Firestore Database</b> → «Создать базу» → вкладка <b>Rules</b> → вставьте правила (кнопка ниже) → «Опубликовать».</li>
<li><b>Build → Authentication</b> → «Начать» → Sign-in method → <b>Email/Password</b> → включить (пароль на сервер не уходит: туда идёт только производный ключ). В Settings → Authorized domains добавьте адрес сайта, где лежит файл.</li>
<li>Выложите файл на бесплатный хостинг: GitHub Pages, Netlify или Render (Static Site). Откройте его, вставьте конфиг сюда и нажмите «Подключить».</li>
<li>Скопируйте «ссылку для друга» и отправьте — друг откроет её и сразу окажется на вашем сервере.</li>
<li>Никнейм больше не назначает владельца автоматически. Для Flask/Render задайте <b>LUNA_ADMIN_UID</b> в настройках сервиса после создания аккаунта владельца.</li></ol>
<div class="btns"><button class="sbtn rp" data-a="rules">${ic('copy')}Скопировать правила Firestore</button></div>
${inClaude?'':`<div class="lab">firebaseConfig</div><div class="grp"><textarea class="fld" id="fbC" rows="6" placeholder="Вставьте сюда объект firebaseConfig целиком: apiKey, authDomain, projectId…">${c0?esc(JSON.stringify(c0,null,1)):''}</textarea></div>
<div class="btns two"><button class="sbtn rp" data-a="off">${c0?'Отключить':'Отмена'}</button><button class="sbtn on rp" data-a="on">Подключить</button></div>
${c0?`<div class="btns"><button class="pbtn" data-a="link">${ic('link')}Скопировать ссылку для друга</button></div>`:''}`}
<p class="hint" style="padding:0 18px 18px">Бесплатного тарифа Firebase хватает на десятки друзей. Ограничение: баланс звёзд хранится в профиле пользователя, поэтому разбирающийся человек может его подделать — выдача звёзд защищена правилами сервера.</p>`};
  sh._render();
  const cp=t=>{try{navigator.clipboard.writeText(t).then(()=>toast('Скопировано'),()=>toast('Не удалось скопировать — выделите текст вручную'))}catch(e){toast('Не удалось скопировать')}};
  sh.onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;
    if(a==='x')closeModal();
    if(a==='rules')cp(FB_RULES);
    if(a==='link'&&c0)cp(fbLink(c0));
    if(a==='on'){const c=parseFbCfg(sh.querySelector('#fbC').value);if(!c)return toast('Не похоже на firebaseConfig: нужны apiKey и projectId');try{localStorage.setItem('luna-fb',JSON.stringify(c))}catch(err){}toast('Подключаемся…');setTimeout(()=>location.reload(),500)}
    if(a==='off'){if(c0){try{localStorage.removeItem('luna-fb')}catch(err){}setTimeout(()=>location.reload(),300)}else closeModal()}};
}



/* ================= данные: подключение, подписки, отправка (всё через шифрование) ================= */
let fbAuth=null;
async function boot(){
  await loadLocalDrafts();
  applyTheme();renderAll();
  if(SRV){
    const r=ServerDB();db=r.db;room=r.room;S.mode='srv';
    try{
      const remembered=await readRememberedSession();
      if(remembered){
        srvFlow.authIdentity=remembered.authIdentity||remembered.telegramId||remembered.uid;srvFlow.remember=true;
        try{await srvEnter(remembered.uid,remembered.data,{restored:true,locked:!!remembered.locked,authIdentity:srvFlow.authIdentity});return;}
        catch(e){
          console.warn('[LUNA DEVICE SESSION] Could not restore the saved account:',e);
          srvFlow.restoreError='Сервер пока не подтвердил сохранённый аккаунт. Локальный вход сохранён: проверьте состояние базы и диска Render, затем обновите страницу.';srvScreen();return;
        }
      }
    }catch(e){
      console.warn('[LUNA DEVICE SESSION] Remembered login is unavailable:',e);
      srvFlow.restoreError='Не удалось прочитать локальную сессию. Она не удалена автоматически; проверьте настройки хранилища браузера.';
    }
    srvScreen();return;
  }
  const cl=window.claude;
  const use=n=>cl&&cl.use?Promise.race([cl.use(n),new Promise(r=>setTimeout(()=>r(null),10000))]).catch(()=>null):Promise.resolve(null);
  const fbc=!cl&&getFbCfg();
  if(fbc){try{const r=await FirebaseDB(fbc);db=r.db;room=r.room;fbAuth=r.auth;S.mode='fb'}catch(e){toast('Не удалось подключиться к своему серверу. Включён локальный режим');console.error(e)}}
  let uid=null;
  if(S.mode==='fb'){
    subs.own=db.doc('meta/owner').onSnapshot(s2=>{S.ownerUid=s2.exists?s2.data().uid:null;S.owner=!!S.ownerUid&&S.ownerUid===S.me;schedule()},()=>{});
    const u=await new Promise(ok=>{const off=fbAuth.onAuthStateChanged(x=>{off();ok(x)})});
    if(!u){subs.users=db.collection('users').onSnapshot(sn=>{const o={};sn.docs.forEach(d=>{o[d.id]=d.data()});S.users=o},()=>{});loginScreen();return}
    uid=u.uid;
  }else{
    [db,usr,room]=await Promise.all([use('db'),use('user'),use('room')]);
    if(db&&usr){try{uid=await usr.id()}catch(e){uid=null}}
    if(!db||!uid){db=LocalDB('luna-ldb-v1');uid=window.__LUNA_UID||'local';S.mode='local';room=null;S.owner=window.__LUNA_OWNER??(uid==='local')}
    else{S.mode='online';try{const c=await usr.can('data.write');if(c===false)S.canWrite=false}catch(e){}try{S.owner=!!(await usr.isOwner())}catch(e){}}
  }
  S.me=uid;await afterAuth(null);
}
/* после входа: профиль → регистрация, защита или разблокировка */
async function afterAuth(pass){
  if(subs.users)subs.users();
  let first=true;
  subs.users=db.collection('users').onSnapshot(async sn=>{
    const o={};sn.docs.forEach(d=>{o[d.id]=d.data()});S.users=o;readyUsers=true;
    if(first&&!(sn.metadata&&sn.metadata.fromCache)){first=false;
      try{PRIV=(await db.doc(privPath()).get()).data()||null}catch(e){PRIV=null}
      const me=o[S.me];
      if(!me)regScreen(false);
      else if(!me.pub||!PRIV||!PRIV.vault)regScreen(true);
      else if(pass){try{await unlockWith(pass)}catch(e){unlockScreen()}}
      else unlockScreen();
    }
    if(unlocked){claimStars();maint()}
    schedule();
  },()=>{readyUsers=true;schedule()});
  setTimeout(()=>{if(!readyUsers)toast('Не удаётся получить данные — возможно, нет соединения')},10000);
}
/* запуск подписок после разблокировки */
function startData(){
  const me=S.users[S.me]||{},st=pv('set',{});
  if(st.seen!==false)U('users/'+S.me,{seen:Date.now()}).catch(()=>{});
  subs.priv=db.doc(privPath()).onSnapshot(s=>{if(s.exists){PRIV={...s.data()};claimStars();schedule()}},()=>{});
  subs.rooms=db.collection('rooms').where('members','array-contains',S.me).onSnapshot(sn=>{
    const o={};sn.docs.forEach(d=>{o[d.id]={...d.data(),id:d.id}});S.rooms=o;readyRooms=true;
    Object.values(o).forEach(decRoomInfo);syncRoomSubs();
    if(cur&&!roomOf(cur)){cur=null;renderChat()}
    if(!cur&&matchMedia('(min-width:761px)').matches){const f=Object.values(o).sort((a,b)=>lastT(b)-lastT(a))[0];if(f)openChat(f.id)}
    ensureSaved();maint();schedule();
  },()=>{readyRooms=true;schedule()});
  subs.pub=db.collection('rooms').where('pub','==',true).onSnapshot(sn=>{const o={};sn.docs.forEach(d=>{o[d.id]={...d.data(),id:d.id}});S.pub=o;schedule()},()=>{});
  subs.gifts=db.collection('gifts').onSnapshot(sn=>{const o={};sn.docs.forEach(d=>{o[d.id]={...d.data(),id:d.id}});S.gifts=o;decGiftMsgs();claimSales();schedule()},()=>{});
  subs.grants=db.collection('grants').where('to','==',S.me).onSnapshot(sn=>{S.grants=sn.docs.map(d=>({...d.data(),id:d.id,kind:'grant'}));claimStars()},()=>{});
  subs.tr=db.collection('transfers').where('to','==',S.me).onSnapshot(sn=>{S.transfers=sn.docs.map(d=>({...d.data(),id:d.id,kind:'tr'}));claimStars()},()=>{});
  subs.stock=db.doc('meta/stock').onSnapshot(s=>{S.stock=s.exists?s.data():{};schedule()},()=>{});
  subs.st=db.collection('stories').onSnapshot(sn=>{S.rawSt=sn.docs.map(d=>({...d.data(),id:d.id}));decStories()},()=>{});
  if(room){try{room.presence({uid:st.seen===false?null:S.me,typing:null}).catch(()=>{});
    room.onPeers(c=>{const on=new Set(),ty={};c.peers.forEach(p=>{const id=p.presence&&p.presence.uid;if(!id)return;on.add(id);if(!p.isMe&&p.presence&&typeof p.presence.typing==='string')ty[id]=p.presence.typing});
      if(pv('set',{}).seen!==false)on.add(S.me);S.online=on;S.typing=ty;schedule()},()=>{})}catch(e){}}
  if(S.mode==='local')S.online=new Set([S.me]);
  if(!startData.iv)startData.iv=setInterval(()=>{decStories();cleanStories()},60000);
  schedule();
}
function ensureSaved(){
  const id='saved-'+S.me;if(S.rooms[id]||ensureSaved.p)return;ensureSaved.p=1;
  SET('rooms/'+id,{type:'saved',members:[S.me],admins:[S.me],t:Date.now(),read:{}}).catch(()=>{ensureSaved.p=0});
}
async function openDM(uid){
  const id=uid===S.me?'saved-'+S.me:'dm-'+[S.me,uid].sort().join('-');
  if(!S.rooms[id]){try{await SET('rooms/'+id,{type:'dm',members:[S.me,uid].filter((x,i,a)=>a.indexOf(x)===i),admins:[],t:Date.now(),read:{}})}catch(e){return}}
  const w=()=>{if(S.rooms[id]){closeAll();q='';$('#q').value='';openChat(id)}else setTimeout(w,80)};w();
}

/* сообщения: подписка и расшифровка */
const RAW={},SEQ={};
function ensureMsgs(rid){
  if(subs['m'+rid])return;let first=true;
  const t=setTimeout(()=>{if(!S.loaded[rid]){S.loaded[rid]=true;schedule()}},10000);
  subs['m'+rid]=db.collection('rooms/'+rid+'/msgs').orderBy('t','desc').limit(150).onSnapshot(sn=>{
    clearTimeout(t);RAW[rid]=sn.docs.map(d=>({...d.data(),id:d.id})).reverse();processRoom(rid,first);first=false;
  },()=>{S.loaded[rid]=true;schedule()});
}
async function processRoom(rid,first){
  const sq=SEQ[rid]=(SEQ[rid]||0)+1;const r=roomOf(rid);if(!r)return;
  const prev=new Set(mList(rid).map(m=>m.id));
  const out=[];for(const raw of RAW[rid]||[])out.push(await openMsg(r,raw));
  if(SEQ[rid]!==sq)return;
  out.forEach(m=>{if(!first&&!prev.has(m.id)){m._n=1;notify(rid,m)}});
  S.msgs[rid]=out;S.loaded[rid]=true;if(rid===cur)markRead();schedule();
}
function notify(rid,m){
  if(m.from===S.me||m.svc)return;
  const r=roomOf(rid);if(!r||opt.muted[rid])return;
  if(rid===cur&&!document.hidden)return;
  const showText=pv('set',{}).prev!==false;
  if(m.gift&&S.gifts[m.gift]&&S.gifts[m.gift].to===S.me){toast(`${ic('gift')} ${esc(uname(m.from))} отправил(а) вам подарок`);return}
  toast(`<b>${esc(rTitle(r))}</b>&nbsp;${showText?esc((r.type==='group'?uname(m.from)+': ':'')+snip(m)).slice(0,60):'Новое сообщение'}`);
}
function markRead(){
  const r=roomOf(cur);if(!r||!isMember(r)||document.hidden||!S.canWrite||!unlocked)return;
  if(pv('set',{}).read===false)return;
  const ms=mList(cur).filter(m=>m.from!==S.me);const t=ms.length?ms[ms.length-1].t:0;
  const rd=(r.read||{})[S.me]||0;if(t<=rd||markRead.p===cur+t)return;markRead.p=cur+t;
  U('rooms/'+cur,{read:{[S.me]:t}}).catch(()=>{});
}
async function send(content){
  const r=roomOf(cur);if(!r||!S.canWrite)return;
  if(editId&&content.text!=null){const id=editId,m=mList(cur).find(x=>x.id===id);clearReply();if(!m)return;
    const pl={...payloadOf(m),text:content.text};
    try{const body=encRoom(r)?await sealFor(r,pl):pl;await U(`rooms/${cur}/msgs/${id}`,{...body,ed:true})}catch(e){}return}
  const m={...content};if(replyTo){m.re=replyTo;clearReply()}if(pendingFx&&!m.poll){m.fx=pendingFx;setFx(null)}
  if(cur)queueDraftSave(cur,'');setTyping(null);
  try{await sendTo(cur,m)}catch(e){return}scrollBottom(true);
}
const PKEYS=['text','img','file','poll','re','fwd','fx','gift','give','stars','svc','story'];
const payloadOf=m=>Object.fromEntries(PKEYS.filter(k=>m[k]!=null).map(k=>[k,m[k]]));
/* в анонимном опросе голос записывается под случайным номером: кто как голосовал, не узнает никто */
function voteKey(m,make){if(!m.poll||!m.poll.anon)return S.me;const av=pv('av',{});if(!av[m.id]&&make){av[m.id]='a'+b64(rnd(9)).replace(/[^a-z0-9]/gi,'');privSet('av',av)}return av[m.id]||'-'}
const svcMsg=(rid,text)=>sendTo(rid,{svc:text}).catch(()=>{});
function react(id,e){
  const m=mList(cur).find(x=>x.id===id);if(!m||!S.canWrite)return;
  const mine=Object.entries(m.rx||{}).filter(([,a])=>a.includes(S.me)).map(([k])=>k);
  const nx=mine.includes(e)?mine.filter(x=>x!==e):[...mine,e];
  if(m._plain){const a=[...((m.rx||{})[e]||[])],i=a.indexOf(S.me);i>-1?a.splice(i,1):a.push(S.me);U(`rooms/${cur}/msgs/${id}`,{rx:{[e]:a}}).catch(()=>{})}
  else setMine(cur,m,'rxE',nx,'rx').catch(()=>{});
  if(!mine.includes(e))addRecent(e);
}
function vote(mid,v){
  const m=mList(cur).find(x=>x.id===mid);if(!m||!m.poll||!S.canWrite)return;const r=roomOf(cur);if(!isMember(r))return toast('Подпишитесь, чтобы голосовать');
  const vk=voteKey(m,true);let my=[...((m.votes||{})[vk]||[])];
  if(v==='x')my=[];else{const i=+v;if(m.poll.multi)my=my.includes(i)?my.filter(x=>x!==i):[...my,i];else{if(my.length)return;my=[i]}}
  if(m._plain)U(`rooms/${cur}/msgs/${mid}`,{votes:{[vk]:my}}).catch(()=>{});else setMine(cur,m,'votesE',my,'vote',vk).catch(()=>{});
}
function openForward(m){
  const sh=openModal('nw');
  sh._render=()=>{const rs=Object.values(S.rooms).filter(r=>isMember(r)&&can(r,'send')&&(r.type!=='channel'||isAdmin(r))).sort((a,b)=>lastT(b)-lastT(a));
    sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Переслать в…</b></div><div class="fwp">${ic('fwd')}<span>${esc(snip(m)).slice(0,80)}</span></div><div class="ul">${rs.map(r=>`<button class="urow rp" data-to="${esc(r.id)}">${av(rAv(r),42)}<span><b>${esc(rTitle(r))}</b><small>${esc(status(r).t)}</small></span></button>`).join('')}</div>`};
  sh._render();
  sh.onclick=e=>{const t=e.target.closest('[data-to]');if(t){const d={fwd:m.fwd||uname(m.from)};['text','img','file'].forEach(k=>{if(m[k]!=null)d[k]=m[k]});if(m.poll)d.poll=m.poll;
      sendTo(t.dataset.to,d).then(()=>{closeModal();toast('Сообщение переслано')}).catch(()=>{})}
    if(e.target.closest('[data-a="x"]'))closeModal()};
}

/* звёзды: суммы зашифрованы для получателя */
async function sealAmount(uid,amount,info){const u=S.users[uid];if(!u||!u.pub)throw new Error('nopub');const k=await pairKey(uid,SEC.cur,u.kid,info);return{ks:SEC.cur,kr:u.kid,e:await encJ(k,{amount},info)}}
async function openAmount(x,info){if(x.e){const k=await pairKey(x.by||x.from,x.kr,x.ks,info);return(await decJ(k,x.e,info)).amount}return +x.amount||0}
let claiming=false;
async function claimStars(){
  if(claiming||!unlocked||!PRIV)return;
  const got=new Set(PRIV.got||[]),next=[...S.grants,...S.transfers].find(x=>!got.has(x.id));if(!next)return;claiming=true;
  try{let amt=0;try{amt=Math.max(0,Math.min(1e7,Math.round(await openAmount(next,next.kind==='grant'?'grant':'tr'))))}catch(e){amt=0}
    const nv=(PRIV.stars||0)+amt,ng=[...got,next.id];
    await U(privPath(),{stars:nv,got:ng});PRIV.stars=nv;PRIV.got=ng;document.querySelectorAll('[data-stars]').forEach(el=>animNum(el,nv-amt,nv));
    if(amt)toast(`${star()} +${fmt(amt)} ${plural(amt,['звезда','звезды','звёзд'])} ${next.kind==='grant'?'от администратора':'от '+esc(uname(next.from))}`);
  }catch(e){}finally{claiming=false;setTimeout(claimStars,60)}
}
function claimSales(){
  if(!unlocked)return;
  Object.values(S.gifts).forEach(g=>{
    if(g.seller===S.me&&g.claimed===false&&!claimSales.d[g.id]){claimSales.d[g.id]=1;
      setStars(myStars()+(g.soldFor||0)).then(()=>U('gifts/'+g.id,{claimed:true})).then(()=>toast(`${star()} Ваш подарок купили за ${fmt(g.soldFor)} звёзд`)).catch(()=>{});
      if(meU().wear===g.id)U('users/'+S.me,{wear:null}).catch(()=>{})}
  });
}
claimSales.d={};

/* подарки: подпись видят только отправитель и получатель */
const GMSG=new Map();
async function decGiftMsgs(){
  for(const g of Object.values(S.gifts)){
    if(!g.e||GMSG.has(g.id+g.e.iv))continue;const meS=g.by===S.me,meR=g.to===S.me&&g.rto===S.me;
    if(!meS&&!(g.rto===S.me))continue;
    try{const k=await pairKey(meS?g.rto:g.by,meS?g.ks:g.kr,meS?g.kr:g.ks,'gift');GMSG.set(g.id+g.e.iv,await decJ(k,g.e,'gift'));schedule()}catch(e){GMSG.set(g.id+g.e.iv,null)}
  }
}
const gMsg=g=>g&&g.e?GMSG.get(g.id+g.e.iv)||null:(g&&g.msg?{msg:g.msg}:null);
async function sendGift(uid,k,msg,anon){
  const f=GF(k);if(myStars()<f.p)return;
  try{
    await setStars(myStars()-f.p);
    if(f.lim){const left=S.stock[k]??f.left;await W(db.doc('meta/stock').set({...S.stock,[k]:Math.max(0,left-1)}))}
    const gid='g'+nid(),d={k,from:anon?'anon':S.me,to:uid,t:Date.now(),anon:!!anon,shown:true};
    if(msg||anon){const u=S.users[uid];if(u&&u.pub){const kk=await pairKey(uid,SEC.cur,u.kid,'gift');Object.assign(d,{by:S.me,rto:uid,ks:SEC.cur,kr:u.kid,e:await encJ(kk,{msg,from:S.me},'gift')})}}
    await SET('gifts/'+gid,d);
    const id=uid===S.me?'saved-'+S.me:'dm-'+[S.me,uid].sort().join('-');
    if(!S.rooms[id])await SET('rooms/'+id,uid===S.me?{type:'saved',members:[S.me],admins:[S.me],t:Date.now(),read:{}}:{type:'dm',members:[S.me,uid],admins:[],t:Date.now(),read:{}});
    const w=async()=>{if(!S.rooms[id])return setTimeout(w,80);await sendTo(id,{gift:gid});if(cur!==id)openChat(id);setTimeout(()=>{const el=[...msgs.querySelectorAll('.gm .gtop')].pop();if(el)burstAt(el,[f.c,'#ffd36b','#fff',getComputedStyle(root).getPropertyValue('--acc').trim()])},500)};w();
  }catch(e){}
}
async function giveGift(gid,uid){
  const id='dm-'+[S.me,uid].sort().join('-');
  await U('gifts/'+gid,{to:uid,from:S.me,t:Date.now(),sale:null,shown:true,anon:false,msg:null,e:null,by:null,rto:null});
  if(meU().wear===gid)await U('users/'+S.me,{wear:null}).catch(()=>{});
  if(!S.rooms[id])await SET('rooms/'+id,{type:'dm',members:[S.me,uid],admins:[],t:Date.now(),read:{}});
  const w=async()=>{if(!S.rooms[id])return setTimeout(w,80);await sendTo(id,{gift:gid,give:true});toast(`${ic('gift')} Подарок передан: ${esc(uname(uid))}`);openChat(id)};w();
}

/* группы: ключи при входе и выходе */
async function createRoom(kind,title,about,members,pub){
  const id=(kind==='group'?'g':'c')+nid(),enc=!(kind==='channel'&&pub);
  const d={type:kind,members,admins:[S.me],owner:S.me,g:hash(title)%8,t:Date.now(),read:{},pub:kind==='channel'&&!!pub};
  if(enc){const raw=rnd(32);d.enc=true;d.kv=1;d.k={1:await newRoomKeyWraps(id,members,raw,1)};const k=await CS.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);KC.set('rk|'+id+'|1',Promise.resolve(k));d.info={kv:1,...await encJ(k,{title,about,photo:null},'info')};RINFO[id]={title,about,photo:null}}
  else Object.assign(d,{title,about});
  await SET('rooms/'+id,d);return id;
}
async function addMembers(r,add){
  await U('rooms/'+r.id,{members:[...new Set([...(r.members||[]),...add])]});
  const r2={...r,members:[...new Set([...(r.members||[]),...add])]};await wrapForNew(r2,add).catch(()=>{});
}
async function removeMember(r,who,ban){
  const members=(r.members||[]).filter(x=>x!==who);const d={members,admins:(r.admins||[]).filter(x=>x!==who)};if(ban)d.banned=[...new Set([...(r.banned||[]),who])];
  await U('rooms/'+r.id,d);if(r.enc)await rotateKey({...r,members},members).catch(()=>{});
}
function leave(r){
  const m=(r.members||[]).filter(x=>x!==S.me);
  svcMsg(r.id,`${uname(S.me)} ${r.type==='channel'?'отписался(-ась)':'покинул(а) группу'}`).finally(async()=>{
    try{if(r.enc&&m.length)await rotateKey({...r,members:m},m);await U('rooms/'+r.id,{members:m});toggleInfo(false);cur=null;renderChat();renderList()}catch(e){}});
}
function join(r){
  if((r.banned||[]).includes(S.me))return toast('Вы заблокированы в этом канале');
  U('rooms/'+r.id,{members:[...new Set([...(r.members||[]),S.me])]}).then(()=>toast('Вы подписались на канал')).catch(()=>{});
}
/* обслуживание: выдать ключи тем, у кого их нет; включить шифрование в старых группах */
let mT=0;
function maint(){clearTimeout(mT);mT=setTimeout(async()=>{
  if(!unlocked)return;
  for(const r of Object.values(S.rooms)){
    if(r.type!=='group'&&r.type!=='channel')continue;if(r.pub)continue;
    const adm=r.owner===S.me||(r.admins||[]).includes(S.me);
    if(!r.enc&&adm&&!maint.up[r.id]){maint.up[r.id]=1;try{const raw=rnd(32),members=r.members||[];const k=await CS.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);KC.set('rk|'+r.id+'|1',Promise.resolve(k));
      await U('rooms/'+r.id,{enc:true,kv:1,k:{1:await newRoomKeyWraps(r.id,members,raw,1)},info:{kv:1,...await encJ(k,{title:r.title||'',about:r.about||'',photo:r.photo||null},'info')},title:null,about:null,photo:null})}catch(e){}continue}
    if(r.enc&&r.k&&r.k[r.kv]&&r.k[r.kv][S.me]){const miss=(r.members||[]).filter(u=>!r.k[r.kv][u]&&S.users[u]&&S.users[u].pub);if(miss.length&&!maint.w[r.id+miss.join()]){maint.w[r.id+miss.join()]=1;wrapForNew(r,miss).catch(()=>{})}}
  }
  storyMaint();
},1500)}
maint.up={};maint.w={};

/* ================= истории (зашифрованы, видят только выбранные) ================= */
const DAY=864e5;
const SBG=['linear-gradient(160deg,#7f5ff0,#e46b9c)','linear-gradient(160deg,#2aa6e8,#2ad37a)','linear-gradient(160deg,#ff9a62,#e0213f)','linear-gradient(160deg,#1d2b3a,#4b3470)','linear-gradient(160deg,#ffd36b,#ff6b9a)','linear-gradient(160deg,#0f9b8e,#1d4f9e)'];
const AUD={all:'Все',contacts:'Мои контакты',close:'Близкие друзья',sel:'Выбранные люди'};
S.stories=[];S.rawSt=[];const STC=new Map();
const contacts=()=>[...new Set(Object.values(S.rooms).filter(r=>r.type==='dm').map(other).filter(x=>x&&x!==S.me))];
function audList(a){
  let l=a.mode==='all'?Object.keys(S.users):a.mode==='contacts'?contacts():a.mode==='close'?(pv('close',[])||[]):(a.list||[]);
  const ex=new Set(a.ex||[]);return [...new Set(l)].filter(u=>u!==S.me&&!ex.has(u)&&S.users[u]&&S.users[u].pub);
}
async function storyRawKey(x){const w=x.keys&&x.keys[S.me];if(!w)return null;const k=await pairKey(w.by,w.rk,w.bk,'story:'+x.id);return aesDec(k,w.w,'sk')}
async function wrapStory(sid,raw,uids){const o={};for(const u of uids){const p=S.users[u];if(!p||!p.pub)continue;const k=await shared(SEC.cur,p.pub,'story:'+sid);o[u]={by:S.me,bk:SEC.cur,rk:p.kid,w:await aesEnc(k,raw,'sk')}}return o}
async function decStories(){
  if(!unlocked)return;const now=Date.now(),out=[];
  for(const x of S.rawSt||[]){
    if((x.exp||x.t+DAY)<now)continue;if(x.as){const r=roomOf(x.as);if(!r||!isMember(r))continue}
    if(!x.keys||!x.keys[S.me])continue;
    const ck=x.id+'|'+x.c.iv;let pl=STC.get(ck);
    if(!pl){try{const raw=await storyRawKey(x);const k=await CS.importKey('raw',raw,'AES-GCM',false,['decrypt']);pl=await decJ(k,x.c,'story')}catch(e){pl=null}STC.set(ck,pl)}
    if(pl)out.push({...pl,id:x.id,by:x.by,as:x.as||null,t:x.t,exp:x.exp,_raw:x});
  }
  S.stories=out;schedule();
}
function storyGroups(){
  const g={};
  (S.stories||[]).forEach(x=>{const key=x.as||x.by;(g[key]=g[key]||{key,ch:!!x.as,items:[]}).items.push(x)});
  const L=Object.values(g);L.forEach(o=>{o.items.sort((a,b)=>a.t-b.t);o.last=o.items[o.items.length-1].t;o.unseen=o.items.some(x=>x.by!==S.me&&!(opt.seenSt||{})[x.id])});
  return L;
}
const stName=o=>o.ch?rTitle(roomOf(o.key)):o.key===S.me?'Моя история':uname(o.key);
const stAv=o=>o.ch?rAv(roomOf(o.key)):uAv(o.key);
const userHasStory=uid=>storyGroups().find(o=>!o.ch&&o.key===uid);
function renderStories(){
  const el=$('#stories');if(!el)return;
  if(q||!S.me||!unlocked){setH(el,'');return}
  const L=storyGroups(),mine=L.find(o=>!o.ch&&o.key===S.me),rest=L.filter(o=>o!==mine).sort((a,b)=>(b.unseen-a.unseen)||(b.last-a.last));
  const ring=(o,inner)=>`<span class="ring ${o?(o.unseen?'on':'seen'):'none'}">${inner}</span>`;
  setH(el,`<div class="sts"><div class="so me"><button class="sti" data-st="${mine?'me':'add'}" aria-label="Моя история">${ring(mine&&{unseen:false},av(uAv(S.me),58))}</button><button class="sadd" data-st="add" aria-label="Добавить историю">${ic('plus')}</button><span class="stn">Моя история</span></div>${rest.map(o=>`<div class="so"><button class="sti" data-st="${esc(o.key)}" aria-label="${esc(stName(o))}">${ring(o,av(stAv(o),58))}</button><span class="stn">${esc(stName(o))}</span></div>`).join('')}</div>`);
}
/* настройка аудитории истории — «плашка» о личной информации */
function audText(a,as){if(as)return 'Подписчики канала';const n=audList(a).length;return `${AUD[a.mode]}${a.ex&&a.ex.length?' · кроме '+a.ex.length:''} · ${n} ${plural(n,['человек','человека','человек'])}`}
function openAudience(a0,onSave){
  const sh=openModal('nw aud');let a={mode:'contacts',list:[],ex:[],hours:24,rep:true,...a0},tab='mode',qq='';
  sh._render=()=>{
    const people=Object.entries(S.users).filter(([id,u])=>id!==S.me&&(!qq||(u.name||'').toLowerCase().includes(qq)||(u.user||'').includes(qq)));
    const pick=(set,key)=>`<div class="grp"><input class="fld" id="aQ" placeholder="Поиск" value="${esc(qq)}"></div><div class="ul">${people.map(([id,u])=>`<button class="urow rp" data-${key}="${esc(id)}">${av(uAv(id),40)}<span><b>${esc(u.name||'Пользователь')}</b><small>${u.pub?'@'+esc(u.user||''):'ещё не включил шифрование'}</small></span><i class="ck ${set.includes(id)?'on':''}">${ic('check')}</i></button>`).join('')||'<p class="empty">Никого нет</p>'}</div>`;
    if(tab==='mode')sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Кто увидит историю</b></div>
<div class="plq">${ic('shield')}<div><b>Это ваша личная информация</b><small>История шифруется, и ключ получают только выбранные люди. Даже сервер не может её посмотреть.</small></div></div>
<div class="grp">${Object.entries(AUD).map(([k,l])=>`<button class="irow tg rp" data-m="${k}">${ic(k==='all'?'users':k==='contacts'?'chat':k==='close'?'star2':'user')}<div>${l}<small>${k==='all'?'Все пользователи мессенджера':k==='contacts'?'Те, с кем у вас есть переписка':k==='close'?(pv('close',[])||[]).length+' в списке · изменить':(a.list||[]).length+' выбрано · изменить'}</small></div><i class="ck ${a.mode===k?'on':''}">${ic('check')}</i></button>`).join('')}</div>
<div class="grp"><button class="irow tg rp" data-a="ex">${ic('eyeoff')}<div>Скрыть от…<small>${(a.ex||[]).length?a.ex.length+' '+plural(a.ex.length,['человек','человека','человек']):'никого'}</small></div></button></div>
<div class="lab">Сколько показывать</div><div class="chips">${[6,12,24,48].map(h=>`<button data-h="${h}" class="${a.hours===h?'on':''}">${h} ч</button>`).join('')}</div>
<div class="grp">${tgl('reply','Разрешить ответы','rep',a.rep!==false)}</div>
<p class="hint" style="padding:0 22px">Сейчас увидят: <b>${audList(a).length}</b> ${plural(audList(a).length,['человек','человека','человек'])}. Люди без шифрования не увидят историю, пока не войдут в новую версию.</p>
<div class="btns"><button class="pbtn" data-a="ok">Готово</button></div>`;
    else if(tab==='sel'||tab==='close'||tab==='ex'){const set=tab==='sel'?a.list:tab==='ex'?a.ex:(pv('close',[])||[]);
      sh.html=`<div class="mh"><button class="ib rp" data-a="bk" aria-label="Назад">${ic('back')}</button><b>${tab==='sel'?'Выбранные люди':tab==='ex'?'Скрыть от':'Близкие друзья'}</b></div>${pick(set,tab)}<div class="btns"><button class="pbtn" data-a="bk">Готово</button></div>`}
  };
  sh._render();
  sh.oninput=e=>{if(e.target.id==='aQ'){qq=e.target.value.trim().toLowerCase();sh._render();const i=sh.querySelector('#aQ');i.focus();i.setSelectionRange(i.value.length,i.value.length)}};
  sh.onclick=e=>{
    const m=e.target.closest('[data-m]');if(m){a.mode=m.dataset.m;if(a.mode==='sel'||a.mode==='close'){tab=a.mode;qq=''}sh._render();return}
    const h=e.target.closest('[data-h]');if(h){a.hours=+h.dataset.h;sh._render();return}
    const k=e.target.closest('[data-k]');if(k){a.rep=a.rep===false;k.querySelector('.sw').classList.toggle('on',a.rep!==false);return}
    for(const key of ['sel','ex','close']){const b=e.target.closest(`[data-${key}]`);if(b){const id=b.dataset[key];
      if(key==='close'){const s2=new Set(pv('close',[]));s2.has(id)?s2.delete(id):s2.add(id);privSet('close',[...s2])}
      else{const arr=key==='sel'?a.list:a.ex;const i=arr.indexOf(id);i>-1?arr.splice(i,1):arr.push(id)}
      b.querySelector('.ck').classList.toggle('on');return}}
    const ac=e.target.closest('[data-a]')?.dataset.a;
    if(ac==='x')closeModal();if(ac==='bk'){tab='mode';qq='';sh._render()}if(ac==='ex'){tab='ex';qq='';sh._render()}
    if(ac==='ok'){privSet('aud',{mode:a.mode,list:a.list,ex:a.ex,hours:a.hours,rep:a.rep});onSave(a);closeModal()}
  };
}
let stCb=null,SV=null;
function openStoryAdd(){
  if(!S.canWrite)return toast('Нет прав на запись');
  const sh=openModal('nw stc');let mode='photo',img=null,vfile=null,vurl=null,text='',bg=0,cap='',as='',aud={mode:'contacts',list:[],ex:[],hours:24,rep:true,...pv('aud',{})};
  const chs=Object.values(S.rooms).filter(r=>r.type==='channel'&&isAdmin(r));
  sh._render=()=>{sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Новая история</b></div>
<div class="seg"><button data-md="photo" class="${mode==='photo'?'on':''}">${ic('image')}Фото</button><button data-md="video" class="${mode==='video'?'on':''}">${ic('video')}Видео</button><button data-md="text" class="${mode==='text'?'on':''}">${ic('pen')}Текст</button></div>
<div class="stpv" style="${mode==='text'?'background:'+SBG[bg]:''}">${mode==='video'?(vurl?`<video src="${esc(vurl)}" autoplay muted loop playsinline></video>${cap?`<span class="stcap">${esc(cap)}</span>`:''}`:`<button class="stpick" data-a="vpick">${ic('video')}<b>Выбрать видео</b><small>До ${S.mode==='srv'?'20 МБ':'1,5 МБ'} и 60 секунд · шифруется</small></button>`):mode==='photo'?(img?`<img src="${esc(img)}" alt="">${cap?`<span class="stcap">${esc(cap)}</span>`:''}`:`<button class="stpick" data-a="pick">${ic('upload')}<b>Выбрать фото</b><small>Из галереи или с компьютера</small></button>`):`<span class="sttx">${esc(text)||'Ваш текст'}</span>`}</div>
${mode==='video'?(vurl?`<div class="grp"><input class="fld" id="sCap" maxlength="120" placeholder="Подпись (необязательно)" value="${esc(cap)}"></div><div class="btns"><button class="sbtn rp" data-a="vpick">${ic('video')}Другое видео</button></div>`:''):mode==='photo'?(img?`<div class="grp"><input class="fld" id="sCap" maxlength="120" placeholder="Подпись (необязательно)" value="${esc(cap)}"></div><div class="btns"><button class="sbtn rp" data-a="pick">${ic('image')}Другое фото</button></div>`:''):`<div class="grp"><textarea class="fld" id="sTx" rows="3" maxlength="200" placeholder="Что у вас нового?">${esc(text)}</textarea></div><div class="bsel">${SBG.map((b,i)=>`<button data-bg="${i}" class="${i===bg?'on':''}" style="background:${b}" aria-label="Фон ${i+1}"></button>`).join('')}</div>`}
${chs.length?`<div class="lab">От имени</div><div class="chips">${[['','Вы'],...chs.map(r=>[r.id,rTitle(r)])].map(([id,n])=>`<button data-as="${esc(id)}" class="${as===id?'on':''}">${esc(n)}</button>`).join('')}</div>`:''}
<button class="plq rp" data-a="aud">${ic('shield')}<div><b>Это ваша личная информация</b><small>Увидят: ${esc(audText(aud,as))} · на ${aud.hours} ч</small></div><span class="lnk">Настроить</span></button>
<div class="btns"><button class="pbtn" data-a="post">Опубликовать</button></div>`};
  sh._render();
  sh.oninput=e=>{if(e.target.id==='sTx'){text=e.target.value;const t=sh.querySelector('.sttx');if(t)t.textContent=text||'Ваш текст'}if(e.target.id==='sCap'){cap=e.target.value;sh._h=null}};
  sh.onclick=async e=>{const m=e.target.closest('[data-md]');if(m){mode=m.dataset.md;sh._render();return}
    const b=e.target.closest('[data-bg]');if(b){bg=+b.dataset.bg;sh._render();return}
    const a2=e.target.closest('[data-as]');if(a2){as=a2.dataset.as;sh._render();return}
    const a=e.target.closest('[data-a]')?.dataset.a;if(a==='x')closeModal();
    if(a==='aud'){if(as)return toast('Историю канала видят его подписчики');openAudience(aud,v=>{aud=v;sh._render()})}
    if(a==='pick'){stCb=src=>{img=src;sh._render()};$('#fSt').click()}
    if(a==='vpick')pickVideo(S.mode==='srv'?20:1.5,60,f=>{if(vurl)URL.revokeObjectURL(vurl);vfile=f;vurl=URL.createObjectURL(f);sh._render()});
    if(a==='post'){if(mode==='photo'&&!img)return toast('Выберите фото');if(mode==='video'&&!vfile)return toast('Выберите видео');if(mode==='text'&&!text.trim())return toast('Напишите текст');sh._busy=1;
      if(mode==='video')toast('Шифруем и загружаем видео…');
      try{await postStory({img:mode==='photo'?img:null,cap:mode!=='text'?cap.trim():'',text:mode==='text'?text.trim():'',bg,aud:as?null:aud,rep:aud.rep!==false},as,mode==='video'?vfile:null);if(vurl)URL.revokeObjectURL(vurl);closeModal();toast(`${ic('shield')} История опубликована и зашифрована`)}catch(x){sh._busy=0;toast('Не удалось опубликовать: '+(x.message||''))}}};
}
async function postStory(pl,as,vfile){
  const sid='st'+nid(),raw=rnd(32),k=await CS.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);
  if(vfile)pl.vid=await sealStoryVideo(k,vfile);
  const viewers=as?(roomOf(as).members||[]).filter(u=>u!==S.me&&S.users[u]&&S.users[u].pub):audList(pl.aud);
  const keys=await wrapStory(sid,raw,[S.me,...viewers]);
  const hours=pl.aud?pl.aud.hours||24:24,t=Date.now();
  await SET('stories/'+sid,{by:S.me,as:as||null,t,exp:t+hours*3600000,keys,c:await encJ(k,pl,'story')});
}
async function storyMaint(){
  if(!unlocked)return;
  for(const x of S.stories.filter(s=>s.by===S.me&&!s.as&&s.aud)){
    const want=new Set(audList(x.aud)),have=new Set(Object.keys(x._raw.keys||{}).filter(u=>u!==S.me&&x._raw.keys[u]));
    const add=[...want].filter(u=>!have.has(u)),del=[...have].filter(u=>!want.has(u));
    if(!add.length&&!del.length)continue;const sig=x.id+add.join()+del.join();if(storyMaint.d[sig])continue;storyMaint.d[sig]=1;
    try{const raw=await storyRawKey(x._raw);const patch=await wrapStory(x.id,raw,add);del.forEach(u=>patch[u]=null);await U('stories/'+x.id,{keys:patch})}catch(e){}
  }
}
storyMaint.d={};
function cleanStories(){
  if(!unlocked)return;const now=Date.now();(S.rawSt||[]).forEach(x=>{if(x.by===S.me&&(x.exp||x.t+DAY)<now&&!cleanStories.d[x.id]){cleanStories.d[x.id]=1;W(db.doc('stories/'+x.id).delete()).catch(()=>{});
    db.collection('sv').where('sid','==',x.id).get().then(s=>s.docs.forEach(d=>W(db.doc('sv/'+d.id).delete()).catch(()=>{}))).catch(()=>{})}});
}
cleanStories.d={};
/* просмотры и лайки — шифрованная «записка» автору: кто смотрел, видит только он */
async function markView(x,like){
  if(x.by===S.me||!S.canWrite)return;const a=S.users[x.by];if(!a||!a.pub)return;
  opt.svId=opt.svId||{};let id=opt.svId[x.id];if(!id){id='v'+nid();opt.svId[x.id]=id;saveOpt()}
  const eph=await CS.generateKey(ECP,true,['deriveBits']);const epub=await CS.exportKey('jwk',eph.publicKey);
  const bits=await CS.deriveBits({name:'ECDH',public:await impPub(a.pub)},eph.privateKey,256);const hk=await CS.importKey('raw',bits,'HKDF',false,['deriveKey']);
  const k=await CS.deriveKey({name:'HKDF',hash:'SHA-256',salt:te.encode('luna-e2e-v1'),info:te.encode('sv')},hk,{name:'AES-GCM',length:256},false,['encrypt']);
  await SET('sv/'+id,{sid:x.id,rk:a.kid,epk:{kty:epub.kty,crv:epub.crv,x:epub.x,y:epub.y},e:await encJ(k,{uid:S.me,t:Date.now(),like:!!like},'sv')});
}
async function loadViews(x){
  const s=await db.collection('sv').where('sid','==',x.id).get();const out=[];
  for(const d of s.docs){const v=d.data();try{const pr=SEC.privs[v.rk];if(!pr)continue;const bits=await CS.deriveBits({name:'ECDH',public:await impPub(v.epk)},await impPriv(pr),256);const hk=await CS.importKey('raw',bits,'HKDF',false,['deriveKey']);
    const k=await CS.deriveKey({name:'HKDF',hash:'SHA-256',salt:te.encode('luna-e2e-v1'),info:te.encode('sv')},hk,{name:'AES-GCM',length:256},false,['decrypt']);out.push(await decJ(k,v.e,'sv'))}catch(e){}}
  const m=new Map();out.forEach(v=>{if(!m.has(v.uid)||m.get(v.uid).t<v.t)m.set(v.uid,v)});return [...m.values()].sort((a,b)=>b.t-a.t);
}
function openStories(key){
  const L=storyGroups(),seq=[...L.filter(o=>!o.ch&&o.key===S.me),...L.filter(o=>!(!o.ch&&o.key===S.me)).sort((a,b)=>(b.unseen-a.unseen)||(b.last-a.last))];
  let gi=seq.findIndex(o=>o.key===key);if(gi<0)return;
  let ii=Math.max(0,seq[gi].items.findIndex(x=>x.by!==S.me&&!(opt.seenSt||{})[x.id]));if(seq[gi].key===S.me)ii=0;
  closeSV();const w=document.createElement('div');w.className='sv';document.body.append(w);
  let t0=0,el=0,paused=false,raf=0;const DUR=6000;
  SV={w,close:()=>{cancelAnimationFrame(raf);w.classList.add('out');setTimeout(()=>w.remove(),220);SV=null;schedule()}};
  const cur2=()=>seq[gi].items[ii];
  function show(){
    const o=seq[gi],x=cur2();if(!x)return SV.close();
    const mine=x.by===S.me,ago=Math.max(1,Math.round((Date.now()-x.t)/6e4)),liked=(opt.stLike||{})[x.id];
    w.innerHTML=`<div class="svb">${x.img?`<img src="${esc(x.img)}" alt="">`:''}</div><div class="svbox">
<div class="svm" style="${x.img||x.vid?'':'background:'+SBG[x.bg||0]}">${x.vid?`<video playsinline preload="auto"></video><i class="svload"></i>`:x.img?`<img src="${esc(x.img)}" alt="">`:`<span class="sttx">${esc(x.text)}</span>`}${x.cap?`<span class="stcap">${esc(x.cap)}</span>`:''}</div>
<div class="svt"><div class="svp">${o.items.map((_,i)=>`<i><b style="width:${i<ii?100:0}%"></b></i>`).join('')}</div>
<div class="svh">${av(stAv(o),36)}<span><b>${esc(o.ch?stName(o):x.by===S.me?'Вы':uname(x.by))}</b><small>${ago<60?ago+' мин назад':Math.round(ago/60)+' ч назад'} · ${ic('shield','tiny')} зашифровано</small></span>${mine?`<button class="ib" data-a="saud" aria-label="Кто видит">${ic('eye')}</button><button class="ib" data-a="sdel" aria-label="Удалить историю">${ic('trash')}</button>`:''}<button class="ib" data-a="sx" aria-label="Закрыть">${ic('close')}</button></div></div>
<button class="svl" data-a="prev" aria-label="Назад"></button><button class="svr" data-a="next" aria-label="Дальше"></button>
<div class="svf">${mine?`<button class="svv" data-a="views">${ic('eye')} Просмотры</button>${x.aud?`<button class="svv" data-a="saud">${ic('shield')} ${esc(audText(x.aud))}</button>`:''}`:`${o.ch||x.rep===false?'':`<input class="svi" id="svI" maxlength="300" placeholder="Ответить ${esc(uname(x.by))}…">`}<button class="svh2 ${liked?'on':''}" data-a="like" aria-label="Нравится">❤️</button>`}</div></div>`;
    t0=performance.now();el=0;paused=false;
    if(!mine&&!(opt.seenSt||{})[x.id]){opt.seenSt=opt.seenSt||{};opt.seenSt[x.id]=1;saveOpt();markView(x,false).catch(()=>{})}
    if(x.vid){const v=w.querySelector('.svm video');openStoryVideo(x).then(u=>{if(!u||cur2()!==x)return;v.src=u;v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})});w.querySelector('.svload')?.remove()}).catch(()=>{const l=w.querySelector('.svload');if(l)l.outerHTML='<span class="sttx">Видео недоступно</span>'})}
    tick();
  }
  function tick(){cancelAnimationFrame(raf);raf=requestAnimationFrame(t=>{if(!SV)return;
    const v=w.querySelector('.svm video');if(v){if(paused&&!v.paused)v.pause();if(!paused&&v.paused&&v.currentSrc&&!v.ended&&!document.querySelector('.mw'))v.play().catch(()=>{});const b=w.querySelectorAll('.svp i b')[ii];if(b&&v.duration)b.style.width=Math.min(100,v.currentTime/v.duration*100)+'%';if(v.ended)next();else tick();return}
    if(!paused)el=t-t0;else t0=t-el;const b=w.querySelectorAll('.svp i b')[ii];if(b)b.style.width=Math.min(100,el/DUR*100)+'%';if(el>=DUR)next();else tick()})}
  function next(){if(ii<seq[gi].items.length-1)ii++;else if(gi<seq.length-1){gi++;ii=0;w.classList.remove('sl');void w.offsetWidth;w.classList.add('sl')}else return SV.close();show()}
  function prev(){if(ii>0)ii--;else if(gi>0){gi--;ii=0}else{el=0;t0=performance.now();return}show()}
  w.addEventListener('click',async e=>{const a=e.target.closest('[data-a]')?.dataset.a,x=cur2();if(!x)return;
    if(a==='sx')SV.close();else if(a==='next')next();else if(a==='prev')prev();
    else if(a==='like'){opt.stLike=opt.stLike||{};const v=!opt.stLike[x.id];opt.stLike[x.id]=v;saveOpt();markView(x,v).catch(()=>{});if(v)emojiBurst(e.target.closest('button'),'❤️');e.target.closest('button').classList.toggle('on',v)}
    else if(a==='sdel'){W(db.doc('stories/'+x.id).delete()).then(()=>{toast('История удалена');SV.close()}).catch(()=>{})}
    else if(a==='saud'){paused=true;openAudience(x.aud||{mode:'contacts'},async v=>{try{const raw=await storyRawKey(x._raw);const want=audList(v),have=Object.keys(x._raw.keys||{}).filter(u=>u!==S.me&&x._raw.keys[u]);const patch=await wrapStory(x.id,raw,want.filter(u=>!have.includes(u)));have.filter(u=>!want.includes(u)).forEach(u=>patch[u]=null);
        const k=await CS.importKey('raw',raw,'AES-GCM',false,['encrypt']);const {id,by,as,t,exp,_raw,...pl}=x;await U('stories/'+x.id,{keys:patch,c:await encJ(k,{...pl,aud:v,rep:v.rep!==false},'story')});toast('Видимость обновлена')}catch(er){toast('Не удалось обновить')}paused=false})}
    else if(a==='views'){paused=true;const sh=openModal('nw');sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Просмотры</b></div><p class="empty">Расшифровываем…</p>`;
      sh.onclick=ev=>{if(ev.target.closest('[data-a="x"]')){closeModal();paused=false}};
      const vw=await loadViews(x);sh.html=`<div class="mh"><button class="ib rp" data-a="x" aria-label="Закрыть">${ic('close')}</button><b>Просмотры · ${vw.length}</b></div><p class="hint" style="padding:0 18px">${ic('shield','tiny')} Список видите только вы.</p><div class="ul">${vw.length?vw.map(v=>`<div class="urow">${av(uAv(v.uid),42)}<span><b>${esc(uname(v.uid))}</b><small>${hm(v.t)}</small></span>${v.like?'<i class="lkd">❤️</i>':''}</div>`).join(''):'<p class="empty">Пока никто не посмотрел</p>'}</div>`}});
  w.addEventListener('pointerdown',e=>{if(e.target.closest('.svi,.svf,.svh'))return;w._pd=setTimeout(()=>{paused=true;w.classList.add('ps')},180)});
  w.addEventListener('pointerup',()=>{clearTimeout(w._pd);if(paused&&!document.querySelector('.mw')){setTimeout(()=>{paused=false;w.classList.remove('ps')},0)}});
  w.addEventListener('focusin',e=>{if(e.target.id==='svI')paused=true});
  w.addEventListener('focusout',e=>{if(e.target.id==='svI')paused=false});
  w.addEventListener('keydown',e=>{if(e.target.id==='svI'&&e.key==='Enter'){const v=e.target.value.trim(),x=cur2();if(!v)return;e.target.value='';replyStory(x,v);e.target.blur()}});
  SV.key=e=>{if(e.target.id==='svI')return;if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')prev()};
  show();
}
function closeSV(){if(SV)SV.close()}
async function replyStory(x,text){
  const uid=x.by,id='dm-'+[S.me,uid].sort().join('-');
  try{if(!S.rooms[id])await SET('rooms/'+id,{type:'dm',members:[S.me,uid],admins:[],t:Date.now(),read:{}});
    const w=async()=>{if(!S.rooms[id])return setTimeout(w,80);await sendTo(id,{text,story:{txt:x.text?x.text.slice(0,40):x.cap?x.cap.slice(0,40):x.vid?'Видео':'Фото'}});toast('Ответ отправлен')};w()}catch(e){}
}
function ensureDM(uid){const id='dm-'+[S.me,uid].sort().join('-');if(S.rooms[id])return Promise.resolve(id);
  return SET('rooms/'+id,{type:'dm',members:[S.me,uid],admins:[],t:Date.now(),read:{}}).then(()=>new Promise(ok=>{const w=()=>S.rooms[id]?ok(id):setTimeout(w,60);w()}))}

/* события */
$('#burg').innerHTML=ic('menu');$('#sIc').innerHTML=ic('search');$('#fab').innerHTML=ic('pen');$('#emb').innerHTML=ic('smile');
go.innerHTML=ic('menu','m')+ic('send','s');
function renderAtt(){const r=roomOf(cur);if(!r)return;const g=giftTo(r);att.innerHTML=(g?mi('gift',g===S.me?'Подарок себе':'Подарок','gf'):'')+(r.type==='dm'&&g!==S.me?mi('star2','Звёзды','st'):'')+(can(r,'media')?mi('image','Фото','ph')+mi('file','Файл','fl'):'')+(can(r,'poll')?mi('poll','Опрос','pl'):'')+(can(r,'send')?`<div class="fxr"><small>Эффект для сообщения</small><div>${Object.entries(FX).map(([k,[e,n]])=>`<button data-fx="${k}" title="${n}" class="${pendingFx===k?'on':''}">${e}</button>`).join('')}</div></div>`:'')}
document.addEventListener('pointerdown',e=>{
  const t=e.target.closest('.rp');if(!t||!opt.anim)return;
  const r=t.getBoundingClientRect(),s=Math.max(r.width,r.height),sp=document.createElement('span');
  sp.className='rp-i';sp.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;
  t.append(sp);setTimeout(()=>sp.remove(),600);
});
document.addEventListener('click',e=>{
  if(ctxEl&&!e.target.closest('.ctx'))hideCtx();
  if(!e.target.closest('.pop,#go,#emb'))closePops();
  if(!e.target.closest('.fmenu,#fab'))$('#fmenu').classList.remove('show');
  if(e.target.closest('[data-a="topup"]')&&!e.target.closest('.sheet,#dr'))topup();
});
document.addEventListener('keydown',e=>{
  if(SV&&!document.querySelector('.mw')){if(e.key==='Escape')return closeSV();SV.key(e);return}
  if(e.key!=='Escape')return;
  if(ctxEl)return hideCtx();
  if(stack.length){const w=stack[stack.length-1];if(!w.firstElementChild._lock)closeModal();return}
  if(att.classList.contains('show')||stp.classList.contains('show'))return closePops();
  if(dr.classList.contains('show'))return closeDrawer();
  if(app.classList.contains('inf'))return toggleInfo(false);
  if(replyTo||editId)clearReply();
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)markRead()});
$('#stories').addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(!b)return;const k=b.dataset.st;if(k==='add')return openStoryAdd();openStories(k==='me'?S.me:k)});
$('#fSt').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(f&&stCb)fitImg(f,1080,.72,src=>{if(src.length>240000)fitImg(f,820,.66,stCb);else stCb(src)})});
list.addEventListener('click',e=>{const it=e.target.closest('.ci');if(!it)return;if(it.dataset.user)return openDM(it.dataset.user);openChat(it.dataset.id)});
list.addEventListener('keydown',e=>{const it=e.target.closest('.ci');if(it&&e.key==='Enter')it.click()});
$('#q').addEventListener('input',e=>{q=e.target.value.trim();renderList()});
$('#burg').addEventListener('click',openDrawer);
$('#chipMe').addEventListener('click',openMe);
ov.addEventListener('click',closeDrawer);
$('#fab').addEventListener('click',()=>{const f=$('#fmenu');f.innerHTML=mi('chat','Новое сообщение','nd')+mi('users','Создать группу','ng')+mi('mega','Создать канал','nc');f.classList.toggle('show')});
$('#fmenu').addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;$('#fmenu').classList.remove('show');if(a==='nd')openNew('dm');if(a==='ng')openNew('group');if(a==='nc')openNew('channel')});
ch.addEventListener('click',e=>{
  const a=e.target.closest('[data-a]')?.dataset.a,r=roomOf(cur);
  if(a==='back'){app.classList.remove('open','inf');setTyping(null);setTimeout(()=>{if(!app.classList.contains('open')){cur=null;renderList()}},360)}
  else if(a==='info')toggleInfo();
  else if(a==='gift')openGiftPicker(giftTo(r));
  else if(a==='call')toast('Звонки появятся в следующей версии');
});
ch.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.closest('.who'))toggleInfo()});
pinb.addEventListener('click',e=>{if(e.target.closest('[data-a="unpin"]')){e.stopPropagation();return U('rooms/'+cur,{pin:null}).catch(()=>{})}const b=e.target.closest('[data-go]');if(b)jump(b.dataset.go)});
chb.addEventListener('click',()=>{const r=roomOf(cur);if(!r)return;const m=chb.dataset.m;
  if(m==='join')join(r);else if(m==='mute'){opt.muted[r.id]=!opt.muted[r.id];saveOpt();renderFoot();renderList();toast(opt.muted[r.id]?'Уведомления выключены':'Уведомления включены')}});
ta.addEventListener('input',()=>{sizeTa();if(!cur)return;if(!editId)queueDraftSave(cur,ta.value);
  if(ta.value.trim()){setTyping(cur);clearTimeout(tyT);tyT=setTimeout(()=>setTyping(null),3500)}else setTyping(null)});
ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&opt.enter&&!e.isComposing){e.preventDefault();doSend()}});
go.addEventListener('click',()=>{if(ta.value.trim())doSend();else{renderAtt();togglePop(att)}});
$('#emb').addEventListener('click',()=>togglePop(stp));
att.addEventListener('click',e=>{const fx=e.target.closest('[data-fx]');if(fx){setFx(pendingFx===fx.dataset.fx?null:fx.dataset.fx);closePops();ta.focus();return}const a=e.target.closest('[data-a]')?.dataset.a;closePops();
  if(a==='gf')openGiftPicker(giftTo(roomOf(cur)));else if(a==='st')openTransfer(other(roomOf(cur)));else if(a==='pl')openPoll();else if(a==='ph')$('#fImg').click();else if(a==='fl')$('#fAny').click()});
stp.addEventListener('click',e=>{
  const c=e.target.closest('[data-c]');if(c){emoCat=+c.dataset.c;renderEmoji();return}
  const b=e.target.closest('[data-e]');if(!b)return;
  const s=ta.selectionStart??ta.value.length,en=ta.selectionEnd??s,v=b.dataset.e;ta.value=ta.value.slice(0,s)+v+ta.value.slice(en);ta.selectionStart=ta.selectionEnd=s+v.length;sizeTa();addRecent(v);
  b.classList.remove('pk');void b.offsetWidth;b.classList.add('pk');
  if(cur&&!editId)queueDraftSave(cur,ta.value)});
rpl.addEventListener('click',e=>{if(e.target.closest('[data-a="rpx"]'))clearReply()});
$('#fxb').addEventListener('click',e=>{if(e.target.closest('[data-a="fxx"]'))setFx(null)});
$('#fImg').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;fitImg(f,900,.72,src=>send({img:src}))});
$('#fAny').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const b=f.size;send({file:{name:f.name,size:b<1024?b+' Б':b<1048576?(b/1024).toFixed(1)+' КБ':(b/1048576).toFixed(1)+' МБ'}})});
['#fAv','#fBn'].forEach(s=>$(s).addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(f&&imgCb)cropImg(f,imgCb.W,imgCb.H,imgCb.cb)}));
$('#fWall').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;fitImg(f,1600,.8,src=>{opt.wallImg=src;opt.wall='img';applyTheme();saveOpt();toast('Фон переписки обновлён');stack.forEach(w=>{const s=w.firstElementChild;if(s.classList.contains('thm'))s._render()})})});
msgs.addEventListener('contextmenu',e=>{const b=e.target.closest('.b,.gm');if(!b)return;e.preventDefault();showCtx(b.dataset.m,e.clientX,e.clientY)});
msgs.addEventListener('dblclick',e=>{const b=e.target.closest('.b');if(b&&S.canWrite){window.getSelection()?.removeAllRanges();react(b.dataset.m,'❤️')}});
msgs.addEventListener('click',e=>{
  const qa=e.target.closest('[data-qa]');if(qa){const id=e.target.closest('[data-m]').dataset.m,m=mList(cur).find(x=>x.id===id);if(!m)return;if(qa.dataset.qa==='re')setReply(m);else openForward(m);return}
  const pv=e.target.closest('[data-pv]');if(pv){const m=e.target.closest('[data-m]');if(m)vote(m.dataset.m,pv.dataset.pv);return}
  const x=e.target.closest('[data-rx]');if(x){const m=e.target.closest('[data-m]');if(m)react(m.dataset.m,x.dataset.rx);return}
  const qq=e.target.closest('.q');if(qq)return jump(qq.dataset.go);
  const gc=e.target.closest('[data-gift]');if(gc)return openGift(gc.dataset.gift);
  const fxm=e.target.closest('.b.fxm');if(fxm&&!e.target.closest('button,a,.q')){const m=mList(cur).find(x=>x.id===fxm.dataset.m);if(m)playFx(fxm,m.fx)}
  const j=e.target.closest('.b.jm');if(j){const t=j.querySelector('.tx');t.classList.remove('bnc');void t.offsetWidth;t.classList.add('bnc');emojiBurst(t,[...(SEG?SEG.segment(t.textContent.trim()):t.textContent)].map(s=>s.segment||s)[0])}
});
msgs.addEventListener('keydown',e=>{const gc=e.target.closest('[data-gift]');if(gc&&e.key==='Enter')openGift(gc.dataset.gift)});
let lp;
msgs.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;const b=e.target.closest('.b,.gm');if(!b)return;const x=e.clientX,y=e.clientY;lp=setTimeout(()=>showCtx(b.dataset.m,x,y),480)});
['pointerup','pointercancel'].forEach(t=>msgs.addEventListener(t,()=>clearTimeout(lp)));
msgs.addEventListener('scroll',()=>{clearTimeout(lp);hideCtx()},{passive:true});
msgs.addEventListener('load',e=>{if(e.target.tagName==='IMG'&&msgs.scrollHeight-msgs.scrollTop-msgs.clientHeight<600)scrollBottom(false)},true);
inw.addEventListener('click',e=>{
  const g=e.target.closest('[data-g]');if(g)return openGift(g.dataset.g);
  const m=e.target.closest('[data-go]');if(m){if(!matchMedia('(min-width:1101px)').matches)toggleInfo(false);return jump(m.dataset.go)}
  const d=e.target.closest('[data-dm]');if(d){const r0=roomOf(cur),id=d.dataset.dm;if(id===S.me)return;if(r0&&r0.type!=='dm'&&isAdmin(r0)&&id!==r0.owner&&S.canWrite)return openManage(r0.id,{who:id});toggleInfo(false);openDM(id);return}
  const st0=e.target.closest('[data-stu]');if(st0)return openStories(st0.dataset.stu);
  const tb=e.target.closest('[data-tab]');if(tb){infoTab=tb.dataset.tab;return renderInfo()}
  const a=e.target.closest('[data-a]')?.dataset.a,r=roomOf(cur);if(!r)return;
  if(a==='ix')toggleInfo(false);
  else if(a==='nt'){opt.muted[r.id]=!opt.muted[r.id];saveOpt();toast(opt.muted[r.id]?'Уведомления выключены':'Уведомления включены');renderInfo();renderList();renderFoot()}
  else if(a==='gift')openGiftPicker(giftTo(r));
  else if(a==='tr')openTransfer(other(r));
  else if(a==='mng')openManage(r.id);
  else if(a==='gph'){if(!can(r,'info'))return toast('Фото меняют владелец и администраторы с правом «Изменение профиля»');pickImg('#fAv',256,256,src=>setRoomInfo(r,{photo:src}).then(()=>{svcMsg(r.id,`${uname(S.me)} обновил(а) фото ${r.type==='channel'?'канала':'группы'}`);toast('Фото обновлено')}).catch(()=>toast('Не удалось обновить фото')))}
  else if(a==='call')toast('Звонки появятся в следующей версии');
  else if(a==='add')openAdd(r);
  else if(a==='leave')leave(r);
  else if(a==='join')join(r);
});
dr.addEventListener('click',e=>{
  const k=e.target.closest('[data-k]');
  if(k){const key=k.dataset.k;if(key==='mode')opt.mode=opt.mode==='dark'?'light':'dark';else opt[key]=!opt[key];applyTheme();saveOpt();renderDrawer();return}
  const a=e.target.closest('[data-a]')?.dataset.a;
  if(a==='me')openMe();
  else if(a==='mode'){opt.mode=opt.mode==='dark'?'light':'dark';applyTheme();saveOpt();setTimeout(renderDrawer,250)}
  else if(a==='theme')openTheme();
  else if(a==='topup'||a==='stars')topup();
  else if(a==='grant')openGrant();
  else if(a==='market')openMarket();
  else if(a==='top')openTop();
  else if(a==='fb')openFb();
  else if(a==='sec'){closeDrawer();openSecurity()}
  else if(a==='lk'){closeDrawer();lockNow()}
  else if(a==='self'){closeDrawer();openGiftPicker(S.me)}
  else if(a==='ng'||a==='nc'||a==='nd')openNew(a==='ng'?'group':a==='nc'?'channel':'dm');
  else if(a==='inv')openInvite();
  else if(a==='sv'){closeDrawer();const id='saved-'+S.me;if(S.rooms[id])openChat(id);else{ensureSaved();toast('Создаём «Избранное»…')}}
  else if(a==='rs'){try{localStorage.removeItem('luna-ldb-v1');localStorage.removeItem(OKEY)}catch(err){}location.reload()}
});

/* старт */
boot();


}
