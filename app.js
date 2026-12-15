async function openDeck(){
let key=location.hash.slice(1)
if(!key)try{key=localStorage.wordKey||''}catch{}
const bytes=Uint8Array.from(atob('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'),c=>c.charCodeAt(0))
if(!/^[0-9a-f]{32}$/.test(key))return
const secret=await crypto.subtle.importKey('raw',Uint8Array.from(key.match(/../g),x=>parseInt(x,16)),'AES-GCM',false,['decrypt'])
const clear=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},secret,bytes.slice(12))
try{localStorage.wordKey=key}catch{}
document.body.classList.remove('locked')
start(JSON.parse(new TextDecoder().decode(clear)))
}
openDeck().catch(()=>document.querySelector('#notice').textContent='Please reopen your original personal link.')
function start(deck){
const $=s=>document.querySelector(s),card=$('article'),menu=$('#menu'),editor=$('#editor'),prev=$('#prev'),next=$('#next'),mode=$('#mode')
let i=0,drag=null
try{i=deck.findIndex(row=>row[0]===localStorage.lastRef)||0;if(!deck[i])i=0}catch{}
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
const [wash,peach,lavender]=shades[i]
$('#tint').style.backgroundColor=wash
$('#sky').style.setProperty('--peach',peach)
$('#sky').style.setProperty('--lavender',lavender)
let [ref,title,verse,version]=deck[i]
$('.reference b').textContent=version
try{localStorage.lastRef=ref}catch{}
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
for(let id of ['#dots','#choices'])Array.from($(id).children).forEach((b,n)=>b.setAttribute('aria-current',n===i))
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
let b=document.createElement('button');b.ariaLabel=ref;if(k)b.textContent=(n+1)+'　'+ref
b.onclick=()=>{menu.close();go(n)};$(id).append(b)
}))
$('#list').onclick=()=>menu.showModal()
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
