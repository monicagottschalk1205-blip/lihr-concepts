(function(){
  var d=document;
  var $=function(s,c){return (c||d).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};

  /* header rule after scroll */
  var hdr=$('.hdr');
  function onScroll(){if(hdr)hdr.classList.toggle('scrolled',window.scrollY>8)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  /* mobile menu */
  var mb=$('#menuBtn'),sh=$('#sheet');
  function setMenu(o){if(!sh)return;sh.classList.toggle('open',o);mb.setAttribute('aria-expanded',o?'true':'false');mb.textContent=o?'Close':'Menu'}
  if(mb){
    mb.addEventListener('click',function(){setMenu(!sh.classList.contains('open'))});
    $$('a',sh).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&sh.classList.contains('open')){setMenu(false);mb.focus()}});
  }

  /* reveals */
  /* tag more things for the scroll-in, then stagger siblings */
  ['.hero-copy > *','.intro-facts > div','.section-intro > *','.expertise-intro > *','.expertise-content > *','.close-grid > div:first-child > *','.proof-grid > *','.proof-foot','.consult-hero .wrap > *','.service-hero-grid > *','.related-grid > a','.booking-card','.ftr-grid > div'].forEach(function(sel){
    $$(sel).forEach(function(el){if(!el.hasAttribute('data-r'))el.setAttribute('data-r','')});
  });
  $$('[data-r]').forEach(function(el){
    var sibs=[].filter.call(el.parentNode.children,function(c){return c.hasAttribute('data-r')});
    var i=sibs.indexOf(el);
    if(i>0)el.style.setProperty('--d',Math.min(i,6)*90+'ms');
  });
  var targets=$$('[data-r]');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    targets.forEach(function(t){io.observe(t)});
  } else targets.forEach(function(t){t.classList.add('in')});

  /* purchase card (service template) */
  var ack=$('#ack'),go=$('#checkout');
  if(ack&&go){
    function sync(){go.setAttribute('aria-disabled',ack.checked?'false':'true')}
    ack.addEventListener('change',sync);sync();
    go.addEventListener('click',function(e){
      e.preventDefault();
      var msg=$('#buyMsg');
      if(!ack.checked){msg.textContent='Please confirm the terms and scheduling expectations first.';ack.focus();return}
      var pick=$('input[name="len"]:checked');
      msg.textContent='Mockup: this would open secure checkout for the '+pick.value+'.';
    });
  }

  var drifting=$$('[data-drift]');
  if(drifting.length){
    var motion=window.matchMedia('(prefers-reduced-motion: no-preference)');
    var frame=0;

    function updateDrift(){
      frame=0;
      var viewport=window.innerHeight;
      var offsets=drifting.map(function(layer){
        var bounds=layer.parentElement.getBoundingClientRect();
        var center=bounds.top+bounds.height/2;
        var progress=(viewport/2-center)/((viewport+bounds.height)/2);
        var travel=Math.min(14,bounds.height*.018);
        return Math.max(-1,Math.min(1,progress))*travel;
      });
      drifting.forEach(function(layer,index){
        layer.style.setProperty('--drift',offsets[index].toFixed(2)+'px');
      });
    }

    function queueDrift(){
      if(motion.matches&&!frame)frame=window.requestAnimationFrame(updateDrift);
    }

    window.addEventListener('scroll',queueDrift,{passive:true});
    window.addEventListener('resize',queueDrift);
    motion.addEventListener('change',queueDrift);
    queueDrift();
  }

  window.__lihrOk=true;
})();
