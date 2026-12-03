(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var PR={chicken:['chicken thighs',12,'Garlicky chicken'],fish:['fish fillets',8,'Lemon fish'],egg:['eggs',5,'Golden egg'],tofu:['firm tofu',10,'Crispy tofu'],beans:['beans or lentils',6,'Smoky bean']},
 VG={greens:['spinach and spring greens',3,'and greens'],peppers:['sliced peppers and onion',7,'and pepper'],tomato:['cherry tomatoes',5,'and tomato'],root:['diced carrot and sweet potato',14,'and root veg']},
 BS={rice:['rice',18,'rice bowl'],noodles:['noodles',5,'noodles'],soup:['stock',15,'soup'],bread:['crusty bread',3,'with crusty bread']};
var p='chicken',v='greens',b='rice';function bd(){var P=PR[p],V=VG[v],B=BS[b],t=0,L=[];function add(m,s){L.push([t,s]);t+=m;}
 add(5,'Chop everything and put the kettle on.');if(b==='rice')add(0,'Start the rice: rinse, cover with boiling water and simmer with the lid on.');
 add(P[1],(p==='egg'?'Beat the eggs; ':'')+'Brown the '+P[0]+' in a hot pan with a little oil.');add(V[1],'Add the '+V[0]+' with garlic and a pinch of salt.');
 if(b==='soup')add(B[1],'Pour in the stock, simmer until everything is tender.');else if(b==='noodles')add(B[1],'Add the cooked noodles and a splash of soy, toss well.');else if(b==='bread')add(B[1],'Warm the bread in the oven while the pan finishes.');else add(2,'Fluff the rice and spoon it into bowls.');
 add(2,'Finish with lemon, herbs or chilli and serve.');var tot=Math.max(t,b==='rice'?Math.max(t,23):t);
 $('bd-t').textContent=P[2]+' '+V[2]+' '+B[2];$('bd-l').innerHTML=L.map(function(x,i){return '<li style="animation-delay:'+(i*70)+'ms"><b>'+x[0]+' min</b><span>'+x[1]+'</span></li>';}).join('');
 $('bd-x').textContent='Ready in about '+tot+' minutes. One pan'+(b==='rice'?', one pot':'')+' to wash.';}
function chips(id,f){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){f(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});bd();});});}
if($('bd-t')){chips('bd-p',function(x){p=x;});chips('bd-v',function(x){v=x;});chips('bd-b',function(x){b=x;});bd();}
var R=[[['rice','egg'],'Egg fried rice','Fry the rice hot with soy, scramble in the eggs and add any veg.'],[['rice','chicken'],'Chicken rice bowl','Reheat both until piping hot, top with greens and a quick dressing.'],[['chicken','bread'],'Chicken toastie','Shred the chicken with a little mayo, toast with cheese if you have it.'],
 [['pasta','cheese'],'Pasta bake','Mix with a little milk and cheese, bake until bubbling and golden.'],[['rveg','egg'],'Vegetable frittata','Beat eggs, pour over the vegetables and cook gently, then grill the top.'],[['rveg','beans'],'Roast veg and bean soup','Simmer with stock and blend half for a thick, hearty soup.'],
 [['potato','egg'],'Potato hash with eggs','Crisp the potatoes in a pan, make wells and crack in the eggs.'],[['bread','cheese'],'Savoury bread pudding','Layer with cheese and an egg-milk custard, then bake.'],[['greens','pasta'],'Greens pasta','Toss with garlic, lemon and olive oil until wilted.'],
 [['chicken','greens'],'Chicken noodle soup','Simmer with stock, noodles and the greens for ten minutes.'],[['beans','rice'],'Rice and beans','Fry with onion, spice and a splash of tomato.'],[['rveg','pasta'],'Roast veg pasta','Toss with a spoon of pesto or tomato sauce.']];
function rm(){var h={};[].slice.call(document.querySelectorAll('#rm-i input')).forEach(function(c){if(c.checked)h[c.value]=1;});var out=R.filter(function(r){return r[0].every(function(k){return h[k];});});
 if(!out.length){var one=R.filter(function(r){return r[0].some(function(k){return h[k];});}).slice(0,2);$('rm-o').innerHTML=(one.length?one.map(function(r){return '<article><h3>'+r[1]+'</h3><p>'+r[2]+' (pick up the missing ingredient)</p></article>';}).join(''):'')+'<article class="none"><h3>Tip</h3><p>Tick two or more leftovers to see perfect matches.</p></article>';return;}
 $('rm-o').innerHTML=out.slice(0,4).map(function(r,i){return '<article style="animation-delay:'+(i*80)+'ms"><h3>'+r[1]+'</h3><p>'+r[2]+'</p></article>';}).join('');}
if($('rm-o')){[].slice.call(document.querySelectorAll('#rm-i input')).forEach(function(c){c.addEventListener('change',rm);});rm();}
})();
