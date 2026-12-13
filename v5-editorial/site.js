(function(){
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var mb=$('#menuBtn'),sh=$('#sheet');
  function setMenu(o){sh.classList.toggle('open',o);mb.setAttribute('aria-expanded',o?'true':'false');mb.textContent=o?'Close':'Menu'}
  mb.addEventListener('click',function(){setMenu(!sh.classList.contains('open'))});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sh.classList.contains('open')){setMenu(false);mb.focus()}});
  $$('#sheet a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
  var mq=window.matchMedia('(min-width:901px)');(mq.addEventListener||mq.addListener).call(mq,'change',function(){setMenu(false)});

  /* stagger siblings, then reveal on scroll */
  $$('[data-r]').forEach(function(el){
    var sibs=[].filter.call(el.parentNode.children,function(c){return c.hasAttribute('data-r')});
    var i=sibs.indexOf(el);if(i>0)el.style.setProperty('--d',Math.min(i,6)*90+'ms');
  });
  var t=$$('[data-r]');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    t.forEach(function(x){io.observe(x)});
  }else t.forEach(function(x){x.classList.add('in')});

  /* consultation booking */
  var ack=$('#ack'),go=$('#checkout'),msg=$('#buyMsg');
  if(ack&&go){
    function sync(){go.setAttribute('aria-disabled',ack.checked?'false':'true')}
    ack.addEventListener('change',sync);sync();
    go.addEventListener('click',function(e){e.preventDefault();if(go.getAttribute('aria-disabled')==='true'){msg.textContent='Please confirm you have read the consultation terms.';return}
      var l=$('input[name=len]:checked');msg.textContent='Checkout is not connected in this preview. Selected: '+(l?l.value:'')+'.'});
  }
})();
