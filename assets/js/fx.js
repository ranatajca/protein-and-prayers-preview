/* Home-page effects: 3D Summit mark, liquid line-up transitions, layered 4K hero. */
(function () {
  const $ = s => document.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 4K layered hero ---------- */
  const H = window.PP_HERO || {};
  if (H.bg) { const sky = $('.hero .sky'); if (sky) sky.style.backgroundImage = `url(${H.bg})`; }
  if (H.ppl) { const ppl = $('#heroPpl'); if (ppl) ppl.style.backgroundImage = `url(${H.ppl})`; }
  if (window.gsap && H.ppl) {
    gsap.to('#heroPpl', { scale: 1.18, yPercent: -4, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: 1 } });
    gsap.to('.hero .mist', { opacity: .9, yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: 1 } });
  }
  // mouse depth on hero layers
  if (!reduce && matchMedia('(pointer:fine)').matches) {
    const hero = $('.hero .stick');
    hero && hero.addEventListener('mousemove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      gsap.to('.hero .sky', { x: x * -18, y: y * -10, duration: 1.2, ease: 'power3.out', overwrite: 'auto' });
      gsap.to('#heroPpl', { x: x * -42, y: y * -18, duration: 1.2, ease: 'power3.out', overwrite: 'auto' });
      gsap.to('.hero .copy', { x: x * 14, y: y * 8, duration: 1.4, ease: 'power3.out', overwrite: 'auto' });
    });
  }

  /* ---------- 3D Summit mark ---------- */
  const cv = $('#mark3d');
  if (cv && window.THREE && !reduce) {
    const svg = $('.hero .mark'); if (svg) svg.style.display = 'none';
    const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(32, 1, .1, 100); C.position.set(0, 0, 9);
    S.add(new THREE.HemisphereLight(0xfff4e2, 0x162417, 1.1));
    const key = new THREE.DirectionalLight(0xffe2b8, 2.2); key.position.set(-3, 4, 5); S.add(key);
    const rim = new THREE.DirectionalLight(0xb8946a, 1.6); rim.position.set(4, -1, -3); S.add(rim);
    const mat = new THREE.MeshStandardMaterial({ color: 0xc9a273, metalness: .72, roughness: .28 });
    // peak built like the logo: thin stroke up, heavy stroke down (heavy = 2.86 × thin)
    function peak(w, h, thin) {
      const heavy = thin * 2.86, s = new THREE.Shape();
      s.moveTo(-w / 2, 0); s.lineTo(0, h); s.lineTo(w / 2, 0); s.lineTo(w / 2 - heavy * 1.25, 0); s.lineTo(0, h - heavy * 2.4); s.lineTo(-w / 2 + thin * 1.25, 0); s.closePath();
      return new THREE.ExtrudeGeometry(s, { depth: .42, bevelEnabled: true, bevelThickness: .06, bevelSize: .04, bevelSegments: 4 });
    }
    const g = new THREE.Group();
    const tall = new THREE.Mesh(peak(3.4, 3.9, .19), mat); tall.position.set(.55, -1.95, 0);
    const front = new THREE.Mesh(peak(2.1, 2.38, .16), mat); front.position.set(-1.25, -1.95, .35);
    g.add(tall, front); S.add(g);
    function size() { const r = cv.getBoundingClientRect(); R.setSize(r.width, r.height, false); C.aspect = r.width / r.height; C.updateProjectionMatrix(); }
    size(); addEventListener('resize', size);
    let mx = 0, my = 0, t0 = performance.now(), split = 0;
    addEventListener('mousemove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
    if (window.gsap) ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom bottom', onUpdate: s => split = s.progress });
    (function loop(t) {
      const k = (t - t0) / 1000, intro = Math.min(1, k / 2.2), e = 1 - Math.pow(1 - intro, 3);
      g.rotation.y += ((mx * .9 + Math.sin(k * .4) * .18) - g.rotation.y) * .06;
      g.rotation.x += ((my * .5) - g.rotation.x) * .06;
      g.position.y = (1 - e) * -3;
      tall.position.x = .55 + split * 3.5; front.position.x = -1.25 - split * 3.5;
      tall.rotation.z = -split * .5; front.rotation.z = split * .6;
      mat.opacity = 1 - split * 1.2; mat.transparent = split > 0;
      cv.style.opacity = Math.max(0, 1 - split * 1.4);
      R.render(S, C); requestAnimationFrame(loop);
    })(t0);
  }

  /* ---------- liquid wipe for the line-up ---------- */
  const lc = $('#liquid'), stage = $('#stage');
  if (lc && stage && !reduce) {
    const gl = lc.getContext('webgl', { premultipliedAlpha: false, alpha: true });
    if (gl) {
      const vs = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}';
      const fs = `precision highp float;varying vec2 v;uniform float t,dir,tm;uniform vec2 res;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p*=2.;a*=.5;}return s;}
      void main(){vec2 uv=v;float x=dir>0.?uv.x:1.-uv.x;
        float w=fbm(vec2(uv.y*3.,tm*.6))*.35+fbm(uv*6.+tm)*.08;
        float front=t*1.7-.35;float d=x-(front-w);
        float band=smoothstep(-.32,0.,d)*(1.-smoothstep(0.,.32,d));
        vec3 bg=vec3(.941,.914,.867);vec3 cam=vec3(.722,.58,.416);
        float edge=smoothstep(.0,.03,abs(d))*0.;vec3 col=mix(bg,cam,smoothstep(.12,0.,abs(d))*.55);
        gl_FragColor=vec4(col,band*.96);}`;
      const sh = (ty, src) => { const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s); return s; };
      const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const U = n => gl.getUniformLocation(pr, n); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      const fit = () => { const r = stage.getBoundingClientRect(); lc.width = r.width * Math.min(devicePixelRatio, 1.5); lc.height = r.height * Math.min(devicePixelRatio, 1.5); gl.viewport(0, 0, lc.width, lc.height); };
      fit(); addEventListener('resize', fit);
      let anim = null;
      window.ppLiquid = (from, to) => {
        const n = (window.PP_PRODUCTS || []).length, dir = ((to - from + n) % n) === 1 ? 1 : -1;
        const st = performance.now(), dur = 1100; lc.style.opacity = 1; cancelAnimationFrame(anim);
        // ripple the outgoing figure
        const figs = stage.querySelectorAll('.fig'); const fo = figs[from]; if (fo) { fo.setAttribute('data-ripple', ''); fo.classList.add('ripple'); window.ppRipple && ppRipple(34); setTimeout(() => { fo.classList.remove('ripple'); fo.removeAttribute('data-ripple'); window.ppRipple && ppRipple(0); }, 900); }
        (function f(now) {
          const p = Math.min(1, (now - st) / dur);
          gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
          gl.uniform1f(U('t'), p); gl.uniform1f(U('dir'), dir); gl.uniform1f(U('tm'), now / 1000); gl.uniform2f(U('res'), lc.width, lc.height);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          if (p < 1) anim = requestAnimationFrame(f); else lc.style.opacity = 0;
        })(st);
      };
    }
  }

  /* ---------- marquee ---------- */
  if (window.gsap && $('.marquee .mt')) gsap.to('.marquee .mt', { xPercent: -35, ease: 'none', scrollTrigger: { trigger: '.marquee', start: 'top bottom', end: 'bottom top', scrub: 1 } });
})();
