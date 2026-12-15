const confessions = [
  [
    "Galatians 3:13",
    "Redemption",
    "Christ redeemed me from the curse of the law by becoming a curse for me. He bore that curse for me on the cross.",
    "NIV"
  ],
  [
    "Numbers 23:23",
    "Divine protection",
    "No divination can prevail against me, and no evil omen has power over me. I will tell my family, “See what God has done for me!”",
    "NIV"
  ],
  [
    "Proverbs 26:2",
    "Release from fear",
    "Like a fluttering sparrow or a darting swallow, an undeserved curse finds no place to rest on me.",
    "NIV"
  ],
  [
    "Isaiah 10:27",
    "Burdens lifted",
    "The burden is lifted from my shoulder, and the yoke is taken from my neck. Because of the anointing oil, the yoke over my life is destroyed.",
    "NKJV"
  ],
  [
    "Isaiah 45:2",
    "A way forward",
    "The Lord goes before me and levels the mountains in my path. He breaks down gates of bronze and cuts through bars of iron for me.",
    "NIV"
  ],
  [
    "2 Corinthians 5:17",
    "A new creation",
    "I am in Christ, and I am a new creation. My old life has gone, and my new life has begun.",
    "NIV"
  ],
  [
    "Colossians 1:13",
    "Deliverance",
    "God has rescued me from the dominion of darkness and brought me into the kingdom of the Son he loves.",
    "NIV"
  ],
  [
    "John 8:36",
    "True freedom",
    "The Son has set me free, and I am free indeed.",
    "NIV"
  ],
  [
    "Isaiah 54:17",
    "A lasting promise",
    "No weapon forged against me will prevail, and I will refute every tongue that accuses me. This is my heritage as a servant of the Lord, and my vindication comes from him.",
    "NIV"
  ],
  [
    "Isaiah 44:3",
    "Generational blessing",
    "As the Lord pours water on thirsty land and sends streams across dry ground, he will pour out his Spirit on my children and his blessing on my descendants.",
    "NIV"
  ]
];

const isFamily = document.body.dataset.collection === "family";
const progressKey = isFamily ? "familyLastRef" : "lastRef";
function initialize() {
  document.body.classList.remove('locked');
  document.querySelector('#notice')?.remove();
  start(isFamily ? familyDeclarations : confessions);
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initialize, {once:true});
} else {
  initialize();
}

function start(deck){
const $=s=>document.querySelector(s),card=$('article'),menu=$('#menu'),editor=$('#editor'),prev=$('#prev'),next=$('#next'),mode=$('#mode')
let i=0,drag=null
try{i=deck.findIndex(row=>row[0]===localStorage[progressKey])||0;if(!deck[i])i=0}catch{}
// One translucent wash and two orb intensities per scripture.
const shades=[
 ['#ffffff12',.97,.93],
 ['#ffd3a94d',1,.74],
 ['#c4c3ff49',.82,.99],
 ['#ffffff52',.91,.80],
 ['#e99b6136',1,.72],
 ['#c4c3ff61',.76,1],
 ['#ffd3a941',.94,.84],
 ['#6653c622',.81,.97],
 ['#ffffff66',.95,.86],
 ['#ffd3a963',1,.76]
]
function render(){
const [wash,peach,lavender]=shades[i % shades.length]
$('#tint').style.backgroundColor=wash
$('#sky').style.setProperty('--peach',peach)
$('#sky').style.setProperty('--lavender',lavender)
let [ref,title,verse,version]=deck[i]
$('.reference b').textContent=version
try{localStorage[progressKey]=ref}catch{}
$('h2').textContent=title
$('p').textContent=verse
$('.reference span').textContent=ref
$('.meta span').textContent=String(i+1).padStart(2,'0')+' / '+deck.length
$('progress').max=deck.length
$('progress').value=i+1
prev.disabled=!i
next.ariaLabel=i===deck.length-1?'Restart':'Next'
next.title=next.ariaLabel
next.innerHTML='<svg viewBox="0 0 24 24"><path d="'+(i===deck.length-1?'M4 10a8 8 0 1 1 2 8M4 4v6h6':'m9 5 7 7-7 7')+'"/></svg>'
for(let id of ['#dots','#choices'])Array.from($(id).querySelectorAll('button')).forEach((b,n)=>b.setAttribute('aria-current',n===i))
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const stage=$('main'),nav=$('nav')
const ease='cubic-bezier(.2,.78,.21,1)'
let ghost
function clearMotion(){
 ghost?.remove()
 for(const el of [card,nav])el.getAnimations().forEach(a=>a.cancel())
}
function go(n){
 const valid=n>=0&&n<deck.length&&n!==i
 const from=getComputedStyle(card).transform
 const opacity=getComputedStyle(card).opacity
 const oldY=card.offsetTop+stage.getBoundingClientRect().top
 const navY=nav.getBoundingClientRect().top
 const h=card.offsetHeight
 drag=null
 clearMotion()
 card.style.transform=''
 if(!valid){
  if(!reduced.matches&&from!=='none')card.animate([{transform:from},{transform:'none'}],{duration:390,easing:ease})
  return
 }
 const dir=n>i||i===deck.length-1&&n===0?1:-1
 const old=card.cloneNode(true)
 old.inert=true
 old.setAttribute('aria-hidden','true')
 old.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
 i=n
 render()
 if(scrollY>0)window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'})
 if(reduced.matches)return
 const dy=oldY-stage.getBoundingClientRect().top-card.offsetTop
 const ny=navY-nav.getBoundingClientRect().top
 const distance=Math.min(card.offsetWidth*.6,innerWidth*.44)
 Object.assign(old.style,{position:'absolute',left:'0',top:dy+'px',height:h+'px',width:'100%',pointerEvents:'none',margin:'0',zIndex:'2'})
 stage.append(old)
 ghost=old
 const exit=old.animate([{transform:from,opacity},{transform:'translate3d('+(-dir*distance)+'px,0,-75px) rotateY('+(-dir*13)+'deg) rotateZ('+(-dir*2)+'deg)',opacity:0}],{duration:380,easing:'cubic-bezier(.32,.08,.34,1)',fill:'forwards'})
 exit.onfinish=()=>old.remove()
 card.animate([{transform:'translate3d('+dir*distance+'px,'+dy*.6+'px,-65px) rotateY('+dir*12+'deg) rotateZ('+dir*1.6+'deg)',opacity:0},{transform:'none',opacity:1}],{duration:640,delay:68,fill:'backwards',easing:ease})
 if(ny)nav.animate([{transform:'translateY('+ny+'px)'},{transform:'none'}],{duration:580,easing:ease})
}
deck.forEach(([ref],n)=>['#dots','#choices'].forEach((id,k)=>{
if(k && isFamily && deck[n][1]!==deck[n-1]?.[1]){
 const heading=document.createElement('h3')
 heading.textContent=deck[n][1]
 $(id).append(heading)
}
let b=document.createElement('button');b.ariaLabel=ref;if(k)b.textContent=(n+1)+'　'+ref
b.onclick=()=>{menu.close();go(n)};$(id).append(b)
}))
$('#list').onclick=()=>{
 menu.showModal()
 $('#choices [aria-current=true]').scrollIntoView({block:'nearest'})
}
$('#edit').onclick=()=>editor.showModal()
prev.onclick=()=>go(i-1)
next.onclick=()=>go((i+1)%deck.length)
mode.onclick=()=>{clearMotion();let on=document.body.classList.toggle('focus');mode.querySelector('span').textContent=on?'Exit':'Meditate';mode.setAttribute('aria-pressed',on);scrollTo(0,0)}
window.onkeydown=e=>{if(menu.open||editor.open)return
if(e.key==='ArrowRight')go(i+1)
if(e.key==='ArrowLeft')go(i-1)
if(e.key==='Escape'&&document.body.classList.contains('focus'))mode.click()}
let began
card.onpointerdown=e=>{
 if(e.target.closest('button')||!e.isPrimary||e.button)return
 clearMotion()
 card.setPointerCapture(e.pointerId)
 drag=e.clientX
 began=e.timeStamp
}
card.onpointermove=e=>{
 if(drag===null||reduced.matches)return
 const x=e.clientX-drag
 const edge=(x>0&&!i)||(x<0&&i===deck.length-1)
 const delta=x*(edge?.18:.73)
 const tilt=Math.max(-12,Math.min(12,delta*.068))
 card.style.transform='translate3d('+delta+'px,0,0) rotateY('+tilt+'deg) rotateZ('+tilt*.21+'deg)'
}
card.onpointercancel=card.onpointerup=e=>{
 if(drag===null)return
 const x=e.clientX-drag
 const speed=Math.abs(x)/Math.max(1,e.timeStamp-began)
 const swipe=Math.abs(x)>42||(Math.abs(x)>18&&speed>.45)
 go(i+(e.type==='pointerup'&&swipe?-Math.sign(x):0))
}
render()
function landscape(){
let c=$('canvas'),w=c.width=innerWidth*2,h=c.height=innerHeight*2,g=c.getContext('2d')
let r=Math.min(w,h)*.051,x=w*.134,y=h*.55
let sun=g.createRadialGradient(x,y,r*.85,x,y,r*4);sun.addColorStop(0,'#fffef2');sun.addColorStop(.08,'#fffbe797');sun.addColorStop(1,'#fff1c600');g.fillStyle=sun;g.fillRect(0,0,w,h)
for(let j=0;j<6;j++){
g.beginPath();g.moveTo(0,h)
for(let a=0;a<=w;a++){
let t=a/w,v=.51+.061*j+.12*Math.sin(t*3.14)+.03*Math.sin(13*t+j*4)+.019*Math.cos(24*t+j)+.009*Math.sin(47*t-j)
for(let f=90;f<3000;f*=2)v+=.65*Math.sin(t*f+j*f)/f
g.lineTo(a,v*h)}
g.lineTo(w,h);g.closePath()
let l=g.createLinearGradient(0,0,w,0);l.addColorStop(0,['#f8bb9199','#f6ab8f88','#f4a59499','#de96a588','#b98cbc77','#9982c675'][j]);l.addColorStop(.44,'#fff6f28a');l.addColorStop(1,'#7763c757');g.fillStyle=l;g.fill()
}
let fog=g.createLinearGradient(0,h*.68,0,h);fog.addColorStop(0,'#ffffff00');fog.addColorStop(1,'#fffaffec');g.fillStyle=fog;g.fillRect(0,0,w,h)
}
onresize=landscape;landscape()

}

