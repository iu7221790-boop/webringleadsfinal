/* WeBringLeads hero: "lead engine" WebGL scene.
   Visitors stream in from the left, the website (glowing hex core) pulls qualified ones in,
   turns them into leads and routes them to Enquiry / Call booked / Order nodes.
   Pointer swirls the traffic, click or tap drops a burst of new visitors.
   A flat hex grid covers the whole hero: invisible until the pointer passes, then tiles light up and fade out. */
(function () {
  var hero = document.getElementById('hv'), sec = document.getElementById('home'), inv = document.getElementById('inv'), cv = document.getElementById('hgl');
  if (!hero || !cv) return;
  var gl = cv.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
  if (!gl) { sec.style.height = 'auto'; return; }
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }
  function prog(v, f) { var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p); return p; }

  var BG = prog('attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}', [
    'precision highp float;',
    'uniform vec3 BG,O,TR[14];uniform vec2 R,C;uniform vec2 N[3];uniform float P[3];uniform vec3 RP;uniform float T,CP,S,RS;',
    'float sdHex(vec2 p,float r){const vec3 k=vec3(-.866025404,.5,.577350269);p=abs(p);p-=2.*min(dot(k.xy,p),0.)*k.xy;p-=vec2(clamp(p.x,-k.z*r,k.z*r),r);return length(p)*sign(p.y);}',
    'float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}',
    'mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}',
    'void main(){',
    ' vec2 f=gl_FragCoord.xy;vec3 col=vec3(0.);',
    ' float cl=46.*S;vec2 uv=f/cl;vec2 r=vec2(1.,1.7320508),h=r*.5;',
    ' vec2 a=mod(uv,r)-h,b=mod(uv-h,r)-h;vec2 g=dot(a,a)<dot(b,b)?a:b;',
    ' float e=.5-max(dot(abs(g),normalize(r)),abs(g.x));float line=1.-smoothstep(.4/cl,1.9/cl,e);',
    ' vec2 id=(uv-g)*cl;float lit=0.,edge=0.;',
    ' for(int i=0;i<14;i++){vec3 q=TR[i];if(q.z<.01)continue;',
    '  vec2 d=id-q.xy,k=f-q.xy;float w=2.*pow(48.*S,2.);',
    '  lit=max(lit,q.z*exp(-dot(d,d)/w));edge=max(edge,q.z*exp(-dot(k,k)/(w*1.15)));}',
    ' float rd=(length(id-RP.xy)-RP.z)/(70.*S);float rg=exp(-rd*rd)*clamp(1.-RP.z/(R.x*.95),0.,1.)*step(1.,RP.z);lit=max(lit,rg);edge=max(edge,rg);',
    ' float n=fract(sin(dot(floor(id/cl*2.+.5),vec2(12.99,78.23)))*43758.5);',
    ' float fill=smoothstep(.02,1.,lit)*(.62+.38*n);',
    ' col+=O*fill*.46*step(0.,e);col+=mix(O,vec3(1.),.25)*line*(edge*.75);',
    ' float dc=length(f-C),hr=min(260.*S,R.x*.3),halo=exp(-dc*dc/(2.*hr*hr));',
    ' col+=O*(.55*exp(-dc/(60.*S*RS))+.09*halo)*(.85+.15*sin(T*1.4)+CP*.7);',
    ' vec2 q2=rot(-T*.18)*(f-C);col+=vec3(1.)*(1.-smoothstep(0.,1.6*S,abs(sdHex(q2,82.*S*RS))-.5*S))*(.12+CP*.2);',
    ' vec2 q3=rot(T*.08)*(f-C);col+=vec3(1.)*(1.-smoothstep(0.,1.6*S,abs(sdHex(q3,130.*S*RS))-.4*S))*.06;',
    ' for(int i=0;i<3;i++){',
    '  vec2 n=N[i];float p=P[i];float sg=seg(f,C,n);',
    '  float dash=.5+.5*sin(dot(f-C,normalize(n-C))/(6.*S)-T*6.);',
    '  col+=mix(vec3(.55),O,p)*(1.-smoothstep(0.,1.3*S,sg))*(.06+.14*dash+.5*p);',
    '  vec2 qn=f-n;col+=mix(vec3(.7),O,p)*(1.-smoothstep(0.,1.5*S,abs(sdHex(qn,15.*S))-.6*S))*(.75+p);',
    '  col+=mix(vec3(1.),O,p)*(.06+.6*p)*exp(-length(qn)/(18.*S));}',
    ' gl_FragColor=vec4(BG+col,1.);}'
  ].join('\n'));

  var PT = prog([
    'attribute vec4 a;uniform vec2 R;uniform float S;varying float t,al;',
    'void main(){vec2 p=a.xy/R*2.-1.;p.y=-p.y;gl_Position=vec4(p,0.,1.);gl_PointSize=(2.6+a.z*2.6)*S;t=a.z;al=a.w;}'
  ].join('\n'), [
    'precision mediump float;varying float t,al;',
    'void main(){float d=length(gl_PointCoord-.5);float m=smoothstep(.5,0.,d);vec3 c=mix(vec3(.86,.85,.8),vec3(1.,.8,.3),t);gl_FragColor=vec4(c*m*al,m*al);}'
  ].join('\n'));

  var quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  var U = {}; ['R', 'C', 'T', 'CP', 'S', 'BG', 'O', 'RP', 'RS'].forEach(function (k) { U[k] = gl.getUniformLocation(BG, k); });
  var UN = [0, 1, 2].map(function (i) { return gl.getUniformLocation(BG, 'N[' + i + ']'); });
  var UP = [0, 1, 2].map(function (i) { return gl.getUniformLocation(BG, 'P[' + i + ']'); });
  var UR = gl.getUniformLocation(PT, 'R'), US = gl.getUniformLocation(PT, 'S');

  var UT = gl.getUniformLocation(BG, 'TR[0]'), TR = [], tb = new Float32Array(42);
  for (var q0 = 0; q0 < 14; q0++) TR.push([0, 0, 0]);
  function css(name, fb) {
    var m = /^#([0-9a-f]{6})$/i.exec(getComputedStyle(document.documentElement).getPropertyValue(name).trim()) || [0, fb], n = parseInt(m[1], 16);
    return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
  }
  var cBG = css('--bg', '0F1730'), cAC = css('--acc', 'F4B31A'), th = 0;

  var N = innerWidth < 700 ? 900 : 2200;
  var X = new Float32Array(N), Y = new Float32Array(N), VX = new Float32Array(N), VY = new Float32Array(N),
    TT = new Float32Array(N), AL = new Float32Array(N), PH = new Uint8Array(N), Q = new Uint8Array(N), ND = new Uint8Array(N);
  var buf = new Float32Array(N * 4), pbuf = gl.createBuffer();
  var q9 = 1, slow = 0, cnt = 0, hx = 0, hy = 0, r0 = 60, rip = [0, 0, 0], z = 0, ang = 0;
  function lim(v, a, b) { return v < a ? a : v > b ? b : v; }
  var W = 1, H = 1, dpr = 1, cx = 0, cy = 0, nodes = [[0, 0], [0, 0], [0, 0]], pulse = [0, 0, 0], cp = 0;
  var mx = -1e4, my = -1e4, ma = 0, inside = false, counts = [0, 0, 0], dirty = false;
  var labels = {}; hero.querySelectorAll('[data-l]').forEach(function (el) { labels[el.getAttribute('data-l')] = el; });
  var nums = hero.querySelectorAll('[data-l] em');

  function spawn(i, init) {
    X[i] = init ? -20 + Math.random() * (cx + 20) : -20 - Math.random() * W * 0.25;
    Y[i] = H * (0.1 + Math.random() * 0.82); VX[i] = 45 + Math.random() * 55; VY[i] = 0;
    TT[i] = 0; PH[i] = 0; Q[i] = Math.random() < 0.42 ? 1 : 0; AL[i] = init ? 0.3 : 0;
  }
  function place(el, x, y) { if (el) el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; }
  function layout() {
    var r = hero.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2) * q9; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    /* positions follow the headline: the block sits on the seam between the lines, the outcomes beside line one */
    var h = hero.querySelector('.hh').getBoundingClientRect(), t = h.top - r.top, mob = W < 900;
    if (mob) { r0 = Math.min(58, W * 0.14); hx = W * 0.74; hy = t + h.height * 0.36; nodes = [0.85, 0.98, 1.11].map(function (k) { return [W * 0.67, t + h.height * k - 6]; }); }
    else { r0 = Math.min(150, h.height * 0.3); hx = W * 0.56; hy = t + h.height * 0.5; nodes = [0.1, 0.24, 0.38].map(function (k) { return [Math.min(W * 0.865, W - 156), t + h.height * k]; }); }
    if (!cx) { cx = hx; cy = hy; rip = [cx, cy, 1]; }
    for (var i = 0; i < 3; i++) place(labels['n' + i], nodes[i][0] + (mob ? 17 : 24), nodes[i][1]);
  }

  function core(dt) {
    var r = sec.getBoundingClientRect(), pin = r.height - H; z = pin > 1 ? lim(-r.top / pin, 0, 1) : 0;
    var tx = hx + (inside ? lim((mx - hx) * 0.4, -W * 0.2, W * 0.2) : W * 0.02 * Math.sin(ang * 0.8)), ty = hy + (inside ? lim((my - hy) * 0.35, -H * 0.13, H * 0.13) : H * 0.015 * Math.sin(ang * 1.3));
    var f = 1 - Math.exp(-dt * 3); cx += (tx - cx) * f; cy += (ty - cy) * f; ang += dt * (0.32 + cp * 0.5) + (z - (core.z || 0)) * 2.2; core.z = z;
    if (rip[2] > 0) { rip[2] += dt * 900; if (rip[2] > W * 1.3) rip[2] = 0; }
    var e = lim(z / 0.86, 0, 1), far = Math.sqrt(W * W + H * H) * 1.25, rad = r0 * (1 + cp * 0.05) + far * e * e * e, p = '';
    for (var i = 0; i < 6; i++) { var a = ang + i * 1.04719755; p += (i ? ',' : '') + (cx + Math.cos(a) * rad).toFixed(1) + 'px ' + (cy + Math.sin(a) * rad).toFixed(1) + 'px'; }
    var st = inv.style; st.clipPath = 'polygon(' + p + ')'; st.setProperty('--cx', cx.toFixed(1) + 'px'); st.setProperty('--cy', cy.toFixed(1) + 'px'); st.setProperty('--ca', (ang * 57.29578 + 90).toFixed(2) + 'deg'); st.setProperty('--z', lim((e - 0.25) / 0.6, 0, 1).toFixed(3));
  }

  function step(dt) {
    core(dt);
    var start = cx - W * 0.6;
    for (var i = 0; i < N; i++) {
      var x = X[i], y = Y[i], dx, dy, d, s;
      if (PH[i] === 0) {
        dx = cx - x; dy = cy - y; d = Math.sqrt(dx * dx + dy * dy) || 1;
        var f = Math.min(1, Math.max(0, (x - start) / (cx - start))); f = f * f * (3 - 2 * f);
        if (Q[i]) {
          VY[i] += (dy * 2.2 * f * f * f - VY[i]) * Math.min(1, dt * 2.5);
          VX[i] += (55 + 170 * f - VX[i]) * Math.min(1, dt * 2);
          if (d < 160) { s = 1 - d / 160; VX[i] += (dx / d * 520 - dy / d * 240) * s * dt; VY[i] += (dy / d * 520 + dx / d * 240) * s * dt; }
          if (d < r0 * 0.7) { PH[i] = 1; ND[i] = (Math.random() * 3) | 0; cp = 1; }
          else if (x > cx + 40) Q[i] = 0;
          AL[i] += (0.34 + 0.6 * f - AL[i]) * Math.min(1, dt * 3);
        } else {
          VY[i] += Math.sin(x * 0.012 + i) * 14 * dt;
          if (d < 190) { s = 1 - d / 190; VY[i] -= dy / d * 460 * s * dt; }
          AL[i] += (0.3 - AL[i]) * Math.min(1, dt * 3);
          if (x > cx + 60) AL[i] *= 1 - Math.min(1, dt * 1.5);
        }
        if (ma > 0.01) {
          var ex = x - mx, ey = y - my, md = Math.sqrt(ex * ex + ey * ey);
          if (md < 150 && md > 0.5) { s = 1 - md / 150; s *= s * ma; VX[i] += (ex / md * 900 - ey / md * 760) * s * dt; VY[i] += (ey / md * 900 + ex / md * 760) * s * dt; }
        }
        if (x > W + 30 || y < -40 || y > H + 40) spawn(i, false);
      } else {
        var n = nodes[ND[i]]; dx = n[0] - x; dy = n[1] - y; d = Math.sqrt(dx * dx + dy * dy) || 1;
        VX[i] += (dx / d * 470 - VX[i]) * Math.min(1, dt * 7); VY[i] += (dy / d * 470 - VY[i]) * Math.min(1, dt * 7);
        TT[i] = Math.min(1, TT[i] + dt * 3); AL[i] = 1;
        if (d < 14) { pulse[ND[i]] = 1; counts[ND[i]]++; dirty = true; spawn(i, false); continue; }
      }
      X[i] += VX[i] * dt; Y[i] += VY[i] * dt;
    }
    for (var k = 0; k < 3; k++) pulse[k] *= 1 - Math.min(1, dt * 3);
    cp *= 1 - Math.min(1, dt * 4);
    for (k = 0; k < 14; k++) if (k !== th || !inside) TR[k][2] *= Math.exp(-dt * 2.6);
    if (inside) {
      var hd = TR[th], mvx = mx - hd[0], mvy = my - hd[1];
      if (hd[2] > 0.5 && mvx * mvx + mvy * mvy > 676) { th = (th + 1) % 14; hd = TR[th]; hd[2] = 0.85; }
      hd[0] = mx; hd[1] = my; hd[2] += (1 - hd[2]) * Math.min(1, dt * 14);
    }
    ma += ((inside ? 1 : 0) - ma) * Math.min(1, dt * 4);
  }

  function draw(t) {
    gl.viewport(0, 0, cv.width, cv.height); gl.disable(gl.BLEND);
    gl.useProgram(BG); gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    var la = gl.getAttribLocation(BG, 'a'); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.T, t); gl.uniform1f(U.S, dpr);
    gl.uniform3fv(U.BG, cBG); gl.uniform3fv(U.O, cAC);
    for (var q = 0; q < 14; q++) { tb[q * 3] = TR[q][0] * dpr; tb[q * 3 + 1] = (H - TR[q][1]) * dpr; tb[q * 3 + 2] = TR[q][2]; }
    gl.uniform3fv(UT, tb); gl.uniform3f(U.RP, rip[0] * dpr, (H - rip[1]) * dpr, rip[2] * dpr); gl.uniform1f(U.RS, r0 / 46);
    gl.uniform2f(U.C, cx * dpr, (H - cy) * dpr); gl.uniform1f(U.CP, cp);
    for (var k = 0; k < 3; k++) { gl.uniform2f(UN[k], nodes[k][0] * dpr, (H - nodes[k][1]) * dpr); gl.uniform1f(UP[k], pulse[k]); }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    for (var i = 0, j = 0; i < N; i++, j += 4) { buf[j] = X[i]; buf[j + 1] = Y[i]; buf[j + 2] = TT[i]; buf[j + 3] = AL[i]; }
    gl.useProgram(PT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    gl.bindBuffer(gl.ARRAY_BUFFER, pbuf); gl.bufferData(gl.ARRAY_BUFFER, buf, gl.DYNAMIC_DRAW);
    var pa = gl.getAttribLocation(PT, 'a'); gl.enableVertexAttribArray(pa); gl.vertexAttribPointer(pa, 4, gl.FLOAT, false, 0, 0);
    gl.uniform2f(UR, W, H); gl.uniform1f(US, dpr);
    gl.drawArrays(gl.POINTS, 0, N);
  }

  function pos(e) { var r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }
  hero.addEventListener('pointermove', function (e) { pos(e); inside = e.pointerType === 'mouse' || e.pressure > 0; });
  hero.addEventListener('pointerleave', function () { inside = false; });
  hero.addEventListener('pointerdown', function (e) {
    if (e.target.closest('a,button')) return; pos(e); inside = true; rip = [mx, my, 1];
    for (var c = 0, tries = 0; c < 60 && tries < 600; tries++) {
      var i = (Math.random() * N) | 0; if (PH[i]) continue;
      var a = Math.random() * 6.283, r = Math.random() * 30;
      X[i] = mx + Math.cos(a) * r; Y[i] = my + Math.sin(a) * r; VX[i] = Math.cos(a) * 140 + 60; VY[i] = Math.sin(a) * 140;
      Q[i] = 1; AL[i] = 0.9; c++;
    }
    if (e.pointerType !== 'mouse') setTimeout(function () { inside = false; }, 600);
  });

  var running = false, last = 0, t0 = performance.now(), visible = true;
  function frame(now) {
    if (!running) return;
    var ms = now - last, dt = Math.min(0.05, ms / 1000 || 0.016); last = now;
    if (ms < 200) { slow += ms; if (++cnt === 50) { if (slow / cnt > 26 && q9 > 0.5) { q9 *= 0.75; layout(); } slow = cnt = 0; } } /* weak GPU: render smaller, keep it smooth */
    step(dt); draw((now - t0) / 1000);
    if (dirty) { dirty = false; for (var k = 0; k < nums.length; k++) nums[k].textContent = counts[k]; }
    requestAnimationFrame(frame);
  }
  function setRun(v) { if (v === running) return; running = v; if (v) { last = performance.now(); requestAnimationFrame(frame); } }
  layout();
  for (var i0 = 0; i0 < N; i0++) spawn(i0, true);
  for (var wu = 0; wu < 360; wu++) step(1 / 60); /* warm up: stream is already flowing on first paint */
  counts[0] = counts[1] = counts[2] = 0; pulse = [0, 0, 0]; rip = [cx, cy, 1];
  if (window.ResizeObserver) new ResizeObserver(layout).observe(hero); else addEventListener('resize', layout);
  if (RM) { draw(0); hero.classList.add('gl-on'); return; }
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; setRun(visible && !document.hidden); }).observe(hero);
  document.addEventListener('visibilitychange', function () { setRun(visible && !document.hidden); });
  draw(0); hero.classList.add('gl-on');
})();
