
(function(){
var L=document.getElementById('loader');
if(L){var t0=Date.now();function hide(){var w=Math.max(0,900-(Date.now()-t0));setTimeout(function(){L.classList.add('out')},w)}
if(document.readyState==='complete')hide();else addEventListener('load',hide);setTimeout(hide,3500)}
var sky=document.getElementById('sky'),glow=document.getElementById('glow');
var y=0,gx=0,gy=0,tk=false;
function frame(){tk=false;if(sky)sky.style.transform='scale('+(1.06+Math.min(y/6000,.3))+') translateY('+(-y*.03)+'px)';if(glow)glow.style.transform='translate('+gx+'px,'+gy+'px)'}
function ask(){if(!tk){tk=true;requestAnimationFrame(frame)}}
addEventListener('scroll',function(){y=scrollY;ask()},{passive:true});
function mv(e){var p=e.touches?e.touches[0]:e;gx=p.clientX;gy=p.clientY;if(glow)glow.style.opacity=1;ask()}
['pointermove','touchmove','touchstart'].forEach(function(n){addEventListener(n,mv,{passive:true})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('on')})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
window.ZH_PRODUCTS=[
{n:'Premium Electric Kitchen Spark Lighter',o:399,p:299,d:'Rechargeable electric kitchen lighter with a flameless sparking tip. A convenient everyday helper for the kitchen.',i:['p01-c5e7260e']},
{n:'Premium Oil Sprayer for Kitchen',o:399,p:199,d:'Reusable glass oil dispenser with a spray-and-pour design, a comfortable handle and a visible oil level.',i:['p02-022ee332']},
{n:'Chromapods',o:1499,p:899,d:'Silver-finish wired earphones with a compact carry case. Check the connector type and device compatibility before ordering.',i:['p03-817d67dc']},
{n:'Premium USB-C Wired Earphones',o:599,p:349,d:'Wired earphones with a USB-C connector and built-in microphone, suitable for compatible USB-C devices.',i:['p04-1074eac9']},
{n:'Unique 3D Wall Clock',o:499,p:399,d:'A stylish 3D wall clock designed to make a statement in your living room, bedroom or office. Its dimensional look adds a modern decorative touch while keeping everyday time easy to read. Great for home decor or gifting. Please confirm size, colour and finish availability before ordering.',i:['p05-1ba5eb05','p06-1ce59d50','p07-0309f4c4','p08-5ea71d88']}
];
window.ZH_FMT=function(n){return n.toLocaleString('en-IN')};
window.ZH_WA=function(x){return 'https://wa.me/918891237049?text='+encodeURIComponent('Hello Zarihaus, I would like to order: '+x.n+' (Rs '+ZH_FMT(x.p)+')')};
})();
