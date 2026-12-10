/* Footer wordmark: the dot-matrix logo, with dots that scatter away from the pointer and spring back.
   Reads the dot positions from the same SVG the <img> fallback shows, so no-JS and reduced motion keep the still image. */
(function(){
  var box=document.querySelector('.ft-dots');if(!box)return;
  var ft=box.closest('footer');if(ft)ft.style.overflowX='clip'; /* the canvas is wider than the logo so scattered dots have room; don't let that widen the page */
  var img=box.querySelector('img');if(!img||!window.fetch||!window.Float32Array)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var cv=document.createElement('canvas'),ctx=cv.getContext('2d');if(!ctx)return;
  cv.setAttribute('aria-hidden','true');
  var PAD=48,W=0,H=0,dpr=1,rad=2,step=6,N=0,hx,hy,px,py,vx,vy,tn,isM;
  var mx=-1e4,my=-1e4,inside=false,raf=0,visible=false,src='',vbw=1,vbh=1,pts=null,frame=0;
  var REST='#f4f3ee',HUES=[[18,167,157],[91,151,240],[154,124,240],[240,132,92]];
  function mix(t){t=((t%1)+1)%1*HUES.length;var i=Math.floor(t),f=t-i,a=HUES[i%HUES.length],b=HUES[(i+1)%HUES.length];
    return 'rgb('+Math.round(a[0]+(b[0]-a[0])*f)+','+Math.round(a[1]+(b[1]-a[1])*f)+','+Math.round(a[2]+(b[2]-a[2])*f)+')'}
  function parse(txt){
    var vb=/viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(txt);if(!vb)return null;
    var out={w:+vb[1],h:+vb[2],k:[],m:[]};
    ['k','m'].forEach(function(c){var d=new RegExp('class="'+c+'" d="([^"]*)"').exec(txt);if(!d)return;
      var re=/M(-?[\d.]+) (-?[\d.]+)/g,q;while((q=re.exec(d[1])))out[c].push(+q[1],+q[2])});
    return out.k.length?out:null;
  }
  function load(){
    var s=img.currentSrc||img.src;if(!s||s===src)return layout();
    src=s;fetch(s).then(function(r){return r.text()}).then(function(t){var p=parse(t);if(!p)return;pts=p;vbw=p.w;vbh=p.h;layout()}).catch(function(){});
  }
  function layout(){
    if(!pts)return;
    var w=box.clientWidth;if(w<10)return;
    var sc=w/vbw,h=Math.round(vbh*sc);
    W=w+PAD*2;H=h+PAD*2;dpr=Math.min(window.devicePixelRatio||1,2);
    cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
    cv.style.cssText='position:absolute;left:'+(-PAD)+'px;top:'+(-PAD)+'px;width:'+W+'px;height:'+H+'px;touch-action:pan-y';
    step=10*sc;rad=4.1*sc;
    var nk=pts.k.length/2,nm=pts.m.length/2;N=nk+nm;
    hx=new Float32Array(N);hy=new Float32Array(N);isM=new Uint8Array(N);
    for(var i=0;i<nk;i++){hx[i]=pts.k[i*2]*sc+PAD;hy[i]=pts.k[i*2+1]*sc+PAD}
    for(var j=0;j<nm;j++){hx[nk+j]=pts.m[j*2]*sc+PAD;hy[nk+j]=pts.m[j*2+1]*sc+PAD;isM[nk+j]=1}
    px=new Float32Array(hx);py=new Float32Array(hy);vx=new Float32Array(N);vy=new Float32Array(N);tn=new Float32Array(N);
    if(!cv.parentNode){box.style.position='relative';box.appendChild(cv);img.style.visibility='hidden'}
    draw(performance.now());kick();
  }
  var B=6;
  function draw(now){
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
    var base=now/9000,bk=[],i,b;for(b=0;b<=B+1;b++)bk.push([]);
    for(i=0;i<N;i++){b=Math.round(tn[i]*B);if(isM[i]&&b===0)b=B+1;bk[b].push(i)}
    for(b=0;b<bk.length;b++){var L=bk[b];if(!L.length)continue;
      ctx.fillStyle=b===0?REST:b===B+1?mix(base):mix(base+.12+b/B*.8);ctx.beginPath();
      for(var j=0;j<L.length;j++){var q=L[j];ctx.moveTo(px[q]+rad,py[q]);ctx.arc(px[q],py[q],rad,0,6.2832)}ctx.fill()}
  }
  function tick(now){
    raf=0;var small=W<700,R=Math.max(small?110:80,step*11),R2=R*R,moving=false,force=small?Math.max(12,step*3):Math.max(6,step*1.9);
    for(var i=0;i<N;i++){
      var dx=px[i]-mx,dy=py[i]-my,d2=dx*dx+dy*dy;
      if(inside&&d2<R2){var d=Math.sqrt(d2)||1,f=1-d/R;f*=f;vx[i]+=dx/d*f*force;vy[i]+=dy/d*f*force;tn[i]=Math.min(1,tn[i]+f*.5)}
      vx[i]+=(hx[i]-px[i])*.075;vy[i]+=(hy[i]-py[i])*.075;vx[i]*=.8;vy[i]*=.8;px[i]+=vx[i];py[i]+=vy[i];
      tn[i]*=.965;if(tn[i]<.01)tn[i]=0;
      if(tn[i]>0||Math.abs(vx[i])>.02||Math.abs(vy[i])>.02||Math.abs(hx[i]-px[i])>.3)moving=true;
    }
    // while idle only the coloured M keeps shifting, so redraw less often
    if(moving||inside||(++frame%4===0))draw(now);
    if(visible)raf=requestAnimationFrame(tick);
  }
  function kick(){if(!raf&&visible&&N)raf=requestAnimationFrame(tick)}
  function at(x,y){var r=cv.getBoundingClientRect();mx=x-r.left;my=y-r.top;inside=true;kick()}
  function out(){inside=false;mx=my=-1e4}
  cv.addEventListener('pointermove',function(e){at(e.clientX,e.clientY)});
  cv.addEventListener('pointerleave',out);
  var tt=0,tp=function(e){var t=e.touches[0];if(!t)return;clearTimeout(tt);at(t.clientX,t.clientY)};
  cv.addEventListener('touchstart',tp,{passive:true});cv.addEventListener('touchmove',tp,{passive:true});
  cv.addEventListener('touchend',function(){clearTimeout(tt);tt=setTimeout(out,220)},{passive:true});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible){if(!pts)load();else kick()}},{rootMargin:'150px'}).observe(box);
  else{visible=true;load()}
  var rq=0;addEventListener('resize',function(){if(rq)return;rq=requestAnimationFrame(function(){rq=0;if(pts)load()})});
})();
