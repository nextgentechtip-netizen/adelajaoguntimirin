
(function(){
  var d=document;
  var header=d.getElementById('siteHeader');
  var yr=d.getElementById('year'); if(yr) yr.textContent=new Date().getFullYear();

  // header shadow on scroll
  function onScroll(){ if(header) header.classList.toggle('scrolled', window.scrollY>20); }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  // mobile menu + dropdown
  var btn=d.getElementById('menuBtn'), nav=d.getElementById('mainNav');
  if(btn&&nav){
    btn.addEventListener('click', function(){
      var o=nav.classList.toggle('open'); btn.classList.toggle('open',o); btn.setAttribute('aria-expanded',o);
    });
    var dd=d.querySelector('.has-dd'), tg=d.querySelector('.dd-toggle');
    if(tg) tg.addEventListener('click', function(e){
      if(window.innerWidth<=900){ e.preventDefault(); dd.classList.toggle('open'); }
    });
  }

  // scroll reveal
  var els=[].slice.call(d.querySelectorAll('.reveal'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
    },{threshold:.15, rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(e){ io.observe(e); });
  } else { els.forEach(function(e){ e.classList.add('in'); }); }

  // counters
  function count(el){
    var target=parseFloat(el.getAttribute('data-count')), suf=el.getAttribute('data-suffix')||'';
    var dur=1800, start=null;
    function step(t){
      if(!start) start=t;
      var p=Math.min((t-start)/dur,1), e=1-Math.pow(1-p,3);
      el.textContent=Math.round(target*e)+(p===1?suf:'');
      if(p<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters=[].slice.call(d.querySelectorAll('[data-count]'));
  if('IntersectionObserver' in window){
    var co=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting){ count(en.target); co.unobserve(en.target); } });
    },{threshold:.6});
    counters.forEach(function(c){ co.observe(c); });
  } else { counters.forEach(function(c){ c.textContent=c.getAttribute('data-count')+(c.getAttribute('data-suffix')||''); }); }

  // smooth page transitions
  d.addEventListener('click', function(e){
    var a=e.target.closest('a'); if(!a) return;
    var href=a.getAttribute('href');
    if(!href||a.target==='_blank'||e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0) return;
    if(/^(#|mailto:|tel:|https?:|javascript:)/i.test(href)) return;
    if(a.classList.contains('dd-toggle') && window.innerWidth<=900) return;
    e.preventDefault();
    d.body.classList.add('leaving');
    setTimeout(function(){ window.location.href=href; }, 330);
  });
  window.addEventListener('pageshow', function(e){ if(e.persisted) d.body.classList.remove('leaving'); });

  // contact form
  var form=d.getElementById('contactForm');
  function body(){
    var f=new FormData(form);
    return 'Name: '+f.get('name')+'\nPhone: '+f.get('phone')+'\nEmail: '+(f.get('email')||'-')+'\nMatter: '+(f.get('matter')||'-')+'\n\n'+f.get('message');
  }
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      window.location.href='mailto:lajaguntimirin@yahoo.com?subject='+encodeURIComponent('Website enquiry')+'&body='+encodeURIComponent(body());
    });
    var wa=d.getElementById('waSend');
    if(wa) wa.addEventListener('click', function(){
      if(!form.reportValidity()) return;
      window.open('https://wa.me/2348033314746?text='+encodeURIComponent('Hello, I need legal advice.\n\n'+body()),'_blank');
    });
  }
})();
