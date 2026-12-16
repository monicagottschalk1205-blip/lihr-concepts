(function(){
window.__ok=1;
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'}):null;
document.querySelectorAll('[data-r]').forEach(function(el){io?io.observe(el):el.classList.add('in')});
var h=document.querySelector('header.nav'),b=document.querySelector('.menu-btn');
if(b){b.addEventListener('click',function(){var o=h.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu'});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('open')){h.classList.remove('open');b.setAttribute('aria-expanded',false);b.textContent='Menu';b.focus()}});
h.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){h.classList.remove('open');b.setAttribute('aria-expanded',false);b.textContent='Menu'})})}
var ag=document.getElementById('agree'),go=document.getElementById('go'),msg=document.getElementById('msg');
if(ag&&go){ag.addEventListener('change',function(){go.disabled=!ag.checked});
go.addEventListener('click',function(){msg.textContent='Secure checkout connects here. Not live in this mockup.'})}
})();
