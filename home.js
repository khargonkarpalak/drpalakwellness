/* Homepage only: the day that moves as you scroll, and the one-minute breath. */
(function(){
 var calm=matchMedia("(prefers-reduced-motion:reduce)").matches,$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
 var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))},ease=function(x){x=clamp(x,0,1);return x*x*(3-2*x)},lerp=function(a,b,k){return a+(b-a)*k};

 /* ---------- the day ---------- */
 var day=$(".day");
 if(day&&!calm){
  day.classList.add("live");
  var stage=$(".stage",day),beats=$$(".beats li",day),things=$$(".things svg",day),clock=$(".clock",day),hours=$(".hours",day),btns=$$("button",hours),
      T=beats.map(function(b){return+b.dataset.t}),n=T.length,START=345,wins=$$(".win",day);
  hours.hidden=false;
  // time in minutes, sky top, sky bottom, far roofs, near roofs
  var K=[[345,"570128","c2562f","7a2338","3d001b"],[390,"6d1038","f2a25c","b5586a","5a1730"],[560,"a9cfe0","fdeedd","d9b4bb","a35a70"],[780,"bfdbe6","fbeedd","dcbcc2","a8607a"],[990,"f7dcbb","f6b27c","d99a86","8f3a5c"],[1170,"7a0a3f","e0703a","8f2c4c","4a0a2a"],[1230,"3d001b","94044a","560f36","2b0618"],[1290,"22000f","570128","3a0822","18000b"]]
   .map(function(k){return[k[0]].concat(k.slice(1).map(function(h){return[0,2,4].map(function(i){return parseInt(h.substr(i,2),16)})}))});
  function sky(t){for(var i=0;i<K.length-2&&t>K[i+1][0];i++);var a=K[i],b=K[i+1],k=clamp((t-a[0])/(b[0]-a[0]),0,1);
   return[1,2,3,4].map(function(j){return a[j].map(function(v,c){return Math.round(lerp(v,b[j][c],k))})})}
  var lum=function(c){c=c.map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return.2126*c[0]+.7152*c[1]+.0722*c[2]},rgb=function(c){return"rgb("+c.join()+")"};
  var trail=$("#beepath"),bee=$("#bee"),len=trail.getTotalLength(),puts=$$(".put",day),lid=$("#lid"),scr=$("#scr"),rows=$("#rows"),steps=$$(".step",day),last=-1;
  var ACT=[
   function(q){var d=len*q,p=trail.getPointAtLength(d),o=trail.getPointAtLength(Math.min(len,d+3)),l=o.x<p.x;
    bee.setAttribute("transform","translate("+p.x+" "+p.y+") scale("+(l?-1:1)+" 1) rotate("+clamp(Math.atan2(o.y-p.y,Math.abs(o.x-p.x)||1)*40,-30,30)+")");trail.style.strokeDashoffset=0;trail.style.clipPath="none";trail.setAttribute("stroke-dasharray",dots(d))},
   function(q){puts.forEach(function(g,i){var k=ease((q-i*.15)/.18);g.style.opacity=k;g.style.transform="translateY("+(k-1)*70+"px)"})},
   function(q){var k=ease((q-.25)/.5),h=190*Math.cos(k*Math.PI/2),w=14*Math.sin(k*Math.PI),t=292-h;
    lid.setAttribute("d","M66 292L"+(70-w)+" "+t+"Q"+(70-w)+" "+(t-6)+" "+(78-w)+" "+(t-6)+"H"+(288+w)+"Q"+(296+w)+" "+(t-6)+" "+(296+w)+" "+t+"L300 292Z");
    scr.setAttribute("d","M80 "+(292-h*.06)+"L"+(84-w)+" "+(t+h*.06)+"H"+(282+w)+"L286 "+(292-h*.06)+"Z");rows.style.opacity=1-ease(k*2);
    [].forEach.call(rows.children,function(p){p.setAttribute("d",[.25,.45,.65].map(function(f,i){return"M112 "+(t+h*f)+"h"+[90,140,60][i]}).join(""))})},
   function(q){var s=q*4;steps.forEach(function(g,i){var k=(s+i)/2,b=Math.floor(k),m=clamp((k-b)*2,0,1),x=-60+(b+ease(m))*170-i*85,y=Math.sin(Math.PI*m)*24;g.setAttribute("transform","translate("+x+" "+(309-y)+") rotate("+(-y*.45)+") scale(.76)")})},
   function(){}];
  function dots(d){var s="",c=0;while(c<d-14){s+="2 11 ";c+=13}return s+"0 "+(len+50)}
  function draw(){
   var r=day.getBoundingClientRect(),room=r.height-stage.offsetHeight,P=clamp((stage.getBoundingClientRect().top-r.top)/room,0,.99999),f=P*n,i=Math.floor(f),q=f-i,wide=innerWidth>900;
   var t=q<.16?lerp(i?T[i-1]:START,T[i],i?.5+ease(q/.16)*.5:ease(q/.16)):q>.86&&i<n-1?lerp(T[i],T[i+1],ease((q-.86)/.14)*.5):T[i];
   var c=sky(t),dark=lum(c[0])<.3,s=stage.style;
   s.setProperty("--top",rgb(c[0]));s.setProperty("--bot",rgb(c[1]));s.setProperty("--far",rgb(c[2]));s.setProperty("--near",rgb(c[3]));stage.classList.toggle("dark",dark);
   var d=clamp((t-330)/(1160-330),0,1.1),x=wide?lerp(50,97,d):lerp(8,96,d),y=wide?lerp(72,12,Math.sin(Math.PI*Math.min(d,1))):lerp(80,46,Math.sin(Math.PI*Math.min(d,1)));if(d>1)y+=(d-1)*300;
   s.setProperty("--sx",x+"%");s.setProperty("--sy",y+"%");
   var m=clamp((t-1150)/140,0,1);s.setProperty("--moon",m);s.setProperty("--night",clamp((t-1160)/110,0,1));
   wins.forEach(function(w,j){w.style.opacity=clamp((t-1080-j%3*45)/40,0,.95)+clamp((400-t)/50,0,1)*(j%3==1?.8:0)});
   var tt=Math.round(t/5)*5,h=Math.floor(tt/60),mm=("0"+tt%60).slice(-2);clock.firstChild.nodeValue=(h%12||12)+":"+mm;clock.lastChild.textContent=h<12?"am":"pm";
   var up=i==0?1:ease((q-.04)/.13),down=i==n-1?1:1-ease((q-.86)/.12),show=Math.min(up,down);
   things.forEach(function(g,j){var on=j==i;g.style.visibility=on?"visible":"hidden";if(on)g.style.transform="translateY("+(1-show)*104+"%)"});
   ACT[i](clamp((q-.1)/.76,0,1));
   beats.forEach(function(b,j){var on=j==i;b.classList.toggle("on",on);b.style.opacity=on?show:0;b.style.transform=on?"none":""});
   if(i!=last){btns.forEach(function(b,j){j==i?b.setAttribute("aria-current","time"):b.removeAttribute("aria-current")});last=i}
  }
  function go(j,how){var r=day.getBoundingClientRect(),room=r.height-stage.offsetHeight,off=parseFloat(getComputedStyle(stage).top)||0;scrollTo({top:scrollY+r.top-off+room*(j+.5)/n,behavior:how||"smooth"})}
  btns.forEach(function(b,j){b.onclick=function(){go(j)}});
  beats.forEach(function(b,j){b.addEventListener("focusin",function(){if(j!=last)go(j,"auto")})});
  var tick=0,ask=function(){if(!tick)tick=requestAnimationFrame(function(){tick=0;draw()})};
  addEventListener("scroll",ask,{passive:true});addEventListener("resize",ask);draw();
 }

 /* ---------- one minute of breath: in for 4, hum for 6, six times ---------- */
 var orb=$(".orb");
 if(orb){var say=$(".say"),word=$("b",orb),first=say.textContent,timer=0,round=0,on=false;
  function stop(t){clearTimeout(timer);on=false;orb.className="orb";word.textContent=t?"Again":"Start";orb.setAttribute("aria-label","Start one minute of breathing");say.textContent=t||first}
  function inn(){if(round==6)return stop("That was one minute. Notice how you feel now.");round++;orb.className="orb on in";word.textContent="In";say.textContent="Breathe in through your nose. Round "+round+" of 6.";timer=setTimeout(out,4000)}
  function out(){orb.className="orb on out";word.textContent="Hum";say.textContent="Hum gently as you breathe out. Round "+round+" of 6.";timer=setTimeout(inn,6000)}
  orb.onclick=function(){if(on)return stop();on=true;round=0;orb.setAttribute("aria-label","Stop the breathing minute");inn()}}
})();
