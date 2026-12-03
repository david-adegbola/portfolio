// The living background on Home and About: one WebGL shader, scenes set in _includes/art.html.
// Scenes: 0 forest from orbit, 1 spruces in fog, 2 logs on Lake Saimaa.
// The picture stays clear of text: it starts to the right of the title and intro, under the menu and above the content.
// On phones it has its own strip above the title. Without WebGL or JavaScript the page simply has no picture.
// It stays still for visitors who have reduced motion turned on.
(() => {
  const art = document.querySelector(".art");
  if (!art) return;

  const FRAGMENT = `precision highp float;
uniform vec2 R,P,C;uniform float T,M,A,B,G,Z,X,L,N,E;uniform vec3 S;uniform vec3 W[4];
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+17.;a*=.5;}return s;}
vec3 pal(float t,vec3 a,vec3 b,vec3 c,vec3 d){t=clamp(t,0.,1.);return t<.4?mix(a,b,t/.4):t<.75?mix(b,c,(t-.4)/.35):mix(c,d,(t-.75)/.25);}
float D(vec2 q){return smoothstep(.60,.26,length(q*vec2(X,1.08))+(fb(q*4.)-.5)*.18);}

// 0: the forest from orbit
vec4 orbit(vec2 q){
  q*=1.12;float d=length(q),e=fb(q*3.2+vec2(T*.03,0.)+fb(q*2.)*.8),lit=dot(q/.42,vec2(-.55,.6));
  vec3 c=pal(e*.75+lit*.38+.12,vec3(.03,.10,.08),vec3(.13,.36,.22),vec3(.66,.70,.36),vec3(.98,.93,.76));
  c+=pow(1.-abs(fract(e*10.)*2.-1.),7.)*.22*vec3(.8,1.,.75);
  float body=smoothstep(.44,.36,d+(fb(q*6.)-.5)*.05),halo=exp(-7.*max(d-.38,0.))*.42;
  c=mix(vec3(.16,.42,.30),c,body);
  float a=T*.22+.7;vec2 s=vec2(cos(a)*.50,sin(a)*.24+.12),ds=-s;float l=length(q-s),k=clamp(dot(q-s,ds)/dot(ds,ds),0.,.75);
  float b=exp(-length(q-s-ds*k)*34.)*(1.-k)*.5+exp(-l*l*2600.)+exp(-l*22.)*.45;
  return vec4(c+b*vec3(1.,.98,.9),clamp(max(body,halo)+b,0.,1.));}

// 1: spruces in morning fog
vec4 trees(vec2 q){
  float fog=fb(q*vec2(1.6,3.)+vec2(T*.05,0.));vec2 s=q-vec2(.10,.15);float sun=exp(-dot(s,s)*16.);
  vec3 c=pal(.22+fog*.45+sun*.6,vec3(.05,.13,.15),vec3(.20,.38,.36),vec3(.68,.74,.60),vec3(1.,.95,.82));
  c+=exp(-dot(s,s)*260.)*.7;
  for(int i=0;i<3;i++){float l=float(i),k=7.-l*1.8,u=(q.x+l*.137+sin(T*.2+l)*.004)*k,id=floor(u);
    float r=h(vec2(id,l*7.+3.)),y=.20-l*.10+r*.16-q.y,x=fract(u)-.5+(r-.5)*.2;
    float w=min(y*k*.17*(.86+.16*sin(y*(95.-l*18.)+r*6.+abs(x)*9.)+.10*fb(vec2(x*9.,y*30.))),.42);
    float m=smoothstep(.09,-.05,abs(x)-w)*smoothstep(0.,.03,y);
    vec3 tc=mix(vec3(.30,.47,.42),vec3(.03,.09,.08),l*.5);tc=mix(tc,c,smoothstep(.1,.55,y)*.45*(1.-l*.3));c=mix(c,tc,m*.92);}
  return vec4(c,D(q));}

// 2: logs on Lake Saimaa
vec4 lake(vec2 q){
  float hz=.13;vec2 s=q-vec2(.06,hz+.03);float sun=exp(-dot(s,s)*22.),b=fb(vec2(q.x*1.8+T*.06,(q.y-T*.008)*11.));
  float refl=exp(-pow((q.x-.06)/(.07+max(hz-q.y,0.)*.25),2.))*step(q.y,hz);
  float t=mix(.12+b*.42+refl*b*.75,.25+sun*.75-max(q.y-hz,0.)*.2,smoothstep(hz-.018,hz+.022,q.y));
  vec3 c=pal(t,vec3(.04,.09,.15),vec3(.16,.31,.40),vec3(.82,.55,.42),vec3(1.,.92,.78))+exp(-dot(s,s)*420.)*.6;
  for(int i=0;i<4;i++){float l=float(i),z=1.+l*.42,an=-.10+l*.07,len=.085*z,r=.0135*z;
    vec2 v=q-vec2(-.27+mod(l*.31,.5)+sin(T*.13+l*2.)*.035,.03-l*.095+sin(T*.7+l*1.7)*.005);
    v=mat2(cos(an),-sin(an),sin(an),cos(an))*v;float ex=max(abs(v.x)-len,0.);
    vec3 lc=pal(.3+v.y/r*.34+fb(v*vec2(14.,120.))*.2,vec3(.07,.05,.06),vec3(.30,.18,.14),vec3(.78,.48,.32),vec3(1.,.88,.70));
    c=mix(c*(1.-.45*exp(-max(length(vec2(ex,v.y+r*1.3))-r,0.)*70.)),lc,smoothstep(.007,-.004,length(vec2(ex,v.y))-r));
    vec2 en=(v-vec2(len,0.))/vec2(r*.6,r*.85);c+=exp(-dot(en,en)*1.4)*vec3(1.,.94,.82)*.85;}
  return vec4(c,D(q));}

vec4 scene(float i,vec2 q){return i<.5?orbit(q):i<1.5?trees(q):lake(q);}
void main(){
  vec2 f=gl_FragCoord.xy,p=(f-C)/Z,d=P-p;float g=exp(-dot(d,d)*9.)*G,gl=0.;vec2 q=p-d*g*.28; // bend toward the pointer
  for(int i=0;i<4;i++){float t=T-W[i].z;if(t>0.&&t<4.){vec2 v=p-W[i].xy;float r=length(v)+1e-4,w=sin(r*46.-t*11.)*exp(-r*3.2-t*1.3)*smoothstep(0.,.08,t*.45-r+.08);q+=v/r*w*.035;gl+=max(w,0.)*.22;}} // ripples
  q+=(vec2(fb(q*2.4+T*.07),fb(q*2.4-T*.06+9.))-.5)*.035; // slow flow
  vec4 a=scene(A,q);if(M>.001)a=mix(a,scene(B,q),smoothstep(0.,1.,clamp(M*1.6-fb(p*3.)*.6,0.,1.))); // crossfade
  float gr=h(floor(f)+floor(mod(T*10.,97.))*3.1)-.5; // grain
  a.rgb+=(exp(-dot(d,d)*26.)*.28*G+gl)*vec3(1.,.95,.8);a.a=clamp(a.a+g*.12+gl,0.,1.);
  // Keep clear of text: N = top (menu), L = right edge of the title and intro
  float edge=smoothstep(0.,E,f.y)*smoothstep(N,N+E,R.y-f.y),side=L>0.?smoothstep(L,L+E*2.2,f.x):1.;
  float al=a.a*side*edge;al=clamp(al+gr*al*(1.-al)*2.6,0.,1.);
  vec3 col=mix(S,mix(S,vec3(.25,.42,.33),.6),smoothstep(.35,.8,fb(p*1.5+T*.03))*.06*edge);
  gl_FragColor=vec4(mix(col,a.rgb,al)+gr*.12*al,1.);}`;

  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { antialias: false, preserveDrawingBuffer: true });
  const fail = () => { art.hidden = true; };
  if (!gl) return fail();

  const shader = (type, source) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return s;
  };
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return fail();
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const u = {};
  "R P C T M A B G Z X L N E S W".split(" ").forEach((k) => { u[k] = gl.getUniformLocation(program, k); });
  art.append(canvas);

  // The last scene is remembered, so going between Home and About crossfades
  const remember = (scene) => { try { sessionStorage.setItem("scene", scene); } catch (e) { /* private mode */ } };
  let before = null;
  try { before = sessionStorage.getItem("scene"); } catch (e) { /* private mode */ }

  const scenes = art.dataset.scene.split(",").map(Number);
  const moving = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let next = scenes[0];
  let current = moving && before !== null ? Number(before) : next;
  remember(next);

  let time = 20, last = 0, blend = 0, shown = 0, ratio = 1, unit = 1, cx = 0, cy = 0;
  let px = 0, py = 0, tx = 0, ty = 0, glow = 0, glowTo = 0, ripple = 0;
  const ripples = new Float32Array(12).fill(-99);

  // Measure the text, so the picture only uses the empty space
  function measure() {
    const title = document.querySelector("main h1");
    const strip = getComputedStyle(art).position !== "absolute"; // phones and tablets
    const intro = title.nextElementSibling.matches(".intro") ? title.nextElementSibling : null;
    const content = (intro || title).nextElementSibling;
    art.style.height = strip ? "" : content.getBoundingClientRect().top + scrollY + "px";
    let left = 0;
    if (!strip) {
      [title, ...(intro ? intro.querySelectorAll("p") : [])].forEach((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        [...range.getClientRects()].forEach((r) => { left = Math.max(left, r.right + 24); });
      });
    }
    const w = art.clientWidth, H = art.clientHeight;
    const top = strip ? 0 : 78, fade = strip ? 36 : 52, use = H - top;
    ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(H * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    unit = use * 1.06 * ratio;
    cx = (left + (w - left) * 0.54) * ratio;
    cy = use * 0.5 * ratio;
    const surface = getComputedStyle(art).getPropertyValue("--color-surface").match(/[0-9a-f]{2}/gi).map((v) => parseInt(v, 16) / 255);
    gl.uniform3f(u.S, surface[0], surface[1], surface[2]);
    gl.uniform2f(u.R, canvas.width, canvas.height);
    gl.uniform2f(u.C, cx, cy);
    gl.uniform1f(u.Z, unit);
    gl.uniform1f(u.X, Math.min(0.82, Math.max(0.36, use / (w - left))));
    gl.uniform1f(u.L, left * ratio);
    gl.uniform1f(u.N, top * ratio);
    gl.uniform1f(u.E, fade * ratio);
    draw();
  }

  function draw() {
    gl.uniform1f(u.T, time);
    gl.uniform1f(u.M, blend);
    gl.uniform1f(u.A, current);
    gl.uniform1f(u.B, next);
    gl.uniform1f(u.G, glow);
    gl.uniform2f(u.P, px, py);
    gl.uniform3fv(u.W, ripples);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function show(scene) {
    if (scene === next) return;
    if (blend > 0.5) current = next;
    next = scene;
    blend = 0;
    shown = 0;
    remember(next);
    if (!moving) { current = next; draw(); }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (now - last < 30 || scrollY > art.offsetTop + art.offsetHeight) return; // about 30 frames a second, none when off screen
    const dt = last ? Math.min((now - last) / 1000, 0.06) : 0;
    last = now;
    time += dt;
    shown += dt;
    px += (tx - px) * 0.13;
    py += (ty - py) * 0.13;
    glow += (glowTo - glow) * 0.1;
    if (next !== current) {
      blend += dt / 1.8;
      if (blend >= 1) { current = next; blend = 0; }
    } else if (scenes.length > 1 && shown > 9) {
      show(scenes[(scenes.indexOf(current) + 1) % scenes.length]);
    }
    draw();
  }

  const point = (event) => {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - r.left) * ratio - cx) / unit,
      y: ((r.bottom - event.clientY) * ratio - cy) / unit,
      inside: event.clientY < r.bottom && event.clientY > r.top
    };
  };
  addEventListener("pointermove", (event) => {
    const p = point(event);
    tx = p.x; ty = p.y; glowTo = p.inside ? 1 : 0;
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { glowTo = 0; });
  addEventListener("pointerdown", (event) => {
    const p = point(event);
    if (!p.inside || event.target.closest("a, button, summary, input")) return;
    ripples.set([p.x, p.y, time], ripple * 3);
    ripple = (ripple + 1) % 4;
  }, { passive: true });

  // About: each paragraph has its own scene
  if (scenes.length > 1) {
    document.querySelectorAll("main .intro p").forEach((p, i) => {
      if (i < scenes.length) p.addEventListener("pointerenter", () => show(scenes[i]));
    });
  }

  addEventListener("resize", measure);
  addEventListener("load", measure);
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", measure);
  document.fonts.ready.then(measure);
  measure();
  if (moving) requestAnimationFrame(frame);
})();
