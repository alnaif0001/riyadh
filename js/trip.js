/* رحلتك: picks from CITY.places (js/data.js). Everything runs in the page; the plan is kept in the address after #trip */
(function(){
'use strict';
var C=window.CITY,d=document,pk=d.getElementById('picker');if(!C||!pk)return;
var s={w:'',i:[],d:'day',x:{}},SL={am:'الصبح',pm:'العصر',night:'بعد المغرب'};
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function read(){var m=/^#trip-([a-z]*)-([a-z.]*)-(half|day|two)$/.exec(location.hash);if(m){s.w=m[1];s.i=m[2]?m[2].split('.'):[];s.d=m[3]}}
function keep(){try{history.replaceState(null,'','#trip-'+s.w+'-'+s.i.join('.')+'-'+s.d)}catch(e){}}
function score(p){var n=p.o/100;if(s.w)n+=p.w.indexOf(s.w)>-1?3:-40;s.i.forEach(function(k){if(p.l.indexOf(k)>-1)n+=4});if(!s.i.length)n+=p.top||0;return n}
/* Riyadh: half a day keeps to one part of the city, so the plan does not spend itself on the ring road. The desert is offered only to somebody who likes nature, and never twice. */
var G={wasat:['wasat'],north:['north','east'],valley:['west','south'],out:['out']},GN={wasat:'وسط الرياض',north:'شمال الرياض وشرقها',valley:'وادي حنيفة والجنوب',out:'برّا الرياض'};
function pick(kind,slot,used,zs,near){var b=null,bs=-9;C.places.forEach(function(p){if(p.k!==kind||used[p.id]||s.x[p.id]||(zs&&zs.indexOf(p.z)<0))return;var n=score(p);if(n<0)return;
  if(slot&&p.s!=='any')n+=p.s===slot?3:-9;if(near&&near.indexOf(p.z)>-1)n+=5;if(n>bs){bs=n;b=p}});return b}
function part(slots,used,no,need){var b=null,bs=-99;Object.keys(G).forEach(function(k){if(no[k])return;if(k==='out'&&(s.i.indexOf('nature')<0||slots[0]==='night'||s.w==='kids'))return;
  var L=C.places.filter(function(p){return p.k==='lm'&&!used[p.id]&&!s.x[p.id]&&G[k].indexOf(p.z)>-1&&(p.s==='any'||slots.indexOf(p.s)>-1)}).map(score).filter(function(n){return n>=0}).sort(function(a,c){return c-a});
  if(L.length<need)return;var n=(L[0]+(L[1]==null?L[0]*.6:L[1]))/2+(k==='wasat'?1.1:0);if(n>bs){bs=n;b=k}});return b}
function plan(){var used={},no={},days=s.d==='two'?2:1,out=[];
 for(var g=0;g<days;g++){var D=[],P=[],z=null,add=function(q,sl,lab,any){var p=pick(q,sl,used,q==='lm'?G[z]:null,q==='eat'?G[z]:null);if(!p&&any)p=pick(q,'',used,null,null);if(p){used[p.id]=1;D.push([lab,p])}};
  z=part(['am','pm'],used,no,2)||part(['am','pm'],used,{},1)||'wasat';no[z]=1;P.push(z);
  if(s.d==='half'){add('lm','am','البداية',1);add('lm','','بعدها',1);add('eat','','استراحة')}
  else{add('eat','','الفطور');add('lm','am',SL.am,1);add('lm','','قبل الظهر',1);
   z=part(['pm','night'],used,no,2)||part(['pm','night'],used,{},1)||z;if(z!==P[0]){no[z]=1;P.push(z)}
   add('lm','pm',SL.pm,1);add('eat','','قهوة أو عشاء');if(z!=='out')add('lm','night',SL.night)}
  D.gn=P.map(function(k){return GN[k]}).join('، ثم ');out.push(D)}return out}
function im(p){return p.im?'<div class="im"><img src="img/'+esc(p.im)+'.jpg" alt="'+esc(p.al)+'" loading="lazy" decoding="async">'+(window.PCR&&PCR[p.im]?'<small class="pcr ov" data-u="'+PCR[p.im][1]+'">'+esc(PCR[p.im][0])+'</small>':'')+(/^ill-/.test(p.im)?'<i class="sty">صورة تعبيرية</i>':'')+'</div>':'<div class="im ty">'+esc(p.n.replace(/\s*\(.*$/,''))+'</div>'}
function why(p){var a=s.i.filter(function(k){return p.l.indexOf(k)>-1}).map(function(k){return C.likes[k]});return a.length?'لأنك تبي '+a.join(' و')+'. ':''}
function draw(){var P=plan(),n=0;
 d.getElementById('days').innerHTML=P.map(function(D,k){return'<h3 class="day">'+(P.length>1?(k?'اليوم الثاني: ':'اليوم الأول: '):'')+esc(D.gn)+'</h3>'+D.map(function(r){n++;var p=r[1];
  return'<article class="sp">'+im(p)+'<div><span class="w">'+esc(r[0])+'</span><h3>'+esc(p.n)+'</h3><p>'+esc(why(p)+p.t)+'</p><div class="a"><a href="'+esc(p.h)+'">'+(p.k==='lm'?'حكايته':'تفاصيله')+'</a><a href="'+esc(p.m)+'" target="_blank" rel="noopener">الخريطة</a><button type="button" data-x="'+esc(p.id)+'">بدّله</button></div></div></article>'}).join('')}).join('');
 d.getElementById('tn').textContent=n?'خطتك جاهزة، '+(n===1?'محطة واحدة':n===2?'محطتان':n<11?n+' محطات':n+' محطة'):'ما لقينا شي يجمع اختياراتك، خفف منها شوي';
 [].forEach.call(pk.querySelectorAll('[data-w]'),function(b){b.setAttribute('aria-pressed',String(s.w===b.dataset.w))});
 [].forEach.call(pk.querySelectorAll('[data-i]'),function(b){b.setAttribute('aria-pressed',String(s.i.indexOf(b.dataset.i)>-1))});
 [].forEach.call(pk.querySelectorAll('[data-d]'),function(b){b.setAttribute('aria-pressed',String(s.d===b.dataset.d))})}
d.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var x=b.dataset;
 if(x.w)s.w=s.w===x.w?'':x.w;else if(x.i){var k=s.i.indexOf(x.i);if(k<0)s.i.push(x.i);else s.i.splice(k,1)}else if(x.d)s.d=x.d;else if(x.x){s.x[x.x]=1;draw();return}else return;s.x={};keep();draw()});
window.addEventListener('hashchange',function(){read();draw()});read();draw();
})();
