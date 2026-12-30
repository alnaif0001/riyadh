/* Riyadh only: the lights of the hero, the glow of the building, and «كم كانت المدينة وقت ميلادك؟» */
(function(){
'use strict';
var d=document,$=function(s){return d.querySelector(s)},RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* a new picture: the squares go dark and come back on, from one side of the city to the other */
var h=$('.hero'),sl=$('.hero .sl');
if(h&&sl&&!RM&&window.MutationObserver){var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){h.classList.toggle('sw')},20)}).observe(sl,{subtree:true,attributes:true,attributeFilter:['class']})}
/* the more windows are lit, the brighter the street */
var sx=$('.sx');if(sx){var g=function(){sx.style.setProperty('--lit',d.querySelectorAll('.sc[aria-expanded=true]').length)};d.addEventListener('click',function(){setTimeout(g,0)})}
/* the size of the city in the year you choose: steps from the sources, nothing in between is guessed */
var b=$('#grow');if(!b)return;
var S=JSON.parse(b.dataset.steps),r=$('#gr-r'),say=function(i,v){$('#'+i).textContent=v};
function last(y,k){var o=null;S.forEach(function(s){if(s.y<=y&&s[k]!=null)o=s});return o}
function draw(){var y=+r.value,a=last(y,'a'),p=last(y,'p'),k=Math.sqrt(a.a/1500),n=Math.round(1500/a.a);
 $('#gr-s').style.transform='scale('+Math.max(k,.0258).toFixed(4)+')';say('gr-y',y);
 say('gr-a',a.a+' كم²');say('gr-at',a.y===y?'المساحة في السنة نفسها':'المساحة، من سنة '+a.y);
 say('gr-p',p.p);say('gr-pt',p.y===y?'السكان في السنة نفسها':'السكان، من سنة '+p.y);
 say('gr-t',a.a===1500?'هذي هي المدينة اللي تمشي فيها اليوم تقريبًا.':'تدخل في رياض سنة 2000 نحو '+n.toLocaleString('en-US')+' مرة.');
 r.setAttribute('aria-valuetext','سنة '+y+'، المساحة '+a.a+' كيلومتر مربع، السكان '+p.p)}
r.addEventListener('input',draw);draw();
})();
