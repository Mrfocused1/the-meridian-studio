/* How we work: one swirling line drawn as the page scrolls; each step pops in as the line reaches it.
   Ported from the FP Comms process section. The path is built from the real layout at every width:
   S-curves between steps, one full curl between steps 2 and 3, and where a step has a block under it
   (.proc-slot: the contact form, the work galleries) the line drops down the gutter on that block's right.
   Add ?p=0..1 to the URL to preview a fixed progress. */
(function(){
  var sec=document.getElementById('how');if(!sec)return;
  var list=sec.querySelector('.proc-list'),head=sec.querySelector('.proc-head');
  var steps=[].slice.call(sec.querySelectorAll('.proc-step'));
  var svg=sec.querySelector('.proc-static'),path=svg.querySelector('path'),tip=sec.querySelector('.proc-tip');
  var q=new URLSearchParams(location.search);
  var force=q.has('p')?Math.max(0,Math.min(1,parseFloat(q.get('p'))||0)):null;
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches&&force===null; // no animation: full line, all steps
  // line colour: the whole line cycles through the hero blob's palette over time (independent of scrolling)
  var PAL=['#0b8a82','#4b8be8','#8b6be8','#e8734b'].map(function(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})});
  var CYCLE=12000,dot=tip.querySelector('.proc-dot'),halo=tip.querySelector('.proc-halo'),hue=0,visible=true;
  function paint(t){
    var x=(t/CYCLE%1)*PAL.length,i=Math.floor(x),f=x-i,a=PAL[i],b=PAL[(i+1)%PAL.length];
    f=f*f*(3-2*f); // ease between colours
    var c=a.map(function(v,j){return Math.round(v+(b[j]-v)*f)}).join(',');
    path.style.stroke='rgb('+c+')';dot.style.background='rgb('+c+')';
    halo.style.background='radial-gradient(circle,rgba('+c+',.35),rgba('+c+',0) 70%)';
  }
  paint(0);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    (function tick(t){if(visible)paint(t);hue=requestAnimationFrame(tick)})(0);
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){visible=es[0].isIntersecting}).observe(sec);
  }
  var W=0,H=0,total=0,anchors=[],samples=[],runMax=[],pts=[],PX=[],PY=[],CL=[],STEP=3;
  var cur=0,target=0,raf=0,rq=0,built=false,lastSig='';
  if(!still)sec.setAttribute('data-anim','');

  function sig(){return [sec.offsetWidth,sec.offsetHeight,head.offsetHeight,list.offsetHeight].join()}
  function off(e){var x=0,y=0;while(e&&e!==sec){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return [x,y]} // layout position in section px (ignores reveal transforms)

  function build(){
    W=sec.offsetWidth;H=sec.offsetHeight;
    var desk=W>1100,k=desk?1.8:1;
    var c=steps.map(function(s){
      var so=off(s),n=s.nextElementSibling,slot=null;
      if(n&&n.classList.contains('proc-slot')){var p=off(n);slot={l:p[0],t:p[1],b:p[1]+n.offsetHeight,r:p[0]+n.offsetWidth,fin:parseFloat(n.dataset.in)}}
      // desktop: a step with a block sits beside it, so its point on the line is where the line enters the block (x set below)
      if(desk&&slot)return {x:0,y:slot.t,top:slot.t,bot:slot.b,slot:slot,paired:true};
      var ic=s.querySelector('.proc-ic'),o=off(ic);
      return {x:o[0]+ic.offsetWidth/2,y:o[1]+ic.offsetHeight/2,top:so[1],bot:so[1]+s.offsetHeight,slot:slot};
    });
    function inside(S,x){var ins=Math.min(48,(S.r-S.l)/4);return Math.max(S.l+ins,Math.min(S.r-ins,x))}
    var r=function(n){return Math.round(n*100)/100},ho=off(head);
    var sx=desk?W*.53:c[0].x+34,sy=desk?0:ho[1]+head.offsetHeight+14;
    // entry point of a block: data-in (a fraction of the width) if set, else straight below the previous point
    c.forEach(function(p,i){if(p.paired)p.x=inside(p.slot,isNaN(p.slot.fin)?(i?c[i-1].x:sx):p.slot.fin*W)});
    var d='M'+r(sx)+' '+r(sy),px=sx,py=sy;
    PX=[sx];PY=[sy];
    function C(a,b,e,f,g,h){
      d+=' C'+r(a)+' '+r(b)+' '+r(e)+' '+r(f)+' '+r(g)+' '+r(h);
      for(var j=1;j<=24;j++){var t=j/24,u=1-t,w0=u*u*u,w1=3*u*u*t,w2=3*u*t*t,w3=t*t*t;
        PX.push(w0*px+w1*a+w2*e+w3*g);PY.push(w0*py+w1*b+w2*f+w3*h)}
      px=g;py=h;
    }
    function L(x,y){d+=' L'+r(x)+' '+r(y);PX.push(x);PY.push(y);px=x;py=y}
    var dy=c[0].y-sy;
    C(sx,sy+dy*.6,c[0].x,c[0].y-dy*.6,c[0].x,c[0].y);
    for(var i=0;i<c.length-1;i++){
      var a=c[i],b=c[i+1],s=b.x>a.x?1:-1,my=(a.bot+b.top)/2,mx=(a.x+b.x)/2;
      if(a.paired){
        // behind the block from its entry point to an exit point under the next step, then on to that step
        var S=a.slot,xx=inside(S,b.x),sh=S.b-S.t,bt=b.paired?b.y:b.top-6,g=bt-S.b;
        C(a.x,S.t+sh*.5,xx,S.b-sh*.5,xx,S.b);
        C(xx,S.b+g*.45,b.x,bt-g*.55,b.x,bt);
        if(!b.paired)L(b.x,b.y);
      }else if(a.slot){
        // mobile: the block sits under this step's text; into the block: drop clear of the step's text, enter the block's top edge, run on behind it
        // (the blocks sit above the line), and come out of its bottom edge heading for the next step
        var S=a.slot,ins=Math.min(48,(S.r-S.l)/4),cl=function(x){return Math.max(S.l+ins,Math.min(S.r-ins,x))};
        var ex=cl(a.x),xx=cl(b.x),ab=a.bot+6,bt=b.top-6,g1=S.t-ab,g2=bt-S.b;
        L(a.x,ab);
        var sh=S.b-S.t;
        C(a.x,ab+g1*.55,ex,S.t-g1*.45,ex,S.t);
        C(ex,S.t+sh*.5,xx,S.b-sh*.5,xx,S.b);
        C(xx,S.b+g2*.45,b.x,bt-g2*.55,b.x,bt);
        L(b.x,b.y);
      }else if(i===1){
        // one full curl in this gap: prolate trochoid, loop at the bottom
        var A=19*k,B=34*k,t1=2.83,N=14,dt=2*t1/N;my+=8*k;
        var P=function(t){return [mx+s*(A*t-B*Math.sin(t)),my+B*Math.cos(t)]};
        var V=function(t){return [s*(A-B*Math.cos(t)),-B*Math.sin(t)]};
        var E=P(-t1),vE=V(-t1),lE=Math.hypot(vE[0],vE[1]),L1=.5*Math.abs(E[0]-a.x);
        C(a.x,a.y+(E[1]-a.y)*.75,E[0]-vE[0]/lE*L1,E[1]-vE[1]/lE*L1,E[0],E[1]);
        for(var j=0;j<N;j++){
          var t0=-t1+j*dt,t2=t0+dt,p0=P(t0),p2=P(t2),v0=V(t0),v2=V(t2);
          C(p0[0]+dt/3*v0[0],p0[1]+dt/3*v0[1],p2[0]-dt/3*v2[0],p2[1]-dt/3*v2[1],p2[0],p2[1]);
        }
        var X=P(t1),vX=V(t1),lX=Math.hypot(vX[0],vX[1]),L2=.5*Math.abs(b.x-X[0]);
        C(X[0]+vX[0]/lX*L2,X[1]+vX[1]/lX*L2,b.x,b.y-(b.y-X[1])*.75,b.x,b.y);
      }else{
        var hx=Math.abs(b.x-a.x)*.55;
        C(a.x,a.y+(my-a.y)*.75,mx-s*hx,my,mx,my);
        C(mx+s*hx,my,b.x,b.y-(b.y-my)*.75,b.x,b.y);
      }
    }
    var l=c[c.length-1],ex=W*(desk?.5:.42),ed=H-l.y;
    C(l.x,l.y+ed*.5,ex,H-ed*.5,ex,H);
    path.setAttribute('d',d);
    svg.setAttribute('viewBox','0 0 '+W+' '+H);
    svg.setAttribute('preserveAspectRatio','none');
    path.style.strokeWidth=desk?'10px':'8px';
    pts=c.map(function(p){return [p.x,p.y]});
    CL=[0];for(var q=1;q<PX.length;q++)CL.push(CL[q-1]+Math.hypot(PX[q]-PX[q-1],PY[q]-PY[q-1]));
    total=CL[CL.length-1];path.setAttribute('pathLength',total);
    sec.setAttribute('data-swirl','');
    lastSig=sig();
  }
  // anchors (where each step sits along the line) and the scroll-depth map
  function measure(){
    // sample once; anchors = where each step sits along the line (search forward only)
    samples=[];anchors=[];
    for(var len=0;len<=total;len+=STEP)samples.push(pointAt(len));
    var from=0;
    pts.forEach(function(pt){
      var best=from,bd=1e9;
      for(var m=from;m<samples.length;m++){var p=samples[m],dd=(p.x-pt[0])*(p.x-pt[0])+(p.y-pt[1])*(p.y-pt[1]);if(dd<bd){bd=dd;best=m}}
      anchors.push(best*STEP);from=best;
    });
    // running max of y along the line, so scroll depth maps to drawn length (the curl doubles back)
    runMax=[];var mxY=-1;
    samples.forEach(function(p){if(p.y>mxY)mxY=p.y;runMax.push(mxY)});
    runMax.push(Math.max(mxY,H));
  }
  // point at a distance along the line, from the recorded polyline (binary search); the browser's own
  // getPointAtLength costs ~1ms a call on this path, which froze the page for over a second per re-measure
  function pointAt(len){
    var lo=0,hi=CL.length-1;
    if(len<=0)return {x:PX[0],y:PY[0]};if(len>=CL[hi])return {x:PX[hi],y:PY[hi]};
    while(hi-lo>1){var mid=(lo+hi)>>1;if(CL[mid]<len)lo=mid;else hi=mid}
    var f=(len-CL[lo])/((CL[hi]-CL[lo])||1);
    return {x:PX[lo]+(PX[hi]-PX[lo])*f,y:PY[lo]+(PY[hi]-PY[lo])*f};
  }
  function lenForY(y){
    var n=runMax.length;
    if(y<=runMax[0])return 0;
    if(y>=runMax[n-1])return total;
    var lo=0,hi=n-1;
    while(lo<hi){var mid=(lo+hi)>>1;if(runMax[mid]>=y)hi=mid;else lo=mid+1}
    var a=runMax[lo-1],b=runMax[lo],f=b>a?(y-a)/(b-a):1;
    return Math.min(total,(lo-1+f)*STEP);
  }
  function render(){
    var len=cur*total;
    path.style.strokeDasharray=total;
    path.style.strokeDashoffset=total-len;
    steps.forEach(function(s,i){if(len>=anchors[i]-4)s.setAttribute('data-on','')});
    var p=cur>0.001&&cur<0.999?pointAt(len):null;
    if(p){
      tip.style.left=(p.x/W*100)+'%';tip.style.top=(p.y/H*100)+'%';tip.style.opacity=Math.min(1,Math.max(0,(p.y-40)/80),Math.max(0,(H-p.y-30)/80)); // fade with the line's faded ends
    }else tip.style.opacity=0;
  }
  function calc(){
    if(force!==null)return force;
    var rc=sec.getBoundingClientRect(),vh=innerHeight,y=vh*.8-rc.top;
    // make sure the last step is revealed before the section bottom leaves the viewport
    var y1=pts[0][1],yl=pts[pts.length-1][1],lim=H-.2*vh,e=Math.max(0,yl+8-lim);
    if(e>0&&lim>y1)y+=e*Math.max(0,Math.min(1,(y-y1)/(lim-y1)));
    return Math.max(0,Math.min(1,lenForY(y)/total));
  }
  function loop(){
    target=calc();
    cur+=(target-cur)*.2;
    if(Math.abs(target-cur)<.0005)cur=target;
    render();
    raf=cur!==target?requestAnimationFrame(loop):0;
  }
  function kick(){if(!still&&!raf)raf=requestAnimationFrame(loop)}
  function setup(){
    build();measure();
    if(still){path.style.strokeDasharray='';path.style.strokeDashoffset='';tip.style.opacity=0;return}
    if(!built)cur=force!==null?force:0;   // later rebuilds keep the drawn length and ease to the new target
    built=true;render();kick();
  }
  // layout changed (the form card animating its height, images loading): re-lay and re-measure the line
  // in the same frame, keeping the drawn length and easing to the new target
  function queue(){
    if(rq)return;
    rq=requestAnimationFrame(function(){rq=0;if(sig()===lastSig)return;build();measure();if(!still)render();kick()});
  }
  if(!still)addEventListener('scroll',kick,{passive:true});
  addEventListener('resize',queue);
  addEventListener('load',queue);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(queue);
  if('ResizeObserver' in window){var ro=new ResizeObserver(queue);ro.observe(sec);ro.observe(list);ro.observe(head)}
  setup();
})();

/* smooth scrolling (was set up in story.js) */
(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches||!window.Lenis)return;
var l=new Lenis({lerp:.1,anchors:{offset:-96}});window.__lenis=l;
(function f(t){l.raf(t);requestAnimationFrame(f)})(0);
new MutationObserver(function(){document.body.classList.contains('noscroll')?l.stop():l.start()}).observe(document.body,{attributes:true,attributeFilter:['class']})})();
