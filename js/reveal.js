/* Scroll reveal: content fades and rises in as it enters the viewport.
   Loaded in <head>. Without JS, or with reduced motion, everything is simply visible. */
(function(){
  var d=document,root=d.documentElement;
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var css='html.mrv-wait main,html.mrv-wait footer{visibility:hidden}'+
    '[data-mrv]{opacity:0;translate:0 22px;transition:opacity .8s cubic-bezier(.2,.8,.2,1),translate .8s cubic-bezier(.2,.8,.2,1);transition-delay:var(--mrv-d,0s);will-change:opacity,translate}'+
    '[data-mrv=f]{translate:none}'+
    '[data-mrv].mrv-in{opacity:1;translate:none}';
  var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);
  root.classList.add('mrv-wait');
  var safety=setTimeout(function(){root.classList.remove('mrv-wait')},2500);
  var SEL='h1,h2,h3,h4,p,li,article,details,form,figure,dl,blockquote,table,.imgs,.feat-m,.wmark,.cs-mark,.cl-logo,.live';
  var SKIP='nav,.under,canvas,.proc-list,.rv,[data-no-reveal],script,style,template,dialog,[hidden]';
  function init(){
    var els=[];
    d.querySelectorAll('main,footer').forEach(function(scope){
      scope.querySelectorAll(SEL).forEach(function(el){
        if(el.closest(SKIP))return;
        // feature cards reveal piece by piece, so the card itself is not a target
        if(el.matches('article.feat'))return;
        var p=el.parentElement,a=p&&p.closest(SEL);
        while(a&&a.matches('article.feat'))a=a.parentElement&&a.parentElement.closest(SEL);
        if(a&&scope.contains(a))return;
        var r=el.getBoundingClientRect();
        if(!r.width&&!r.height)return;
        els.push(el);
      });
    });
    var hd=d.querySelector('body>header');
    if(hd){hd.setAttribute('data-mrv','f');requestAnimationFrame(function(){requestAnimationFrame(function(){show(hd,0)})})}
    els.forEach(function(el){el.setAttribute('data-mrv','')});
    clearTimeout(safety);root.classList.remove('mrv-wait');
    var io=new IntersectionObserver(function(es){
      var on=es.filter(function(e){return e.isIntersecting}).sort(function(a,b){
        return (a.boundingClientRect.top-b.boundingClientRect.top)||(a.boundingClientRect.left-b.boundingClientRect.left)});
      on.forEach(function(e,i){io.unobserve(e.target);show(e.target,Math.min(i,9)*80)});
    },{rootMargin:'0px 0px -6% 0px',threshold:.05});
    els.forEach(function(el){io.observe(el)});
  }
  function show(el,delay){
    el.style.setProperty('--mrv-d',delay+'ms');
    el.classList.add('mrv-in');
    // hand the element back to its own styles once it has settled
    setTimeout(function(){el.removeAttribute('data-mrv');el.classList.remove('mrv-in');el.style.removeProperty('--mrv-d')},delay+950);
  }
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init);else init();
})();
