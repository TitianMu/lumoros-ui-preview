/*! Third-party notices: ./liquid-glass-licenses.txt */
import{j as L,n as je,p as Te,q as Ze}from"./chunk-O44OWYBQ.js";var J={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Ht=120,qt=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Xt=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow((u + 2.6) / 1.4, 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow((u * 0.5 + 0.2) / 0.9, 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    shown *= smoothstep(-0.5, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,Qe=.19;function $t(t,e,n,o){let r=s=>s*t*Math.exp(-s/n)+e*Math.exp(-2*s/n);if(t*n/Math.E+e*Math.exp(-96/n)<Qe)return 0;if(r(o)>=Qe)return o;let i=Math.min(n,o);if(r(i)<Qe)return i;let u=o;for(let s=0;s<24;s++){let a=(i+u)/2;r(a)>=Qe?i=a:u=a}return u}var _e;function bt(){if(_e!==void 0)return _e;_e=null;let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),n=document.createElement("canvas"),o=n.getContext("2d");if(!e||!o)return null;let r=(p,c)=>{let d=e.createShader(p);return d?(e.shaderSource(d,c),e.compileShader(d),d):null},i=r(e.VERTEX_SHADER,qt),u=r(e.FRAGMENT_SHADER,Xt),s=e.createProgram();if(!i||!u||!s)return null;if(e.attachShader(s,i),e.attachShader(s,u),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){for(let p of[i,u])e.getShaderParameter(p,e.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",e.getShaderInfoLog(p));return null}e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let a=e.getAttribLocation(s,"aPos");e.enableVertexAttribArray(a),e.vertexAttribPointer(a,2,e.FLOAT,!1,0,0),e.uniform1i(e.getUniformLocation(s,"uPage"),0);let l={};for(let p of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])l[p]=e.getUniformLocation(s,p);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-glass-gather",""),t.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{Se?.end(),_e=null}),_e={canvas:t,gl:e,at:l,tex:null,tw:0,th:0,picture:n,ctx:o},_e}var Se=null;function vt(t,e,n,o){if(!Yt())return null;let r=Te(),i=bt();if(!r||!i)return null;let{canvas:u,gl:s,at:a,picture:l,ctx:p}=i,c=Math.max(120,e.span??J.span),d=c*J.reach,y=Math.max(0,Math.floor(t.x-d)),M=Math.max(0,Math.ceil(e.above??0),Math.floor(t.y-d)),R=Math.min(innerWidth,Math.ceil(t.x+d)),S=Math.min(innerHeight,Math.ceil(t.y+d)),v=R-y,F=S-M;if(v<8||F<8)return null;let f=Math.min(2,devicePixelRatio||1),h=Se?.gather??0;Se?.end();let x=b=>b.hasAttribute("data-glass-skip")||!!e.skip?.(b),U=!1,k=()=>{U=!1,p.setTransform(f,0,0,f,0,0),p.fillStyle=je(document.body),p.fillRect(0,0,v,F),Ze(p,document.body,{origin:{left:y,top:M},region:{left:y,top:M,right:R,bottom:S},skip:x,onStale:()=>void(U=!0)}),s.texSubImage2D(s.TEXTURE_2D,0,0,0,s.RGBA,s.UNSIGNED_BYTE,l),s.generateMipmap(s.TEXTURE_2D)},W=()=>document.getAnimations().some(b=>{if(b.playState!=="running")return!1;let D=b.effect?.target;if(!D)return!1;for(let G=D;G;G=G.parentElement)if(x(G))return!1;let K=D.getBoundingClientRect();return K.width>0&&K.height>0&&K.right>y&&K.left<R&&K.bottom>M&&K.top<S});l.width=Math.round(v*f),l.height=Math.round(F*f),u.width=l.width,u.height=l.height,u.style.left=`${y}px`,u.style.top=`${M}px`,u.style.width=`${v}px`,u.style.height=`${F}px`,s.viewport(0,0,u.width,u.height),s.activeTexture(s.TEXTURE0),!i.tex||i.tw!==l.width||i.th!==l.height?(i.tex&&s.deleteTexture(i.tex),i.tex=s.createTexture(),s.bindTexture(s.TEXTURE_2D,i.tex),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texStorage2D(s.TEXTURE_2D,Math.floor(Math.log2(Math.max(l.width,l.height)))+1,s.RGBA8,l.width,l.height),i.tw=l.width,i.th=l.height):s.bindTexture(s.TEXTURE_2D,i.tex),k();let q=performance.now(),N=L(c/600,.25,1),ne=.5*d/Math.sqrt(J.tight);s.uniform2f(a.uRes,v,F),s.uniform1f(a.uDpr,f),s.uniform2f(a.uO,t.x-y,t.y-M),s.uniform1f(a.uSpan,c),s.uniform1f(a.uReach,d),s.uniform1f(a.uScale,N),s.uniform1f(a.uWidth,ne);let Z=J.pull,ie=J.falloff*c,ee=(e.haze??J.haze)*N;s.uniform2f(a.uLean,Z,J.falloff),s.uniform4f(a.uWave,e.haze??J.haze,J.crest,J.trough,J.wake),s.uniform1f(a.uSplit,J.split);let H=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0,A="",$=()=>{let b=e.keep?.getBoundingClientRect(),D=b?`${b.left},${b.top},${b.width},${b.height}`:"";!b||D===A||(A=D,s.uniform4f(a.uKeep,b.left+b.width/2-y,b.top+b.height/2-M,b.width/2,b.height/2),s.uniform1f(a.uKeepR,Math.min(b.width/2,b.height/2,H)))};s.uniform4f(a.uKeep,0,0,0,0),s.uniform1f(a.uKeepR,0),$();let Q=performance.now(),z=!1,ae=()=>{},Y=()=>{z||(z=!0,ae(),removeEventListener("scroll",oe,{capture:!0}),removeEventListener("resize",Y),u.remove(),Se===g&&(Se=null))},oe=()=>{o?.()||Y()},g={end:Y,gather:h};Se=g;let B=!0,V=()=>{if(z)return!1;let b=performance.now();o?.()||(U?k():b-q>=Ht&&(q=b,W()&&k())),e.keep?.isConnected&&!o?.()&&$();let D=n(b-Q,h,d);if(!D)return Y(),!1;g.gather=D.gather;let K=D.ring>0?d:$t(Math.abs(D.gather)*Z,Math.abs(D.haze)*ee,ie,d);if(K<=0)return B||(B=!0,s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT)),!0;B=!1,s.uniform1f(a.uGather,D.gather),s.uniform1f(a.uHaze,D.haze),s.uniform1f(a.uFront,D.front),s.uniform1f(a.uRing,D.ring),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT);let G=Math.max(0,Math.floor((t.x-y-K-1)*f)),ye=Math.min(u.width,Math.ceil((t.x-y+K+1)*f)),I=Math.max(0,Math.floor((t.y-M-K-1)*f)),ue=Math.min(u.height,Math.ceil((t.y-M+K+1)*f)),fe=ye-G<u.width||ue-I<u.height;return fe&&(s.enable(s.SCISSOR_TEST),s.scissor(G,u.height-ue,Math.max(0,ye-G),Math.max(0,ue-I))),s.drawArrays(s.TRIANGLES,0,3),fe&&s.disable(s.SCISSOR_TEST),!0};return addEventListener("scroll",oe,{capture:!0,passive:!0}),addEventListener("resize",Y),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),document.body.appendChild(u),ae=r.drive(V),{end:Y,canvas:u}}function Yt(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!Te()&&!!bt()}function xt(t,e={}){Se||vt(t,e,()=>null)?.end()}var gt=2;function wt(t,e={}){let n=0,o=0,r=0,i=0,u=!1,s=vt(t,e,(a,l,p)=>({gather:n,haze:o,front:r*p,ring:i}),()=>u);return s&&{lean:(a,l=a)=>{n=L(a,0,gt),o=L(l)},ripple:(a,l)=>{r=L(a),i=L(l,0,gt)},still:()=>void(u=!0),end:s.end,canvas:s.canvas}}var yt={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function Tt(t){let e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:yt.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:yt.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function st(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function lt(t,e,n,o){let r=(i,u,s)=>{let a=1-i;return 3*a*a*i*u+3*a*i*i*s+i*i*i};return i=>{if(i<=0)return 0;if(i>=1)return 1;let u=0,s=1;for(let a=0;a<24;a++){let l=(u+s)/2;r(l,t,n)<i?u=l:s=l}return r((u+s)/2,e,o)}}var St=lt(.22,1,.36,1),Xe=[.22,1,.36,1],Rt=St;function Vt(t){let e=t.easeX1??.22,n=t.easeY1??1,o=t.easeX2??.36,r=t.easeY2??1;return e===.22&&n===1&&o===.36&&r===1?St:((e!==Xe[0]||n!==Xe[1]||o!==Xe[2]||r!==Xe[3])&&(Xe=[e,n,o,r],Rt=lt(Math.min(Math.max(e,0),1),n,Math.min(Math.max(o,0),1),r)),Rt)}var Et=lt(.42,0,.58,1),te=(t,e,n)=>{let o=Math.min(Math.max((n-t)/(e-t),0),1);return o*o*(3-2*o)};function ut(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var Be=60,Kt=1.4,jt=.22,Zt=.5,Qt=100,Jt=.45,en=.2,tn=.55;function At(t,e,n,o,r,i,u){let s=st(r),a=Math.min(Math.max(t,0),1)*s,l=a-r.anticipation,p=te(0,Math.max(r.anticipation,.001),a),c=Math.min(Math.max(l/r.travel,0),1),d=Vt(r)(c),y=r.type==="center",M=r.type==="horizontal",R=y?1:Kt,S=e.x+e.w/2,v=e.y+e.h/2,F=Math.min(e.w,e.h)/2,f=M?e.h:e.w,h=y?0:Math.max(0,f/2-F),x=M?Math.PI/2:0,U=Math.cos(x),k=Math.sin(x),W=0;if(!y&&i){let V=M?i.y-v:i.x-S;W=Math.min(Math.max(V/Math.max(f/2,1),-1),1)}let q=W*f/2*r.orientation,N=W*r.orientation*Jt,ne=x+N,Z=te(0,.45,d),ie=Math.cos(ne),ee=Math.sin(ne),H=0;for(let V=0;V<4;V++){let b=(V&1?n:0)-S-q*U,D=(V&2?o:0)-v-q*k;H=Math.max(H,Math.hypot((ie*b+ee*D)*R,-ee*b+ie*D))}let A=H+(r.swell+Be)*R,$=1-te(en,tn,c),Q=F+Math.max(r.launchGap,0),z=l<0?Q+r.inhale*(1-p):Q+(A+Qt-Q)*d,ae=Math.min(Zt*Math.max(r.gatherGlow,0),1),Y=F-r.rimSoftness,oe=H+(r.rimSoftness+r.swell)*R,g=u??ut(),B=te(0,.1,d);return g.ox=S+q*B*U,g.oy=v+q*B*k,g.tilt=x+N*B,g.spine=h*(1-Z),g.radius=z,g.moved=d,g.squash=1+(R-1)*te(0,.5,d),g.time=a,g.energy=te(0,.05,c)*$,g.swell=r.swell*te(0,.3,d),g.width=n,g.height=o,g.gravity=r.pull*p*(1-te(0,jt,l)),g.glow=l<0?ae*p:(ae+(1-ae)*te(0,.07,c))*$,g.clearRadius=Y+(oe-Y)*Et((l-r.linger)/Math.max(r.rimFade,.01)),g.hairClearRadius=Y+(oe-Y)*Et((l-r.linger-r.hairlineLinger)/Math.max(r.hairlineFade,.01)),g.rim=r.rimStrength*te(0,.1,c)*(1-te(.9,1,a/s)),g.sparkle=te(0,Math.max(r.anticipation,.001)*.35,a),g.flying=Math.max(l,0),g.launched=l>0,g.hasCleared=z>A,g.ring=y,g.sideways=M,g.hold=y?F:0,g}var Ae=7,nn=new Float32Array(Ae*3),it=(t,e,n)=>{let o=Math.sin(t*e+n)*43758.5453;return o-Math.floor(o)};function Mt(t,e,n,o,r){let i=Math.max(e/2-o,0),u=Math.max(n/2-o,0),s=4*(i+u+.5*Math.PI*o),a=nn;for(let l=0;l<Ae;l++){let p=it(l,12.9898,1.3),c=it(l,78.233,4.1),d=it(l,39.425,2.7),y=s*(l+.35*p)/Ae+t*(-22+44*c)*(1+2*r),M=s/Ae*(.2+.25*d),R=(.25+.3*r)*Math.sin(t*(1.1+1.2*p)*(1+r)+l*2.4);a[l*3]=y,a[l*3+1]=M,a[l*3+2]=(.2+2.6*c)*(1+R)}return a}var rn=.22,an=.3,Je=(t,e,n)=>{let o=Math.sin(t*12.9898+e*78.233+n*37.719)*43758.5453;return o-Math.floor(o)};function Pt(t){let e=[];for(let n=0;n<Math.round(t.particleCount);n++){let o=n+1,r=u=>o*u%1,i=r(.5497004779);e.push({index:o,column:(r(.7548776662)*2-1)*.92,heading:r(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(r(.8191725134)),drift:15+50*r(.6710436067),sway:3+11*r(.4142135624),swayRate:2.5+3.5*r(.7320508076),twinkleRate:8+12*r(.2360679775),phase:r(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*r(.6457513111)),size:t.particleSize*(.55+.45*i*i),brightness:.3+.7*r(.6055512755),hop:.16+.14*r(.1231056256),hopOffset:r(.472135955)})}return e}function Ft(t,e,n,o,r={x:0,y:0,a:0}){let i=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),u=t.brightness*(.7+.3*i),s=Math.min(Math.max(o.particleSpread,0),1),a=n.x+n.w/2,l=n.y+n.h/2;if(!e.launched){let f=e.time/t.hop+t.hopOffset,h=Math.floor(f),x=f-h,U=te(0,.25,x)*(1-te(.55,1,x)),k=1-te(o.anticipation*.75,o.anticipation,e.time),W=e.sparkle*U*k*u*o.gatherDots;if(e.ring){let g=Je(t.index,h,1)*2*Math.PI,B=Math.min(n.w,n.h)/2+o.particleGap+o.particleFlight,b=B+Math.max(o.particleReach-B,0)*Je(t.index,h,2)-o.particleFlight*x*x;return r.x=a+Math.cos(g)*b,r.y=l+Math.sin(g)*b,r.a=W,r}let q=(e.sideways?n.h:n.w)/2,N=(e.sideways?n.w:n.h)/2,ne=(Je(t.index,h,1)*2-1)*(q+24),Z=o.particleGap+o.particleFlight,ie=Z+Math.max(o.particleReach-Z,0)*Je(t.index,h,2),ee=Math.min(n.w,n.h)/2,H=N+ie,A=Math.min(Math.max(ne,-q+ee),q-ee),$=e.sideways?a+H:a+ne,Q=e.sideways?l+ne:l-H,z=(e.sideways?a+N:a+A)-$,ae=(e.sideways?l+A:l-N)-Q,Y=Math.max(Math.hypot(z,ae),1),oe=o.particleFlight*x*x;return r.x=$+z/Y*oe,r.y=Q+ae/Y*oe,r.a=W,r}let c=(1-te(t.life*.55,t.life,e.flying))*u,d=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){let f=Math.min(n.w,n.h)/2,h=f+((e.radius-f)*t.pace+t.drift*e.flying)*s,x=Math.cos(t.heading),U=Math.sin(t.heading);return r.x=e.ox+x*h-U*d,r.y=e.oy+U*h+x*d,r.a=c,r}let y=Math.min(n.w,n.h)/2,M=1+rn*e.moved*t.pace*s,R=t.column*(e.sideways?n.h:n.w)/2*M+d,S=(y+(e.radius-y)*t.pace*s)*(1-an*t.column*t.column)+t.drift*e.flying*s,v=Math.cos(e.tilt),F=Math.sin(e.tilt);return r.x=e.ox+v*R+F*S,r.y=e.oy+F*R-v*S,r.a=c,r}function et(t){let e=a=>{let l=a/255;return l<=.04045?l/12.92:Math.pow((l+.055)/1.055,2.4)},[n,o,r]=[e(t[0]),e(t[1]),e(t[2])],i=Math.cbrt(.4122214708*n+.5363325363*o+.0514459929*r),u=Math.cbrt(.2119034982*n+.6806995451*o+.1073969566*r),s=Math.cbrt(.0883024619*n+.2817188376*o+.6299787005*r);return[.2104542553*i+.793617785*u-.0040720468*s,1.9779984951*i-2.428592205*u+.4505937099*s,.0259040371*i+.7827717662*u-.808675766*s]}var ct=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,on=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,sn=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,ln=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform vec3 uLumps[${Ae}];
out vec4 outColor;

const float coverZone = ${Be.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${Ae}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // \u2500\u2500\u2500 The two screens, through the swell (waveLens) \u2500\u2500\u2500
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // \u2500\u2500\u2500 The colour (waveBand) \u2500\u2500\u2500
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow((d - 30.0) / 50.0, 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow((d + 84.0) / 72.0, 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow((d + 8.0) / 26.0, 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    vec3 hair = mix(oklabToSRGB(rimLab), vec3(1.0), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition \u2014
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,un=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,cn=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  outColor = vec4(vec3(1.0) * a * cov, a * cov);
}`;function Ct(t,e,n){let o=t.createShader(e);if(t.shaderSource(o,n),t.compileShader(o),!t.getShaderParameter(o,t.COMPILE_STATUS))throw new Error(`${e===t.VERTEX_SHADER?"vertex":"fragment"} shader: ${t.isContextLost()?"context lost":t.getShaderInfoLog(o)}`);return o}function tt(t,e,n){let o=t.createProgram();if(t.attachShader(o,Ct(t,t.VERTEX_SHADER,e)),t.attachShader(o,Ct(t,t.FRAGMENT_SHADER,n)),t.bindAttribLocation(o,0,"aPos"),t.bindAttribLocation(o,0,"aDot"),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(o)||"link");let r=new Map;return{p:o,loc:u=>(r.has(u)||r.set(u,t.getUniformLocation(o,u)),r.get(u))}}var hn=["uC0","uC1","uC2","uR0","uR1","uR2"],Me=7;function kt(t){let e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}var nt=class{constructor(e,n={}){this.canvas=e;this.alpha=!!n.alpha;let o=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!o,this.gl=o,!o){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=tt(o,ct,ln),this.blur=tt(o,ct,on),this.copy=tt(o,ct,sn),this.dot=tt(o,un,cn),this.quad=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,this.quad),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW),this.dots=o.createBuffer()}gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,n,o,r=!1){let i=this.gl,u=i.createTexture();return i.bindTexture(i.TEXTURE_2D,u),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o?i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,o):i.texImage2D(i.TEXTURE_2D,0,i.RGBA,e,n,0,i.RGBA,i.UNSIGNED_BYTE,null),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,r?i.LINEAR_MIPMAP_LINEAR:i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),r&&i.generateMipmap(i.TEXTURE_2D),u}target(e,n){let o=this.gl,r=this.texture(e,n),i=o.createFramebuffer();return o.bindFramebuffer(o.FRAMEBUFFER,i),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,r,0),{tex:r,fb:i,w:e,h:n}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let n=this.gl;n.useProgram(e.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(e,n,o,r,i){let u=this.gl,s=n/this.sizePt.w,a=r*s,l=Math.max(1,Math.round(a/5)),p=Math.max(1,Math.round(n/l)),c=Math.max(1,Math.round(o/l)),d=i;(!d||d.w!==p||d.h!==c)&&(this.drop(d),d=this.target(p,c));let y=this.scratch(p,c);u.viewport(0,0,p,c),u.bindFramebuffer(u.FRAMEBUFFER,d.fb),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,e),u.useProgram(this.copy.p),u.uniform1i(this.copy.loc("uTex"),0),u.uniform1f(this.copy.loc("uLod"),Math.log2(l)),this.quadDraw(this.copy);let M=a/l;return u.useProgram(this.blur.p),u.uniform1i(this.blur.loc("uTex"),0),u.uniform1f(this.blur.loc("uSigma"),Math.max(M,.01)),u.bindFramebuffer(u.FRAMEBUFFER,y.fb),u.bindTexture(u.TEXTURE_2D,d.tex),u.uniform2f(this.blur.loc("uStep"),1/p,0),this.quadDraw(this.blur),u.bindFramebuffer(u.FRAMEBUFFER,d.fb),u.bindTexture(u.TEXTURE_2D,y.tex),u.uniform2f(this.blur.loc("uStep"),0,1/c),this.quadDraw(this.blur),u.bindFramebuffer(u.FRAMEBUFFER,null),d}scratches=new Map;scratch(e,n){let o=`${e}x${n}`,r=this.scratches.get(o);return r||(r=this.target(e,n),this.scratches.set(o,r)),r}setScreen(e,n,o,r,i="content"){if(!this.ok)return;let u=this.gl,{w:s,h:a}=kt(e);this.sizePt.w=n,this.sizePt.h=o;let l=this.screens[i];l&&(l.w!==s||l.h!==a)&&(this.dropScreen(l),l=null),l?(u.bindTexture(u.TEXTURE_2D,l.sharp),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,e),u.generateMipmap(u.TEXTURE_2D)):l={sharp:this.texture(s,a,e,!0),near:null,far:null,w:s,h:a},l.near=this.blurred(l.sharp,l.w,l.h,Me,l.near),l.far=this.blurred(l.sharp,l.w,l.h,Math.max(r,Me),l.far),this.screens[i]=l,this.farBlur=r}setSize(e,n){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(n,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,n,o,r){if(!this.ok)return;let i=this.screens[e];if(!i)return;let{w:u,h:s}=kt(n);if(o<0||r<0||o+u>i.w||r+s>i.h)return;let a=this.gl;a.bindTexture(a.TEXTURE_2D,i.sharp),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texSubImage2D(a.TEXTURE_2D,0,o,r,a.RGBA,a.UNSIGNED_BYTE,n),a.generateMipmap(a.TEXTURE_2D)}reblur(e){if(!this.ok)return;let n=this.screens[e];n&&(n.near=this.blurred(n.sharp,n.w,n.h,Me,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,Me),n.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(let n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(e,Me),n.far))}}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,n,o,r,i={}){if(!this.ok)return;let u=this.screens.content;if(!u&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}let s=i.same?u:this.screens.revealed??u,a=this.gl,l=this.canvas.width,p=this.canvas.height;a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,l,p),a.disable(a.BLEND);let c=this.main;a.useProgram(c.p);let d=u?null:this.blankTexture();for(let h=0;h<6;h++){let x=h<3?u:s,U=x?h%3===0?x.sharp:h%3===1?x.near.tex:x.far.tex:d;a.activeTexture(a.TEXTURE0+h),a.bindTexture(a.TEXTURE_2D,U),a.uniform1i(c.loc(hn[h]),h)}a.uniform2f(c.loc("uSize"),this.sizePt.w,this.sizePt.h),a.uniform2f(c.loc("uPx"),l,p);let y=!!e;if(a.uniform1i(c.loc("uLive"),y?1:0),!e){a.uniform1i(c.loc("uRevealed"),0),this.quadDraw(c);return}let M=u?Math.min(Math.max(i.gain??1,0),1):0,R=e.energy*M,S=e.gravity*M,v=this.field;v[0]=e.ox,v[1]=e.oy,v[2]=e.spine,v[3]=e.radius,v[4]=e.squash,v[5]=e.time,v[6]=R,v[7]=e.swell,v[8]=e.width,v[9]=e.height,v[10]=S,v[11]=e.glow,v[12]=e.clearRadius,v[13]=e.rim,v[14]=e.tilt,v[15]=e.ring?1:0,v[16]=e.hold,v[17]=e.launched?1:0,v[18]=e.hairClearRadius,a.uniform1fv(c.loc("uF"),v);let F=R>0;a.uniform1i(c.loc("uContent"),e.hasCleared?0:1),a.uniform1i(c.loc("uRevealed"),e.launched?1:0),a.uniform1i(c.loc("uLens"),F||S>0?1:0),a.uniform1i(c.loc("uSame"),i.same||s===u?1:0),a.uniform1i(c.loc("uRound"),i.round?1:0),a.uniform1f(c.loc("uFloor"),Math.min(Math.max(i.floor??(this.alpha?0:1),0),1)),a.uniform1f(c.loc("uRelease"),Math.max(i.release??0,0)),a.uniform1f(c.loc("uAmplitude"),n.amplitude),a.uniform1f(c.loc("uLensWidth"),n.lensWidth),a.uniform1f(c.loc("uAberration"),n.aberration),a.uniform1f(c.loc("uBlur"),F?Math.max(n.blur,Me):0),a.uniform1f(c.loc("uBlurAhead"),n.blurAhead),a.uniform1f(c.loc("uBlurBehind"),n.blurBehind),a.uniform1f(c.loc("uNear"),Me);let f=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let h=0;h<f;h++)this.pal.set(et(n.palette.colors[h]),h*3);this.ahead.set(et(n.palette.ahead)),this.behind.set(et(n.palette.behind))}if(a.uniform3fv(c.loc("uPal"),this.pal),a.uniform1i(c.loc("uPalCount"),Math.max(f,1)),a.uniform3fv(c.loc("uAhead"),this.ahead),a.uniform3fv(c.loc("uBehind"),this.behind),a.uniform1f(c.loc("uLead"),n.lead),a.uniform1f(c.loc("uTail"),n.tail),a.uniform1f(c.loc("uStrength"),n.strength),a.uniform1f(c.loc("uRimWidth"),n.rimWidth),a.uniform1f(c.loc("uRimSoftness"),n.rimSoftness),a.uniform1f(c.loc("uCorner"),n.cornerRadius),a.uniform1f(c.loc("uUneven"),n.rimUnevenness),a.uniform1f(c.loc("uPulse"),n.rimPulse),a.uniform1f(c.loc("uHairW"),n.hairlineWidth),a.uniform1f(c.loc("uHairO"),n.hairlineOpacity),a.uniform1f(c.loc("uHairWhite"),n.hairlineWhite),a.uniform3fv(c.loc("uLumps"),o),this.quadDraw(c),r&&r.count>0){let h=this.dot;a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),a.useProgram(h.p),a.uniform2f(h.loc("uSize"),this.sizePt.w,this.sizePt.h);let x=l/this.sizePt.w;a.uniform1f(h.loc("uScale"),x),a.uniform1f(h.loc("uPoint"),Math.ceil((n.particleSize+1)*x)+2),a.bindBuffer(a.ARRAY_BUFFER,this.dots),this.dotsSize<r.data.length&&(a.bufferData(a.ARRAY_BUFFER,r.data.byteLength,a.DYNAMIC_DRAW),this.dotsSize=r.data.length),a.bufferSubData(a.ARRAY_BUFFER,0,r.data,0,r.count*3),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,3,a.FLOAT,!1,0,0),a.drawArrays(a.POINTS,0,r.count),a.disable(a.BLEND)}}prime(e,n,o,r,i={}){if(!this.ok)return;let u=this.gl;u.enable(u.SCISSOR_TEST),u.scissor(0,0,1,1),this.render(e,n,o,r,i),u.disable(u.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(let n of this.scratches.values())this.drop(n);this.scratches.clear();for(let n of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(n.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}};var mn=["top","bottom","left","right","center"],me={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},fn=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,Lt=200,at=["pointerdown","wheel","keydown"],dn=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,pn=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,De;function _t(){if(De!==void 0)return De;De=null;let t=document.createElement("canvas"),e=t.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!e)return null;let n=(a,l)=>{let p=e.createShader(a);return p?(e.shaderSource(p,l),e.compileShader(p),p):null},o=n(e.VERTEX_SHADER,dn),r=n(e.FRAGMENT_SHADER,pn),i=e.createProgram();if(!o||!r||!i)return null;if(e.attachShader(i,o),e.attachShader(i,r),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(r)),null;e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let u=e.getAttribLocation(i,"a");e.enableVertexAttribArray(u),e.vertexAttribPointer(u,2,e.FLOAT,!1,0,0);let s={};for(let a of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])s[a]=e.getUniformLocation(i,a);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{t.remove(),De=void 0}),Bt(),De={canvas:t,gl:e,at:s,hue:Math.random()*.4,born:performance.now()},De}function Bt(){if(document.querySelector("style[data-sweep-css]"))return;let t=document.createElement("style");t.setAttribute("data-sweep-css",""),t.textContent=fn,document.head.appendChild(t)}function ot(t){let e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=e.nextNode();for(;n;){let o=!0;if(!t.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){let r=getComputedStyle(n),i=r.getPropertyValue("view-transition-name");i&&i!=="none"&&(n.setAttribute("data-sweep-unnamed",""),t.add(n)),o=r.display!=="none"}n=o?e.nextNode():gn(e)}}function gn(t){do if(t.nextSibling())return t.currentNode;while(t.parentNode());return null}function Dt(t){for(let e of t)e.removeAttribute("data-sweep-unnamed");t.clear()}var $e,bn=393*852,vn=9e6,xn={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function Ut(){if($e!==void 0)return $e;$e=null;let t=document.createElement("canvas"),e=new nt(t,{alpha:!0});if(!e.ok)return null;t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let n=()=>{let r=document.createElement("canvas");return r.setAttribute("aria-hidden","true"),r.setAttribute("data-glass-skip",""),r.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",r},o={canvas:t,renderer:e,pictures:[n(),n()],cut:null};t.addEventListener("webglcontextlost",()=>{t.remove();for(let r of o.pictures)r.remove();$e=void 0}),Bt();try{let r=document.createElement("style");r.setAttribute("data-sweep-cut",""),document.head.appendChild(r);let i=r.sheet;i&&(i.insertRule("html[data-sweep]::view-transition-old(root) {}",0),i.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),o.cut=[i.cssRules[0],i.cssRules[1]])}catch{}return $e=o,o}var wn=t=>{let[e,n,o]=zt(t);return[e*255,n*255,o*255]},rt=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n];function yn(t,e){if(t){let[o,r,i,u]=[0,1,2,3].map(s=>wn(t[s%t.length]));return{colors:[r,i,o,u,r,rt(i,u,.5),rt(r,o,.5)],ahead:u,behind:o}}let n=o=>[0,1,2].map(r=>L(e.a[r]+e.b[r]*Math.cos(2*Math.PI*(e.c[r]*o+e.d[r])))*255);return{colors:[0,1,2,3,4,5,6].map(o=>n(o/7)),ahead:rt(n(.2),[255,255,255],.45),behind:rt(n(.7),[0,0,0],.3)}}function Rn({point:t,keep:e,under:n,span:o,above:r,work:i,change:u,S:s,from:a,colors:l,taken:p,engine:c,w:d}){xe=!0;let y=e instanceof HTMLElement?e:null,M=y?.contains(document.activeElement)?document.activeElement:null;y&&(y.inert=!0);let R=()=>{!y||!y.inert||(y.inert=!1,M?.isConnected&&document.activeElement===document.body&&M.focus({preventScroll:!0}))},{canvas:S,renderer:v,pictures:F}=d,f=document.documentElement,h=innerWidth,x=innerHeight,U=p?.lean.canvas.isConnected?p:null,k=U?U.lean:mt(t,o,e,r),W=U?.gather??0,q=U?.haze??0,N=It(e,t,s.sink,W),ne=()=>s.beat>0?Ue(s.beat):void 0,Z=a==="center",ie=Z?"center":a==="left"||a==="right"?"horizontal":"vertical",ee=a==="right",H=a==="top",A=L(Math.sqrt(h*x/bn),.6,2.2),$=h/A,Q=x/A,z=Tt(ie),ae=z;for(let[m,E]of Object.entries({...xn,...s.wave}))typeof E=="number"&&Number.isFinite(E)&&(ae[m]=E);z.palette=yn(l,s.palette),z.cornerRadius=0,z.hairlineWidth/=Math.sqrt(A),z.particleSize/=Math.sqrt(A);let Y=st(z),oe=Pt(z),g={data:new Float32Array(oe.length*3),count:0},B=ut(),V={x:0,y:0,a:0},b=Z&&n?.isConnected?n.getBoundingClientRect():null,D=ee?h-t.x:t.x,K=H?x-t.y:t.y,G;if(Z)G=b&&b.width>0?{x:b.left,y:b.top,w:b.width,h:b.height}:{x:D-29*A,y:K-29*A,w:58*A,h:58*A};else if(ie==="horizontal"){let m=Math.min(x*.5,240*A);G={x:-20*A,y:K-m/2,w:40*A,h:m}}else{let m=Math.min(h-48*A,345*A);G={x:D-m/2,y:x-20*A,w:m,h:40*A}}let ye={x:G.x/A,y:G.y/A,w:G.w/A,h:G.h/A},I=Math.min(2,devicePixelRatio||1,Math.sqrt(vn/(h*x))),ue=Math.max(1,Math.round(h*I)),fe=Math.max(1,Math.round(x*I)),Re=m=>m.hasAttribute("data-glass-skip")||m===e,Fe=(m,E)=>{let T=F[m];T.isConnected||document.body.appendChild(T),(T.width!==ue||T.height!==fe)&&(T.width=ue,T.height=fe);let C=T.getContext("2d");return C?(C.setTransform(ee?-I:I,0,0,H?-I:I,ee?ue:0,H?fe:0),C.globalAlpha=1,C.fillStyle=je(document.body),C.fillRect(0,0,h,x),Ze(C,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:h,bottom:x},skip:Re}),v.setScreen(T,$,Q,z.blur,E),!0):!1};S.width=ue,S.height=fe,S.style.width=`${h}px`,S.style.height=`${x}px`,S.style.transform=ee||H?`scale(${ee?-1:1}, ${H?-1:1})`:"",v.clear();let Ce=(m=0,E=0)=>{let T=B.radius-Be;if(T<=0)return"none";let C=[],O=(w,_)=>C.push(`${(w-m).toFixed(1)}px ${(_-E).toFixed(1)}px`);for(let[w,_]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])O(w*h,_*x);let X=Math.cos(B.tilt),P=Math.sin(B.tilt);for(let w=0;w<=56;w++){let _=w/56*Math.PI*2,j=((Math.cos(_)>=0?B.spine:-B.spine)+T*Math.cos(_))/B.squash,ge=T*Math.sin(_),He=(B.ox+X*j-P*ge)*A,qe=(B.oy+P*j+X*ge)*A;O(ee?h-He:He,H?x-qe:qe)}return`polygon(evenodd, ${C.join(", ")})`},We=Be+z.swell+12,se="waiting",ze=performance.now(),Ge=0,re=0,Ye=0,ke=1,ce={gather:W,haze:q},be=!1,de=null,pe=null,ve=new Set,we=()=>{for(let m of d.cut??[])m.style.clipPath=""},he=()=>{let m=!!de&&!B.hasCleared;de?.skipTransition(),k?.end(),k=null,R(),m&&be&&(be=!1,Fe(1,"content"))},Le=m=>{he(),m instanceof PointerEvent&&m.isPrimary&&m.button===0&&Gt(m)},Ee=()=>{de=null,pe?.cancel(),pe=null,we();for(let m of at)removeEventListener(m,Le,!0);f.removeAttribute("data-sweep"),Dt(ve),e?.removeAttribute("data-sweep-kept"),se==="run"&&he()},Ie=()=>{Ye=performance.now(),ke=ce.gather,se="run"},Ve=m=>m.catch(()=>{}).then(()=>{he(),be=!1,Fe(0,"content"),requestAnimationFrame(Ie)}),Oe=()=>{se="turn",k?.still(),Fe(0,"content"),document.body.appendChild(S),ot(ve),f.setAttribute("data-sweep",""),b&&e?.setAttribute("data-sweep-kept","");let m=Promise.resolve(),E=!1,T=document.startViewTransition(async()=>{m=Promise.resolve().then(u),E=!await Promise.race([m.then(()=>!0,()=>!0),Ue(Lt).then(()=>!1)]),E||(be=Fe(1,"revealed"),ot(ve))});de=T,T.finished.catch(()=>{}).then(Ee),T.ready.then(()=>{if(E){T.skipTransition(),Ve(m);return}if(b)try{pe=f.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),pe.pause()}catch{}for(let C of at)addEventListener(C,Le,{capture:!0,passive:!0});Ie()},()=>void Ve(m))},Ne=()=>{k?.end(),k=null,N.end(),de?.skipTransition(),we(),v.lost||v.clear(),S.remove(),xe=!1,R()};Promise.all([i,Ue(s.gather)]).then(ne).then(()=>{Ge=performance.now(),re=ce.gather,se="snap"},Ne);let Ke=b?Math.max(...[b.left,b.right].flatMap(m=>[b.top,b.bottom].map(E=>Math.hypot(m-(b.left+b.width/2),E-(b.top+b.height/2))))):0;return c.drive(()=>{if(!xe)return!1;let m=performance.now(),{gather:E,haze:T}=ce;if(se==="waiting"||se==="snap"){let C=L((m-ze)/(s.gather+s.beat));if(E=W+Math.max(0,s.hold-W)*le(C)*C,T=q,se==="snap"){let O=Math.max(s.strike,re),X=O>0?s.snap*(1-re/O):0,P=X>0?L((m-Ge)/X):1;if(E=re+(O-re)*Wt(P),T=q+(1-q)*le(P),P>=1)return ce={gather:E,haze:T},k?.lean(E,T),N.to(E),Oe(),!0}}else if(se==="run"){if(v.lost)return Ne(),!1;let C=m-Ye,O=L(C/(Y*1e3)),X=Math.max(0,1-C/Math.max(1,s.letGo))**2;if(E=ke*X,T=Math.min(1,ke)*X,O>=1)return Ne(),!1;if(At(O,ye,$,Q,z,null,B),de){if(B.hasCleared)he();else if(d.cut){d.cut[0].style.clipPath=Ce();let w=k?.canvas.getBoundingClientRect();d.cut[1].style.clipPath=w?Ce(w.left,w.top):""}pe&&(pe.currentTime=le(L((B.radius*A-Ke-24)/(.3*x)))*1e3)}let P=0;for(let w of oe)Ft(w,B,ye,z,V),!(V.a<=.002)&&(g.data[P*3]=V.x,g.data[P*3+1]=V.y,g.data[P*3+2]=Math.floor(w.size*10)+Math.min(V.a,.999),P++);g.count=P,v.setSize($,Q),v.setBlur(z.blur),v.render(B,z,Mt(O*Y,$,Q,0,z.rimPulse),g,{floor:0,gain:1,round:!0,same:!be,release:be?We:0})}return ce={gather:E,haze:T},k?.lean(E,T),N.to(E),!0}),!0}var le=t=>t*t*(3-2*t),Wt=t=>1-(1-t)**3,zt=t=>{let e=t.replace("#",""),n=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},Ue=t=>new Promise(e=>setTimeout(e,t));function Gt(t){let e=r=>{if(o(),r.target!==document.documentElement)return;let i=document.elementFromPoint(t.clientX,t.clientY);!(i instanceof HTMLElement)||i===document.documentElement||(r.stopImmediatePropagation(),i.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),i.click())},n=setTimeout(()=>o(),1500),o=()=>{clearTimeout(n),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function En({zone:t,along:e,lag:n,center:o,sideways:r,far:i}){let a=n+t,l=Math.ceil((a+t+1.5*e)/4),p=l*4,c=document.createElement("canvas");c.width=r?l:96,c.height=r?96:l;let d=c.getContext("2d");if(!d)return null;let y=d.createImageData(c.width,c.height);for(let S=0;S<96;S++){let v=L(((S+.5)/96-o)/.5,-1,1),F=a-n*v*v;for(let f=0;f<l;f++){let h=L(((f+.5)*4-F+t)/(2*t)),x=i?l-1-f:f;y.data[(r?S*c.width+x:x*c.width+S)*4+3]=Math.round(255*h*h*(3-2*h))}}d.putImageData(y,0,0);let M=c.toDataURL("image/png"),R=new Image;return R.src=M,R.decode?.().catch(()=>{}),{url:M,length:p,crest:a,read:R}}var xe=!1,ht=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,mt=(t,e,n,o)=>wt(t,{span:e??Math.min(innerWidth,innerHeight),keep:n,above:o,skip:n&&(r=>r===n)});function It(t,e,n,o){let r=n>0&&t instanceof HTMLElement?t:null;if(!r)return{to:s=>{},end:()=>{}};let i=r.getBoundingClientRect(),u={origin:r.style.transformOrigin,transform:r.style.transform};return r.style.transformOrigin=`${e.x-i.left}px ${e.y-i.top}px`,{to:s=>void(r.style.transform=`scale(${(1/(1+n*J.pull*Math.max(0,s-o))).toFixed(4)})`),end:()=>{r.style.transformOrigin=u.origin,r.style.transform=u.transform}}}var Pe=null;function Un({at:t,keep:e,under:n=e,span:o,above:r,tune:i,work:u,change:s,...a}){let l={...me,...i},p=a.from??l.from,c=a.colors!==void 0?a.colors:l.colors,d=Pe;Pe=null;let y=ht()&&!xe?Te():null,M=y&&l.look==="wave"?Ut():null;if(y&&M)return Rn({point:t,keep:e,under:n,span:o,above:r,work:u,change:s,S:l,from:p,colors:c?.length?c:null,taken:d,engine:y,w:M});let R=y&&_t();if(!y||!R)return d?.lean.end(),!1;xe=!0;let S=e instanceof HTMLElement?e:null,v=S?.contains(document.activeElement)?document.activeElement:null;S&&(S.inert=!0);let{canvas:F,gl:f,at:h}=R,x=document.documentElement,U=innerWidth,k=innerHeight,W=Math.min(2,devicePixelRatio||1),q=d?.lean.canvas.isConnected?d:null,N=q?q.lean:mt(t,o,e,r),ne=q?.gather??0,Z=q?.haze??0,ie=It(e,t,l.sink,ne),ee=()=>l.beat>0?Ue(l.beat):void 0,H=c?.length?c:null,A=p==="center",$=p==="left"||p==="right",Q=p==="bottom"||p==="right",z=l.wake>0&&!!H,ae=Math.max(.2,l.linger),Y=z?ae:Math.max(.2,Math.sqrt(4.6/l.tight)),oe=Math.hypot(Math.max(t.x,U-t.x),Math.max(t.y,k-t.y))/k,g=A?{start:0,end:oe+Y}:{start:-.2,end:1+Y+l.curve},B=L($?t.y/k:t.x/U),V=(m,E)=>{let T=Q?1-E:E;return $?[T*U,m*k]:[m*U,T*k]},b=(m,E=0,T=0)=>{let C=g.start+(g.end-g.start)*m,O=[],X=(P,w)=>O.push(`${(P-E).toFixed(1)}px ${(w-T).toFixed(1)}px`);if(A){let P=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[w,_]of P)X(w*U,_*k);for(let w=0;w<=48;w++){let _=w/48*Math.PI*2;X(t.x+Math.cos(_)*C*k,t.y+Math.sin(_)*C*k)}return`polygon(evenodd, ${O.join(", ")})`}for(let P=0;P<=32;P++){let w=-.02+1.04*P/32,_=L((w-B)/.5,-1,1);X(...V(w,C-l.curve*_*_))}return X(...V(1.02,C+3)),X(...V(-.02,C+3)),`polygon(${O.join(", ")})`},D=$?U:k,K=A?0:Math.max(0,l.soft)*.5*D/Math.sqrt(l.tight),G=K>0?En({zone:K,along:D,lag:l.curve*D,center:B,sideways:$,far:Q}):null,ye=((A?oe:1+l.curve+K/D)-g.start)/(g.end-g.start);F.width=Math.round(U*W),F.height=Math.round(k*W),F.style.width=`${U}px`,F.style.height=`${k}px`,f.viewport(0,0,F.width,F.height),f.uniform2f(h.uRes,F.width,F.height),f.uniform1f(h.uTight,l.tight),f.uniform2f(h.uTravel,g.start,g.end),f.uniform1f(h.uHue,R.hue),f.uniform1f(h.uBrightness,x.getAttribute("data-theme")==="dark"?l.dim:l.brightness),f.uniform1f(h.uSwell,l.swell),f.uniform1f(h.uCurve,l.curve),f.uniform1f(h.uCenter,B),f.uniform1f(h.uFrom,mn.indexOf(p)),f.uniform2f(h.uOrigin,t.x*W,t.y*W),f.uniform1f(h.uEdge,l.edge*W),f.uniform1f(h.uTones,l.tones),f.uniform1f(h.uWake,l.wake*W),f.uniform1f(h.uLine,Math.max(.5,l.line)*W),f.uniform1f(h.uDots,l.dots),f.uniform1f(h.uDpr,W),f.uniform1f(h.uLinger,ae);let I=A&&n?n.getBoundingClientRect():null,ue=()=>{let m=n?.isConnected?n.getBoundingClientRect():null;if(!n||!m||m.width<=0)return;let E=Math.min(m.width/2,m.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);f.uniform4f(h.uUnder,(m.left+m.width/2)*W,(m.top+m.height/2)*W,m.width/2*W,m.height/2*W),f.uniform1f(h.uUnderR,E*W)};f.uniform4f(h.uUnder,0,0,0,0),I&&ue();let fe=I?Math.max(Math.hypot(I.left-t.x,I.top-t.y),Math.hypot(I.right-t.x,I.top-t.y),Math.hypot(I.left-t.x,I.bottom-t.y),Math.hypot(I.right-t.x,I.bottom-t.y)):0,Re=[(fe+24)/(g.end*k),(fe+24)/(g.end*k)+.3/g.end].map(m=>L(m,0,.98)),Fe=m=>1-le(L((m-Re[0])/Math.max(.001,Re[1]-Re[0])));if(f.uniform1f(h.uStops,H?1:0),H)for(let m=0;m<4;m++)f.uniform3f(h[`uC${m}`],...zt(H[m%H.length]));let{a:Ce,b:We,c:se,d:ze}=l.palette;f.uniform3f(h.uPalA,Ce[0],Ce[1],Ce[2]),f.uniform3f(h.uPalB,We[0],We[1],We[2]),f.uniform3f(h.uPalC,se[0],se[1],se[2]),f.uniform3f(h.uPalD,ze[0],ze[1],ze[2]),f.clearColor(0,0,0,0),f.clear(f.COLOR_BUFFER_BIT),document.body.appendChild(F);let Ge=l.hold>=l.strike,re="waiting",Ye=performance.now(),ke=0,ce=0,be=0,de=1,pe=1,ve={gather:ne,haze:Z,progress:0,strength:0},we=null,he=[],Le=new Set,Ee=()=>{we?.skipTransition(),N?.end(),N=null},Ie=m=>{Ee(),m instanceof PointerEvent&&m.isPrimary&&m.button===0&&Gt(m)},Ve=()=>{we=null;for(let m of he)m.cancel();he=[];for(let m of at)removeEventListener(m,Ie,!0);x.removeAttribute("data-sweep"),Dt(Le),e?.removeAttribute("data-sweep-kept"),re==="run"&&Ee()},Oe=()=>{be=performance.now(),de=ve.strength,pe=ve.gather,re="run"},Ne=()=>{re="turn",N?.still(),ot(Le),x.setAttribute("data-sweep",""),I&&e?.setAttribute("data-sweep-kept","");let m=Promise.resolve(),E=!1,T=document.startViewTransition(async()=>{m=Promise.resolve().then(s),E=!await Promise.race([m.then(()=>!0,()=>!0),Ue(Lt).then(()=>!1)]),E||ot(Le)});we=T,T.finished.catch(()=>{}).then(Ve),T.ready.then(()=>{if(E){T.skipTransition(),m.catch(()=>{}).then(()=>{Ee(),requestAnimationFrame(Oe)});return}let C=(w,_=0,j=0)=>{try{let ge=x.animate({clipPath:[b(0,_,j),b(1,_,j)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:w});ge.pause(),he.push(ge)}catch{}},O=(w,_=0,j=0)=>{if(!G)return!1;try{let ge=Nt=>{let dt=(g.start+(g.end-g.start)*Nt)*D-G.crest,pt=Q?D-dt-G.length:dt;return $?`${(pt-_).toFixed(1)}px ${-j}px`:`${-_}px ${(pt-j).toFixed(1)}px`},He=$?`${G.length}px ${k}px`:`${U}px ${G.length}px`,qe=`url("${G.url}")`,ft=x.animate({maskImage:[qe,qe],maskSize:[He,He],maskRepeat:["no-repeat","no-repeat"],maskPosition:[ge(0),ge(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:w});return ft.pause(),he.push(ft),!0}catch{return!1}},X=(w,_=0,j=0)=>void(O(w,_,j)||C(w,_,j));X("::view-transition-old(root)");let P=N?.canvas.getBoundingClientRect();if(P&&X("::view-transition-new(sweep-lean)",P.left,P.top),I)try{let w=x.animate({opacity:[1,1,0,0],offset:[0,Re[0],Re[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});w.pause(),he.push(w)}catch{}for(let w of at)addEventListener(w,Ie,{capture:!0,passive:!0});Oe()},()=>m.catch(()=>{}).then(()=>{Ee(),Oe()}))},Ke=()=>{N?.end(),N=null,ie.end(),we?.skipTransition(),F.remove(),xe=!1,S&&(S.inert=!1,v?.isConnected&&document.activeElement===document.body&&v.focus({preventScroll:!0}))};return Promise.all([u,Ue(l.gather)]).then(ee).then(()=>{ke=performance.now(),ce=ve.gather,re="snap"},Ke),y.drive(()=>{if(!xe)return!1;let m=performance.now(),{gather:E,haze:T,progress:C,strength:O}=ve,X={along:0,ring:0};if(re==="waiting"||re==="snap"){let P=L((m-Ye)/(l.gather+l.beat));if(E=ne+Math.max(0,l.hold-ne)*le(P)*P,T=Ge?Math.max(Z,Math.min(1,E)):Z,O=(Ge?1:.55)*le(P),C=l.peek*le(P),re==="snap"){let w=Math.max(l.strike,ce),_=w>0?l.snap*(1-ce/w):0,j=_>0?L((m-ke)/_):1;E=ce+(w-ce)*Wt(j),T=Z+(1-Z)*le(j),O=Math.max(O,le(j)),j>=1&&Ne()}}else if(re==="run"){let P=m-be,w=L(P/l.run),_=Math.max(0,1-P/l.release)**2;E=pe*_,T=Math.min(1,pe)*_;let j=l.rippleRun>0?L(P/l.rippleRun):1;X={along:J.peek+(1-J.peek)*(1-(1-j)**2.4),ring:l.ripple*(1-j)**1.2*le(L(P/l.ramp))},C=l.peek+(1-l.peek)*(1-(1-w)**2.4),O=(z?1-le(L((w-.7)/.3)):(1-w)**1.2)*(de+(1-de)*le(L(P/l.ramp)));for(let ge of he)ge.currentTime=L(C)*1e3;if(we&&C>=ye&&Ee(),w>=1)return Ke(),!1}return ve={gather:E,haze:T,progress:C,strength:O},N?.lean(E,T),ie.to(E),N?.ripple(X.along,X.ring),f.uniform1f(h.uTime,(m-R.born)/1e3),f.uniform1f(h.uProgress,C),f.uniform1f(h.uAlpha,L(O*l.alpha,0,1.5)),f.uniform1f(h.uUnderA,re==="run"?Fe(C):1),f.uniform1f(h.uDusk,L(l.dusk)*L(E)),I&&ue(),f.clear(f.COLOR_BUFFER_BIT),f.drawArrays(f.TRIANGLE_STRIP,0,4),!0}),!0}function Ot(t,e=me.from){let n=t.getBoundingClientRect(),o=e==="center"&&t.matches('[role="slider"]'),r={x:o?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2},i=0;for(let p of document.querySelectorAll("[data-sweep-above]"))i=Math.max(i,p.getBoundingClientRect().bottom);let u=i<r.y?i:0,s=e==="top"?{x:r.x,y:u}:e==="bottom"?{x:r.x,y:innerHeight}:e==="left"?{x:0,y:r.y}:e==="right"?{x:innerWidth,y:r.y}:r,a=e==="center"&&i<r.y?(r.y-i)/J.reach:1/0,l=o&&t.querySelector('[data-glass-slide="disc"]')||t;return{at:s,keep:t.closest("[data-sweep-keep]")??t,under:l,span:Math.min(innerWidth,innerHeight,a),above:u,from:e}}function Tn(t,e=me.from){if(typeof window>"u")return()=>{};let n=0,o=0,r=!1,i=[()=>{if(!t?.isConnected)return;let{at:a,keep:l,span:p,above:c}=Ot(t,e);xt(a,{span:p??Math.min(innerWidth,innerHeight),keep:l,above:c,skip:l&&(d=>d===l)})},()=>void(me.look==="wave"&&Ut()?null:_t())],u=()=>{if(r)return;let a=!xe&&!Pe&&ht()&&Te()?i.shift():void 0;if(a){try{a()}catch{}i.length&&s()}},s=()=>{typeof requestIdleCallback=="function"?o=requestIdleCallback(u,{timeout:2e3}):n=window.setTimeout(u,120)};return s(),()=>{r=!0,window.clearTimeout(n),o&&typeof cancelIdleCallback=="function"&&cancelIdleCallback(o)}}function Wn(t,e=me.from){let n=!1,o=!1,r=null,i=()=>{},u=()=>{},s=typeof window<"u"&&me.warm>0?window.setTimeout(()=>void(u=Tn(t,e)),me.warm):0,a=()=>{window.clearTimeout(s),u()},l=()=>{r&&Pe===r&&(Pe=null,r.lean.end()),r=null},p=()=>{if(r&&Pe!==r)r=null;else{let R=L(Number(t.getAttribute("aria-valuenow"))/100||0);if(!r&&R>0&&me.drag>0){let{at:S,keep:v,span:F,above:f}=Ot(t,e),h=mt(S,F,v,f);h?r=Pe={lean:h,gather:0,haze:0}:n=!1}if(r&&(R<=0&&!n||!r.lean.canvas.isConnected)&&(l(),n=!1),r){let S=R**Math.max(.05,me.dragCurve);return r.gather=me.drag*S,r.haze=me.dragHaze*S,r.lean.lean(r.gather,r.haze),!0}if(n)return!0}return o=!1},c=()=>{if(n=!0,a(),o||!ht()||xe)return;let R=Te();R&&(o=!0,i=R.drive(p))},d=()=>void(n=!1),y=["pointerdown","keydown"],M=["pointerup","pointercancel","keyup","blur"];for(let R of y)t.addEventListener(R,c);for(let R of M)t.addEventListener(R,d);return()=>{for(let R of y)t.removeEventListener(R,c);for(let R of M)t.removeEventListener(R,d);a(),i(),l()}}export{me as a,fn as b,Un as c,Ot as d,Tn as e,Wn as f};
