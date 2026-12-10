/*! Third-party notices: ./liquid-glass-licenses.txt */
function it(o,t,{omega:u,zeta:f},c){let w=o.x-t;if(f>.9995){let B=o.v+u*w,M=Math.exp(-u*c);o.x=t+(w+B*c)*M,o.v=(o.v-u*B*c)*M}else{let B=u*Math.sqrt(1-f*f),M=(o.v+f*u*w)/B,b=Math.exp(-f*u*c),x=Math.cos(B*c),T=Math.sin(B*c),L=(w*x+M*T)*b;o.x=t+L,o.v=b*B*(M*x-w*T)-f*u*L}let R=Math.max(1,Math.abs(t)),S=Math.abs(o.x-t)<5e-4*R&&Math.abs(o.v)<.005*R;return S&&(o.x=t,o.v=0),!S}var lt={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},O={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},Ht={...lt,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},jo={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},xo={...lt,stack:3.5,hold:.5},bn={...Ht,stack:xo.stack,hold:xo.hold},me={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},wn={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},q={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Pe={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Ko(o){return Pe.on?Math.min(Math.max(Pe.reach*o,Pe.reachMin),Math.max(Pe.reachMin,Pe.reachMax)):0}var xn={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},_t=new WeakSet;var Jo="default",yo=new Set;function yn(o){return yo.add(o),()=>void yo.delete(o)}var vn=o=>o??Jo,Mn=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function vo(o,t,u=.55){return t>0?Math.sign(o)*t*(1-1/(Math.abs(o)*u/t+1)):0}var ut=(o,t,u)=>o+(t-o)*u,G=(o,t=0,u=1)=>Math.max(t,Math.min(u,o)),Lt=(o,t,u)=>{let f=G((u-o)/(t-o));return f*f*(3-2*f)},Sn=(o,t,u)=>[ut(o[0],t[0],u),ut(o[1],t[1],u),ut(o[2],t[2],u)],En=o=>`rgb(${Math.round(o[0]*255)} ${Math.round(o[1]*255)} ${Math.round(o[2]*255)})`,Qo=o=>!!o&&o!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(o)&&!/\/\s*0\)$/.test(o);function kn(o){for(let t=o;t;t=t.parentElement){let u=getComputedStyle(t).backgroundColor;if(Qo(u))return u}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Zo=120,Mo=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],en=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,tn=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function on(){let o=document.createElement("canvas"),t=o.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let u=(e,n)=>{let i=t.createShader(e);return i?(t.shaderSource(i,n),t.compileShader(i),i):null},f=u(t.VERTEX_SHADER,en),c=u(t.FRAGMENT_SHADER,tn),w=t.createProgram();if(!f||!c||!w)return null;if(t.attachShader(w,f),t.attachShader(w,c),t.linkProgram(w),!t.getProgramParameter(w,t.LINK_STATUS)){for(let e of[f,c])t.getShaderParameter(e,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(e));return null}t.useProgram(w),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let R=t.getAttribLocation(w,"a");t.enableVertexAttribArray(R),t.vertexAttribPointer(R,2,t.FLOAT,!1,0,0);let S=()=>{let e=document.createElement("canvas");return{canvas:e,ctx:e.getContext("2d")}},B=e=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},M=e=>{let n=t.createTexture();return t.bindTexture(t.TEXTURE_2D,n),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),B(e),e&&t.generateMipmap(t.TEXTURE_2D),n},b=S(),x=(e,n,i,s)=>{let a=n.width,r=n.height;if(!e.tex||e.w!==a||e.h!==r?(e.tex&&t.deleteTexture(e.tex),e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),B(i),t.texStorage2D(t.TEXTURE_2D,i?Math.floor(Math.log2(Math.max(a,r)))+1:1,t.RGBA8,a,r),e.w=a,e.h=r,s=null):t.bindTexture(t.TEXTURE_2D,e.tex),s&&b.ctx){let l=Math.min(a,Math.max(b.canvas.width,s.w)),p=Math.min(r,Math.max(b.canvas.height,s.h));(b.canvas.width!==l||b.canvas.height!==p)&&(b.canvas.width=l,b.canvas.height=p),s={x:Math.min(s.x,a-l),y:Math.min(s.y,r-p),w:l,h:p};let m=b.ctx;m.globalCompositeOperation="copy",m.imageSmoothingEnabled=!1,m.drawImage(n,s.x,s.y,s.w,s.h,0,0,s.w,s.h),t.texSubImage2D(t.TEXTURE_2D,0,s.x,r-s.y-s.h,t.RGBA,t.UNSIGNED_BYTE,b.canvas)}else s=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,n);return i&&t.generateMipmap(t.TEXTURE_2D),s??null},T=S(),L=S();if(!T.ctx||!L.ctx)return null;let A=12,N=new Map,j=0,V=(e,n)=>{let i=S();return i.canvas.width=e,i.canvas.height=n,i},y=(e,n,i,s)=>{let a=`${e}x${n}|${i}x${s}`,r=N.get(a);if(!r){if(N.size>=A){let l="",p=1/0;for(let[E,h]of N)h.used<p&&([l,p]=[E,h.used]);let m=N.get(l);for(let E of m?[m.back,m.front]:[])E&&(E.canvas.width=E.canvas.height=0);N.delete(l)}N.set(a,r={back:V(e,n),front:null,used:0})}return i&&!r.front&&(r.front=V(i,s)),r.used=++j,r},F={most:2},se=(e,n)=>{let i=e.refraction;if(!i||e.blob?.material||G(i.blurMix??1)<1)return 0;let s=Math.max(0,i.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*n;return s>0?G(Math.floor(Math.log2(s*.8)-.5),0,F.most):0},d=new Map,U=S();if(!U.ctx)return null;let ie=[],X=new Map,Y=.5,ke=400,Te=2e3,P=!1,W=!1,be={back:M(!0),front:M(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,be.front),t.activeTexture(t.TEXTURE0);let le=120;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(w,"uBack"),0),t.uniform1i(t.getUniformLocation(w,"uFront"),1),t.uniform1i(t.getUniformLocation(w,"uAround"),2);let ae={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(w,"uFrostPic"),3);let xe=t.getUniformLocation(w,"uFrostPass"),Ie=0,_={tex:null,fbo:null,w:0,h:0,broken:!1},re=(e,n)=>{if(_.broken)return!1;if(_.tex&&_.w>=e&&_.h>=n)return!0;let i=Math.max(_.w,e),s=Math.max(_.h,n);return _.tex&&t.deleteTexture(_.tex),_.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,_.tex),B(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,i,s),_.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,_.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,_.tex,0),_.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),_.w=i,_.h=s,!_.broken},Ve=new Map,dt=e=>(Ve.has(e)||Ve.set(e,t.getUniformLocation(w,e)),Ve.get(e)??null),pe=[],Re=[],De=[],g=(e,n,i,s,a)=>{Re.push(e),De.push(i===void 0?1:s===void 0?2:a===void 0?3:4),pe.push(n,i??0,s??0,a??0)},_e=new Map,ft=()=>{for(let e=0;e<Re.length;e++){let n=e*4,i=pe[n],s=pe[n+1],a=pe[n+2],r=pe[n+3],l=_e.get(Re[e]);if(l&&l[0]===i&&l[1]===s&&l[2]===a&&l[3]===r)continue;l?[l[0],l[1],l[2],l[3]]=[i,s,a,r]:_e.set(Re[e],l=[i,s,a,r]);let p=dt(Re[e]);De[e]===1?t.uniform1f(p,i):De[e]===2?t.uniform2f(p,i,s):De[e]===3?t.uniform3f(p,i,s,a):t.uniform4f(p,i,s,a,r)}},Qe=new WeakMap,Be=new Set,mt=window.matchMedia("(prefers-reduced-motion: reduce)"),pt=!1,Pt=document.createElement("canvas");Pt.width=Pt.height=1;let Ze=Pt.getContext("2d",{willReadFrequently:!0}),Fo=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,gt=new Map,Po=e=>{if(!Ze)return[1,1,1,1];let n=Fo.test(e)&&!/currentcolor/i.test(e),i=n?gt.get(e):void 0;if(i)return[i[0],i[1],i[2],i[3]];let s=document.createElement("span");s.style.color=e,document.body.appendChild(s);let a=getComputedStyle(s).color;s.remove(),Ze.clearRect(0,0,1,1),Ze.fillStyle=a,Ze.fillRect(0,0,1,1);let[r,l,p,m]=Ze.getImageData(0,0,1,1).data;return n&&(gt.size>400&&gt.clear(),gt.set(e,[r/255,l/255,p/255,m/255])),[r/255,l/255,p/255,m/255]},te={x:0,y:0,active:!1,moved:!1,mix:0},J={x:0,y:0,over:null,id:-1},Le=new Map,At=!1,ye=e=>e.canvas.parentElement,jt=e=>!!e.blob&&Math.abs(J.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(J.y-(e.sy+e.blob.y))<=e.blob.hy,Kt=(e,n)=>{if((Math.abs(J.x-n.sx)>n.hx||Math.abs(J.y-n.sy)>n.hy)&&!jt(n))return!1;if(n.free)return!0;let i=ye(e);return!!i&&J.over instanceof Node&&i.contains(J.over)&&!i.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Ao=e=>{let n=ye(e);for(let[i,s]of Le){let a=ye(i);if(i!==e&&!s.free&&i.visible&&n&&a&&a!==n&&n.contains(a)&&Kt(i,s))return!1}return!0},No=(e,n,i)=>{let s=Le.get(e);if(!s)return!1;let a=s.press||s.key,r=me.on&&a?me.press:0;if(i){let l=s.glow.x!==r;return s.glow.x=r,s.glow.v=0,l}return it(s.glow,r,a?{omega:2*Math.PI/Math.max(me.rise,.01),zeta:G(1-me.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(me.fade,.01),zeta:1},n)},Jt=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Ae=new Map,bt=(e,n=!1)=>{if(n)return{...bt(e),...jo};if(e<=0)return lt;if(e>=1)return Ht;let i={...lt};for(let s of Object.keys(i))i[s]=ut(lt[s],Ht[s],e);return i},et=(e,n,i,s,a,r=!1,l=!1)=>{let p=ye(e);if(!p)return null;let m=Ae.get(e);m||Ae.set(e,m={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let E=p.getBoundingClientRect();m.glow.x<.08&&(m.spread.x=m.spread.v=0),m.x=n===void 0?0:G(n-(E.left+E.width/2),-E.width/2,E.width/2),m.y=i===void 0?0:G(i-(E.top+E.height/2),-E.height/2,E.height/2),m.choice=!!s,m.halo=r,m.brief=l,m.height=(s??a??p).offsetHeight,m.small=s?0:1-Lt(2,2.4,(a??p).offsetWidth/Math.max(m.height,1));let h=bt(m.small,m.brief);return m.level=Math.min(Math.max(m.glow.x,0)+(s?h.select:1),h.stack),m.hold=h.hold,Q(),m},Go=(e,n,i)=>{let s=Ae.get(e);if(!s)return!1;if(i){let E=s.glow.x!==0;return s.glow.x=s.glow.v=s.spread.x=s.spread.v=s.hold=0,E}let a=s.by!==-1||s.key||s.hold>0,r=s.hold>0;s.hold=Math.max(0,s.hold-n);let l=bt(s.small,s.brief),p=it(s.glow,a?s.level:0,{omega:a?l.riseSpeed:l.fadeSpeed,zeta:1},n),m=it(s.spread,a||s.glow.x>.004?1:0,{omega:l.spreadSpeed,zeta:1},n);return r||p||m&&s.glow.x>.004},Qt=e=>{let n=Ae.get(e);if(!n||n.glow.x<=.004)return;let i=bt(n.small,n.brief),s=Math.max(.5,e.grow??1),a=G(n.spread.x),r=n.choice?i.selectReach+i.selectSpread*a:i.reach+i.spread*a;return{x:n.x/s,y:n.y/s,r:n.height*r,amount:Math.max(0,n.glow.x)*i.amount,blob:1,halo:n.halo?{around:"body",amount:i.halo}:void 0}},Fe=new Map,Zt=e=>{let n=Fe.get(e);return n||Fe.set(e,n={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),n},eo=(e,n)=>{let i=e.getBoundingClientRect();return{x:i.left+i.width/2-n.x.x,y:i.top+i.height/2-n.y.x}},to=(e,n)=>{n.by=null,e.held=!1},zo=(e,n,i)=>{let s=Fe.get(e);if(!s&&e.grow===void 0)return!1;let a=ye(e);if(!a)return!1;let r=s??Zt(e);r.by&&(e.pull!==!0||!q.on)&&to(e,r);let l=1,p=1,m=!1;if(i)r.x.x=r.x.v=r.y.x=r.y.v=r.driftX=r.driftY=0;else if(r.by||r.x.x!==0||r.y.x!==0||r.x.v!==0||r.y.v!==0||r.driftX!==0||r.driftY!==0){let ce=Math.max(a.offsetWidth,1),ue=Math.max(a.offsetHeight,1),ee=Math.max(ce,ue),oe=ee<=q.smallUntil,Me=0,Ue=0,z=r.by;if(z){let ne=eo(a,r),qe=oe?z.nowX-z.x-(ne.x-z.cx):z.nowX-G(z.nowX,ne.x-ce/2,ne.x+ce/2),K=oe?z.nowY-z.y-(ne.y-z.cy):z.nowY-G(z.nowY,ne.y-ue/2,ne.y+ue/2),ve=oe?q.smallReach+q.smallReachPerPx*ee:Math.min(q.reachMax,q.reach+q.reachPerPx*ee);Me=vo(qe,ve,q.resistance),Ue=vo(K,ve,q.resistance),n>0&&(r.driftX+=((ne.x-z.lastX)/n-r.driftX)*Math.min(1,n*q.driftIn),r.driftY+=((ne.y-z.lastY)/n-r.driftY)*Math.min(1,n*q.driftIn)),z.lastX=ne.x,z.lastY=ne.y}else r.driftX=Math.abs(r.driftX)<1?0:r.driftX*Math.exp(-n*q.driftOut),r.driftY=Math.abs(r.driftY)<1?0:r.driftY*Math.exp(-n*q.driftOut);let Se=z?{omega:2*Math.PI/(q.follow+q.followPerPx*z.size),zeta:1}:{omega:2*Math.PI/q.release,zeta:1-q.releaseBounce},kt=it(r.x,Me,Se,n),He=it(r.y,Ue,Se,n),Tt=oe?q.smallStretchMax:q.stretchMax,nt=(ne,qe,K)=>Math.min(Tt,q.stretch*Math.abs(ne.x)/qe+q.stretchPerSpeed*Math.abs(ne.v)+q.stretchPerDrift*Math.abs(K)),at=nt(r.x,ce,r.driftX),rt=nt(r.y,ue,r.driftY);l=(1+at)/Math.sqrt(1+rt),p=(1+rt)/Math.sqrt(1+at),m=!!z||kt||He||r.driftX!==0||r.driftY!==0}let E=Math.abs(r.x.x)>.01||Math.abs(r.y.x)>.01,h=`${r.x.x.toFixed(3)}px`,D=`${r.y.x.toFixed(3)}px`,C=E?r.own?`calc(${r.own[0]} + ${h}) calc(${r.own[1]??"0px"} + ${D})`:`${h} ${D}`:"",k=e.grow??1,I=Math.abs(l-1)<1e-4&&Math.abs(p-1)<1e-4,Z=I?k===1?"":k.toFixed(4):`${(k*l).toFixed(5)} ${(k*p).toFixed(5)}`;(C!==r.moved||Z!==r.scaled)&&(m=!0),C!==r.moved&&(a.style.translate=r.moved=C),Z!==r.scaled&&(a.style.scale=r.scaled=Z);let H=e.pulled??(e.pulled={x:0,y:0,sx:1,sy:1});return H.x=E?r.x.x:0,H.y=E?r.y.x:0,H.sx=I?1:l,H.sy=I?1:p,m},oo=e=>{let n=te.x-e.screenX,i=te.y-e.screenY,s=Math.hypot(n,i),a=e.cursorLight?te.mix:0;return{aim:a>0&&s>.5?Math.round(Math.atan2(i,n)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:a}},no=(e,n)=>{let i=me.on&&n.pointerLight!==!1?G(e.glow.x):0;if(i<=0)return null;let s=.2126*n.surface[0]+.7152*n.surface[1]+.0722*n.surface[2],a=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(n.hx,n.hy),r=G(me.size*2*a,me.sizeMin,Math.max(me.sizeMin,me.sizeMax));return[e.x,e.y,r,i*G(ut(me.strengthDark,me.strength,Lt(.25,.6,s)))]},wt=4,ao=Array.from({length:wt},(e,n)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(i=>`${i}[${n}]`)),Oo=Array.from({length:wt},(e,n)=>`uNearPair[${n}]`),Ye=ao[0].length*4+2,Nt=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*G((1-e.refraction.frost)/.4):0,Io=e=>{let n=e.reflection?G(e.reflection.height*O.reach,O.reachMin,Math.max(O.reachMin,O.reachMax)):0;return{deep:Math.max(.01,O.depth)*Math.max(1,Math.min(e.hx,e.hy,n||1/0)),reach:Nt(e)>0&&e.reflection?n:0,soft:Math.max(0,O.soft)*n}},Ce=new Map,Gt=new Set,xt=!1,Uo=(e,n)=>{let i=ye(e);if(!i||!n||n.width<2||n.height<2)return null;let s=n.scale&&n.scale>0?n.scale:1,a=Math.max(0,Math.min(n.radius,n.hx-.5,n.hy-.5)),r=n.refraction?(n.band??0)*n.unit:0;return{v:e,m:n,host:i,g:s,sx:n.screenX,sy:n.screenY,x:n.screenX+n.bodyX*s,y:n.screenY,hx:Math.max(n.hx,.5*n.unit)*s,hy:Math.max(n.hy,.5*n.unit)*s,r:a*s,fr:Math.min(Math.max(a,r),Math.max(0,Math.min(n.hx,n.hy)-.5))*s,rest:Zo*n.unit*s,du:n.unit*s}},Wo=(e,n,i,s,a)=>{let r=1/e.du,l=n.m,p=l.refraction,m=l.border?Math.max(0,l.borderWidth??1):0,E=l.border??l.color;a.push((n.x-e.sx)*r,(n.y-e.sy)*r,n.hx*r,n.hy*r),a.push(n.r*r,n.fr*r,Math.max(i*r,.001),Math.max(l.bevel,2)*n.du*r),a.push(l.color[0],l.color[1],l.color[2],p?G(p.frost):0),a.push(E[0],E[1],E[2],m>0?G(l.borderAlpha??1):0),a.push((p?.refract??0)*n.du*r,p?1:0,m*n.g*r,oo(l).aim),a.push(l.shadow*l.strength,l.shadowSoftness*n.du*r,l.shadowOffset*n.du*r,n.du*r);let h=Io(l),D=Nt(e.m);a.push(h.deep*n.g*r,h.reach*n.g*r,h.soft*n.g*r,D>0?Nt(l)/D:0);let C=l.glow??Qt(n.v);C?a.push((n.sx+C.x*n.g-e.sx)*r,(n.sy+C.y*n.g-e.sy)*r,C.r*n.g*r,Math.max(0,C.amount)):a.push(0,0,1,0);let k=Le.get(n.v),I=k?no(k,l):null;I?a.push((n.sx+I[0]*n.g-e.sx)*r,(n.sy+I[1]*n.g-e.sy)*r,I[2]*n.g*r,I[3]):a.push(0,0,1,0),a.push(e.host.compareDocumentPosition(n.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,s)},Xo=e=>{let n=[],i=new Set;for(let l of Be){if(l.button!==!0||!l.visible)continue;i.add(l);let p=e.get(l);p===void 0&&e.set(l,p=l.lens(!1));let m=Uo(l,p);m&&n.push(m)}Gt=i;let s=new Set,a=new Set,r=new Set;for(let l of n){let p=[];for(let C of n){if(C===l||l.host.contains(C.host)||C.host.contains(l.host))continue;let k=Ko(Math.min(l.rest,C.rest));if(k<=0)continue;let I=Math.max(Math.abs(C.x-l.x)-l.hx-C.hx,Math.abs(C.y-l.y)-l.hy-C.hy),Z=k*(1-Lt(.5,1,I/k));Z>.05&&p.push({b:C,gap:I,k:Z,join:(1-Lt(k/4,k/2,I))*G(Pe.light)})}p.sort((C,k)=>C.gap-k.gap);let m=[],E=[];for(let{b:C,k,join:I}of p.slice(0,wt))Wo(l,C,k,I,m),E.push(C.host);let h=Ce.get(l.v);((h?.length??0)!==m.length||m.some((C,k)=>C!==h[k]))&&s.add(l.v),m.length?(Ce.set(l.v,m),r.add(l.v)):Ce.delete(l.v);let D=l.v.near??[];(D.length!==E.length||E.some(C=>!D.includes(C)))&&(l.v.near=E.length?E:void 0,a.add(l.v))}for(let l of[...Ce.keys()])r.has(l)||(Ce.delete(l),s.add(l));return{changed:s,regrouped:a}},zt={grain:32,most:.85},_o=(e,n,i,s,a,r)=>{let l=n.refraction;if(!l?.part||r||(l.blur??0)>0||(l.radial??0)>0||l.bezel&&l.bezel.depth>0||l.magnify<=-1||n.blob||n.droplet&&n.droplet.r>0||n.droplets?.length||e.button===!0&&Pe.on&&Ce.get(e)?.length)return null;let p=n.unit,m=l.magnify>=0?1:1/(1+l.magnify),E=Math.max(n.hx,p/2)+2,h=Math.max(n.hy,p/2)+2,D=Math.abs(l.refract)*(1+.35*Math.abs(l.dispersion))*p,C=Math.max(l.blurCenter,l.blurEdge)+Math.log2(Math.max(p*i/2.27,.001)),k=2**(Math.ceil(Math.max(C,0))+2)+4,I=(ee,oe,Me)=>{let Ue=Math.max(0,Math.floor(G(ee*i,0,Me)-k)),z=Math.min(Me,Math.ceil(G(oe*i,0,Me)+k)),Se=Math.min(Me,Math.ceil((z-Ue)/zt.grain)*zt.grain);return[Math.max(0,Math.min(Ue,Me-Se)),Se]},[Z,H]=I(n.cx+Math.min(0,m*(n.bodyX-E))-D,n.cx+Math.max(0,m*(n.bodyX+E))+D,s),[ce,ue]=I(n.cy-m*h-D,n.cy+m*h+D,a);return H*ue<zt.most*s*a?{x:Z,y:ce,w:H,h:ue}:null},Ho=(e,n)=>!e||!!n&&e.x<=n.x&&e.y<=n.y&&e.x+e.w>=n.x+n.w&&e.y+e.h>=n.y+n.h,tt={pad:3,most:.85},$o=(e,n,i,s,a,r)=>{if(a||r||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let l=e.unit,p=Math.max(e.hx/l,.5),m=Math.max(e.hy/l,.5),E=p,h=m,D=m;if(e.shadow*e.strength>0){let ee=e.shadowSoftness,oe=e.shadowOffset;if(!(ee>0)||!Number.isFinite(oe))return null;E=p+1.5*ee,h=m+Math.max(0,ee-oe,1.5*ee-1.6*oe),D=m+Math.max(0,ee+oe,1.5*ee+1.6*oe)}let C=l*n,k=(e.cx+e.bodyX)/l,I=e.cy/l,Z=Math.max(0,Math.floor((k-E)*C)-tt.pad),H=Math.min(i,Math.ceil((k+E)*C)+tt.pad),ce=Math.max(0,Math.floor((I-h)*C)-tt.pad),ue=Math.min(s,Math.ceil((I+D)*C)+tt.pad);return H>Z&&ue>ce&&(H-Z)*(ue-ce)<tt.most*i*s?{x:Z,y:ce,w:H-Z,h:ue-ce}:null},Ot=(e,n,i,s)=>{let a=s!==void 0?s:e.lens(n),r=Qe.get(e);if(r||Qe.set(e,r={sent:[],box:""}),!a||a.width<2||a.height<2){e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height),r.sent.length=0;return}let l=`${a.left}|${a.top}|${a.width}|${a.height}`;if(l!==r.box){r.box=l;let v=e.canvas.style;v.left=`${a.left}px`,v.top=`${a.top}px`,v.width=`${a.width}px`,v.height=`${a.height}px`}let p=Math.min(window.devicePixelRatio||1,2),m=Math.max(2,Math.round(a.width*p)),E=Math.max(2,Math.round(a.height*p));(e.canvas.width!==m||e.canvas.height!==E)&&(e.canvas.width=m,e.canvas.height=E,r.sent.length=0);let h=a.unit,D=a.refraction,C=!0,k,I,Z=!!D&&D.paint.length>1,H=se(a,p),ce=D?.part?_o(e,a,p,m,E,H):null;if(D){k=d.get(e),k||d.set(e,k={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let v=performance.now(),he=k.w===m&&k.h===E&&k.skip===H,de=Ho(k.held,ce);if(C=!i&&he&&de&&v-k.at<le,!C){let we=H?Math.max(2,Math.ceil(m/2**H)):m,ze=H?Math.max(2,Math.ceil(E/2**H)):E,fe=y(we,ze,Z?m:0,Z?E:0);fe.back.ctx.setTransform(1,0,0,1,0,0),fe.back.ctx.clearRect(0,0,we,ze),H?fe.back.ctx.setTransform(we/a.width,0,0,ze/a.height,0,0):fe.back.ctx.setTransform(p,0,0,p,0,0),Z&&fe.front&&(fe.front.ctx.setTransform(1,0,0,1,0,0),fe.front.ctx.clearRect(0,0,m,E),fe.front.ctx.setTransform(p,0,0,p,0,0)),C=D.paint(fe.back.ctx,(fe.front??L).ctx)===!1&&he&&de,C||(I=fe,k.w=m,k.h=E,k.skip=H,k.at=v)}}pe.length=Re.length=De.length=0;let ue=D?G((1-D.frost)/.4):0,ee=a.strength*Math.max(0,a.tune?.mirror??1)*ue,oe=ee>.001?a.reflection:void 0;if(n&&a.reflection&&!oe){let v=X.get(e);v&&(v.due=!0)}let Me;if(oe){let v=X.get(e);v||X.set(e,v={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let he=v,de=G(oe.height*O.reach,O.reachMin,Math.max(O.reachMin,O.reachMax)),we=Math.max(2,Math.ceil((a.width+2*de)*Y)),ze=Math.max(2,Math.ceil((a.height+2*de)*Y)),fe=performance.now();if((n||oe.live&&i||v.w!==we||v.h!==ze||v.reach!==de)&&(v.due=!0),v.due&&v.w&&P&&!oe.live&&fe-v.at<Te)v.busy=!0;else if(v.due&&v.w&&fe-v.at<ke)v.timer||(v.timer=window.setTimeout(()=>{he.timer=0,X.get(e)===he&&(e.repaint=!0,Q())},ke-(fe-v.at)));else if(v.due){v.due=!1,(U.canvas.width!==we||U.canvas.height!==ze)&&(U.canvas.width=we,U.canvas.height=ze);let Bt=U.ctx;Bt.setTransform(1,0,0,1,0,0),Bt.clearRect(0,0,we,ze),Bt.setTransform(Y,0,0,Y,de*Y,de*Y),oe.paint(Bt,de),Me=v,v.w=we,v.h=ze,v.at=fe,v.left=a.left,v.top=a.top,v.reach=de,ie.push(v),C=!1}g("uAroundBox",(v.left-a.left-v.reach)/h,(v.top-a.top-v.reach)/h,v.w/Y/h,v.h/Y/h),g("uAroundScale",Y*h),g("uReach",de/h)}else g("uAroundBox",0,0,1,1),g("uAroundScale",1),g("uReach",0);g("uTextured",D?1:0),g("uRefract",D?.refract??0),g("uMag",D?.magnify??0),g("uDisp",D?.dispersion??0),g("uBlurCenter",D?.blurCenter??0),g("uBlurEdge",D?.blurEdge??0),g("uBlurShift",Math.log2(Math.max(h*p/2.27,.001))),g("uFrost",D?.frost??0),g("uBackSkip",H),g("uFrostBlur",Math.max(0,D?.blur??0)/h),g("uFrostMix",G(D?.blurMix??1));let Ue=Math.max(0,D?.radial??0);g("uRadial",Ue*window.innerWidth/h,Ue*window.innerHeight/h);let z=D?.bezel&&D.bezel.depth>0?D.bezel:void 0;g("uBezel",z?z.depth/h:0,z?z.bend/h:0,z?G(z.zoom??1,.25,8):1,z?Math.max(0,z.split??0):0),g("uBezelShine",z?G(z.shine??0):0),g("uCssPx",1/h),g("uSize",m,E),g("uUnit",h*p),g("uDevicePx",1/(h*p)),g("uCenter",a.cx/h,a.cy/h),g("uHalf",Math.max(a.hx/h,.5),Math.max(a.hy/h,.5));let Se=Math.max(0,Math.min(a.radius,a.hx-.5,a.hy-.5)/h);g("uRadius",Se);let kt=D?z?z.depth/h:a.band??0:0;g("uBand",kt);let He=v=>Math.min(Math.max(v,kt),Math.max(0,(Math.min(a.hx,a.hy)-.5)/h));g("uFieldRadius",He(Se));let[Tt,nt,at,rt]=a.corners?a.corners.map(v=>Math.max(0,Math.min(v,a.hx-.5,a.hy-.5)/h)):[Se,Se,Se,Se];g("uCorners",Tt,nt,at,rt),g("uFieldCorners",He(Tt),He(nt),He(at),He(rt)),g("uBodyX",a.bodyX/h),g("uDrop",(a.droplet?.x??0)/h,(a.droplet?.r??0)/h,(a.droplet?.k??0)/h);let ne=a.droplets,qe=ne?Math.min(Mo.length,ne.length):0;g("uDropCount",qe);for(let v=0;v<qe;v++)g(Mo[v],ne[v].x/h,ne[v].y/h,ne[v].r/h,ne[v].k/h);let K=a.blob;g("uBlob",(K?.x??0)/h,(K?.y??0)/h,(K?.hx??0)/h,(K?.hy??0)/h),g("uBlobShape",(K?.r??0)/h,(K?.k??0)/h),g("uBlobNeck",(K?.neck?.x??0)/h,(K?.neck?.w??0)/h),g("uBlobFade",K?.fade?.amount??0,K?.fade?.reach??.5);let ve=K?.material;g("uBlobMat",G(ve?.frost??0),Math.max(0,ve?.blur??0)/h,Math.max(.05,ve?.bendCurve??1.6),.35*Math.max(.05,ve?.bendDepth??1)),g("uBlobLine",Math.max(0,ve?.borderWidth??0)/h,G(ve?.borderAlpha??0),ve?1:0,G(ve?.borderShade??1));let Ut=ve?.color??a.color;g("uBlobLook",Ut[0],Ut[1],Ut[2],Math.max(0,ve?.saturation??a.tune?.saturation??1)),g("uBevel",Math.max(a.bevel,2));let Ee=a.tune??{};g("uRim",.55*a.strength*(Ee.rim??1)),g("uCaustic",.08*a.strength*(Ee.caustic??1)),g("uInner",.1*a.strength*(Ee.inner??1)),g("uTopRefl",.3*a.strength*(Ee.reflection??1)),g("uTopBase",.02*a.strength*(Ee.reflection??1)),g("uRimWidth",Math.max(.05,Ee.rimWidth??1)),g("uFresnel",.02*(Ee.fresnel??1));let mo=a.reflection?G(a.reflection.height*O.reach,O.reachMin,Math.max(O.reachMin,O.reachMax)):0,Yo=Math.max(.01,O.depth)*Math.max(1,Math.min(a.hx,a.hy,mo||1/0))/h;g("uMirror",G(O.line)*ee,O.band*ee,Yo,G(O.dim)),g("uSoft",Math.max(0,O.soft)*mo/h);let Wt=Math.max(O.near+O.mid+O.far,.001);g("uSeen",O.near/Wt,O.mid/Wt,O.far/Wt,Math.max(0,O.gain)),g("uBounce",Math.max(0,O.bounce),G(O.tint)*ue),g("uFall",Math.max(.05,O.fall)),g("uUnder",Math.max(0,O.under),Math.max(O.under+.001,O.underFull)),g("uBendCurve",Math.max(.05,Ee.bendCurve??1.6)),g("uEdgeBand",.35*Math.max(.05,Ee.bendDepth??1)),g("uSaturation",Math.max(0,Ee.saturation??1)),g("uFrostEdge",Math.max(.05,Ee.frostEdge??1)),g("uShadow",a.shadow*a.strength),g("uShadowSoft",a.shadowSoftness),g("uShadowOffset",a.shadowOffset),g("uShadowFlush",a.shadowFlush?1:0),g("uSurface",...a.surface),g("uColor",...a.color),g("uEdgeClear",a.edgeClear),g("uBorder",...a.border??a.color);let Xt=a.outline&&a.outline.alpha>0?Math.max(0,a.outline.width):0;g("uBorderWidth",a.border?(Math.max(0,a.borderWidth??1)+Xt)/h:0),g("uOutline",...a.outline?.color??a.color,Xt?G(a.outline.alpha):0),g("uOutlineWidth",Xt/h),g("uBorderAlpha",G(a.borderAlpha??1));let{aim:po,mix:qo}=oo(a);g("uLightDir",Math.cos(po),Math.sin(po)),g("uLightMix",qo);let Ne=a.glow??Qt(e);g("uGlow",(Ne?.x??0)/h,(Ne?.y??0)/h,(Ne?.r??0)/h,Math.max(0,Ne?.amount??0)),g("uGlowHalo",Ne?.halo?Ne.halo.around==="blob"&&K?2:1:0,G(Ne?.halo?.amount??0)),g("uGlowBlob",G(Ne?.blob??1));let $=Le.get(e),$e=a.lightOf&&a.lightOf!==e?Le.get(a.lightOf):void 0;if($e)$={...$e,x:$e.x+$e.sx-$e.bodyX-a.screenX,y:$e.y+$e.sy-a.screenY};else if(me.on&&a.pointerLight!==!1){if(!$){let he=ye(e);$={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!he&&getComputedStyle(he).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Le.set(e,$)}$.sx=a.screenX+a.bodyX,$.sy=a.screenY,$.hx=a.hx,$.hy=a.hy,$.bodyX=a.bodyX,$.blob=K?{x:K.x,y:K.y,hx:K.hx,hy:K.hy}:null;let v=$.press||J.id!==-1&&Kt(e,$)&&Ao(e);v!==$.press&&(At=!0,v&&($.x=J.x-a.screenX,$.y=J.y-a.screenY,$.onBlob=jt($)&&(Math.abs(J.x-$.sx)>$.hx||Math.abs(J.y-$.sy)>$.hy))),$.press=v}let st=$?no($,a):null;st?g("uLight",st[0]/h,st[1]/h,st[2]/h,st[3]):g("uLight",0,0,1,0);let We=e.button===!0&&Pe.on?Ce.get(e):void 0,Rt=We?Math.min(wt,We.length/Ye):0;g("uNearCount",Rt),Rt&&g("uNearFade",Math.max(.01,Pe.lightFade));for(let v=0;v<Rt;v++){let he=ao[v];for(let de=0;de<he.length;de++){let we=v*Ye+de*4;g(he[de],We[we],We[we+1],We[we+2],We[we+3])}g(Oo[v],We[v*Ye+Ye-2],We[v*Ye+Ye-1])}if(C&&r.sent.length===pe.length&&pe.every((v,he)=>v===r.sent[he]))return;r.sent=pe.slice(),(o.width<m||o.height<E)&&(o.width=Math.max(o.width,m),o.height=Math.max(o.height,E)),t.viewport(0,0,m,E),t.activeTexture(t.TEXTURE0),k&&I?k.held=x(k.back,I.back.canvas,!0,ce):t.bindTexture(t.TEXTURE_2D,k?.back.tex??be.back),t.activeTexture(t.TEXTURE1),k&&I?.front&&Z?x(k.front,I.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,Z&&k?.front.tex||be.front),t.activeTexture(t.TEXTURE2),Me?x(Me.pic,U.canvas,!0):t.bindTexture(t.TEXTURE_2D,oe&&X.get(e)?.pic.tex||be.back),ft();let go=D&&!K?.material?Math.max(0,D.blur??0)*Math.min(1,Math.max(.05,Ee.frostEdge??1))*p:0,Ge=go>=ae.sigma&&4*a.hx*a.hy*p*p>=ae.area?Math.min(ae.most,Math.floor(go/ae.texel)):0,bo=Ge>=2?Math.ceil(m/Ge)+1:0,wo=Ge>=2?Math.ceil(E/Ge)+1:0;if(Ge>=2&&re(bo,wo)){let v=1/(Ge*_.w),he=1/(Ge*_.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,be.front),t.bindFramebuffer(t.FRAMEBUFFER,_.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,bo,wo),t.uniform4f(xe,1,Ge,v,he),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,m,E),t.bindTexture(t.TEXTURE_2D,_.tex),t.uniform4f(xe,2,Ge,v,he),Ie=2}else Ie&&(t.uniform4f(xe,0,1,0,0),Ie=0);let ge=$o(a,p,m,E,Rt,!!Ne?.halo);ge&&(t.enable(t.SCISSOR_TEST),t.scissor(ge.x,E-ge.y-ge.h,ge.w,ge.h)),t.drawArrays(t.TRIANGLES,0,3),e.ctx.clearRect(0,0,m,E),ge?(t.disable(t.SCISSOR_TEST),e.ctx.drawImage(o,ge.x,o.height-E+ge.y,ge.w,ge.h,ge.x,ge.y,ge.w,ge.h)):e.ctx.drawImage(o,0,o.height-E,m,E,0,0,m,E),e.drawn?.()},ot=new Set,ro=e=>{let n=!1;for(let i of[...ot])i(e)?n=!0:ot.delete(i);return n},yt=!1,vt=0,so=e=>{let n=vt?Math.min((e-vt)/1e3,.03333333333333333):.016666666666666666;vt=e,yt=ro(n),yt?requestAnimationFrame(so):vt=0},io=()=>{yt||!ot.size||(yt=!0,requestAnimationFrame(so))},Mt=0,St=0,Vo=e=>{if(Mt=0,pt)return;let n=St?Math.min((e-St)/1e3,1/30):1/60;St=e;let i=mt.matches,s=te.active&&!i?1:0,a=te.mix;te.mix+=(s-te.mix)*Math.min(1,n*6),Math.abs(te.mix-s)<.002&&(te.mix=s);let r=te.moved||te.mix!==a;te.moved=!1;let l=te.mix!==s;P=W||l,ro(n)&&(l=P=!0);let p=Pe.on;if(!p&&Ce.size){for(let h of Ce.keys())h.near=void 0,h.dirty=!0;Ce.clear()}let m=[],E=xt;xt=!1;for(let h of Be){let D=h.step(n,i),C=zo(h,n,i),k=D||C,I=No(h,n,i),Z=Go(h,n,i),H=I||Z;(k||H)&&(l=P=!0);let ce=p&&h.button===!0;if(ce&&h.visible!==Gt.has(h)&&(E=!0),!h.visible)continue;let ue=h.repaint===!0;if(k||H||h.dirty||ue||r){let ee=h.dirty;h.dirty=!1,h.repaint=!1,ce?m.push({v:h,refresh:ee,repaint:k||ee||ue}):Ot(h,ee,k||ee||ue)}}if(p&&(m.length||E)){let h=new Map;for(let k of m)h.set(k.v,k.v.lens(k.refresh));let{changed:D,regrouped:C}=Xo(h);for(let k of m)Ot(k.v,k.refresh,k.repaint||C.has(k.v),h.get(k.v));for(let k of D)k.visible&&!m.some(I=>I.v===k)&&Ot(k,!1,C.has(k),h.get(k))}if(At&&(l=!0),At=!1,l)for(let h of ie)h.busy=!0;if(ie.length=0,W=l,l)Q();else{Mt||(St=0);let h=!1;for(let[D,C]of X)C.busy&&(C.busy=!1,C.due=!0,C.at=0,D.repaint=!0,h=!0);h&&Q()}},Q=()=>{!Mt&&!pt&&(Mt=requestAnimationFrame(Vo))},Et=()=>{for(let e of Be)e.dirty=!0;Q()};window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(te.x=e.clientX,te.y=e.clientY,te.active=!0,te.moved=!0,Q())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{te.active=!1,te.moved=!0,Q()}),window.addEventListener("pointerdown",e=>{if(!q.on||e.button!==0||mt.matches||!(e.target instanceof Node)||_t.has(e))return;let n=null,i=null;for(let r of Be){let l=ye(r);if(!(r.pull!==!0||!l||!l.contains(e.target)||l.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Fe.get(r)?.by)return;(!i||i.contains(l))&&(n=r,i=l)}}if(!n||!i)return;let s=Zt(n);if(!s.moved){let r=getComputedStyle(i).translate;s.own=!r||r==="none"?null:r.split(" ")}let a=eo(i,s);s.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:a.x,cy:a.y,lastX:a.x,lastY:a.y,size:Math.max(i.offsetWidth,i.offsetHeight)},s.driftX=s.driftY=0,n.held=!0,Q()},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{for(let n of Fe.values())n.by?.id===e.pointerId&&(n.by.nowX=e.clientX,n.by.nowY=e.clientY,Q())},{passive:!0,capture:!0});let lo=e=>{for(let[n,i]of Fe)i.by?.id===e.pointerId&&(to(n,i),Q())};window.addEventListener("pointerup",lo,{passive:!0,capture:!0}),window.addEventListener("pointercancel",lo,{passive:!0,capture:!0});let It=()=>{te.moved=!0,Q()};window.addEventListener("pointermove",e=>{!me.on||e.pointerId!==J.id||(J.x=e.clientX,J.y=e.clientY,J.over=e.target,It())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{!me.on||e.button!==0||_t.has(e)||(J.x=e.clientX,J.y=e.clientY,J.over=e.target,J.id=e.pointerId,It())},{passive:!0,capture:!0});let uo=e=>{if(e.pointerId===J.id){J.id=-1;for(let n of Le.values())n.press=!1;It()}};window.addEventListener("pointerup",uo,{passive:!0,capture:!0}),window.addEventListener("pointercancel",uo,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{if(e.button!==0||_t.has(e)||!(e.target instanceof Node))return;let n=e.target instanceof Element?e.target.closest(Jt):null,i=n&&!n.matches('[data-disabled], [aria-disabled="true"]')?n:null,s=null,a=null;for(let l of Be){let p=ye(l);!p||p.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(l.button===!0?!(l.pressArea??p).contains(e.target):!i||l.choices===!1||!l.visible||!p.contains(i))||(!a||a.contains(p))&&(s=l,a=p)}let r=s&&et(s,e.clientX,e.clientY,s.button===!0?void 0:i??void 0);r&&(r.by=e.pointerId)},{passive:!0,capture:!0});let co=e=>{for(let n of Ae.values())n.by===e.pointerId&&(n.by=-1,Q())};window.addEventListener("pointerup",co,{passive:!0,capture:!0}),window.addEventListener("pointercancel",co,{passive:!0,capture:!0});let ho=e=>{if(e.key!==" "&&e.key!=="Enter")return;let n=e.type==="keydown";if(n&&e.repeat)return;if(!n){for(let p of Ae.values())p.key=!1;return Q()}let i=document.activeElement;if(!i)return;let s=i.closest(Jt),a=s&&!s.matches('[data-disabled], [aria-disabled="true"]')?s:null,r=null,l=null;for(let p of Be){let m=ye(p);if(!(!m||m.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(p.button===!0){if(!i.contains(p.canvas))continue;let E=et(p);E&&(E.key=!0)}else a&&p.choices!==!1&&p.visible&&m.contains(a)&&(!l||l.contains(m))&&(r=p,l=m)}if(r&&a){let p=a.getBoundingClientRect(),m=et(r,p.left+p.width/2,p.top+p.height/2,a);m&&(m.key=!0)}Q()};window.addEventListener("keydown",ho,!0),window.addEventListener("keyup",ho,!0),window.addEventListener("focusout",()=>{for(let e of Ae.values())e.key=!1;Q()},!0);let fo=e=>{if(e.key!==" "&&e.key!=="Enter")return;let n=e.type==="keydown";if(n&&(!me.on||e.repeat))return;let i=document.activeElement;for(let[s,a]of Le){let r=n&&!a.free&&!!i&&i.contains(s.canvas);r&&!a.key&&!a.press&&(a.x=a.bodyX,a.y=0),a.key=r}Q()};return window.addEventListener("keydown",fo,!0),window.addEventListener("keyup",fo,!0),window.addEventListener("focusout",()=>{for(let e of Le.values())e.key=!1;Q()},!0),new MutationObserver(Et).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Et).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Et),window.addEventListener("resize",Et,{passive:!0}),o.addEventListener("webglcontextlost",()=>{pt=!0;for(let e of Be)e.lost(),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height);for(let[e,n]of Fe){let i=ye(e);e.held=!1,i&&n.moved&&(i.style.translate=""),i&&n.scaled&&(i.style.scale="")}Fe.clear(),io(),Ct=void 0}),{add:e=>{Be.add(e),xt=!0,Q()},remove:e=>{Be.delete(e),Le.delete(e),Ae.delete(e),e.button===!0&&(xt=!0,Q()),Ce.delete(e),Gt.delete(e),e.near=void 0;let n=Fe.get(e);if(n){Fe.delete(e),e.held=!1;let a=ye(e);a&&n.moved&&(a.style.translate=""),a&&n.scaled&&(a.style.scale="")}let i=X.get(e);i&&(X.delete(e),clearTimeout(i.timer),t.deleteTexture(i.pic.tex));let s=d.get(e);s&&(d.delete(e),t.deleteTexture(s.back.tex),t.deleteTexture(s.front.tex))},wake:Q,light:(e,n)=>{e.button===!0||n?.press?et(e,void 0,void 0,void 0,n?.on,n?.press===!0&&e.button!==!0,n?.brief):et(e,void 0,void 0,n?.on??ye(e)??void 0,void 0,!1,n?.brief)},lit:e=>(Ae.get(e)?.glow.x??0)>.004||(Le.get(e)?.glow.x??0)>.004,drive:e=>(ot.add(e),pt?io():Q(),()=>void ot.delete(e)),resolveColor:Po}}var Ct;function Tn(){return typeof window>"u"?null:(Ct===void 0&&(Ct=on()),Ct)}var ct=o=>!!o&&o!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(o)&&!/\/\s*0\)$/.test(o);function Xe(o,t){let u=[],f=0,c=0;for(let w=0;w<o.length;w++){let R=o[w];R==="("?f++:R===")"?f--:R===t&&f===0&&(u.push(o.slice(c,w)),c=w+1)}return u.push(o.slice(c)),u.map(w=>w.trim()).filter(Boolean)}var ht=(o,t)=>o.endsWith("%")?t*parseFloat(o)/100:parseFloat(o)||0;function je(o,t){if(!o)return t/2;let u=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(o);return u?t*Number(u[1])/100+(u[2]==="-"?-1:1)*Number(u[3]):/^-?[\d.]/.test(o)?ht(o,t):o==="left"||o==="top"?0:o==="right"||o==="bottom"?t:t/2}function Yt(o,t,u){let[f,c,w,R]=Xe(o," ");return R?[f==="right"?t-je(c,t):je(c,t),w==="bottom"?u-je(R,u):je(R,u)]:((f==="top"||f==="bottom"||c==="left"||c==="right")&&([f,c]=[c,f]),[je(f,t),je(c,u)])}var So=new WeakMap;function Je(o,t=""){let u=So.get(o);if(u&&u.key===t)return u.ok;let f=!1;try{let c=document.createElement("canvas");c.width=c.height=1;let w=c.getContext("2d",{willReadFrequently:!0});w&&(w.drawImage(o,0,0,1,1),w.getImageData(0,0,1,1),f=!0)}catch{}return So.set(o,{key:t,ok:f}),f}var $t=new WeakMap;function qt(o,t){if(o.complete)return o.naturalWidth>0;if(!t)return!1;let u=$t.get(o);if(!u){let f=u=new Set;$t.set(o,f),o.addEventListener("load",()=>{$t.delete(o),f.forEach(c=>c())},{once:!0})}return u.add(t),!1}var nn=o=>{try{let t=new URL(o,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},Dt=new Map;function Do(o){let t=Dt.get(o);return t||(Dt.size>200&&Dt.clear(),t=new Image,nn(o)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=o,Dt.set(o,t)),t}function Eo(o,t,u,f,c,w,R){let S=R.objectFit,B=c.w,M=c.h;if(S!=="fill"){let L=Math.min(c.w/u,c.h/f),A=S==="cover"?Math.max(c.w/u,c.h/f):S==="none"?1:S==="scale-down"?Math.min(1,L):L;B=u*A,M=f*A}let[b,x]=Yt(R.objectPosition,c.w-B,c.h-M),T=w>0||B>c.w+.5||M>c.h+.5;T&&(o.save(),o.beginPath(),o.roundRect(c.x,c.y,c.w,c.h,w),o.clip()),o.drawImage(t,c.x+b,c.y+x,B,M),T&&o.restore()}var ko=new WeakMap,To=!1;function an(o,t,u,f,c,w){if(To)return;let R=`${u}|${w}|${Math.round(f.w)}x${Math.round(f.h)}`,S=ko.get(t);if(!S||S.key!==R){let B=t.cloneNode(!0),M=[t,...t.querySelectorAll("*")],b=[B,...B.querySelectorAll("*")];M.forEach((T,L)=>{let A=getComputedStyle(T),N=b[L];N.removeAttribute("class"),N.style.fill=A.fill,N.style.stroke=A.stroke,N.style.animation="none"}),B.setAttribute("xmlns","http://www.w3.org/2000/svg"),B.setAttribute("width",String(f.w)),B.setAttribute("height",String(f.h)),B.style.color=u;let x=new Image;x.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(B))}`,S={key:R,image:x},ko.set(t,S)}qt(S.image,c)&&(Je(S.image)?o.drawImage(S.image,f.x,f.y,f.w,f.h):To=!0)}function Ro(o,t){let u=[];for(let f of o){let c=Xe(f," "),w=[];for(;c.length&&/^-?[\d.]+(%|px)$/.test(c[c.length-1]);)w.unshift(c.pop());if(!c.length)continue;let R=c.join(" ").replace(/currentcolor/gi,t);w.length||u.push({color:R,at:null,px:!1});for(let S of w)u.push({color:R,at:parseFloat(S),px:S.endsWith("px")})}return u.length>1?u:null}function rn(o,t){let u=/^url\((['"]?)(.*)\1\)$/.exec(o);if(u)return{kind:"url",src:u[2]};let f=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(o);if(!f)return null;let c=!!f[1],w=Xe(f[3],","),R=w[0]??"",S=R.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),B=S===""&&R!=="";if(f[2]==="linear"){let A=Math.PI,N="",j=B;if(/^to\s/.test(S)){let y=/top/.test(S)?"t":/bottom/.test(S)?"b":"",F=/left/.test(S)?"l":/right/.test(S)?"r":"";y&&F?N=y+F:A={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[y||F]??Math.PI,j=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(S)){let y=parseFloat(S);A=S.endsWith("turn")?y*Math.PI*2:S.endsWith("grad")?y*Math.PI/200:S.endsWith("rad")?y:y*Math.PI/180,j=!0}let V=Ro(j?w.slice(1):w,t);return V&&{kind:"linear",repeating:c,stops:V,angle:A,corner:N}}let M=B||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(S),[b="",x="center"]=M?S.split(/\s*\bat\s+/):[],T=b.match(/-?[\d.]+(px|%)/g)??[],L=Ro(M?w.slice(1):w,t);return L&&{kind:"radial",repeating:c,stops:L,circle:/circle/.test(b)||T.length===1,extent:/(closest|farthest)-(side|corner)/.exec(b)?.[0]??"farthest-corner",size:T,at:x}}var Ft=new Map;function sn(o){let t=o.backgroundImage,u=/currentcolor/i.test(t)?`${t}|${o.color}`:t,f=Ft.get(u);return f||(Ft.size>300&&Ft.clear(),f=Xe(t,",").map(c=>rn(c,o.color)),Ft.set(u,f)),f}function Bo(o){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(o);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let u=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(o);return u?`${u[1]} / 0)`:o}function Lo(o,t,u,f=1){let c=o.map(b=>b.at===null?null:b.px?b.at/Math.max(t,1e-6):b.at/100);c[0]===null&&(c[0]=0),c[c.length-1]===null&&(c[c.length-1]=1);for(let b=1;b<c.length;b++){if(c[b]===null){let x=b;for(;c[x]===null;)x++;let T=c[b-1],L=Math.max(c[x],T);for(let A=b;A<x;A++)c[A]=T+(L-T)*(A-b+1)/(x-b+1)}c[b]=Math.max(c[b],c[b-1])}let w=[];o.forEach((b,x)=>{let T=c[x],L=o[x-1],A=o[x+1],N=!ct(b.color),j=N&&!!L&&ct(L.color),V=N&&!!A&&ct(A.color);j&&w.push([T,Bo(L.color)]),V&&w.push([T,Bo(A.color)]),!j&&!V&&w.push([T,b.color])});let R=w[0][0],S=w[w.length-1][0],B=S-R;if(u&&B>1e-4){let b=Math.floor(-R/B),x=Math.ceil((f-R)/B)-b;if(x>200)return null;let T=w;w=[];for(let L=b;L<b+x;L++)for(let[A,N]of T)w.push([A+L*B,N]);R+=b*B,S=R+x*B}let M=Math.max(S-R,.02/Math.max(t,1e-6));return{from:R,to:R+M,stops:w.map(([b,x])=>[Math.min(1,Math.max(0,(b-R)/M)),x])}}function ln(o,t,u,f){if(t.kind==="linear"){let A=t.angle;if(t.corner){let U=Math.atan2(f,u);A={tr:U,br:Math.PI-U,bl:Math.PI+U,tl:-U}[t.corner]??U}let N=Math.sin(A),j=Math.cos(A),V=Math.abs(u*N)+Math.abs(f*j),y=Lo(t.stops,V,t.repeating);if(!y)return;let F=U=>u/2+N*V*(U-.5),se=U=>f/2-j*V*(U-.5),d=o.createLinearGradient(F(y.from),se(y.from),F(y.to),se(y.to));for(let[U,ie]of y.stops)d.addColorStop(U,ie);o.fillStyle=d,o.fillRect(0,0,u,f);return}let[c,w]=Yt(t.at,u,f),R=[Math.abs(c),Math.abs(u-c)],S=[Math.abs(w),Math.abs(f-w)],B=t.extent.startsWith("closest")?Math.min:Math.max,M=B(...R),b=B(...S);if(t.size.length?(M=ht(t.size[0],u),b=t.size[1]?ht(t.size[1],f):M):t.circle?M=b=t.extent.endsWith("corner")?Math.hypot(M,b):B(M,b):t.extent.endsWith("corner")&&(M*=Math.SQRT2,b*=Math.SQRT2),M<.01||b<.01)return;let x=Lo(t.stops,M,t.repeating,Math.hypot(Math.max(...R)/M,Math.max(...S)/b));if(!x)return;let T=Math.max(0,M*x.from),L=o.createRadialGradient(0,0,T,0,0,Math.max(M*x.to,T+.001));for(let[A,N]of x.stops)L.addColorStop(A,N);o.save(),o.translate(c,w),o.scale(1,b/M),o.fillStyle=L,o.fillRect(-c,-w*M/b,u,f*M/b),o.restore()}function un(o,t,u,f,c){let w=sn(t),R=Xe(t.backgroundSize,","),S=Xe(t.backgroundPosition,","),B=Xe(t.backgroundRepeat,",");for(let M=w.length-1;M>=0;M--){let b=w[M];if(!b)continue;let x=null,T=u.w,L=u.h;if(b.kind==="url"){if(x=Do(b.src),!qt(x,c)||!Je(x))continue;T=x.naturalWidth,L=x.naturalHeight}let A=R[M%R.length]??"auto";if(A==="cover"||A==="contain"){let P=(A==="cover"?Math.max:Math.min)(u.w/T,u.h/L);T*=P,L*=P}else{let[P="auto",W="auto"]=Xe(A," "),be=T/L;P!=="auto"&&(T=ht(P,u.w)),W!=="auto"&&(L=ht(W,u.h)),x&&P!=="auto"&&W==="auto"&&(L=T/be),x&&P==="auto"&&W!=="auto"&&(T=L*be)}if(!(T>=.5&&L>=.5))continue;let[N,j]=Yt(S[M%S.length]??"0% 0%",u.w-T,u.h-L),V=B[M%B.length]??"repeat",[y,F=y]=V.split(" "),se=V!=="repeat-y"&&y!=="no-repeat",d=V!=="repeat-x"&&F!=="no-repeat",U=u.x+N,ie=u.y+j,X=se?Math.floor((f.x-U)/T):0,Y=se?Math.floor((f.x+f.w-U-.01)/T):0,ke=d?Math.floor((f.y-ie)/L):0,Te=d?Math.floor((f.y+f.h-ie-.01)/L):0;if(!((Y-X+1)*(Te-ke+1)>400))try{for(let P=ke;P<=Te;P++)for(let W=X;W<=Y;W++)o.save(),o.translate(U+W*T,ie+P*L),x?o.drawImage(x,0,0,T,L):ln(o,b,T,L),o.restore()}catch{o.restore()}}}function cn(o,t,u,f,c,w,R,S){let B=t.textContent??"",M=B.replace(/\s+/g," ").trim();if(!M)return;S.selectNodeContents(t);let b=[...S.getClientRects()].filter(F=>F.width>.5);if(!b.some(R))return;let x=u.textTransform;x==="uppercase"?M=M.toLocaleUpperCase(w):x==="lowercase"?M=M.toLocaleLowerCase(w):x==="capitalize"&&(M=M.replace(/(^|\s)(\S)/g,(F,se,d)=>se+d.toUpperCase()));let T=u.direction==="rtl";o.font=`${u.fontStyle} ${u.fontWeight} ${u.fontSize} ${u.fontFamily}`,"letterSpacing"in o&&(o.letterSpacing=u.letterSpacing==="normal"?"0px":u.letterSpacing),o.direction=T?"rtl":"ltr",o.textAlign="left",o.fillStyle=u.color,o.textBaseline="alphabetic";let L=o.measureText("Hg\u0130\u015F"),A=L.fontBoundingBoxAscent,N=L.fontBoundingBoxDescent,j=o.measureText(" ").width,V=M.split(" "),y=0;b.forEach((F,se)=>{let d="";if(se===b.length-1)d=V.slice(y).join(" ");else for(;y<V.length;){let X=d?`${d} ${V[y]}`:V[y];if(d&&o.measureText(X).width>F.width+1)break;d=X,y++}if(!d||!R(F))return;let U=se===0&&!T&&/^\s/.test(B)&&F.width-o.measureText(d).width>j*.5?j:0,ie=F.top-c+(F.height-(A+N))/2+A;o.fillText(d,F.left-f+U,ie)})}var Oe;function hn(o,t,u,f){let c=o.getTransform(),w=c.a,R=c.d,S=Math.max(0,Math.floor(t.x*w+c.e)),B=Math.max(0,Math.floor(t.y*R+c.f)),M=Math.min(o.canvas.width,Math.ceil((t.x+t.w)*w+c.e))-S,b=Math.min(o.canvas.height,Math.ceil((t.y+t.h)*R+c.f))-B;if(M<1||b<1)return;let x=Math.ceil(f*w*3);Oe??=document.createElement("canvas"),Oe.width=M+2*x,Oe.height=b+2*x;let T=Oe.getContext("2d");T&&(T.imageSmoothingEnabled=!1,T.drawImage(o.canvas,S,B,M,b,x,x,M,b),T.drawImage(Oe,x,x,1,b,0,x,x,b),T.drawImage(Oe,x+M-1,x,1,b,x+M,x,x,b),T.drawImage(Oe,0,x,M+2*x,1,0,0,M+2*x,x),T.drawImage(Oe,0,x+b-1,M+2*x,1,0,x+b,M+2*x,x),o.save(),o.beginPath(),o.roundRect(t.x,t.y,t.w,t.h,u),o.clip(),o.setTransform(1,0,0,1,0,0),o.globalAlpha=1,o.clearRect(S,B,M,b),o.filter=`blur(${f*w}px)`,o.drawImage(Oe,S-x,B-x),o.restore())}function dn(o,t){let u=o.position!=="static",f=(u||t)&&o.zIndex!=="auto"&&parseInt(o.zIndex,10)||0;return f?[f<0?0:3,f]:[u||o.opacity!=="1"||o.transform!=="none"||o.filter!=="none"||o.isolation==="isolate"||(o.backdropFilter||"none")!=="none"?2:1,0]}function fn(o,t){if(!o||o==="none")return null;let u=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(o);if(u){let N=new Path2D;return N.addPath(new Path2D(u[1]),new DOMMatrix().translate(t.x,t.y)),N}let f=/^inset\((.*)\)$/s.exec(o);if(!f)return null;let[c,w=""]=f[1].split(/\s+round\s+/),R=(N,j)=>N.endsWith("%")?parseFloat(N)/100*j:parseFloat(N)||0,S=c.trim().split(/\s+/),B=R(S[0],t.h),M=R(S[1]??S[0],t.w),b=R(S[2]??S[0],t.h),x=R(S[3]??S[1]??S[0],t.w),T=Math.max(0,t.w-x-M),L=Math.max(0,t.h-B-b),A=new Path2D;return A.roundRect(t.x+x,t.y+B,T,L,Math.min(w?R(w.trim().split(/\s+/)[0],Math.min(T,L)):0,T/2,L/2)),A}var mn=["Top","Right","Bottom","Left"],Ke=(o,t)=>[2*o[0]-t[0],2*o[1]-t[1]],Co=o=>o.width<=0||o.height<=0||o.width<=1&&o.height<=1,Vt;function pn(o){if(Vt?.of===o)return Vt.is;let t;try{t=Intl.getCanonicalLocales(o)[0]}catch{}return Vt={of:o,is:t},t}function gn(o,t,u){let{origin:f,region:c,pinnedIn:w,skip:R,onStale:S,cacheKey:B=document.documentElement.className,found:M}=u,b=f.left,x=f.top,T=[],L=y=>!c||y.right>c.left&&y.left<c.right&&y.bottom>c.top&&y.top<c.bottom,A=pn(document.documentElement.lang),N=document.createRange(),j=(y,F,se=!1,d=getComputedStyle(y),U)=>{if(R?.(y)||d.display==="none"||d.visibility==="hidden")return;let ie=F*Number(d.opacity);if(ie<.01)return;if(!se&&y!==t&&(d.position==="fixed"||d.position==="sticky")){T.push({element:y,opacity:F}),M?.pinned.push(y);return}let X=()=>{let P=/flex|grid/.test(d.display),W=[];if(d.contentVisibility==="hidden")return;let be=y instanceof HTMLDetailsElement&&!y.open?y.querySelector(":scope > summary"):void 0;for(let le of y.childNodes){if(be!==void 0&&le!==be)continue;if(!(le instanceof Element)){W.push({node:le,childStyle:null,layer:1,z:0});continue}let ae=getComputedStyle(le),xe;if(ae.position!=="fixed"&&ae.position!=="sticky"&&ae.display!=="contents"&&(xe=le.getBoundingClientRect(),Co(xe)||!L(xe)))continue;let[Ie,_]=dn(ae,P);W.push({node:le,childStyle:ae,layer:Ie,z:_,rect:xe})}W.sort((le,ae)=>le.layer-ae.layer||le.z-ae.z);for(let{node:le,childStyle:ae,rect:xe}of W)ae?j(le,ie,!1,ae,xe):le.nodeType===Node.TEXT_NODE&&(o.globalAlpha=ie,cn(o,le,d,b,x,A,L,N))};if(d.display==="contents"){X();return}let Y=U??y.getBoundingClientRect();if(Co(Y)||!L(Y))return;if(M){if(se)M.touched=!0;else if(!M.loose){let P=y.style;M.loose=d.animationName!=="none"||d.backgroundImage!=="none"&&d.backgroundAttachment.includes("fixed")||!!P&&!!(P.transform||P.translate||P.rotate||P.scale)}}let ke={x:Y.left-b,y:Y.top-x,w:Y.width,h:Y.height},Te=fn(d.clipPath,ke);Te&&(o.save(),o.clip(Te));try{V(y,d,Y,ke,ie,X)}finally{Te&&o.restore()}},V=(y,F,se,d,U,ie)=>{let X=Math.min(parseFloat(F.borderTopLeftRadius)||0,se.width/2,se.height/2),Y=/blur\(([\d.]+)px\)/.exec(F.backdropFilter);Y&&hn(o,d,X,Number(Y[1])),o.globalAlpha=U;let ke=F.backgroundClip!=="text";if(ke&&ct(F.backgroundColor)&&(o.beginPath(),o.roundRect(d.x,d.y,d.w,d.h,X),o.fillStyle=F.backgroundColor,o.fill()),ke&&F.backgroundImage!=="none"){let P={...d};c&&(P.x=Math.max(d.x,c.left-b),P.y=Math.max(d.y,c.top-x),P.w=Math.min(d.x+d.w,c.right-b)-P.x,P.h=Math.min(d.y+d.h,c.bottom-x)-P.y);let W=F.backgroundAttachment.includes("fixed")?{x:-b,y:-x,w:innerWidth,h:innerHeight}:d;o.save(),o.beginPath(),o.roundRect(d.x,d.y,d.w,d.h,X),o.clip(),un(o,F,W,P,S),o.restore()}if(F.borderWidth!=="0px"){let P=mn.map(re=>({width:parseFloat(F[`border${re}Width`])||0,line:F[`border${re}Style`],color:F[`border${re}Color`]})),[W,be,le,ae]=P.map(re=>re.width),xe=P.every(re=>re.width===W&&re.line===P[0].line&&re.color===P[0].color),Ie=[[d.x,d.y],[d.x+d.w,d.y],[d.x+d.w,d.y+d.h],[d.x,d.y+d.h]],_=[[d.x+ae,d.y+W],[d.x+d.w-be,d.y+W],[d.x+d.w-be,d.y+d.h-le],[d.x+ae,d.y+d.h-le]];P.forEach(({width:re,line:Ve,color:dt},pe)=>{if(!(!(re>0)||Ve==="none"||!ct(dt)||xe&&pe>0)){if(o.save(),o.beginPath(),xe)o.roundRect(d.x+re/2,d.y+re/2,d.w-re,d.h-re,Math.max(0,X-re/2));else{let[Re,De,g,_e]=[Ie[pe],Ie[(pe+1)%4],_[(pe+1)%4],_[pe]];X>0&&(o.roundRect(d.x,d.y,d.w,d.h,X),o.clip(),o.beginPath());for(let[Be,mt]of[Ke(Re,_e),Ke(De,g),Ke(g,De),Ke(_e,Re)])o.lineTo(Be,mt);o.clip(),o.beginPath();let ft=[(Re[0]+_e[0])/2,(Re[1]+_e[1])/2],Qe=[(De[0]+g[0])/2,(De[1]+g[1])/2];o.moveTo(...Ke(ft,Qe)),o.lineTo(...Ke(Qe,ft))}o.lineWidth=re,o.strokeStyle=dt,o.setLineDash(Ve==="dashed"?[4,3]:[]),o.stroke(),o.restore()}})}if(y instanceof SVGSVGElement){an(o,y,F.color,d,S,B);return}if(y instanceof HTMLCanvasElement){y.width&&y.height&&Je(y)&&o.drawImage(y,d.x,d.y,d.w,d.h);return}if(y instanceof HTMLImageElement){let P=y.currentSrc||y.src;if(!P)return;let W=y.complete&&y.naturalWidth&&Je(y,P)?y:Do(P);qt(W,S)&&Je(W,P)&&Eo(o,W,W.naturalWidth,W.naturalHeight,d,X,F);return}if(y instanceof HTMLVideoElement){y.readyState>=2&&y.videoWidth&&Je(y,y.currentSrc)&&Eo(o,y,y.videoWidth,y.videoHeight,d,X,F);return}let Te=y!==t&&F.overflow!=="visible"&&y!==document.body&&y!==document.documentElement;Te&&(o.save(),o.beginPath(),o.roundRect(d.x,d.y,d.w,d.h,X),o.clip()),ie(),Te&&o.restore()};j(t,1);for(let y=0;y<T.length;y++){if(w){let F=T[y].element.getBoundingClientRect();if(!(F.right>w.left&&F.left<w.right&&F.bottom>w.top&&F.top<w.bottom))continue}j(T[y].element,T[y].opacity,!0)}o.globalAlpha=1}function Bn(o,t,u,f,c){gn(o,t,{...c,origin:u,region:{left:u.left-f,top:u.top-f,right:u.left+u.width+f,bottom:u.top+u.height+f}})}export{it as a,wn as b,q as c,Ko as d,xn as e,yn as f,vn as g,Mn as h,ut as i,G as j,Lt as k,Sn as l,En as m,kn as n,Zo as o,Tn as p,gn as q,Bn as r};
