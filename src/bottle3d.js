import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function initBottle3D(canvas, initialShade) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();

  // Studio softbox HDRI environment
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(34, 4 / 3, 0.1, 100);
  camera.position.set(1.9, 2.05, 8.1);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 4.2;
  controls.maxDistance = 11.5;
  controls.target.set(0, 1.56, 0);
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.25;
  controls.maxPolarAngle = Math.PI * 0.54;
  controls.minPolarAngle = Math.PI * 0.18;

  // Lighting rig (Moody Luxury Dark Studio Softboxes)
  const ambient = new THREE.AmbientLight(0xffffff, 0.12);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xfff6e8, 1.85);
  keyLight.position.set(4.2, 6.0, 5.2);
  scene.add(keyLight);

  const stripLeft = new THREE.RectAreaLight(0xffffff, 1.9, 0.9, 4.8);
  stripLeft.position.set(-3.0, 1.8, 2.8);
  stripLeft.lookAt(0, 1.35, 0);
  scene.add(stripLeft);

  const stripRight = new THREE.RectAreaLight(0xffffff, 1.2, 0.6, 4.5);
  stripRight.position.set(3.2, 1.8, 2.2);
  stripRight.lookAt(0, 1.35, 0);
  scene.add(stripRight);

  const rimLeft = new THREE.PointLight(new THREE.Color(initialShade.c3), 12, 10, 1.8);
  rimLeft.position.set(-2.5, 1.5, -2.0);
  scene.add(rimLeft);

  const rimRight = new THREE.PointLight(new THREE.Color(initialShade.c1), 10, 10, 1.8);
  rimRight.position.set(2.5, 1.2, -1.8);
  scene.add(rimRight);

  const topAccent = new THREE.SpotLight(0xffe6b3, 10, 12, Math.PI / 5, 0.75, 1.5);
  topAccent.position.set(0, 5.8, 1.4);
  topAccent.target.position.set(0, 1.4, 0);
  scene.add(topAccent);
  scene.add(topAccent.target);

  // Seamless radial-faded obsidian reflection floor (zero harsh horizon line!)
  const floorAlphaCanvas = document.createElement('canvas');
  floorAlphaCanvas.width = 256;
  floorAlphaCanvas.height = 256;
  const fCtx = floorAlphaCanvas.getContext('2d');
  const fGrad = fCtx.createRadialGradient(128, 128, 10, 128, 128, 126);
  fGrad.addColorStop(0, 'rgba(255,255,255,1)');
  fGrad.addColorStop(0.38, 'rgba(180,180,180,0.6)');
  fGrad.addColorStop(0.75, 'rgba(40,40,40,0.14)');
  fGrad.addColorStop(1, 'rgba(0,0,0,0)');
  fCtx.fillStyle = fGrad;
  fCtx.fillRect(0, 0, 256, 256);
  const floorAlphaTex = new THREE.CanvasTexture(floorAlphaCanvas);

  const floorGeo = new THREE.CircleGeometry(4.2, 64);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x050508,
    metalness: 0.75,
    roughness: 0.25,
    transparent: true,
    alphaMap: floorAlphaTex
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.005;
  scene.add(floor);

  // Soft feathered caustic underglow beneath bottle base
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = 256;
  glowCanvas.height = 256;
  const gCtx = glowCanvas.getContext('2d');
  const gGrad = gCtx.createRadialGradient(128, 128, 18, 128, 128, 124);
  gGrad.addColorStop(0, 'rgba(255,255,255,0.65)');
  gGrad.addColorStop(0.45, 'rgba(255,255,255,0.18)');
  gGrad.addColorStop(1, 'rgba(255,255,255,0)');
  gCtx.fillStyle = gGrad;
  gCtx.fillRect(0, 0, 256, 256);
  const glowTex = new THREE.CanvasTexture(glowCanvas);

  const causticGeo = new THREE.PlaneGeometry(3.2, 3.2);
  const causticMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(initialShade.c3),
    map: glowTex,
    transparent: true,
    opacity: 0.28,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const causticDisc = new THREE.Mesh(causticGeo, causticMat);
  causticDisc.rotation.x = -Math.PI / 2;
  causticDisc.position.y = 0.002;
  scene.add(causticDisc);

  // Subtle floating studio micro-dust particles
  const pCount = 90;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 6.5;
    pPos[i * 3 + 1] = Math.random() * 4.2 + 0.2;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 6.5;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xe7d29a,
    size: 0.025,
    transparent: true,
    opacity: 0.45
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // Dynamic Canvas Label Texture
  const labelCanvas = document.createElement('canvas');
  labelCanvas.width = 512;
  labelCanvas.height = 512;
  const labelCtx = labelCanvas.getContext('2d');
  const labelTex = new THREE.CanvasTexture(labelCanvas);
  labelTex.colorSpace = THREE.SRGBColorSpace;
  labelTex.flipY = false;
  labelTex.anisotropy = 8;

  function drawLabel(shade) {
    const w = labelCanvas.width;
    const h = labelCanvas.height;
    labelCtx.clearRect(0, 0, w, h);

    // Subtle frosted obsidian plate
    labelCtx.fillStyle = 'rgba(8, 8, 12, 0.88)';
    labelCtx.fillRect(0, 0, w, h);

    // Double champagne hairline border
    labelCtx.strokeStyle = '#c6ab69';
    labelCtx.lineWidth = 6;
    labelCtx.strokeRect(20, 20, w - 40, h - 40);
    labelCtx.strokeStyle = 'rgba(231, 210, 154, 0.35)';
    labelCtx.lineWidth = 2;
    labelCtx.strokeRect(34, 34, w - 68, h - 68);

    // Title
    labelCtx.fillStyle = '#fbfbf8';
    labelCtx.font = '600 66px "Cormorant Garamond", Georgia, serif';
    labelCtx.textAlign = 'center';
    labelCtx.fillText('CHROMA', w / 2, 165);
    labelCtx.fillStyle = '#d9bf7a';
    labelCtx.font = '500 44px "Cormorant Garamond", Georgia, serif';
    labelCtx.fillText('LUXE', w / 2, 224);

    // Divider line with color dot
    labelCtx.fillStyle = shade.c3;
    labelCtx.beginPath();
    labelCtx.arc(w / 2, 266, 9, 0, Math.PI * 2);
    labelCtx.fill();

    // Shade code
    labelCtx.fillStyle = '#e7d29a';
    labelCtx.font = '700 42px "Plus Jakarta Sans", sans-serif';
    labelCtx.fillText(shade.code.toUpperCase(), w / 2, 336);

    // Shade name
    labelCtx.fillStyle = '#cbc9d7';
    labelCtx.font = '500 22px "Plus Jakarta Sans", sans-serif';
    const shortName = shade.name.length > 22 ? shade.name.slice(0, 22) : shade.name;
    labelCtx.fillText(shortName.toUpperCase(), w / 2, 384);

    // Volume
    labelCtx.fillStyle = '#8b889c';
    labelCtx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    labelCtx.fillText('15 ML · GEL ENAMEL · PARIS', w / 2, 444);

    labelTex.needsUpdate = true;
  }

  drawLabel(initialShade);

  // References to dynamic GLB meshes
  let bottleRoot = null;
  let liquidMat = null;
  let bristleMat = null;
  let capGroup = null;
  let dropMesh = null;
  let targetColor = new THREE.Color(initialShade.c1);
  let targetRim = new THREE.Color(initialShade.c3);
  let currentColor = new THREE.Color(initialShade.c1);
  let currentRim = new THREE.Color(initialShade.c3);
  let isOpened = false;
  let openProgress = 0;
  let lightingMode = 'obsidian';

  const loader = new GLTFLoader();
  loader.load(
    '/models/chroma_bottle.glb',
    (gltf) => {
      bottleRoot = gltf.scene;
      scene.add(bottleRoot);

      capGroup = new THREE.Group();
      bottleRoot.add(capGroup);

      const moveToCap = [];

      bottleRoot.traverse((child) => {
        if (!child.isMesh) return;
        const n = child.name;
        child.castShadow = true;
        child.receiveShadow = true;

        if (n.includes('CrystalGlassOuter') || n.includes('GlassNeck')) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: n.includes('GlassNeck') ? 0x100c14 : 0xffffff,
            metalness: 0.18,
            roughness: 0.02,
            clearcoat: 1.0,
            clearcoatRoughness: 0.02,
            envMapIntensity: 2.6,
            transparent: true,
            opacity: n.includes('GlassNeck') ? 0.62 : 0.13,
            depthWrite: false,
            reflectivity: 1.0
          });
          child.renderOrder = 3;
        } else if (n.includes('LacquerLiquid')) {
          liquidMat = new THREE.MeshPhysicalMaterial({
            color: currentColor.clone().multiplyScalar(0.36),
            metalness: 0.42,
            roughness: 0.08,
            clearcoat: 1.0,
            clearcoatRoughness: 0.02,
            iridescence: 0.85,
            iridescenceIOR: 1.48,
            envMapIntensity: 1.45,
            emissive: currentRim.clone(),
            emissiveIntensity: 0.02
          });
          child.material = liquidMat;
          child.renderOrder = 1;
        } else if (n.includes('LacquerDrop')) {
          dropMesh = child;
          dropMesh.material = new THREE.MeshPhysicalMaterial({
            color: currentColor.clone().multiplyScalar(0.45),
            metalness: 0.4,
            roughness: 0.05,
            clearcoat: 1.0,
            emissive: currentRim.clone(),
            emissiveIntensity: 0.05
          });
          dropMesh.visible = false;
        } else if (n.includes('GoldCollar') || n.includes('GoldTrimRing') || n.includes('CapGoldMedallion')) {
          child.material = new THREE.MeshStandardMaterial({
            color: 0xd9be7a,
            metalness: 0.98,
            roughness: 0.18,
            envMapIntensity: 1.65
          });
          if (n.includes('CapGoldMedallion') || n.includes('GoldTrimRing')) {
            moveToCap.push(child);
          }
        } else if (n.includes('SculptedCap') || n.includes('BrushWand')) {
          child.material = new THREE.MeshStandardMaterial({
            color: 0x0b0b10,
            metalness: 0.18,
            roughness: 0.28,
            envMapIntensity: 1.2
          });
          moveToCap.push(child);
        } else if (n.includes('BrushBristles')) {
          bristleMat = new THREE.MeshPhysicalMaterial({
            color: currentColor.clone(),
            metalness: 0.16,
            roughness: 0.14,
            clearcoat: 0.9
          });
          child.material = bristleMat;
          moveToCap.push(child);
        } else if (n.includes('BottleLabel')) {
          child.material = new THREE.MeshStandardMaterial({
            map: labelTex,
            transparent: true,
            roughness: 0.3,
            metalness: 0.25,
            side: THREE.DoubleSide
          });
          child.renderOrder = 4;
        }
      });

      // Reparent cap, wand, bristles into animated lift group
      moveToCap.forEach((obj) => capGroup.attach(obj));
    },
    undefined,
    (err) => {
      console.error('GLB Load Error:', err);
    }
  );

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const w = parent.clientWidth || 640;
    const h = parent.clientHeight || 480;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  window.addEventListener('resize', resize);

  const clock = new THREE.Clock();
  let dropY = 0;

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    controls.update();

    // Smooth chameleon color morph
    currentColor.lerp(targetColor, Math.min(1, dt * 3.8));
    currentRim.lerp(targetRim, Math.min(1, dt * 3.8));

    if (liquidMat) {
      liquidMat.color.copy(currentColor).multiplyScalar(0.36);
      liquidMat.emissive.copy(currentRim);
    }
    if (bristleMat) {
      bristleMat.color.copy(currentColor).multiplyScalar(0.45);
    }
    if (dropMesh && dropMesh.material) {
      dropMesh.material.color.copy(currentColor).multiplyScalar(0.45);
      dropMesh.material.emissive.copy(currentRim);
    }
    rimLeft.color.copy(currentRim);
    rimRight.color.copy(currentColor);
    causticMat.color.copy(currentRim);

    // Subtle luxury breathing float on dust particles
    particles.rotation.y = t * 0.04;

    // Cap & brush wand lift animation (fits cleanly inside viewport!)
    const openTarget = isOpened ? 1 : 0;
    openProgress += (openTarget - openProgress) * Math.min(1, dt * 4.5);
    if (capGroup) {
      capGroup.position.y = openProgress * 0.86;
      capGroup.rotation.y = Math.sin(t * 0.9) * 0.04 * openProgress;
    }

    // Animated glistening lacquer droplet falling when open
    if (dropMesh) {
      if (openProgress > 0.6) {
        dropMesh.visible = true;
        dropY = (dropY + dt * 0.85) % 1.0;
        const easeFall = dropY * dropY;
        dropMesh.position.set(0, 1.44 - easeFall * 0.42, 0);
        const stretch = 1 + easeFall * 0.7;
        dropMesh.scale.set(0.85 / Math.sqrt(stretch), stretch, 0.85 / Math.sqrt(stretch));
      } else {
        dropMesh.visible = false;
        dropY = 0;
      }
    }

    renderer.render(scene, camera);
  }
  animate();

  return {
    setShade(shade) {
      targetColor.set(shade.c1);
      targetRim.set(shade.c3);
      drawLabel(shade);
    },
    setOpened(open) {
      isOpened = open;
      if (open) {
        controls.autoRotate = false;
      }
    },
    setAutoRotate(val) {
      controls.autoRotate = val;
    },
    setLighting(mode) {
      lightingMode = mode;
      if (mode === 'obsidian') {
        keyLight.color.setHex(0xfff6e8);
        keyLight.intensity = 1.85;
        rimLeft.intensity = 12;
        rimRight.intensity = 10;
        topAccent.color.setHex(0xffe6b3);
        renderer.toneMappingExposure = 1.15;
      } else if (mode === 'neon') {
        keyLight.color.setHex(0xdcebff);
        keyLight.intensity = 1.45;
        rimLeft.intensity = 28;
        rimRight.intensity = 24;
        topAccent.color.setHex(0x7be0ff);
        renderer.toneMappingExposure = 1.2;
      } else if (mode === 'gold') {
        keyLight.color.setHex(0xffe2a3);
        keyLight.intensity = 2.4;
        rimLeft.intensity = 9;
        rimRight.intensity = 18;
        topAccent.color.setHex(0xffcf73);
        renderer.toneMappingExposure = 1.18;
      }
    },
    resetCamera() {
      camera.position.set(1.9, 2.05, 8.1);
      controls.target.set(0, 1.56, 0);
      controls.update();
    }
  };
}
