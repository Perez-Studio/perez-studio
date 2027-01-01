/* The character, generated in code: no image or model files. Exported from Face
   Studio and trimmed to what the site shows, so it keeps the studio's dense style
   and Biome skips it. Shape changes belong in the studio first.
   Changed here: the slow geometry functions are generators, so the page can build
   them in small slices, and hands, props and tools the site never shows are gone.
   Units: half the head's width = 1. Origin = centre of the head on the eye line.
   "L" and "R" are the viewer's left and right. */
import * as T from "three";
const V3 = (x, y, z) => new T.Vector3(x, y, z), rad = Math.PI / 180;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const sst = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const lin = h => new T.Color(h).convertSRGBToLinear();

/* ---------- signed distance helpers and a surface-nets mesher ---------- */
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const sph = (x, y, z, c) => Math.hypot(x - c[0], y - c[1], z - c[2]) - c[3];
const ell = (x, y, z, rx, ry, rz) => { const k0 = Math.hypot(x / rx, y / ry, z / rz), k1 = Math.hypot(x / rx / rx, y / ry / ry, z / rz / rz); return k1 < 1e-6 ? -Math.min(rx, ry, rz) : k0 * (k0 - 1) / k1; };
function cap(x, y, z, a, b, ra, rb) {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2];
  const t = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz), 0, 1);
  return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - (ra + (rb - ra) * t);
}
function* nets(f, lo, hi, s) {
  const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / s) + 1), [nx, ny, nz] = n;
  const g = new Float32Array(nx * ny * nz), id = new Int32Array(nx * ny * nz).fill(-1), P = [], N = [], I = [];
  let q = 0;
  for (let k = 0; k < nz; k++, yield) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) g[q++] = f(lo[0] + i * s, lo[1] + j * s, lo[2] + k * s);
  const at = (i, j, k) => i + nx * (j + ny * k), e = s * .5;
  for (let k = 0; k < nz - 1; k++, yield) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const c = []; let m = 0;
    for (let a = 0; a < 8; a++) { c[a] = g[at(i + (a & 1), j + (a >> 1 & 1), k + (a >> 2))]; if (c[a] < 0) m |= 1 << a; }
    if (m === 0 || m === 255) continue;
    let x = 0, y = 0, z = 0, w = 0;
    for (let a = 0; a < 8; a++) for (let b = 0; b < 3; b++) { const o = a | 1 << b; if (o === a || (c[a] < 0) === (c[o] < 0)) continue;
      const t = c[a] / (c[a] - c[o]); x += (a & 1) + (b === 0 ? t : 0); y += (a >> 1 & 1) + (b === 1 ? t : 0); z += (a >> 2) + (b === 2 ? t : 0); w++; }
    x = lo[0] + (i + x / w) * s; y = lo[1] + (j + y / w) * s; z = lo[2] + (k + z / w) * s;
    const gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(gx, gy, gz) || 1;
    id[at(i, j, k)] = P.length / 3; P.push(x, y, z); N.push(gx / l, gy / l, gz / l);
  }
  const quad = (a, b, c, d, flip) => flip ? I.push(a, c, b, a, d, c) : I.push(a, b, c, a, c, d);
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const a = g[at(i, j, k)] < 0;
    if (a !== g[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], !a);
    if (a !== g[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], !a);
    if (a !== g[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], !a);
  }
  const G = new T.BufferGeometry();
  G.setAttribute('position', new T.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); G.setIndex(I);
  return G;
}

/* ---------- materials ---------- */
const COL = { skin: '#a0765a', hair: '#3b291e', shirt: '#4685ec', body: '#c6c7ca' };
const uSkin = { value: lin(COL.skin) }, uHair = { value: lin(COL.hair) }, uShirt = { value: lin(COL.shirt) }, uBody = { value: lin(COL.body) };
const SHAPE = {w0: 1.006, w1: 0.3, w2: -0.041, w3: 0.015, yt: 1.36, yb: 1.2425, yc: -0.17, cf: 0.475, uf: 0.255, up: 0.3, b0: 1.17, b1: 0.66, chk: 0.114, ex: 0.441, ew: 0.2412, eh: 0.171, el: 0.138, ny: -0.3755, nw: 0.18, nz: 0.185, ir: 0.158, pu: 0.0968, br: 0.287, fd: 0.56, hl: 0.885, er: 0.52, eg: 0.325, eb: 0.15, egn: 0.965, ur: 1.008, ug: 0.888, ub: 0.714, shn: 0.07, nrm: 0.75, sck: 0.16, chn: 0.115, wa: 0.024, wb: 0.01,
  hh: 0.663, hp: 0.173, hx: -0.596, hs: -0.072, xr: 0.959, xl: 1.011, ln: 0.925, cl: 0.054, cr: 0.1, zf: 0.79, ef: 0.63, es: 0.78, hy: -0.06, am: 0.1, ax: 1.049, ay: -0.185, az: -0.3, asx: 0.94, asy: 0.84, asz: 0.878, ary: 0.5, arz: 0.1 };
const TN = 'w0 w1 w2 w3 yt yb yc cf uf up b0 b1 chk ex ew eh el ny nw nz ir pu br fd hl er eg eb egn ur ug ub shn nrm sck chn wa wb'.split(' '), uT = { value: TN.map(n => SHAPE[n]) }, UT = 'uniform float uT['+TN.length+'];\n'+TN.map((n, i) => `#define T_${n} uT[${i}]`).join('\n')+'\n';
const std = (c, r = .5, o = {}) => new T.MeshStandardMaterial({ color: lin(c), roughness: r, metalness: 0, envMapIntensity: .32, ...o });
const matSkin = std(COL.skin, .72), matHair = std(COL.hair, .7, { side: T.DoubleSide, vertexColors: true, envMapIntensity: .14 }), matShirt = std(COL.shirt, .8);
matShirt.side = T.DoubleSide;
matShirt.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight', '{float nv=abs(dot(normal,normalize(vViewPosition)));vec3 dkc=vec3(.1,.34,.45);outgoingLight*=vec3(.9,.91,.8)*mix(dkc,vec3(1.),smoothstep(-.02,.8,nv))*mix(vec3(.45,.56,.7),vec3(1.),smoothstep(-.75,.12,normal.y));}gl_FragColor = vec4( outgoingLight'); };
/* warm the darker parts of the skin, the way light scatters through it */
/* soft studio skin: warm, saturated falloff at the edges and a broad sheen where it faces the light */
const EDGE = `{float nv=dot(normal,normalize(vViewPosition));outgoingLight*=mix(vec3(T_er,T_eg,T_eb),vec3(T_egn),smoothstep(-.02,.97,nv));
 outgoingLight*=mix(vec3(T_ur,T_ug,T_ub),vec3(1.),smoothstep(-.85,.0,normal.y));
 outgoingLight+=vec3(1.07,.97,.89)*T_shn*pow(max(dot(normal,normalize(vec3(-.14,.3,1.))),0.),12.);}`;
const WARM = EDGE + `float lum=dot(outgoingLight,vec3(.33));outgoingLight*=mix(vec3(1.06,.95,.87),vec3(1.),smoothstep(.02,.3,lum));`;
const warm = m => { m.onBeforeCompile = s => { s.uniforms.uT = uT; s.fragmentShader = UT + s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight', WARM + 'gl_FragColor = vec4( outgoingLight'); }; return m; };
warm(matSkin);

/* hair bends from its roots when the head moves */
const uSway = { value: new T.Vector3() };
matHair.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight', '{float nv=abs(dot(normal,normalize(vViewPosition)));outgoingLight*=mix(vec3(.3,.2,.12),vec3(1.),smoothstep(.0,.85,nv))*mix(vec3(.5,.4,.32),vec3(1.),smoothstep(-.6,.25,normal.y));}gl_FragColor = vec4( outgoingLight'); s.uniforms.uSway = uSway; s.vertexShader = 'uniform vec3 uSway;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n{float k=max(position.y-.98,0.);k=k*k*(1.+.6*max(position.z,0.));transformed.xz+=uSway.xy*k;transformed.y+=uSway.z*k*.7;}'); };

/* ---------- head: one surface, with the face drawn and raised in its shader ---------- */
const W = y => (y > 0 ? SHAPE.w0 + SHAPE.w1 * sst(0, .85, y) : SHAPE.w0 + .012 * sst(0, .3, -y) + SHAPE.w2 * sst(.42, .85, -y) + SHAPE.w3 * sst(.88, 1, -y)) + SHAPE.wa * Math.exp(-(((y + .35) / .22) ** 2)) + SHAPE.wb * Math.exp(-(((y - .2) / .22) ** 2));
/* Depth of each slice of the head. Below the eyes the back of every slice moves forward, so the
   jaw runs in a line from the chin up to the ear instead of bulging like an egg. */
const P0 = (x, y, z) => { const t = Math.max(-y, 0), rr = Math.sqrt(Math.max(1 - y * y, 1e-6)), up = y > 0 ? 1 + SHAPE.up * sst(0, .75, y) : 1, uf = y > 0 ? 1 + SHAPE.uf * sst(0, .8, y) : 1, c = SHAPE.cf * sst(.2, 1, t), e = z / rr;
  const zz = e > 0 ? c + rr * uf * (.95 - .55 * c) * Math.pow(e, mix(.88, .98, sst(.1, .6, t))) : c + rr * up * mix(SHAPE.b0, SHAPE.b1, sst(.08, .85, t)) * e;
  const jw = sst(.1, .5, t) * (1 - sst(.5, .97, t)) * sst(-.05, .75, -e); return [x * W(y) * (1 - .1 * jw), y * (y > 0 ? SHAPE.yt : SHAPE.yb) + SHAPE.yc * sst(.72, 1, y) - .06 * jw, zz]; };
const HEAD_GLSL = UT + `
uniform vec4 uEye[2];uniform vec4 uBrow[2];uniform vec3 uEyeP;uniform float uMz;uniform vec4 uX1,uX2,uX3,uX4,uX5,uG2;uniform vec4 uGaze,uM1,uM2,uM3,uF,uF2,uMus;uniform vec3 uHairC,uIris;
vec3 P0(vec3 d){float w=(d.y>0.?T_w0+T_w1*smoothstep(0.,.85,d.y):T_w0+.012*smoothstep(0.,.3,-d.y)+T_w2*smoothstep(.42,.85,-d.y)+T_w3*smoothstep(.88,1.,-d.y))+T_wa*exp(-pow((d.y+.35)/.22,2.))+T_wb*exp(-pow((d.y-.2)/.22,2.));
 float t=max(-d.y,0.),rr=sqrt(max(1.-d.y*d.y,1e-6)),up=d.y>0.?1.+T_up*smoothstep(0.,.75,d.y):1.,uf=d.y>0.?1.+T_uf*smoothstep(0.,.8,d.y):1.,c=T_cf*smoothstep(.2,1.,t),e=d.z/rr;
 float zz=e>0.?c+rr*uf*(.95-.55*c)*pow(e,mix(.88,.98,smoothstep(.1,.6,t))):c+rr*up*mix(T_b0,T_b1,smoothstep(.08,.85,t))*e;
 float jw=smoothstep(.1,.5,t)*(1.-smoothstep(.5,.97,t))*smoothstep(.05,-.75,e);return vec3(d.x*w*(1.-.1*jw),d.y*(d.y>0.?T_yt:T_yb)+T_yc*smoothstep(.72,1.,d.y)-.06*jw,zz);}
float ga(vec2 p,vec2 r){p/=r;return exp(-dot(p,p));}
/* mouth: x=upper edge, y=lower edge, z=position along the mouth (-1..1), w=profile */
vec4 mouth(vec2 q){vec2 p=q-uM1.xy;float u=p.x/uM1.z,k=clamp(1.-u*u,0.,1.),pr=pow(k,mix(.6,.52,uM2.w));
 float c=uM1.y+uM1.w*(min(u*u,1.6)-.4)+uM2.z*clamp(u,-1.2,1.2);
 /* each lip, each side: uX3 = lower down L,R, upper up L,R; uX2 = roll lower, upper, shrug lower, upper; uX4.xy = press */
 float R=smoothstep(-.55,.55,u),open=smoothstep(.02,.12,uM2.x+uM2.y);
 float a=uM2.y+.009+.085*mix(uX3.z,uX3.w,R)-.03*uX2.y*open,b=uM2.x+.011+.1*mix(uX3.x,uX3.y,R)-.035*uX2.x*open-.03*mix(uX4.x,uX4.y,R)*open;
 return vec4(c+max(a,.005)*pr,c-max(b,.005)*pr,u,pr);}
#define EW T_ew
/* muscles: uMus = smile left, smile right (negative = frown), wink left, wink right */
float half1(float x){return smoothstep(.22,-.22,x);}
float seg(vec2 p,vec2 a,vec2 b){vec2 e=b-a,g=p-a;return length(g-e*clamp(dot(g,e)/dot(e,e),0.,1.));}
vec2 corner(float s){return vec2(uM1.x+uM1.z*s,uM1.y+uM1.w*.6+uM2.z*s);}
/* the crease from the side of the nose, round the mouth corner */
float fold(vec2 q,float s,float sm){vec2 c=corner(s)+vec2(.075*s,.03),n=vec2(.185*s,-.36),m=mix(n,c,.55)+vec2(.035*s,.02);
 float d=min(seg(q,n,m),seg(q,m,c));return exp(-pow(d/.06,2.))*smoothstep(.15,1.,sm)*smoothstep(-.02,.2,distance(q,n));}
float frownFold(vec2 q,float s,float sm){vec2 c=corner(s);return exp(-pow(seg(q,c+vec2(.02*s,-.01),c+vec2(.045*s,-.12))/.055,2.))*smoothstep(.1,1.,-sm);}
/* eye: x=upper lid, y=lower lid, z=u toward the nose, w=closed line */
vec4 eye(vec2 q,int i){float s=i==0?1.:-1.;vec4 e=i==0?uEye[0]:uEye[1];vec2 p=q-vec2(-T_ex*s,0.);float u=p.x/EW,k=pow(clamp(1.-pow(abs(u),2.4),0.,1.),.56);
 float sm=i==0?uMus.x:uMus.y;float cl=-.055+e.w*(1.-u*u)-.012*u*s+.02*max(sm,0.),o=e.x;e.y+=(.18*max(sm,0.)+.45*(i==0?uX5.x:uX5.y))*smoothstep(.3,1.,o);o*=1.+.16*(i==0?uG2.y:uG2.w);
 float hu=T_eh*max(o,0.),up=hu*k;up=min(up,max(hu*1.02-.0-e.z*u*s-abs(e.z)*.55,-.12));
 float lo=-(T_el+.1*clamp(o-1.,0.,1.))*k+e.y*(.13-.1*u*s)*k;float t=smoothstep(0.,.45,o);
 up=mix(cl,up,t);lo=mix(cl,lo,t);return vec4(max(up,lo),lo,u*s,cl);}
float brow(vec2 q,int i,out float al){float s=i==0?1.:-1.;vec4 b=i==0?uBrow[0]:uBrow[1];b.y-=.035*(i==0?uMus.z:uMus.w);float u=(q.x-(-T_ex*s+b.x*s))/.255*s;
 float y=T_br+b.y+b.z*u+b.w*(1.-u*u);float th=mix(.016,.036,smoothstep(-1.,.3,u));al=1.;return length(vec2(max(abs(u)-.93,0.)*.255,(q.y-y)*.93))-th;}
float H(vec2 q){float ax=abs(q.x),h=0.;
 float ns=uF2.x;float br=.008*ga(vec2(q.x,0.),vec2(.13,1.))*smoothstep(-.4,-.12,q.y)*(1.-smoothstep(-.2,.22,q.y));h+=br+.055*ga(vec2(q.x,q.y+.02),vec2(.24,.26));h+=.004*ga(vec2(q.x,0.),vec2(.12,1.))*smoothstep(-.55,-.35,q.y)*(1.-smoothstep(-.15,.3,q.y));
 for(int i=0;i<2;i++){float s=i==0?1.:-1.;vec4 e=eye(q,i);vec2 c=q-vec2(-T_ex*s,0.);float o=i==0?uEye[0].x:uEye[1].x;
  float sm=i==0?uMus.x:uMus.y,wk=i==0?uMus.z:uMus.w,cd=1.-smoothstep(0.,.45,o);
  h-=.085*ga(c-vec2(.05*s,.04),vec2(.36,.24));h+=.08*ga(c,vec2(.23,.17));
  h-=.04*ga(c-vec2(.25*s,.12),vec2(.14,.22));h+=(.012+.034*cd)*ga(c-vec2(-.04*s,.13),vec2(.27,.17));
  
  
  h+=max(sm,0.)*.06*ga(vec2(q.x+.52*s,q.y+.4),vec2(.28,.22));h+=(i==0?uX5.x:uX5.y)*.075*ga(vec2(q.x+.5*s,q.y+.3),vec2(.27,.16));{float sn=i==0?uX5.z:uX5.w;h+=sn*.045*ga(vec2(q.x+.17*s,q.y+.3),vec2(.09,.1))-sn*.03*ga(vec2(q.x+.07*s,q.y+.02),vec2(.05,.09));}h+=wk*.03*ga(vec2(q.x+.48*s,q.y+.3),vec2(.26,.17));
  h-=.007*fold(q,-s,sm)+.007*frownFold(q,-s,sm);h+=max(-sm,0.)*.012*ga(vec2(q.x+.12*s,q.y+1.02),vec2(.16,.1));
  h+=(1.-smoothstep(0.,.4,o))*.025*ga(c,vec2(.2,.12));
  vec4 b=i==0?uBrow[0]:uBrow[1];h+=.055*ga(c-vec2(0.,.36+b.y*.6),vec2(.36,.15));}
 float side=q.x<0.?-1.:1.;
 h+=uF.x*.03*ga(vec2(ax-.52,q.y+.38),vec2(.24,.17));
 h+=.075*ga(vec2(q.x,q.y+.74),vec2(.38,.27));h+=.11*ga(vec2(q.x,q.y+1.1),vec2(.34,.17));h-=.012*ga(vec2(q.x,q.y+.95),vec2(.26,.08))*(1.-smoothstep(.08,.2,uM2.x));
 h-=uF.z*.02*(ga(vec2(ax-.075,q.y-.22),vec2(.035,.14))+.6*ga(vec2(q.x,q.y-.02),vec2(.2,.03)));
 vec4 m=mouth(q);float in1=smoothstep(.1,1.,m.w);
 float wide=1.-.45*smoothstep(.06,.25,uM2.x);
 float pR=smoothstep(-.4,.4,m.z),prs=mix(uX4.x,uX4.y,pR);
 h+=in1*wide*(.025*(1.-.95*uX2.y+2.2*uX2.w)*(1.-.5*prs)*exp(-pow((q.y-m.x-.042)/.045,2.))+.017*(1.-1.1*uX2.x+1.9*uX2.z)*(1.-.4*prs)*exp(-pow((q.y-m.y+.055)/.055,2.)));
 h-=in1*.026*(1.-smoothstep(.02,.07,uM2.x+uM2.y))*exp(-pow((q.y-.5*(m.x+m.y))/.018,2.));
 h-=in1*.05*smoothstep(-.02,.05,min(m.x-q.y,q.y-m.y));
 h-=in1*(.03*uX2.y*exp(-pow((q.y-m.x-.03)/.035,2.))+.035*uX2.x*exp(-pow((q.y-m.y+.035)/.04,2.)));
 h+=.03*uX2.z*ga(vec2(q.x,q.y+1.08),vec2(.2,.1))+prs*.05*in1*ga(vec2(abs(m.z)-.75,q.y-.5*(m.x+m.y)),vec2(.25,.1));
 vec2 lp=(q-uM1.xy+vec2(0.,.008))/vec2(uM1.z*.95,.078);h+=uM3.w*(.045*sqrt(max(0.,1.-min(1.,dot(lp,lp))))*1.-.03*exp(-pow((q.y-m.y)/.02,2.))*smoothstep(1.,.4,abs(lp.x)));
 vec2 cr=vec2(uM1.x+uM1.z*side*1.08,uM1.y+uM1.w*.6+uM2.z*side);float dim=q.x<0.?uX4.z:uX4.w;float sa=.4+.6*max(abs(uMus.x),abs(uMus.y))+1.6*dim;h-=.055*dim*ga(q-cr,vec2(.13,.13));h-=.022*sa*ga(q-cr,vec2(.055,.06));h+=.012*sa*ga(q-cr-vec2(.1*side,-.01),vec2(.08,.11));
 return h;}
vec3 HP(vec3 d){vec3 p=P0(d);float f=smoothstep(.0,.4,d.z);vec2 q=p.xy;
 float chk=0.;for(int i=0;i<2;i++){float s=i==0?-1.:1.,sm=max(i==0?uMus.x:uMus.y,0.);chk+=(T_chk+.03*sm)*(1.-.6*min(uF.y,1.))*ga(q-vec2(.5*s,-.55+.06*sm),vec2(.4,.4));}
 p+=normalize(vec3(d.x*.75,d.y*.15,max(d.z,.05)))*chk*smoothstep(.02,.45,d.z);
 /* skin slides with the muscle under it, and drags its neighbours */
 vec2 pull=vec2(0.);for(int i=0;i<2;i++){float s=i==0?-1.:1.;float sm=i==0?uMus.x:uMus.y,wk=i==0?uMus.z:uMus.w;vec4 b=i==0?uBrow[0]:uBrow[1];
  pull+=vec2(.03*s*max(sm,0.),.035*sm+.02*wk)*ga(q-corner(s),vec2(.3,.26));
  {float dm=i==0?uX4.z:uX4.w,cs=i==0?uX5.x:uX5.y,sn=i==0?uX5.z:uX5.w;pull+=vec2(.035*s*dm,.0)*ga(q-corner(s),vec2(.2,.2));pull.y+=.05*cs*ga(q-vec2(.5*s,-.35),vec2(.3,.22))+.022*sn*ga(q-vec2(.16*s,-.42),vec2(.17,.2));}
  pull.y+=.02*max(sm,0.)*ga(q-vec2(.5*s,-.3),vec2(.3,.2));
  pull+=vec2(-.12*s*b.z,.28*b.y)*ga(q-vec2(.45*s,.42),vec2(.36,.24));}
 pull.y-=uF.w*.12*ga(vec2(q.x,q.y+.55),vec2(.5,.25));
 float h=f*H(q);p+=normalize(vec3(d.xy*.35,1.))*h;p.xy+=pull*f;
 /* nose: a soft button. Round at the bottom and sides, melting into the bridge above */
 {vec2 n=q-vec2(0.,T_ny+uF2.x*.05);if(d.z>0.){float yy=max(-n.y,0.)/.158,xx=n.x/T_nw,ro=length(vec2(xx,yy)),up=max(n.y,0.);float b=mix(pow(max(0.,1.-ro*ro),1.15),exp(-ro*ro*1.5),.5+.5*smoothstep(-.03,.08,n.y))*exp(-pow(up/.115,2.));p.z+=T_nz*b;}}
 float j=smoothstep(-.4,-1.1,q.y)*smoothstep(-.7,.3,d.z);p.y-=uF.w*j;p.z+=uX1.x*.16*j;p.x+=uX1.y*.095*j;p.x*=1.-.06*uF.w*j*4.;
 float cl=uF.x*(1.-.75*smoothstep(.05,.18,uM2.x));p.x*=1.+.15*cl*exp(-pow((q.y+.95)/.42,2.))*smoothstep(-.6,.4,d.z);p.y+=.025*cl*smoothstep(-.6,-1.25,q.y);
 float pf=uF.y*ga(vec2(abs(q.x)-.52,q.y+.64),vec2(.36,.33))*smoothstep(-.35,.45,d.z);p+=normalize(vec3(d.x*1.1,d.y*.2,max(d.z,.12)))*pf*.2;
 return p;}`;
const uH = { ...Object.fromEntries(['uX1', 'uX2', 'uX3', 'uX4', 'uX5', 'uG2'].map(k => [k, { value: new T.Vector4() }])), uEyeP: { value: new T.Vector3() }, uMz: { value: 1 }, uMus: { value: new T.Vector4() }, uEye: { value: [new T.Vector4(), new T.Vector4()] }, uBrow: { value: [new T.Vector4(), new T.Vector4()] }, uGaze: { value: new T.Vector4() }, uM1: { value: new T.Vector4() }, uM2: { value: new T.Vector4() }, uM3: { value: new T.Vector4() }, uF: { value: new T.Vector4() }, uF2: { value: new T.Vector4() }, uHairC: uHair, uIris: { value: lin('#80592f') } };
const matHead = std(COL.skin, .74);
matHead.onBeforeCompile = s => {
  Object.assign(s.uniforms, uH); s.uniforms.uT = uT;
  s.vertexShader = 'attribute vec3 aDir;varying vec3 vDir;varying vec3 vP;' + HEAD_GLSL + '\n' + s.vertexShader.replace('#include <begin_vertex>', 'vDir=aDir;vec3 transformed=HP(aDir);vP=transformed;');
  s.fragmentShader = 'uniform mat3 normalMatrix;varying vec3 vDir;varying vec3 vP;' + HEAD_GLSL + '\n' + s.fragmentShader
  .replace('#include <color_fragment>', `
   vec3 d=normalize(vDir);vec3 b0=P0(d);vec2 q=b0.xy;float front=smoothstep(.05,.2,d.z);
   float px=clamp(max(length(dFdx(q)),length(dFdy(q)))*.8,.0005,.05);
   float jag=.44+.07*abs(fract(atan(d.x,d.z)*2.6)*2.-1.)+.05*abs(fract(atan(d.x,d.z)*6.1+.3)*2.-1.);
   if(uF2.y>.5&&b0.y>jag)discard;
   vec3 sk=diffuseColor.rgb;vec3 c=sk;float ro=roughness,wet=0.,flatHair=0.;vec3 em=vec3(0.);vec3 oN=vec3(0.);float useN=0.;
   vec3 dk=sk*vec3(.2,.13,.1);{float a=front*T_sck*ga(vec2(q.x,q.y-.02),vec2(.62,.24))+T_chn*smoothstep(-.8,-1.25,q.y);c*=vec3(.93,.955,.99)*mix(vec3(1.),vec3(.35,.2,.05),a*.62);}
   {vec2 n=vec2(q.x,q.y-T_ny);float ro=length(n/vec2(.172,n.y>0.?.17:.158));float rim=exp(-pow((ro-1.)/(ro>1.?.24:.17),2.))*(1.-smoothstep(-.04,.13,n.y));c*=mix(vec3(1.),vec3(.66,.55,.46),rim*front*T_nrm);c*=1.+.05*front*ga(n,vec2(.1,.1));}
   {float w=front*(ga(vec2(abs(q.x)-.205,q.y-.14),vec2(.1,.19))+.3*ga(vec2(abs(q.x)-.3,q.y-.2),vec2(.16,.07)));c*=mix(vec3(1.),vec3(.7,.62,.55),min(w,1.)*.95);
    float fo=0.;for(int i=0;i<2;i++){float s=i==0?-1.:1.,sm=i==0?uMus.x:uMus.y;fo+=fold(q,s,sm)*.12+frownFold(q,s,sm)*.22+(.4+.6*abs(sm))*.27*ga(q-corner(s)-vec2(.02*s,0.),vec2(.032,.04));}c*=mix(vec3(1.),vec3(.7,.6,.52),min(fo,1.)*front);}
   
   /* short hair at the sides, fading into the skin */
   float yb=b0.z>-.2?mix(.16,.44,clamp((b0.z+.22)/.78,0.,1.)):mix(-.42,.16,smoothstep(-1.02,-.2,b0.z));
   float e1=T_fd+.03+.04*smoothstep(.72,.95,b0.y)-b0.z,e2=(b0.y-yb)*.8,eh=max(.26-abs(e1-e2),0.)/.26;float hm=smoothstep(-.012,.012,min(e1,e2)-eh*eh*.065)*mix(mix(.6,1.,smoothstep(-.3,-.8,b0.z)),1.,smoothstep(.12,.8,b0.y));
   float hl0=T_hl+.03*(1.-b0.x*b0.x)-.12*smoothstep(.78,.98,abs(b0.x));hm=max(hm,smoothstep(hl0,hl0+.03,b0.y));
   c=mix(c,uHairC*.8,hm*.97);
   if(front>0.){
    for(int i=0;i<2;i++){float s=i==0?1.:-1.;vec4 e=eye(q,i);vec4 E=i==0?uEye[0]:uEye[1];vec2 p=q-vec2(-T_ex*s,0.);float u=e.z;
     float ins=min(e.x-q.y,q.y-e.y);float edge=1.-abs(u);ins=min(ins,edge*.25);
     float a=smoothstep(-px,px,ins)*step(.02,e.x-e.y+.0)*front;
     float opn=smoothstep(.0,.3,E.x);
     {float od=max(max(q.y-e.x,e.y-q.y),(abs(u)-1.)*.268);c*=mix(vec3(1.),vec3(.72,.62,.54),front*.7*exp(-pow(max(od,0.)/.045,2.))*smoothstep(1.35,.9,abs(u)));}
     /* crease above the lid */
     float cy=e.x+mix(.09,.055,opn)+.01;c*=1.-.05*opn*exp(-pow((q.y-cy)/.018,2.))*smoothstep(1.,.5,abs(u));
     c*=1.-.25*exp(-pow((q.y-e.y+.03)/.035,2.))*smoothstep(1.05,.6,abs(u));
     /* the eyeball */
     vec2 gz=uGaze.xy+(i==0?uG2.xy:uG2.zw);vec2 g=p-vec2(gz.x*.11,gz.y*.085+.012);float r=length(g);
     vec3 w=vec3(.9,.9,.9)*(1.-.28*smoothstep(.45,1.,abs(u)));
     float ir=T_ir,pu=T_pu*uGaze.z;
     vec3 ic=uIris*mix(vec3(.32),vec3(1.7,1.55,1.6),pow(smoothstep(.1,-.17,g.y-.3*g.x),2.6))*mix(1.,.22,smoothstep(ir*.74,ir*.98,r));
     ic*=.94+.06*sin(atan(g.y,g.x)*22.);
     w=mix(w,ic,smoothstep(ir+px,ir-px,r));w=mix(w,vec3(.001),smoothstep(pu+px,pu-px*1.5,r));
     w*=mix(.42,1.,smoothstep(0.,.1,e.x-q.y));
     float hr0=.034*(1.+.55*uGaze.w);float hl=smoothstep(hr0+px,hr0-px,length(g-vec2(-.05,.055)));hl=max(hl,uGaze.w*smoothstep(.024+px,.024-px,length(g-vec2(.055,-.06))));
     c=mix(c,w,a);em+=a*(hl*.9+w*.16);wet=max(wet,a);oN=mix(oN,vec3(p/.42,1.),a);useN=max(useN,a);
     /* lash line */
     float th=mix(.013,.024,opn)*smoothstep(1.25,.5,abs(u));float ly=abs(q.y-e.x-mix(0.,.004,opn));
     float l=smoothstep(th+px,th-px,ly)*smoothstep(1.06,.98,abs(u))*front;c=mix(c,dk*mix(.3,.02,opn),l*.98);flatHair=max(flatHair,l);em*=1.-l;
     float l2=smoothstep(.007+px,.007-px,abs(q.y-e.y))*smoothstep(1.,.9,abs(u))*opn*front;c=mix(c,dk*1.6,l2*.6);
     float al;float bd=brow(q,i,al);c=mix(c,uHairC*.4,smoothstep(px+.006,-px-.004,bd)*.95*front);flatHair=max(flatHair,smoothstep(px+.006,-px-.004,bd)*front);
    }
    vec4 m=mouth(q);float u=m.z;float ins=min(m.x-q.y,q.y-m.y);ins=min(ins,(1.-abs(u))*uM1.z*.8);
    float out1=-ins;vec3 lip=sk*mix(vec3(.74,.5,.47),vec3(.8,.52,.47),uM3.w);
    float ring=smoothstep(.052*m.w+.004,.03*m.w-.004,out1)*smoothstep(.02,.3,m.w);c=mix(c,lip*mix(vec3(1.),vec3(1.02,.86,.84),step(q.y,m.y)),ring*.9*front);
    c=mix(c,lip,uM3.w*.75*front*smoothstep(1.05,.75,length((q-uM1.xy+vec2(0.,.008))/vec2(uM1.z*.95,.078))));
    c*=1.-.07*exp(-pow((q.y-m.y+.1)/.03,2.))*smoothstep(.8,.2,abs(u))*front;
    float a=smoothstep(-px,px,ins)*front;
    vec3 inn=vec3(.02,.006,.005),iN=vec3(0.,0.,1.);
    if(a>0.){
     vec3 o=vec3(q-uM1.xy,min(vP.z-uMz,.02)),v=normalize(vP-uEyeP);float hw=max(uM1.z,.2),low=-.4*uM1.w-uM2.x,topY=-.4*uM1.w+uM2.y;
     float shut=1.-smoothstep(.0,.05,uM2.x+uM2.y);
     /* throat: darker the deeper it goes */
     float far=clamp((-.6-o.z)/min(v.z,-.05),0.,2.);vec3 bk=o+v*far;inn=mix(vec3(.05,.012,.01),vec3(.006,.002,.002),smoothstep(.0,.35,length(bk.xy-vec2(0.,mix(low,topY,.5)))/max(hw,.1)*.5+.25));
     float best=9.;
     /* tongue: a rounded body lying on the floor of the mouth */
     if(uM3.z>.02&&uM2.x>.03){vec3 C=vec3(0.,low+.0,-.38),Q=vec3(hw*.78,max(uM2.x*.42,.045)*uM3.z+.02,.26);vec3 oo=(o-C)/Q,vv=v/Q;float A=dot(vv,vv),B=dot(oo,vv),D=B*B-A*(dot(oo,oo)-1.);
      if(D>0.){float t=(-B-sqrt(D))/A;if(t>-.02&&t<best){best=t;vec3 h3=oo+vv*t;iN=normalize(h3/Q);inn=vec3(.24,.06,.055)*(.4+.6*smoothstep(-.1,.9,h3.y))*mix(1.,.72,exp(-pow(h3.x*Q.x/.02,2.))*smoothstep(.2,.8,h3.y));}}}
     /* teeth: two curved rows, set back behind the lips */
     for(int k=0;k<2;k++){float len=k==0?uM3.x:uM3.y;if(len<.004)continue;float back=k==0?.05:.075;
      vec2 R=vec2(max(hw*1.02,.26),.3);vec2 oo=vec2(o.x,o.z+back+R.y)/R,vv=v.xz/R;float A=dot(vv,vv),B=dot(oo,vv),D=B*B-A*(dot(oo,oo)-1.);
      if(D>0.){float t=max((-B-sqrt(D))/A,0.);vec3 h3=o+v*t;vec4 hm3=mouth(h3.xy+uM1.xy);float hy=h3.y+uM1.y,g=k==0?hm3.x+.03-hy:hy-hm3.y+.03;float L=(len*(.7+.3*hm3.w)+.04)*(1.-uM2.w*smoothstep(.35,.85,abs(h3.x)/hw));
       float on=smoothstep(L+px,L-px,g)*step(0.,g+.35)*smoothstep(1.12,1.,abs(h3.x)/hw*(1.+.75*uM2.w));
       if(on>.0&&t<best){vec3 nn=normalize(vec3((h3.x)/(R.x*R.x),(k==0?-1.:1.)*.6*smoothstep(L-.045,L,g),(h3.z+back+R.y)/(R.y*R.y)));
        float gapL=k==0?m.x-q.y:q.y-m.y;vec3 tc=vec3(.52,.52,.505)*mix(.34,1.,smoothstep(-.01,.075,gapL))*(1.-.5*pow(min(abs(h3.x)/hw,1.),2.5));
        inn=mix(inn,tc,on);iN=normalize(mix(iN,nn,on));if(on>.5)best=t;}}}
     inn=mix(inn,sk*vec3(.3,.19,.15),shut*.85);
    }
    c=mix(c,inn,a);wet=max(wet,a);oN=mix(oN,iN,a);useN=max(useN,a);em*=1.-a;em+=a*inn*.06;
   }
   if(uF2.y>.5&&!gl_FrontFacing)c=vec3(.05,.03,.025);if(uF2.z>.5){c=vec3(.42);em=vec3(0.);useN=0.;wet=0.;hm=0.;}diffuseColor.rgb=c;`)
  .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(ro,.65,wet);roughnessFactor=mix(roughnessFactor,.9,max(hm,flatHair));')
  .replace('#include <normal_fragment_maps>', `{vec3 up=abs(d.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.);vec3 t1=normalize(cross(up,d)),t2=cross(d,t1);float e=.006;
   vec3 a0=HP(d),a1=HP(normalize(d+t1*e)),a2=HP(normalize(d+t2*e));vec3 n=normalize(cross(a1-a0,a2-a0));
   if(useN>0.)n=normalize(mix(n,normalize(oN),useN));normal=normalize(normalMatrix*n);}`)
  .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=em;')
  .replace('gl_FragColor = vec4( outgoingLight', 'if(uF2.z>.5){}else if(useN<.5){' + WARM.replace(',12.)', ',12.)*(1.-flatHair)*(1.-hm)') + '}else{outgoingLight-=1.*(reflectedLight.directSpecular+reflectedLight.indirectSpecular);}' + 'gl_FragColor = vec4( outgoingLight');
};
/* the shadow pass needs the same raised face, or the eye sockets shade themselves */
const matHeadDepth = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking });
matHeadDepth.onBeforeCompile = s => { Object.assign(s.uniforms, uH); s.uniforms.uT = uT; s.vertexShader = 'attribute vec3 aDir;' + HEAD_GLSL + '\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=HP(aDir);'); };
function* headGeo() {
  const nr = 170, na = 220, D = [], P = [], N = [], I = [];
  for (let i = 0; i <= nr; i++) { if (i % 10 === 9) yield; const t = Math.pow(i / nr, 1.15) * Math.PI; for (let j = 0; j <= na; j++) { const a = j / na * 2 * Math.PI, x = Math.sin(t) * Math.cos(a), y = Math.sin(t) * Math.sin(a), z = Math.cos(t); D.push(x, y, z); P.push(...P0(x, y, z)); N.push(x, y, z); } }
  for (let i = 0; i < nr; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j, b = a + na + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('aDir', new T.Float32BufferAttribute(D, 3)); g.setIndex(I); return g;
}
/* swept-back quiff: one volume with combed ridges */
function* hairGeo(fine) {
  const nu = fine ? 480 : 320, nv = fine ? 260 : 170, P = [], I = [], C = [];
  const base = (a, v) => { const el = mix(-.02, Math.PI / 2, v), ce = Math.cos(el), se = Math.sin(el), x = Math.cos(a), z = Math.sin(a), sq = Math.pow(Math.max(Math.abs(x) ** 2.5 + Math.abs(z) ** 2.5, 1e-6), -1 / 2.5), X = x * sq * ce, Z = z * sq * ce, up = Math.max(se, 0);
    const fr = sst(-.4, .7, Z), hh = (SHAPE.hh + SHAPE.hp * Math.exp(-((X - SHAPE.hx) ** 2) / .26) + SHAPE.hs * sst(-.1, 1, X)) * mix(1.04, 1, sst(-1, -.1, Z)) * mix(1, .93, sst(.2, .9, Z));
    const line = SHAPE.ln + .05 * fr * (1 - X * X) - (X < 0 ? SHAPE.cl : SHAPE.cr) * sst(.75, 1, Math.abs(X)) - .13 * (1 - fr), k = se < 0 ? 1 + se * 1.2 : 1;
    return [X * (X > 0 ? SHAPE.xr : SHAPE.xl) * k - .05 * up, line + (se > 0 ? Math.pow(se, mix(mix(.4, SHAPE.ef, fr), SHAPE.es, sst(.35, 1, Math.abs(x)))) * hh : se * .5), (Z > 0 ? Z * SHAPE.zf + .07 * fr * Math.sin(Math.min(up * 1.3, 1) * Math.PI) : Z * 1.18) * k]; };
  /* locks: up and to the left in front, straight up on the right side, streaming back along the left side */
  const ridge = (p, v, ca) => { const w = sst(.25, .95, ca) * sst(1, .45, v), t0 = p[0] + mix(.85, .05, w) * mix(1, .35, sst(.1, .7, p[0]) * sst(.4, -.5, p[2])) * (p[1] - .95) + mix(.22, -1, w) * (p[2] - .75) + .1 * Math.sin((p[1] - .9) * 3); let t = t0 * 2.35 - 1.7 * Math.max(-.3 - t0, 0) - .25 * w * Math.max(t0 - .9, 0) + 7; t += .16 * Math.sin(t * 1.7 + .6) + .07 * Math.sin(t * 4.3);
    const f = t - Math.floor(t), lock = Math.pow(4 * f * (1 - f) + .004, .7), t2 = t * 3 + .6 * Math.sin(t0 * 3), fine = .5 + .5 * Math.cos(t2 * 6.283);
    ridge.k = mix(1, Math.min(1.08, .3 + .85 * lock) * (.9 + .1 * fine), sst(-.04, .08, v)); return (SHAPE.am * lock * mix(1, .6, sst(.25, .7, v)) * mix(1, .6, sst(.55, .95, ca)) + .008 * fine - .02 + .005 * sst(.55, .95, ca)) * sst(-.03, .16, v) * mix(1, .7, sst(.75, 1, v)); };
  const pos = (i, j) => { const a = i / nu * 2 * Math.PI, v = Math.min(j / nv, .9995), p = base(a, v), q = base(a + .01, v), r = base(a, v + .004 > 1 ? v - .004 : v + .004);
    const n = V3(q[0] - p[0], q[1] - p[1], q[2] - p[2]).cross(V3(r[0] - p[0], r[1] - p[1], r[2] - p[2])).normalize(); if (n.dot(V3(p[0], p[1] - .7, p[2])) < 0) n.negate(); const d = ridge(p, v, Math.cos(a)); return [p[0] + n.x * d, p[1] + n.y * d, p[2] + n.z * d]; };
  for (let j = 0; j <= nv; j++, yield) for (let i = 0; i < nu; i++) { P.push(...pos(i, j)); C.push(ridge.k, ridge.k * .97, ridge.k * .92); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * nu + i, b = j * nu + (i + 1) % nu; I.push(a, a + nu, b, b, a + nu, b + nu); }
  const g = new T.BufferGeometry(); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
const earGeo = () => nets((x, y, z) => { const tap = 1 + .22 * y / .38; let d = ell(x, y, z / tap, .13, .39, .24); const c = ell(x - .13, y - .05, (z - .03) / tap, .1, .25, .135); return Math.max(d, -smin(c + .0, 9, .01) * 1) < -9 ? 0 : -smin(-d, c, .07); }, [-.25, -.5, -.4], [.3, .5, .4], .022);

/* ---------- hand: one skinned surface over 15 finger bones ---------- */
const F = [ /* index, middle, ring, little: knuckle, direction the mesh is built in, resting direction, lengths, radius */
  { k: [.318, .68, 0], a: -13, a0: -6, l: [.28, .2, .16], r: [.111, .105, .093] }, { k: [.107, .74, .01], a: -4, a0: -1.5, l: [.31, .22, .17], r: [.113, .107, .094] },
  { k: [-.106, .7, 0], a: 6, a0: 4.5, l: [.29, .2, .16], r: [.109, .102, .09] }, { k: [-.305, .6, -.01], a: 17, a0: 12, l: [.22, .15, .14], r: [.098, .092, .08] }];
/* Two builds of the hand. "open" is the studio's, for open poses. "call" is for the call-me pose alone: its thumb
   comes from behind the palm and stands up at the back edge, and the forearm is part of the same surface, so the
   wrist has no seam. Swinging the open hand's thumb that far would stretch the skin beside it into a flat sheet, so
   "call" needs `to` and `ti` at 0. If callMe's arm moves, `arm.to` has to point at the elbow again.
   web: how softly the thumb blends into the palm; long, wide: each finger's size, index to little; pad: the flesh at
   the thumb's base; palm: where its parts start, and how wide. */
const HANDS = {
  open: { thumb: [[.22, .17, .05], [.45, .4, .09], [.59, .57, .11], [.68, .72, .115]], tr: [.159, .138, .129, .112], web: .09, long: [1, 1, 1, 1], wide: [1, 1, 1, 1],
    palm: { wrist: .19, back: [.1, .18], ball: [.12, .19], heel: [.15, .16] } },
  call: { thumb: [[.422, .437, .213], [.641, .561, .228], [.77, .592, .251], [.95, .55, .258]], tr: [.203, .138, .122, .13], web: .141, long: [1.481, .943, 1.174, .98], wide: [1.228, 1.138, 1.11, 1.1],
    pad: { at: [.17, .115, .08], r: .2 }, palm: { wrist: .134, back: [.284, .149], ball: [.258, .1], heel: [.251, .155] }, arm: { to: [-.349, -.157, 1.295], r: [.215, .275] } }
};
let HAND = HANDS.open;
const chains = [{ pts: HAND.thumb, r: HAND.tr }];
F.forEach(() => chains.push({}));
const chainD = (c, x, y, z) => { let d = 9; for (let i = 0; i < 3; i++) d = Math.min(d, cap(x, y, z, c.pts[i], c.pts[i + 1], c.r[i], c.r[i + 1])); return d; };
const useHand = name => { HAND = HANDS[name]; chains[0].pts = HAND.thumb; chains[0].r = HAND.tr;
  F.forEach((f, n) => { const s = -Math.sin(f.a * rad), c = Math.cos(f.a * rad), p = [f.k], w = f.r.map(v => v * HAND.wide[n]); f.l.forEach((l, i) => { l *= HAND.long[n]; p.push([p[i][0] + s * l, p[i][1] + c * l, p[i][2]]); }); chains[n + 1].pts = p; chains[n + 1].r = [w[0], ...w]; }); };
useHand('open');
function palmD(x, y, z) { const { wrist, back, ball, heel } = HAND.palm, zz = z * 1.12; let d = cap(x, y, zz, [0, .02, 0], [0, .2, 0], wrist, .225);
  for (let i = 0; i < 4; i++) d = smin(d, cap(x, y, zz, [F[i].k[0] * .55, back[0], 0], [F[i].k[0] * .97, F[i].k[1] - .05, 0], back[1], .135), .16);
  d = smin(d, cap(x, y, zz, [.1, ball[0], .06], [.29, .3, .1], ball[1], .155), .1); return smin(d, cap(x, y, zz, [-.13, heel[0], .05], [-.23, .42, .04], heel[1], .14), .08); }
/* the forearm, when it is built in one piece with the hand: from the wrist to inside the sleeve */
const armD = (x, y, z) => cap(x, y, z, [.02, .16, .16], HAND.arm.to, HAND.arm.r[0], HAND.arm.r[1]);
const handBox = () => { const lo = [-.72, -.4, -.3], hi = [1.15, 1.6, .36]; if (HAND.arm) lo[2] = -.45, hi[2] = .5, HAND.arm.to.forEach((v, i) => { lo[i] = Math.min(lo[i], v - .4); hi[i] = Math.max(hi[i], v + .4); }); return [lo, hi]; };
function* handGeo() {
  const f = (x, y, z) => { const p = palmD(x, y, z); let d = p; if (y > .42 && x < .62) { let m = 9; for (let i = 1; i < 5; i++) m = Math.min(m, chainD(chains[i], x, y, z)); d = smin(d, m, .07); } if (HAND.pad) d = smin(d, cap(x, y, z, HAND.pad.at, HAND.thumb[0], HAND.pad.r, HAND.tr[0]), .14); d = smin(d, chainD(chains[0], x, y, z), HAND.web); return HAND.arm ? smin(d, armD(x, y, z), .3) : d; };
  const g = yield* nets(f, ...handBox(), .026), p = g.attributes.position, si = [], sw = [], WT = new Float32Array(p.count * 16);
  const bend = (s, L, w) => sst(-w, w, s - L);
  for (let v = 0; v < p.count; v++) { if (v % 400 === 0) yield; const x = p.getX(v), y = p.getY(v), z = p.getZ(v); let b = 0, bd = 9;
    chains.forEach((c, i) => { const d = chainD(c, x, y, z); if (d < bd) { bd = d; b = i; } });
    const c = chains[b]; let s = -9, sd = 9, acc = 0;
    for (let i = 0; i < 3; i++) { const A = c.pts[i], B = c.pts[i + 1], bx = B[0] - A[0], by = B[1] - A[1], bz = B[2] - A[2], L = Math.hypot(bx, by, bz); let t = ((x - A[0]) * bx + (y - A[1]) * by + (z - A[2]) * bz) / L / L; const tc = clamp(t, 0, 1), d = Math.hypot(x - A[0] - bx * tc, y - A[1] - by * tc, z - A[2] - bz * tc); if (d < sd - 1e-5) { sd = d; s = acc + (i === 0 ? Math.min(t, 1) : tc) * L; } acc += L; if (i === 0) c.L1 = L; if (i === 1) c.L2 = acc; }
    const pw = palmD(x, y, z); let w0 = b === 0 ? sst(-.02, .2, s) * sst(.09, .0, bd - Math.max(pw, 0)) : sst(-.07, .08, s); if (bd > .12) w0 = 0;
    const w1 = bend(s, c.L1, .055), w2 = bend(s, c.L2, .05); const o = 1 + b * 3; const k = v * 16; WT[k] = 1 - w0; WT[k + o] = w0 * (1 - w1); WT[k + o + 1] = w0 * w1 * (1 - w2); WT[k + o + 2] = w0 * w1 * w2; }
  /* relax the weights over the surface, so joints bend without creasing */
  const ix = g.index.array; for (let it = 0; it < 5; it++, yield) { const A = new Float32Array(WT.length), C = new Float32Array(p.count); for (let i = 0; i < ix.length; i++) { const a = ix[i], b = ix[i % 3 === 2 ? i - 2 : i + 1]; for (let k = 0; k < 16; k++) { A[a * 16 + k] += WT[b * 16 + k]; A[b * 16 + k] += WT[a * 16 + k]; } C[a]++; C[b]++; } for (let v = 0; v < p.count; v++) for (let k = 0; k < 16; k++) WT[v * 16 + k] = .4 * WT[v * 16 + k] + .6 * A[v * 16 + k] / C[v]; }
  for (let v = 0; v < p.count; v++) { if (v % 800 === 0) yield; const l = []; for (let k = 0; k < 16; k++) l.push([WT[v * 16 + k], k]); l.sort((a, b) => b[0] - a[0]); const t = l[0][0] + l[1][0] + l[2][0] + l[3][0]; for (let k = 0; k < 4; k++) { si.push(l[k][1]); sw.push(l[k][0] / t); } }
  g.userData.arm = !!HAND.arm; g.setAttribute('skinIndex', new T.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.Float32BufferAttribute(sw, 4)); return g;
}
const matHand = std(COL.skin, .72, { skinning: true }); warm(matHand);
function makeHand(geo) {
  const root = new T.Bone(), bones = [root], ch = [];
  chains.forEach((c, i) => { let par = root, pq = new T.Quaternion(), pp = V3(0, 0, 0); const list = [];
    for (let j = 0; j < 3; j++) { const A = V3(...c.pts[j]), Y = V3(...c.pts[j + 1]).sub(A).normalize(); let Z = i ? V3(0, 0, 1) : V3(-.62, .3, .72); Z.addScaledVector(Y, -Z.dot(Y)).normalize(); const X = Y.clone().cross(Z);
      const q = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(X, Y, Z)), b = new T.Bone(), iq = pq.clone().invert();
      b.position.copy(A.clone().sub(pp).applyQuaternion(iq)); b.quaternion.copy(iq.multiply(q)); b.userData.rest = b.quaternion.clone(); par.add(b); bones.push(b); list.push(b); par = b; pq = q; pp = A; }
    ch.push(list); });
  const m = new T.SkinnedMesh(geo, matHand); m.add(root); root.updateMatrixWorld(true); m.bind(new T.Skeleton(bones)); m.castShadow = m.receiveShadow = true; m.frustumCulled = false;
  const e = new T.Euler(), q = new T.Quaternion();
  m.pose_ = h => { /* f: five curls 0..1 (thumb first), sp: spread, ti: thumb across the palm, to: thumb out, cr: index and middle crossed */
    for (let i = 0; i < 5; i++) { const c = h['f' + i];
      if (!i) { e.set(0, -h.ti * 80 * rad, -h.to * 45 * rad, 'YZX'); q.setFromEuler(e); ch[0][0].quaternion.copy(q).multiply(ch[0][0].userData.rest); [0, 58, 72].forEach((a, j) => { if (j) { q.setFromEuler(e.set(a * c * rad, 0, 0)); ch[0][j].quaternion.copy(ch[0][j].userData.rest).multiply(q); } }); continue; }
      const fan = [0, -1, -.25, .45, 1.1][i] * h.sp * 13 + F[i - 1].a0 - F[i - 1].a - F[i - 1].a0 * sst(.2, .9, c) + (i === 1 ? 17 : i === 2 ? -13 : 0) * h.cr;
      [82, 100, 66].forEach((a, j) => { q.setFromEuler(e.set((a * c + (j === 0 && i === 1 ? 16 * h.cr : 0) - (j === 0 ? 4 : 0) * h.sp) * rad, 0, j ? 0 : fan * rad, 'ZXY')); ch[i][j].quaternion.copy(ch[i][j].userData.rest).multiply(q); });
    } };
  return m;
}

/* ---------- body ---------- */
const matTorso = std('#ffffff', .82); matTorso.onBeforeCompile = s => { s.uniforms.uA = uBody; s.uniforms.uB = uShirt;
  s.vertexShader = 'varying vec3 vO;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;');
  s.fragmentShader = 'varying vec3 vO;uniform vec3 uA,uB;\n' + s.fragmentShader.replace('#include <color_fragment>', `float yy=-1.74-vO.y;float ln=.5+.62*pow(clamp(yy/1.6,0.,1.),1.15)-abs(vO.x);float aa=fwidth(ln)+.002;
   float cy=vO.y+1.74+.3*smoothstep(-.12,.2,vO.z)*max(1.-pow(abs(vO.x)/.68,2.4),0.);float ca=fwidth(cy)+.002;float col=smoothstep(-.15-ca,-.15+ca,cy);
   diffuseColor.rgb=mix(uB,uA,smoothstep(-aa,aa,ln));diffuseColor.rgb=mix(diffuseColor.rgb,uB,col);diffuseColor.rgb*=1.-.35*smoothstep(.02,.0,abs(cy+.15))-.25*smoothstep(.018,.0,abs(ln))*(1.-col);float bl=max(1.-smoothstep(-aa,aa,ln),col);`).replace('gl_FragColor = vec4( outgoingLight', '{float nv=abs(dot(normal,normalize(vViewPosition)));vec3 dkc=mix(vec3(.5,.5,.52),vec3(.1,.34,.45),bl);outgoingLight*=mix(vec3(.95),vec3(.9,.91,.8),bl)*mix(dkc,vec3(1.),smoothstep(-.02,.8,nv))*mix(vec3(.45,.56,.7),vec3(1.),smoothstep(-.75,.12,normal.y));}gl_FragColor = vec4( outgoingLight'); };
function torsoGeo() { const nv = 70, nu = 72, P = [], I = [];
  const prof = [[-1.66, .5, .45, .0], [-1.72, .56, .5, 0], [-1.8, .64, .53, 0], [-1.95, .86, .55, 0], [-2.15, 1.06, .57, 0], [-2.5, 1.13, .62, .0], [-3, 1.05, .63, 0], [-3.7, 1.0, .62, 0], [-5.4, 1.02, .62, 0]];
  const at = t => { const k = t * (prof.length - 1), i = Math.min(prof.length - 2, k | 0), f = k - i, g = n => prof[clamp(n, 0, prof.length - 1)]; return [0, 1, 2].map(c => { const a = g(i - 1)[c], b = g(i)[c], d = g(i + 1)[c], e = g(i + 2)[c]; return .5 * (2 * b + (d - a) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (3 * b - a - 3 * d + e) * f * f * f); }); };
  const pos = (t, a) => { const [y, w, d] = at(t), c = Math.cos(a), s = Math.sin(a), ex = .85; return [Math.sign(c) * Math.pow(Math.abs(c), ex) * w, y - (s > 0 ? .2 * s * s * sst(.25, 0, t) : 0), Math.sign(s) * Math.pow(Math.abs(s), ex) * d - .12]; };
  /* each column starts at the collar line; two extra rows turn the edge inwards, so the collar has thickness */
  const top = []; for (let i = 0; i < nu; i++) { const a = i / nu * 2 * Math.PI; let t = 0; for (; t < .5; t += .001) { const [x, y, z] = pos(t, a); if (y + 1.74 + .3 * sst(-.12, .2, z) * Math.max(1 - (Math.abs(x) / .68) ** 2.4, 0) < 0) break; } top.push(t); }
  for (let j = 0; j <= nv; j++) for (let i = 0; i < nu; i++) { const a = i / nu * 2 * Math.PI, q = pos(top[i] + (1 - top[i]) * Math.max(0, j - 2) / (nv - 2), a);
    if (j < 2) { const k = j ? .965 : .93; q[0] *= k; q[2] = (q[2] + .12) * k - .12; q[1] += j ? .012 : -.09; } P.push(...q); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * nu + i, b = j * nu + (i + 1) % nu; I.push(a, b, a + nu, b, b + nu, a + nu); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }
/* neck and upper chest in one piece: it widens under the shirt, so skin runs unbroken from the jaw to the collar */
function neckGeo() { const nv = 48, nu = 56, P = [], C = [], I = [];
  const prof = [[-.95, .4, .4], [-1.3, .395, .395], [-1.55, .405, .4], [-1.68, .46, .42], [-1.8, .6, .435], [-1.95, .76, .45], [-2.1, .84, .46], [-2.4, .9, .48]];
  for (let j = 0; j <= nv; j++) { const k = j / nv * (prof.length - 1), i0 = Math.min(prof.length - 2, k | 0), f = k - i0, g = n => prof[clamp(n, 0, prof.length - 1)];
    const [y, w, d] = [0, 1, 2].map(c => { const a = g(i0 - 1)[c], b = g(i0)[c], e = g(i0 + 1)[c], h = g(i0 + 2)[c]; return .5 * (2 * b + (e - a) * f + (2 * a - 5 * b + 4 * e - h) * f * f + (3 * b - a - 3 * e + h) * f * f * f); });
    const l = sst(-1.35, -2.05, y); for (let i = 0; i < nu; i++) { const a = i / nu * 2 * Math.PI; P.push(Math.cos(a) * w, y, Math.sin(a) * d - .02 * l); C.push(mix(.5, .96, l), mix(.42, .95, l), mix(.35, .94, l)); } }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * nu + i, b = j * nu + (i + 1) % nu; I.push(a, b, a + nu, b, b + nu, a + nu); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }
/* a shoulder can rise a little, never as far as the neck */
const lift = v => v > 0 ? .15 * Math.tanh(v / .25) : Math.max(v, -.3);
const matLining = std('#1a4f9c', .9, { side: T.DoubleSide }); /* the shaded inside of an open cuff */
/* tube that is rebuilt as an arm moves */
class Tube { constructor(mat, n, m = 22) { this.n = n; this.m = m; const I = []; for (let j = 0; j < n - 1; j++) for (let i = 0; i < m; i++) { const a = j * m + i, b = j * m + (i + 1) % m; I.push(a, b, a + m, b, b + m, a + m); }
    const g = this.g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * m * 3), 3)); g.setIndex(I); this.mesh = new T.Mesh(g, mat); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; }
  set(pts, rs) { const p = this.g.attributes.position.array; let up = V3(.13, .2, 1), q = 0; const t = V3(), a = V3(), b = V3();
    for (let j = 0; j < this.n; j++) { t.copy(pts[Math.min(j + 1, this.n - 1)]).sub(pts[Math.max(j - 1, 0)]).normalize(); a.copy(up).addScaledVector(t, -up.dot(t)).normalize(); up.copy(a); b.crossVectors(t, a);
      for (let i = 0; i < this.m; i++) { const w = i / this.m * 2 * Math.PI, c = Math.cos(w) * rs[j], s = Math.sin(w) * rs[j]; p[q++] = pts[j].x + a.x * c + b.x * s; p[q++] = pts[j].y + a.y * c + b.y * s; p[q++] = pts[j].z + a.z * c + b.z * s; } }
    this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); } }
class Arm { constructor() { this.g = new T.Group(); this.sl = new Tube(matShirt, 44); this.fo = new Tube(matSkin, 24); this.li = new Tube(matLining, 6); this.g.add(this.sl.mesh, this.fo.mesh, this.li.mesh); this.elbow = V3(); }
  set(S, Wr, out, el, handUp, yaw = 0, open = false) { const L1 = 2.08, L2 = 1.98, d = V3().subVectors(Wr, S); let l = d.length(); const k = Math.max(1, l / (L1 + L2) * 1.002), a = L1 * k, b = L2 * k; d.normalize(); const x = (a * a - b * b + l * l) / (2 * l), h = Math.sqrt(Math.max(a * a - x * x, 0));
    const hint = V3(out * .55, -1, -.25); hint.addScaledVector(d, -hint.dot(d)).normalize(); hint.applyAxisAngle(d, el * rad * out); const E = this.elbow.copy(S).addScaledVector(d, x).addScaledVector(hint, h);
    /* the higher the upper arm, the lower and narrower the sleeve starts, so it grows out of the chest and not over the collar */
    const rise = sst(-.8, -.15, (E.y - S.y) / a), S0 = V3(-out * .42, mix(.05, -.2, rise), 0).applyAxisAngle(V3(0, 1, 0), yaw).add(S); const path = u => { if (u < .3) { const t = u / .3, m = V3().lerpVectors(S, E, .3); return V3().copy(S0).multiplyScalar((1 - t) ** 2).addScaledVector(S, 2 * t * (1 - t)).addScaledVector(m, t * t); } const r = .34; if (u < 1 - r) return V3().lerpVectors(S, E, u); if (u > 1 + r) return V3().lerpVectors(E, Wr, u - 1); const A = V3().lerpVectors(S, E, 1 - r), B = V3().lerpVectors(E, Wr, r), t = (u - 1 + r) / (2 * r); return A.multiplyScalar((1 - t) ** 2).addScaledVector(E, 2 * t * (1 - t)).addScaledVector(B, t * t); };
    const p = [], r = [], end = open ? 1.42 : 1.32; for (let j = 0; j < 44; j++) { const t = Math.min(j / 39, 1), u = mix(0, end, t); p.push(path(u)); r.push(mix(.52, .375, sst(.08, .7, t)) * mix(mix(.78, 1, sst(0, .1, t)), mix(.74, .94, sst(0, .25, t)), rise * (1 - sst(.25, .7, t))) + .025 * sst(.95, 1, t)); }
    /* the cuff: a closed edge, or an open sleeve you can see into. The open one only ever steps forward: stepping back turns a ring over and closes the opening */
    (open ? [.412, .408, .398, .384] : [.4, .385, .35, .3]).forEach((v, i) => { r[40 + i] = v; const q = path(end + (open ? [.006, .014, .02, .022] : [.012, .006, -.03, -.12])[i]); p[40 + i] = q; }); this.sl.set(p, r); this.li.mesh.visible = open; if (open) { const u = [-.021, 0, .03, .06, .09, .1].map(d => end - d); this.li.set(u.map(path), [.383, .368, .36, .355, .35, .05]); }
    const p2 = [], r2 = []; const over = V3().copy(Wr).addScaledVector(handUp, -.1); for (let j = 0; j < 24; j++) { const t = j / 23, u = mix(1.2, 2, t); const q = path(u); if (t > .75) q.lerp(over, sst(.75, 1, t)); p2.push(q); r2.push(mix(.3, .22, sst(0, .85, t)) * mix(1, .62, sst(.92, 1, t))); } this.fo.set(p2, r2); } }

/* ---------- props ---------- */
const G = {}; const lazy = (k, f) => G[k] || (G[k] = f());
const mesh = (g, m) => { const o = new T.Mesh(g, m); o.castShadow = true; return o; };
const M = {}; const mt = (k, f) => M[k] || (M[k] = f());
const PROPS = {
  laptop: { n: 'Laptop', b: () => { const g = new T.Group(); const s = new T.Shape(), w = 1.2, h = .72, r = .08; s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h); s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h); const lid = mesh(lazy('lid', () => new T.ExtrudeGeometry(s, { depth: .04, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 3 })), mt('alu', () => std('#8d9097', .42, { metalness: .35, envMapIntensity: 1 }))); const base = mesh(lazy('kb', () => new T.BoxGeometry(2.4, .06, 1.3)), M.alu); base.position.set(0, -.74, -.62); const dot = mesh(lazy('dot', () => new T.TorusGeometry(.11, .03, 10, 40)), mt('dot', () => std('#e3e5e8', .3))); dot.position.z = .055; g.add(lid, base, dot); return g; } },
};

const tongueGeo = () => nets((x, y, z) => { const zz = z + .25 * Math.max(-y, 0) ** 1.0 * .3; let d = cap(x, y, zz * 1.7, [0, 0, 0], [0, -.34, 0], .175, .145); return d + .02 * Math.exp(-x * x / .0009) * sst(-.4, -.1, y) * (z > 0 ? 1 : 0); }, [-.3, -.7, -.2], [.3, .4, .35], .02);

/* ---------- assemble ---------- */
/* yields between slices of work and returns every shape create() needs */
export function* buildGeometry({ fine = false, hand: build = "open" } = {}) {
  useHand(build);
  const head = yield* headGeo(), hair = yield* hairGeo(fine), ear = yield* earGeo(), hand = yield* handGeo(); yield;
  const tongue = yield* tongueGeo(), torso = torsoGeo(); yield; return { head, hair, ear, hand, tongue, torso, neck: neckGeo() };
}
export function create(canvas, geo) {
  const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: false }); R.outputEncoding = T.sRGBEncoding; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.setClearColor(0, 0);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(14, 1, 1, 80);
  { const es = new T.Scene(), b = (c, i, x, y, z, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m); }; es.add(new T.Mesh(new T.SphereGeometry(20, 16, 12), new T.MeshBasicMaterial({ color: '#8b8b90', side: T.BackSide }))); b('#ffffff', 5, -4, 7, 7, 6, 4); b('#ffffff', 2, 8, 3, 4, 3, 6); b('#ffffff', 1.5, -9, 1, 0, 3, 6); const pm = new T.PMREMGenerator(R); scene.environment = pm.fromScene(es, .03).texture; pm.dispose(); }
  scene.add(new T.HemisphereLight('#ffffff', '#a88f80', .4));
  const key = new T.DirectionalLight('#fff8f0', .72); key.position.set(-1.4, 3, 9); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -4.2, right: 4.2, top: 3.4, bottom: -5, near: 1, far: 20 }); key.shadow.bias = -.0006; key.shadow.normalBias = .035; key.shadow.radius = 5; scene.add(key);
  const fill = new T.DirectionalLight('#e8f0ff', .12); fill.position.set(6, 1, 5); scene.add(fill);
  const world = new T.Group(); scene.add(world);
  const neckP = new T.Group(), head = new T.Group(); neckP.position.set(0, -1.05, -.2); head.position.set(0, 1.05, .2); neckP.add(head); world.add(neckP);
  const hm = new T.Mesh(geo.head, matHead); hm.castShadow = hm.receiveShadow = true; hm.customDepthMaterial = matHeadDepth; hm.frustumCulled = false; matHead.side = T.DoubleSide; head.add(hm);
  const hair = mesh(geo.hair, matHair); hair.receiveShadow = true; hair.position.y = SHAPE.hy; hair.castShadow = false; head.add(hair);
  const eg = geo.ear, eM = matSkin.clone(); warm(eM); eM.side = T.DoubleSide; const ears = []; [-1, 1].forEach(s => { const e = mesh(eg, eM); ears.push(e); e.receiveShadow = true; e.position.set(s * SHAPE.ax, SHAPE.ay, SHAPE.az); e.scale.set(s * SHAPE.asx, SHAPE.asy, SHAPE.asz); e.rotation.set(0, -s * SHAPE.ary, -s * SHAPE.arz); head.add(e); });
  const tongue = mesh(geo.tongue, std('#cc5f5c', .5)); tongue.receiveShadow = true; head.add(tongue);
  const body = new T.Group(); world.add(body); const torso = mesh(geo.torso, matTorso); torso.receiveShadow = true; matTorso.side = T.DoubleSide; const neck = mesh(geo.neck, warm(matSkin.clone())); neck.material.vertexColors = true; neck.position.z = -.1; neck.receiveShadow = true; body.add(torso, neck);
  const hands = {}, arms = {};
  ['L', 'R'].forEach(k => { const w = new T.Group(); if (k === 'R') w.scale.x = -1; world.add(w); const m = hands[k] = makeHand(geo.hand); m.rotation.order = 'XZY'; w.add(m); const a = new Arm(); world.add(a.g); arms[k] = a; });
  const pool = {}; let live = [];
  const st = { orbit: { yaw: 0, pitch: 0, zoom: 1 } }; /* the studio's camera, left at rest */
  const dirOf = (x, y) => { const dy = clamp(y / (y > 0 ? 1.3 : 1.25), -.99, .99), dx = clamp(x / W(dy), -.95, .95); return [dx, dy, Math.sqrt(Math.max(.03, 1 - dx * dx - dy * dy))]; };
  function apply(p, o = {}) {
    const t = o.t || 0, bl = o.blink || 0, br = (o.breath || 0);
    neckP.rotation.set(-p.pitch * rad, p.yaw * rad, -p.roll * rad, 'ZYX'); neckP.position.set(p.hx, -1.05 + p.hy + br * .01, -.2 + p.hz);
    const eo = [p.lo, p.ro].map(v => v * (1 - bl));
    uH.uEye.value[0].set(eo[0], p.ls, p.la, p.lc); uH.uEye.value[1].set(eo[1], p.rs, p.ra, p.rc);
    uH.uBrow.value[0].set(p.lbx, p.lby, p.lbt, p.lba); uH.uBrow.value[1].set(p.rbx, p.rby, p.rbt, p.rba); uH.uGaze.value.set(p.gx, p.gy, p.ps, p.sh || 0);
    uH.uM1.value.set(p.mx, p.my, Math.max(p.mw, .03), p.mc); uH.uM2.value.set(p.mo, p.mu, p.mk, p.mr); uH.uM3.value.set(p.tt, p.tb, p.tg, p.ml);
    uH.uX1.value.set(p.jf, p.jx, 0, 0); uH.uX2.value.set(p.rl, p.ru, p.sl, p.su); uH.uX3.value.set(p.lld, p.rld, p.luu, p.ruu); uH.uX4.value.set(p.lpr, p.rpr, p.ldi, p.rdi); uH.uX5.value.set(p.lcs, p.rcs, p.lsn, p.rsn); uH.uG2.value.set(p.lgx, p.lgy, p.rgx, p.rgy);
    uH.uF.value.set(Math.max(p.ck, clamp(p.mc * 6.5, 0, 1) * p.mp * .85), p.pf, p.fu, Math.max(0, p.mo - .12) * .55 + p.jo); uH.uF2.value.set(p.ns, p.blown, st.clay ? 1 : 0, 0);
    { const g = p.mp, sm = v => clamp(v * 6.5, -1, 1) * g, w = v => (1 - sst(0, .5, v)) * g, one = w(p.lo) > .5 && w(p.ro) > .5 ? 0 : 1; uH.uMus.value.set(sm(p.mc - p.mk), sm(p.mc + p.mk), w(p.lo) * one, w(p.ro) * one); }
    { const w = o.sway || [0, 0, 0]; uSway.value.set(w[0], w[1], w[2]); ears.forEach((e, i) => { const s = i ? 1 : -1; e.rotation.set(w[1] * .35, -s * SHAPE.ary + w[0] * .4, -s * SHAPE.arz - w[0] * .25); }); }
    hair.visible = p.blown < .5;
    tongue.visible = p.to > .03; if (tongue.visible) { const y = p.my - p.mo * .35, f = P0(...dirOf(p.mx + p.tx, y)); tongue.position.set(p.mx + p.tx, y - .07 - .05 * p.to, f[2] + .02); tongue.scale.set(1.12, clamp(p.to, .1, 1.5), 1); tongue.rotation.set(-.32, 0, 0); }
    body.visible = p.bd > .02; body.position.y = .42 - (1 - p.bd) * 3; body.rotation.y = p.byaw * rad; body.scale.set(1 + br * .004, 1, 1 + br * .012);
    ['L', 'R'].forEach(k => { const h = p[k], m = hands[k], s = k === 'L' ? -1 : 1; m.visible = h.on > .02; arms[k].fo.mesh.visible = !(m.visible && geo.hand.userData.arm); arms[k].g.visible = false; if (!m.visible && p.bd <= .02) return;
      const bob = h.arm > .5 ? 0 : br * .012; m.position.set(-h.x, h.y + bob - (1 - h.on) * 1.5, h.z); m.rotation.set(h.rx * rad, h.ry * rad, h.rz * rad); m.scale.setScalar(h.s * mix(.6, 1, h.on)); m.pose_(h);
      if (h.arm > .5 && p.bd > .02) { arms[k].g.visible = true; const S = V3(s * .86, -2.26 + lift(h.up || 0) + body.position.y, -.14).applyAxisAngle(V3(0, 1, 0), p.byaw * rad), Wr = V3(s * h.x, h.y - (1 - h.on) * 1.5, h.z), up = V3(0, 1, 0).applyEuler(m.rotation); if (s > 0) up.x *= -1; arms[k].set(S, Wr, s, h.el, up.multiplyScalar(-1), p.byaw * rad, geo.hand.userData.arm); }
      else if (p.bd > .02) { arms[k].g.visible = true; const S = V3(s * .84, -2.26 + body.position.y, -.14).applyAxisAngle(V3(0, 1, 0), p.byaw * rad); arms[k].set(S, S.clone().add(V3(s * .42, -3.5, .15)), s, 0, V3(0, 1, 0), p.byaw * rad); } });
    live.forEach(o => o.visible = false); live = []; const n = {};
    p.props.forEach(q => { const i = n[q.k] = (n[q.k] || 0) + 1, key = q.k + i; let o = pool[key]; if (!o) { o = pool[key] = PROPS[q.k].b(); o.traverse(c => { c.castShadow = false; }); } const par = q.w ? world : head; if (o.parent !== par) par.add(o); o.visible = true; live.push(o); o.position.set(q.x, q.y, q.z); o.rotation.set((q.rx || 0) * rad, (q.ry || 0) * rad, (q.r || 0) * rad); o.scale.setScalar(Math.max(.001, q.s * (q.a === undefined ? 1 : q.a))); if (o.userData.spin) o.userData.spin.rotation.y = -t * .9; });
    const hh = p.vh / st.orbit.zoom, D = hh / Math.tan(7 * rad), ya = st.orbit.yaw * rad, pi = st.orbit.pitch * rad; const c = V3(p.vx, p.vy, 0);
    cam.position.set(c.x + D * Math.sin(ya) * Math.cos(pi), c.y + D * Math.sin(pi), D * Math.cos(ya) * Math.cos(pi)); cam.lookAt(c); cam.far = D + 20; cam.near = Math.max(1, D - 12); cam.updateProjectionMatrix(); world.updateMatrixWorld(true); uH.uEyeP.value.copy(head.worldToLocal(cam.position.clone())); uH.uMz.value = P0(...dirOf(p.mx, p.my))[2] + .025;
  }
  return { R, scene, cam, apply,
    render() { R.render(scene, cam); } };
}
