(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))e(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const g of s.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&e(g)}).observe(document,{childList:!0,subtree:!0});function i(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function e(a){if(a.ep)return;a.ep=!0;const s=i(a);fetch(a.href,s)}})();const N=[{id:"nail-1",code:"No. 01",name:"Neon Ruby Velvet",category:"Chameleon Neon",price:479,mrp:599,discount:"20% OFF",rating:4.4,reviews:278,c1:"#c4084b",c2:"#720329",c3:"#ff1f8f",pearl:"#ff85c0",image:"./images/nails/nail-1.webp",desc:"Deep velvet ruby enamel infused with neon-magenta chameleon pearls that shift under studio light.",finish:"Chameleon Glass Gel",volume:"15 ml / 0.5 fl oz"},{id:"nail-2",code:"No. 02",name:"Electric Emerald Venom",category:"Chameleon Neon",price:549,mrp:699,discount:"21% OFF",rating:4.3,reviews:234,c1:"#058c65",c2:"#023e32",c3:"#00e5ff",pearl:"#67f5d2",image:"./images/nails/nail-2.webp",desc:"High-voltage emerald green shifting into cool cyan-teal with mirror-glass refraction.",finish:"Iridescent Neon Pearl",volume:"15 ml / 0.5 fl oz"},{id:"nail-3",code:"No. 03",name:"Royal Ultraviolet Chrome",category:"Velvet Chrome",price:599,mrp:749,discount:"20% OFF",rating:4.4,reviews:291,c1:"#5b18b8",c2:"#29075e",c3:"#ff1f8f",pearl:"#c084fc",image:"./images/nails/nail-3.webp",desc:"Liquid ultraviolet chrome lacquer with duochrome orchid reflections and 10-day gel wear.",finish:"Mirror Velvet Chrome",volume:"15 ml / 0.5 fl oz"},{id:"nail-4",code:"No. 04",name:"Molten Champagne Gold",category:"Metallic Foil",price:629,mrp:699,discount:"10% OFF",rating:4.4,reviews:262,c1:"#d4af5e",c2:"#7a5a1d",c3:"#fff0c2",pearl:"#f8e6b5",image:"./images/nails/nail-4.webp",desc:"24K liquid champagne foil shimmer crafted for bridal couture and red-carpet silhouettes.",finish:"24K Liquid Foil",volume:"15 ml / 0.5 fl oz"},{id:"nail-5",code:"No. 05",name:"Cyber Rose Quartz",category:"Chameleon Neon",price:399,mrp:499,discount:"20% OFF",rating:4.3,reviews:219,c1:"#d9538f",c2:"#7d1e4c",c3:"#00e5ff",pearl:"#fbcfe8",image:"./images/nails/nail-5.webp",desc:"Luminous rose-quartz glaze with an iridescent icy-cyan halo under neon rim lights.",finish:"Glazed Quartz Pearl",volume:"15 ml / 0.5 fl oz"},{id:"nail-6",code:"No. 06",name:"Midnight Sapphire Shift",category:"Velvet Chrome",price:509,mrp:599,discount:"15% OFF",rating:4.4,reviews:248,c1:"#1534a8",c2:"#071247",c3:"#00e5ff",pearl:"#7dd3fc",image:"./images/nails/nail-6.webp",desc:"Obsidian-sapphire mirror enamel with electric cerulean highlights at every angle.",finish:"Sapphire Mirror Gel",volume:"15 ml / 0.5 fl oz"},{id:"nail-7",code:"No. 07",name:"Sunset Copper Prism",category:"Metallic Foil",price:349,mrp:465,discount:"25% OFF",rating:4.3,reviews:207,c1:"#c7522a",c2:"#631d0a",c3:"#f5b041",pearl:"#fcd34d",image:"./images/nails/nail-7.webp",desc:"Molten copper-amber metallic prism with warm rose-gold micro-foil depth.",finish:"Molten Micro-Foil",volume:"15 ml / 0.5 fl oz"},{id:"nail-8",code:"No. 08",name:"Obsidian Pearl Hologram",category:"Velvet Chrome",price:679,mrp:799,discount:"15% OFF",rating:4.4,reviews:286,c1:"#232334",c2:"#090910",c3:"#ff1f8f",pearl:"#93c5fd",image:"./images/nails/nail-8.webp",desc:"Jet obsidian glass base suspended with multidimensional holographic pearl dust.",finish:"Holographic Obsidian",volume:"15 ml / 0.5 fl oz"}],ae=[{id:"mk-1",name:"Velvet Matte Couture Lipstick",type:"lipstick",category:"Lip Couture",price:799,mrp:999,discount:"20% OFF",rating:4.4,reviews:284,c1:"#8c0f38",c2:"#ff1f8f",image:"./images/makeup/mk-1.webp",desc:"Cashmere-matte sculpted bullet in Neon Bordeaux with 12-hour silk comfort.",finish:"Cashmere Matte"},{id:"mk-2",name:"Neon Glass Lip Oil",type:"lipoil",category:"Lip Couture",price:549,mrp:649,discount:"15% OFF",rating:4.3,reviews:231,c1:"#e11d74",c2:"#ff85c0",image:"./images/makeup/mk-2.webp",desc:"Mirror-shine botanical lip oil with plumping hyaluronic spheres.",finish:"Mirror Glass Shine"},{id:"mk-3",name:"Obsidian Precision Kajal",type:"kajal",category:"Eye Atelier",price:299,mrp:399,discount:"25% OFF",rating:4.4,reviews:295,c1:"#18181f",c2:"#00e5ff",image:"./images/makeup/mk-3.webp",desc:"Carbon-black waterproof kohl kajal with 24-hour smudge-proof glide.",finish:"Ultra-Matte Carbon"},{id:"mk-4",name:"Prism 9-Shade Eyeshadow Palette",type:"palette",category:"Eye Atelier",price:1499,mrp:1899,discount:"21% OFF",rating:4.4,reviews:267,c1:"#c6ab69",c2:"#ff1f8f",image:"./images/makeup/mk-4.webp",desc:"9 pressed duochrome pigments, champagne foils, and obsidian mattes.",finish:"Duochrome & Foil"},{id:"mk-5",name:"Liquid Champagne Illuminator",type:"illuminator",category:"Complexion",price:899,mrp:999,discount:"10% OFF",rating:4.3,reviews:222,c1:"#e6ca8a",c2:"#fff4d4",image:"./images/makeup/mk-5.webp",desc:"Weightless micro-pearl champagne drops for glass-skin runway radiance.",finish:"Liquid Micro-Pearl"},{id:"mk-6",name:"Velvet Silk Blush Duo",type:"blush",category:"Cheek Couture",price:679,mrp:799,discount:"15% OFF",rating:4.4,reviews:243,c1:"#c84b6b",c2:"#f4a2b8",image:"./images/makeup/mk-6.webp",desc:"Silky rosewood & warm coral-gold duo milled for Indian complexions.",finish:"Satin Velvet Duo"},{id:"mk-7",name:"Hydra-Glow Setting Mist",type:"mist",category:"Prep & Set",price:639,mrp:799,discount:"20% OFF",rating:4.3,reviews:209,c1:"#00c4db",c2:"#c6ab69",image:"./images/makeup/mk-7.webp",desc:"Ultra-fine rosewater & niacinamide micro-mist locking makeup for 16 hours.",finish:"Dewy Micro-Mist"},{id:"mk-8",name:"Lash Sculpt Mascara",type:"mascara",category:"Eye Atelier",price:599,mrp:749,discount:"20% OFF",rating:4.4,reviews:274,c1:"#14141b",c2:"#c6ab69",image:"./images/makeup/mk-8.webp",desc:"Panoramic volume & curl tubing mascara with champagne-gold wand.",finish:"Panoramic Tubing"}];function ie(n){const t=n.replace("#",""),i=parseInt(t,16);return[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]}function Pe(n,t,i){const e=Math.max(n,t,i),a=Math.min(n,t,i),s=e-a;let g=0;s!==0&&(e===n?g=(t-i)/s%6:e===t?g=(i-n)/s+2:g=(n-t)/s+4,g/=6,g<0&&(g+=1));const d=e===0?0:s/e;return[g,d,e]}function Re(n,t,i){const e=n.getContext("webgl",{antialias:!0,preserveDrawingBuffer:!1});if(!e)return console.error("WebGL unavailable for 360 turntable shader"),null;const a=`
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `,s=`
    precision mediump float;
    varying vec2 vUv;
    uniform sampler2D uTex;
    uniform vec2 uTexSize;
    uniform vec2 uCanvasSize;
    uniform float uTargetHue;
    uniform float uTargetSat;
    uniform float uTargetValScale;
    uniform float uShiftAmount;   // 0.0 = exact original No.01 ruby, 1.0 = shifted shade
    uniform float uExposure;
    uniform vec3 uRimTint;
    uniform float uRimStrength;

    vec3 rgb2hsv(vec3 c) {
      vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
      vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
      vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
      float d = q.x - min(q.w, q.y);
      float e = 1.0e-10;
      return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
    }

    vec3 hsv2rgb(vec3 c) {
      vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
      vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
      return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
    }

    void main() {
      // Aspect-preserving "contain/cover-smart" UV mapping centered on bottle
      float imgAspect = uTexSize.x / max(uTexSize.y, 1.0);
      float viewAspect = uCanvasSize.x / max(uCanvasSize.y, 1.0);
      vec2 uv = vUv;
      if (viewAspect > imgAspect) {
        float scale = viewAspect / imgAspect;
        uv.x = (uv.x - 0.5) * scale + 0.5;
      } else {
        float scale = imgAspect / viewAspect;
        uv.y = (uv.y - 0.5) * scale + 0.5;
      }
      // Subtle 1.06 zoom to frame bottle heroically
      uv = (uv - 0.5) / 1.06 + 0.5;

      vec3 col = vec3(0.02, 0.02, 0.03);
      if (uv.x >= 0.0 && uv.x <= 1.0 && uv.y >= 0.0 && uv.y <= 1.0) {
        col = texture2D(uTex, uv).rgb;
      }

      // Selective ruby-crimson/magenta lacquer mask
      // Source ruby bottle sits near hue 0.90..1.0 or 0.0..0.03 with high saturation
      vec3 hsv = rgb2hsv(col);
      float distToRuby = min(abs(hsv.x - 0.95), min(abs(hsv.x + 0.05), abs(hsv.x - 1.0)));
      float hueMask = 1.0 - smoothstep(0.075, 0.145, distToRuby);
      float satMask = smoothstep(0.24, 0.44, hsv.y);
      float valMask = smoothstep(0.07, 0.18, hsv.z);
      // Protect warm gold collar & label (lower hue around 0.08..0.16)
      float goldProtect = 1.0 - (1.0 - smoothstep(0.03, 0.08, abs(hsv.x - 0.11))) * smoothstep(0.2, 0.5, hsv.y);
      float lacquerMask = clamp(hueMask * satMask * valMask * goldProtect * uShiftAmount, 0.0, 1.0);

      // Compute shifted jewel lacquer preserving real glass shading & white highlights
      float hueOffset = hsv.x - 0.95;
      if (hueOffset < -0.5) hueOffset += 1.0;
      float newH = fract(uTargetHue + hueOffset * 0.32);
      float newS = mix(hsv.y, clamp(hsv.y * uTargetSat, 0.0, 1.0), 0.78);
      float newV = clamp(hsv.z * uTargetValScale, 0.0, 1.0);
      vec3 shifted = hsv2rgb(vec3(newH, newS, newV));
      col = mix(col, shifted, lacquerMask);

      // Subtle studio rim glow aura around bottle edges
      float edgeDist = length((vUv - vec2(0.5, 0.52)) * vec2(1.0, 1.2));
      float bgLuma = dot(col, vec3(0.299, 0.587, 0.114));
      float darkBgMask = 1.0 - smoothstep(0.03, 0.14, bgLuma);
      col += uRimTint * (exp(-edgeDist * edgeDist * 4.2) * uRimStrength * darkBgMask);

      // Subtle exposure / contrast polish
      col = clamp(col * uExposure, 0.0, 1.0);
      gl_FragColor = vec4(col, 1.0);
    }
  `;function g(o,u){const r=e.createShader(o);return e.shaderSource(r,u),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)||console.error("Shader error:",e.getShaderInfoLog(r)),r}const d=e.createProgram();e.attachShader(d,g(e.VERTEX_SHADER,a)),e.attachShader(d,g(e.FRAGMENT_SHADER,s)),e.linkProgram(d),e.useProgram(d);const L=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,L),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const W=e.getAttribLocation(d,"aPos");e.enableVertexAttribArray(W),e.vertexAttribPointer(W,2,e.FLOAT,!1,0,0);const b=e.getUniformLocation(d,"uTex"),R=e.getUniformLocation(d,"uTexSize"),Q=e.getUniformLocation(d,"uCanvasSize"),V=e.getUniformLocation(d,"uTargetHue"),A=e.getUniformLocation(d,"uTargetSat"),J=e.getUniformLocation(d,"uTargetValScale"),G=e.getUniformLocation(d,"uShiftAmount"),Z=e.getUniformLocation(d,"uExposure"),C=e.getUniformLocation(d,"uRimTint"),c=e.getUniformLocation(d,"uRimStrength"),m=e.createTexture();e.bindTexture(e.TEXTURE_2D,m),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);let l=[],f=[],B=new Map,v="spin",$=t,T=0,I=0,X=!0,j=!1,ee=0,O=!1,_=0;function be(o){if(o.id==="nail-1")return{h:.95,s:1,v:1,shift:0};const[u,r,p]=ie(o.c1),[h,y,E]=Pe(u,r,p);return o.id==="nail-8"?{h:.72,s:.34,v:.62,shift:1}:o.id==="nail-4"?{h:.11,s:.92,v:1.32,shift:1}:o.id==="nail-5"?{h:.92,s:.68,v:1.25,shift:1}:{h,s:Math.min(1.25,Math.max(.75,y*1.08)),v:Math.min(1.25,Math.max(.88,E*1.15)),shift:1}}let M=be(t),te=M.h,se=M.s,ce=M.v,le=M.shift,K=ie(t.c3),we=ie(t.c3),D="obsidian",Ee=null,xe=1280,Le=720;async function Ie(o,u){var r;try{const p=await fetch(o,{cache:"no-store"});if(!p.ok)return 0;const h=await p.json();return(r=h==null?void 0:h.frames)!=null&&r.length?(h.frames.forEach((y,E)=>{const S=new Image;S.decoding="async",S.src=y,u[E]=S}),h.frames.length):0}catch{return 0}}const z=new Image;z.src="./images/hero/hero_start.webp",Promise.all([Ie("./turntable/manifest.json",l),Ie("./frames/manifest.json",f)]).then(([o,u])=>{o===0&&u>0&&(l=f)});function de(o){if(!B.has(o.id)){const u=new Image;u.decoding="async",u.src=o.image,B.set(o.id,u)}return B.get(o.id)}function Be(){const o=n.parentElement;if(!o)return;const u=Math.min(window.devicePixelRatio||1,2),r=Math.floor((o.clientWidth||640)*u),p=Math.floor((o.clientHeight||480)*u);(n.width!==r||n.height!==p)&&(n.width=r,n.height=p,e.viewport(0,0,r,p))}Be(),window.addEventListener("resize",Be);function Se(o){var u,r;v==="spin"&&(j=!0,ee=o.clientX??((r=(u=o.touches)==null?void 0:u[0])==null?void 0:r.clientX)??0,I=0,X=!1,i==null||i({autoSpin:!1}))}function ke(o){var h,y;if(!j||v!=="spin")return;const u=o.clientX??((y=(h=o.touches)==null?void 0:h[0])==null?void 0:y.clientX)??ee,r=u-ee;ee=u;const p=Math.max(.25,(l.length||120)/480);T-=r*p,I=-r*p*.85}function qe(){j=!1}n.addEventListener("pointerdown",Se),window.addEventListener("pointermove",ke),window.addEventListener("pointerup",qe),n.addEventListener("touchstart",Se,{passive:!0}),window.addEventListener("touchmove",ke,{passive:!0}),window.addEventListener("touchend",qe);let Te=performance.now();function me(o,u){const r=o.length;if(r===0)return z.complete&&z.naturalWidth?z:null;const p=(Math.round(u)%r+r)%r,h=o[p];if(h&&h.complete&&h.naturalWidth)return h;for(let y=1;y<12;y++){const E=o[((p-y)%r+r)%r];if(E&&E.complete&&E.naturalWidth)return E;const S=o[(p+y)%r];if(S&&S.complete&&S.naturalWidth)return S}return z.complete&&z.naturalWidth?z:null}function Me(o){requestAnimationFrame(Me);const u=Math.min(.05,(o-Te)*.001);Te=o;let r=null;if(v==="photo"){const x=de($);x&&x.complete&&x.naturalWidth?r=x:r=me(l,0)}else if(v==="drip"){const x=Math.max(1,f.length),ne=O?x-1:0,Fe=O?42:52;Math.abs(ne-_)>.5?_+=Math.sign(ne-_)*Math.min(Math.abs(ne-_),u*Fe):(_=ne,O||(v="spin",i==null||i({mode:"spin",opened:!1}))),r=me(f,_)}else X&&!j&&l.length>1?T+=u*22:j||(T+=I,I*=Math.pow(.04,u),Math.abs(I)<.005&&(I=0)),r=me(l,T);const p=Math.min(1,u*6.5);let h=M.h-te;h>.5&&(h-=1),h<-.5&&(h+=1),te=(te+h*p+1)%1,se+=(M.s-se)*p,ce+=(M.v-ce)*p,le+=(M.shift-le)*p;for(let x=0;x<3;x++)K[x]+=(we[x]-K[x])*p;r&&r.complete&&r.naturalWidth&&r!==Ee&&(e.bindTexture(e.TEXTURE_2D,m),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,r),Ee=r,xe=r.naturalWidth,Le=r.naturalHeight);let y=1.04,E=.14;D==="neon"?(y=1.08,E=.34):D==="gold"&&(y=1.1,E=.24);const S=v==="photo"?0:le;e.uniform1i(b,0),e.uniform2f(R,xe,Le),e.uniform2f(Q,n.width,n.height),e.uniform1f(V,te),e.uniform1f(A,se),e.uniform1f(J,ce),e.uniform1f(G,S),e.uniform1f(Z,y),e.uniform3f(C,D==="gold"?.85:K[0],D==="gold"?.68:K[1],D==="gold"?.32:K[2]),e.uniform1f(c,E),e.drawArrays(e.TRIANGLE_STRIP,0,4)}return requestAnimationFrame(Me),{setShade(o){$=o,M=be(o),we=ie(o.c3),v==="photo"&&de(o)},setOpened(o){O=o,o?(v="drip",X=!1):v==="drip"||(v="spin")},setPhotoMode(o){o?(O=!1,v="photo",de($)):v="spin"},setAutoRotate(o){X=o,o&&(O=!1,v="spin")},setLighting(o){D=o},resetCamera(){T=0,I=0,O=!1,v="spin",X=!0}}}async function Oe({canvas:n,container:t,progressFill:i,progressLabel:e,loaderBadge:a,chapters:s}){const g=n.getContext("2d");let d=[],L=0,W=0,b=-1,R=0,Q=null;function V(){const c=Math.min(window.devicePixelRatio||1,2),m=window.innerWidth,l=window.innerHeight;n.width=Math.floor(m*c),n.height=Math.floor(l*c),n.style.width=`${m}px`,n.style.height=`${l}px`,g.setTransform(c,0,0,c,0,0),d[b]&&d[b].complete&&A(d[b],m,l)}function A(c,m,l){if(!c||!c.naturalWidth)return;const f=c.naturalWidth/c.naturalHeight,B=m/l;let v,$,T,I;B>f?(v=m,$=m/f,T=0,I=(l-$)/2):($=l,v=l*f,T=(m-v)/2,I=0),g.fillStyle="#050508",g.fillRect(0,0,m,l),g.drawImage(c,T,I,v,$)}function J(c){s.forEach(m=>{const l=parseFloat(m.dataset.start),f=parseFloat(m.dataset.end);c>=l&&c<=f?m.classList.add("active"):m.classList.remove("active")}),i&&(i.style.width=`${(c*100).toFixed(1)}%`),e&&(e.textContent=c<.92?`Frame ${String(Math.max(1,R+1)).padStart(3,"0")} / ${String(Math.max(1,L)).padStart(3,"0")}`:"Explore 3D Studio")}function G(){const c=t.getBoundingClientRect(),m=Math.max(1,c.height-window.innerHeight),f=Math.min(m,Math.max(0,-c.top))/m;L>1&&(R=Math.min(L-1,Math.floor(f*(L-1)))),J(f)}function Z(){if(Q=requestAnimationFrame(Z),L===0)return;const c=b<0?0:Math.abs(R-b)<=1?R:Math.round(b+(R-b)*.22);if(c!==b){const m=d[c];if(m&&m.complete&&m.naturalWidth)A(m,window.innerWidth,window.innerHeight),b=c;else for(let l=1;l<L;l++){const f=d[c-l],B=d[c+l];if(f&&f.complete&&f.naturalWidth){A(f,window.innerWidth,window.innerHeight);break}if(B&&B.complete&&B.naturalWidth){A(B,window.innerWidth,window.innerHeight);break}}}}let C=null;try{const c=await fetch("./frames/manifest.json",{cache:"no-store"});c.ok&&(C=await c.json())}catch{}if(V(),window.addEventListener("resize",V),window.addEventListener("scroll",G,{passive:!0}),C&&Array.isArray(C.frames)&&C.frames.length>0)L=C.frames.length,d=C.frames.map((c,m)=>{const l=new Image;return l.decoding="async",l.onload=()=>{if(W++,m===0&&b<0&&(A(l,window.innerWidth,window.innerHeight),b=0),a){const f=Math.round(W/L*100);a.textContent=f<100?`Loading 3D Sequence · ${f}%`:"Scroll To Explode Flacon",f===100&&setTimeout(()=>a.classList.add("hidden"),1400)}},l.src=c,l}),G(),Z();else{const c=new Image;c.onload=()=>{L=1,d=[c],b=0,A(c,window.innerWidth,window.innerHeight),a&&a.classList.add("hidden")},c.src="./images/hero/hero_start.webp",J(0)}return()=>{cancelAnimationFrame(Q),window.removeEventListener("resize",V),window.removeEventListener("scroll",G)}}const re=[...N,...ae];let U=N[0],fe="All",oe="All",w=JSON.parse(localStorage.getItem("chroma_luxe_bag")||"[]"),P=null,k=!1,q=!0,F=!1;function pe(n){const t=document.getElementById("toast-container"),i=document.createElement("div");i.className="toast",i.textContent=n,t.appendChild(i),setTimeout(()=>{i.style.opacity="0",i.style.transition="opacity 0.25s ease",setTimeout(()=>i.remove(),260)},2600)}function ze(n){const t=n.replace("#",""),i=parseInt(t,16);return`${i>>16&255}, ${i>>8&255}, ${i&255}`}function ve(n,t=!1){U=n,document.documentElement.style.setProperty("--accent",n.c3),document.documentElement.style.setProperty("--accent-rgb",ze(n.c3)),document.getElementById("hud-shade-label").textContent=`${n.code} · ${n.name}`,document.getElementById("panel-category").textContent=n.category,document.getElementById("panel-name").textContent=n.name,document.getElementById("panel-rating").textContent=`★ ${n.rating}`,document.getElementById("panel-reviews").textContent=`(${n.reviews} verified ratings)`,document.getElementById("panel-price").textContent=`₹${n.price}`,document.getElementById("panel-mrp").textContent=`₹${n.mrp}`,document.getElementById("panel-discount").textContent=n.discount,document.getElementById("panel-desc").textContent=n.desc,document.querySelectorAll(".swatch-btn").forEach(i=>{i.classList.toggle("active",i.dataset.id===n.id)}),P&&P.setShade(n),t&&document.getElementById("studio-3d").scrollIntoView({behavior:"smooth"})}function Ue(){const n=document.getElementById("swatch-grid");n.innerHTML=N.map(t=>`
      <button class="swatch-btn ${t.id===U.id?"active":""}" data-id="${t.id}" title="${t.name}">
        <span class="swatch-orb" style="background:radial-gradient(circle at 32% 28%, ${t.pearl}, ${t.c1} 52%, ${t.c2} 100%);"></span>
        <span class="swatch-code">${t.code}</span>
      </button>
    `).join(""),n.querySelectorAll(".swatch-btn").forEach(t=>{t.addEventListener("click",()=>{const i=N.find(e=>e.id===t.dataset.id);i&&ve(i)})})}function Ae(n,t=!1){return`
    <article class="product-card" data-id="${n.id}">
      <div class="card-media" data-action="quickview" data-id="${n.id}">
        <img src="${n.image}" alt="${n.name}" loading="lazy" />
        <div class="card-badge-top">
          <span class="card-cat">${t?n.code:n.category}</span>
          <span class="card-off">${n.discount}</span>
        </div>
      </div>
      <div class="card-body">
        <div class="card-meta-row">
          <span>${n.category}</span>
          <span class="rating-inline">★ ${n.rating} <span style="color:var(--muted);font-weight:400;">(${n.reviews})</span></span>
        </div>
        <h3 class="card-title">${n.name}</h3>
        <p class="card-desc">${n.desc}</p>
        <div class="card-price-row">
          <div>
            <span class="card-price">₹${n.price}</span>
            <span class="card-mrp">₹${n.mrp}</span>
          </div>
          <button class="card-add-btn" data-action="add" data-id="${n.id}">Add +</button>
        </div>
      </div>
    </article>
  `}function ue(){const n=fe==="All"?N:N.filter(a=>a.category===fe),t=document.getElementById("nail-grid");t.innerHTML=n.map(a=>Ae(a,!0)).join("");const i=oe==="All"?ae:oe==="Complexion"?ae.filter(a=>a.category==="Complexion"||a.category==="Cheek Couture"||a.category==="Prep & Set"):ae.filter(a=>a.category===oe),e=document.getElementById("makeup-grid");e.innerHTML=i.map(a=>Ae(a,!1)).join("")}function ye(){localStorage.setItem("chroma_luxe_bag",JSON.stringify(w)),$e()}function he(n){const t=re.find(e=>e.id===n);if(!t)return;const i=w.find(e=>e.id===n);i?i.qty+=1:w.push({id:t.id,qty:1}),ye(),pe(`Added ${t.name} to Bag`)}function Ce(n,t){const i=w.findIndex(e=>e.id===n);i!==-1&&(w[i].qty+=t,w[i].qty<=0&&w.splice(i,1),ye())}function $e(){const n=w.reduce((a,s)=>a+s.qty,0);document.getElementById("bag-count").textContent=String(n);const t=document.getElementById("bag-items");if(w.length===0){t.innerHTML=`
      <div style="text-align:center;padding:60px 20px;color:var(--muted);">
        <p class="font-serif" style="font-size:1.5rem;color:var(--text);margin:0 0 8px;">Your bag is empty</p>
        <p style="font-size:0.84rem;margin:0;">Select a chameleon lacquer or makeup couture piece to begin.</p>
      </div>
    `,document.getElementById("bag-savings").textContent="₹0",document.getElementById("bag-total").textContent="₹0";return}let i=0,e=0;t.innerHTML=w.map(a=>{const s=re.find(g=>g.id===a.id);return s?(i+=s.price*a.qty,e+=s.mrp*a.qty,`
        <div style="display:flex;gap:14px;padding:12px;border-radius:16px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);">
          <img src="${s.image}" alt="${s.name}" style="width:68px;height:84px;object-fit:cover;border-radius:10px;background:#050508;" />
          <div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="font-size:0.86rem;font-weight:600;color:var(--text);">${s.name}</div>
              <div style="font-size:0.72rem;color:var(--gold-light);margin-top:2px;">₹${s.price} <span style="color:var(--muted);text-decoration:line-through;margin-left:4px;">₹${s.mrp}</span></div>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px;">
              <div style="display:flex;align-items:center;gap:8px;">
                <button class="viewer-chip" style="background:rgba(255,255,255,0.08);padding:4px 10px;" data-bag-dec="${s.id}">−</button>
                <span style="font-size:0.84rem;min-width:18px;text-align:center;">${a.qty}</span>
                <button class="viewer-chip" style="background:rgba(255,255,255,0.08);padding:4px 10px;" data-bag-inc="${s.id}">+</button>
              </div>
              <button class="viewer-chip" style="color:#f87171;" data-bag-rm="${s.id}">Remove</button>
            </div>
          </div>
        </div>
      `):""}).join(""),document.getElementById("bag-savings").textContent=`₹${e-i}`,document.getElementById("bag-total").textContent=`₹${i}`}function H(n){document.getElementById("bag-drawer").classList.toggle("open",n),document.getElementById("bag-overlay").classList.toggle("open",n)}function _e(n){const t=re.find(s=>s.id===n);if(!t)return;const i=!!t.code;document.getElementById("qv-content").innerHTML=`
    <img class="qv-img" src="${t.image}" alt="${t.name}" />
    <div class="qv-info">
      <div class="eyebrow">${t.category}${i?" · "+t.code:""}</div>
      <h3 class="font-serif" style="font-size:2.3rem;margin:0 0 8px;line-height:1.05;">${t.name}</h3>
      <div style="color:var(--gold-light);font-size:0.84rem;margin-bottom:14px;">★ ${t.rating} <span style="color:var(--muted);">(${t.reviews} verified ratings)</span></div>
      <p style="font-size:0.9rem;line-height:1.65;color:#bcbac9;margin:0 0 18px;">${t.desc}</p>
      <div style="font-size:0.78rem;color:var(--muted);margin-bottom:16px;">Finish: <strong style="color:var(--text);">${t.finish||"Luxury Couture"}</strong>${t.volume?" · "+t.volume:""}</div>
      <div class="shade-price-row" style="margin:0 0 22px;">
        <span class="shade-price">₹${t.price}</span>
        <span class="shade-mrp">₹${t.mrp}</span>
        <span class="discount-pill">${t.discount}</span>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn-gold" id="qv-add" style="flex:1;">Add To Bag</button>
        ${i?'<button class="btn-ghost" id="qv-3d">Preview In 3D</button>':'<button class="btn-ghost" id="qv-inq">Bulk Inquiry</button>'}
      </div>
    </div>
  `,document.getElementById("qv-modal").classList.add("open"),document.getElementById("qv-add").onclick=()=>{he(t.id),document.getElementById("qv-modal").classList.remove("open"),H(!0)};const e=document.getElementById("qv-3d");e&&(e.onclick=()=>{document.getElementById("qv-modal").classList.remove("open"),ve(t,!0)});const a=document.getElementById("qv-inq");a&&(a.onclick=()=>{document.getElementById("qv-modal").classList.remove("open"),Y(t.name)})}function Y(n="CHROMA LUXE Full Collection Pitch"){document.getElementById("inq-product").value=n,document.getElementById("inquiry-form-wrap").style.display="block",document.getElementById("inquiry-success").style.display="none",document.getElementById("inquiry-modal").classList.add("open")}function ge(){document.getElementById("inquiry-modal").classList.remove("open")}window.addEventListener("DOMContentLoaded",()=>{const n=document.getElementById("site-header");window.addEventListener("scroll",()=>{n.classList.toggle("scrolled",window.scrollY>40)},{passive:!0}),Oe({canvas:document.getElementById("hero-seq-canvas"),container:document.getElementById("scroll-stage"),progressFill:document.getElementById("hero-progress-fill"),progressLabel:document.getElementById("hero-progress-label"),loaderBadge:document.getElementById("seq-loader"),chapters:Array.from(document.querySelectorAll(".hero-chapter"))}),P=Re(document.getElementById("three-bottle-canvas"),U,t=>{if(typeof t.autoSpin=="boolean"&&(q=t.autoSpin,document.getElementById("btn-toggle-rotate").classList.toggle("active",q)),t.mode==="spin"&&t.opened===!1){k=!1;const i=document.getElementById("btn-toggle-cap");i.classList.remove("active"),i.textContent="Open Brush"}}),Ue(),ve(U),ue(),$e(),document.querySelectorAll("[data-light]").forEach(t=>{t.addEventListener("click",()=>{document.querySelectorAll("[data-light]").forEach(i=>i.classList.remove("active")),t.classList.add("active"),P.setLighting(t.dataset.light)})}),document.getElementById("btn-toggle-cap").addEventListener("click",t=>{k=!k,F=!1,document.getElementById("btn-toggle-photo").classList.remove("active"),t.currentTarget.classList.toggle("active",k),t.currentTarget.textContent=k?"Close Cap":"Open Brush",k&&(q=!1,document.getElementById("btn-toggle-rotate").classList.remove("active")),P.setOpened(k)}),document.getElementById("btn-toggle-photo").addEventListener("click",t=>{F=!F,k=!1,document.getElementById("btn-toggle-cap").classList.remove("active"),document.getElementById("btn-toggle-cap").textContent="Open Brush",t.currentTarget.classList.toggle("active",F),F&&(q=!1,document.getElementById("btn-toggle-rotate").classList.remove("active")),P.setPhotoMode(F)}),document.getElementById("btn-toggle-rotate").addEventListener("click",t=>{q=!q,q&&(k=!1,F=!1,document.getElementById("btn-toggle-cap").classList.remove("active"),document.getElementById("btn-toggle-cap").textContent="Open Brush",document.getElementById("btn-toggle-photo").classList.remove("active")),t.currentTarget.classList.toggle("active",q),P.setAutoRotate(q)}),document.getElementById("btn-reset-cam").addEventListener("click",()=>{k=!1,F=!1,q=!0,document.getElementById("btn-toggle-cap").classList.remove("active"),document.getElementById("btn-toggle-cap").textContent="Open Brush",document.getElementById("btn-toggle-photo").classList.remove("active"),document.getElementById("btn-toggle-rotate").classList.add("active"),P.resetCamera()}),document.getElementById("btn-panel-add").addEventListener("click",()=>{he(U.id),H(!0)}),document.getElementById("btn-panel-inquiry").addEventListener("click",()=>{Y(`${U.code} — ${U.name}`)}),document.querySelectorAll("#nail-filters .filter-pill").forEach(t=>{t.addEventListener("click",()=>{document.querySelectorAll("#nail-filters .filter-pill").forEach(i=>i.classList.remove("active")),t.classList.add("active"),fe=t.dataset.cat,ue()})}),document.querySelectorAll("#makeup-filters .filter-pill").forEach(t=>{t.addEventListener("click",()=>{document.querySelectorAll("#makeup-filters .filter-pill").forEach(i=>i.classList.remove("active")),t.classList.add("active"),oe=t.dataset.cat,ue()})}),document.addEventListener("click",t=>{const i=t.target.closest('[data-action="add"]');if(i){he(i.dataset.id);return}const e=t.target.closest('[data-action="quickview"]');if(e){_e(e.dataset.id);return}const a=t.target.closest("[data-bag-inc]");if(a){Ce(a.dataset.bagInc,1);return}const s=t.target.closest("[data-bag-dec]");if(s){Ce(s.dataset.bagDec,-1);return}const g=t.target.closest("[data-bag-rm]");g&&(w=w.filter(d=>d.id!==g.dataset.bagRm),ye())}),document.getElementById("btn-open-bag").addEventListener("click",()=>H(!0)),document.getElementById("btn-close-bag").addEventListener("click",()=>H(!1)),document.getElementById("bag-overlay").addEventListener("click",()=>H(!1)),document.getElementById("btn-checkout").addEventListener("click",()=>{if(w.length===0){pe("Add at least one product first.");return}const t=w.map(i=>{const e=re.find(a=>a.id===i.id);return`${e==null?void 0:e.name} ×${i.qty}`}).join(", ");H(!1),Y(`Order Request: ${t}`)}),document.getElementById("btn-close-qv").addEventListener("click",()=>{document.getElementById("qv-modal").classList.remove("open")}),document.getElementById("qv-modal").addEventListener("click",t=>{t.target.id==="qv-modal"&&t.target.classList.remove("open")}),document.getElementById("btn-open-inquiry").addEventListener("click",()=>Y()),document.getElementById("btn-footer-inquiry").addEventListener("click",()=>Y("Wholesale & Salon Partnership")),document.getElementById("btn-close-inquiry").addEventListener("click",ge),document.getElementById("btn-inq-done").addEventListener("click",ge),document.getElementById("inquiry-modal").addEventListener("click",t=>{t.target.id==="inquiry-modal"&&ge()}),document.getElementById("inquiry-form").addEventListener("submit",t=>{t.preventDefault();const i=document.getElementById("inq-product").value;document.getElementById("inq-confirm-prod").textContent=i,document.getElementById("inquiry-form-wrap").style.display="none",document.getElementById("inquiry-success").style.display="block",pe("Inquiry submitted successfully!")})});
