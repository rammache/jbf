import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  createFlashTexture,
  createJGeometry,
  createPGeometry,
  createPhoneFrameGeometries,
  createStudioEnvTexture,
} from "./logo3d/jpLogoGeometry";

export interface LogoMotion3DProps {
  /** "intro" runs the full fast-impact sequence and notifies onIntroComplete; "hero" stays interactive indefinitely */
  mode?: "intro" | "hero";
  /** Incrementing this key replays the dynamic impact animation from t = 0 */
  replayTrigger?: number;
  /** Called once the fast intro sequence finishes (around 2.65s) */
  onIntroComplete?: () => void;
  /** Optional click handler on the 3D stage */
  onClick?: () => void;
  className?: string;
}

const IMPACT_TIME = 0.70;
const INTRO_DURATION = 2.65;

const easeOutExpo = (x: number): number =>
  x >= 1 ? 1 : 1 - Math.pow(2, -10 * Math.max(0, x));

const easeOutBack = (x: number): number => {
  const t = THREE.MathUtils.clamp(x, 0, 1);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

const easeInCubic = (x: number): number => {
  const t = THREE.MathUtils.clamp(x, 0, 1);
  return t * t * t;
};

export const LogoMotion3D: React.FC<LogoMotion3DProps> = ({
  mode = "hero",
  replayTrigger = 0,
  onIntroComplete,
  onClick,
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const onCompleteRef = useRef(onIntroComplete);
  onCompleteRef.current = onIntroComplete;

  // Shared mutable animation clock/trigger refs so replayTrigger restarts cleanly without recreating WebGL context
  const timelineRef = useRef({
    elapsed: 0,
    completedNotified: false,
    impactTriggered: false,
  });

  useEffect(() => {
    timelineRef.current.elapsed = 0;
    timelineRef.current.completedNotified = false;
    timelineRef.current.impactTriggered = false;
  }, [replayTrigger]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTexture = createStudioEnvTexture(renderer);
    scene.environment = envTexture;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0, 0, 6.8);

    // Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight("#b9d8ff", 0.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight("#ffffff", 2.6);
    keyLight.position.set(4, 6, 7);
    scene.add(keyLight);

    const rimCyan = new THREE.PointLight("#38bdf8", 16, 18, 1.5);
    rimCyan.position.set(-4.2, 3.2, 3.5);
    scene.add(rimCyan);

    const rimBlue = new THREE.PointLight("#0077fe", 18, 18, 1.5);
    rimBlue.position.set(4.5, -2.5, 3.5);
    scene.add(rimBlue);

    // Dynamic impact studio flash light
    const impactFlashLight = new THREE.PointLight("#e0f2fe", 0, 22, 1.4);
    impactFlashLight.position.set(0, 0.2, 3.2);
    scene.add(impactFlashLight);

    // Sweeping specular light for metallic edge gleam
    const sweepLight = new THREE.PointLight("#ffffff", 0, 14, 1.4);
    sweepLight.position.set(-5, 3, 4);
    scene.add(sweepLight);

    // Root Logo Group (for parallax & whole-emblem motion)
    const logoGroup = new THREE.Group();
    scene.add(logoGroup);

    // 1. Dark Brushed Obsidian Medallion Disc
    const discGeo = new THREE.CylinderGeometry(1.98, 1.98, 0.14, 96);
    discGeo.rotateX(Math.PI / 2);
    const discMat = new THREE.MeshStandardMaterial({
      color: "#060911",
      metalness: 0.88,
      roughness: 0.34,
      envMapIntensity: 1.1,
    });
    const discMesh = new THREE.Mesh(discGeo, discMat);
    discMesh.position.z = -0.1;
    logoGroup.add(discMesh);

    // Subtle concentric metallic grooves on disc face
    const grooveGeo1 = new THREE.RingGeometry(1.58, 1.605, 96);
    const grooveGeo2 = new THREE.RingGeometry(1.78, 1.805, 96);
    const grooveMat = new THREE.MeshStandardMaterial({
      color: "#1e293b",
      metalness: 0.95,
      roughness: 0.22,
      side: THREE.DoubleSide,
    });
    const groove1 = new THREE.Mesh(grooveGeo1, grooveMat);
    groove1.position.z = -0.025;
    const groove2 = new THREE.Mesh(grooveGeo2, grooveMat);
    groove2.position.z = -0.025;
    logoGroup.add(groove1, groove2);

    // 2. Outer Electric Blue-Cyan Neon Ring + Glint Shader
    const ringGeo = new THREE.TorusGeometry(2.03, 0.082, 32, 128);
    const ringMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uCharge: { value: 1 },
        uFlash: { value: 0 },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying vec2 vUv;
        varying vec3 vLocalPos;
        void main() {
          vUv = uv;
          vLocalPos = position;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uCharge;
        uniform float uFlash;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;

        void main() {
          vec3 N = normalize(vNormal);
          vec3 V = normalize(vViewPos);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.2);

          float angle = atan(vLocalPos.y, vLocalPos.x);
          // Gradient around ring: electric blue -> bright cyan
          float grad = 0.5 + 0.5 * sin(angle - 0.9);
          vec3 deepBlue = vec3(0.0, 0.42, 1.0);
          vec3 cyan = vec3(0.18, 0.78, 1.0);
          vec3 baseCol = mix(deepBlue, cyan, grad);

          // Twin signature specular glints rotating subtly
          float g1 = pow(max(0.0, cos(angle - (1.05 + sin(uTime * 0.7) * 0.2))), 18.0);
          float g2 = pow(max(0.0, cos(angle - (3.95 + sin(uTime * 0.7) * 0.2))), 14.0);
          float sweep = pow(max(0.0, cos(angle - uTime * 2.8)), 10.0) * 0.45;

          vec3 col = baseCol * (0.85 + fresnel * 1.15);
          col += vec3(0.7, 0.95, 1.0) * (g1 * 1.8 + g2 * 1.1 + sweep);
          col += vec3(0.85, 0.97, 1.0) * uFlash * 1.5;

          // Charge sweep mask during first 0.7s
          float normAngle = mod(angle + 3.14159265, 6.2831853) / 6.2831853;
          float chargeAlpha = step(normAngle, uCharge);
          float finalAlpha = mix(0.2, 1.0, chargeAlpha);

          gl_FragColor = vec4(col * finalAlpha, 1.0);
        }
      `,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.z = 0.02;
    logoGroup.add(ringMesh);

    // Outer volumetric ring halo (additive glow behind ring)
    const ringHaloGeo = new THREE.RingGeometry(1.88, 2.38, 96);
    const ringHaloMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 0.75 },
      },
      vertexShader: `
        varying vec2 vPos;
        void main() {
          vPos = position.xy;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uIntensity;
        varying vec2 vPos;
        void main() {
          float r = length(vPos);
          float dist = abs(r - 2.03);
          float glow = exp(-dist * 9.5);
          float pulse = 0.85 + 0.15 * sin(uTime * 3.0);
          vec3 col = mix(vec3(0.0, 0.46, 1.0), vec3(0.22, 0.82, 1.0), glow);
          gl_FragColor = vec4(col * glow * uIntensity * pulse, glow * uIntensity * 0.8);
        }
      `,
    });
    const ringHalo = new THREE.Mesh(ringHaloGeo, ringHaloMat);
    ringHalo.position.z = -0.01;
    logoGroup.add(ringHalo);

    // 3. Smartphone Outline Frame
    const phoneGeos = createPhoneFrameGeometries();
    const whiteMetalMat = new THREE.MeshPhysicalMaterial({
      color: "#f8fafc",
      metalness: 0.72,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      emissive: "#0f172a",
      emissiveIntensity: 0.15,
      envMapIntensity: 1.4,
    });

    const phoneTopGroup = new THREE.Group();
    phoneTopGroup.add(
      new THREE.Mesh(phoneGeos.topArch, whiteMetalMat),
      new THREE.Mesh(phoneGeos.speakerPill, whiteMetalMat)
    );
    phoneTopGroup.position.z = 0.07;

    const phoneBottomGroup = new THREE.Group();
    phoneBottomGroup.add(
      new THREE.Mesh(phoneGeos.bottomArch, whiteMetalMat),
      new THREE.Mesh(phoneGeos.homePill, whiteMetalMat)
    );
    phoneBottomGroup.position.z = 0.07;

    logoGroup.add(phoneTopGroup, phoneBottomGroup);

    // 4. Extruded 3D "J" (Silver-White Brushed Metal)
    const jGeo = createJGeometry();
    const jMat = new THREE.MeshPhysicalMaterial({
      color: "#f1f5f9",
      metalness: 0.82,
      roughness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      emissive: "#1e293b",
      emissiveIntensity: 0.22,
      envMapIntensity: 1.55,
    });
    const jMesh = new THREE.Mesh(jGeo, jMat);
    jMesh.position.z = 0.18;
    logoGroup.add(jMesh);

    // 5. Extruded 3D "P" (Electric Blue -> Cyan Gradient Metallic)
    const pGeo = createPGeometry();
    const pMat = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      metalness: 0.65,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      emissive: "#0055ff",
      emissiveIntensity: 0.3,
      envMapIntensity: 1.6,
    });
    const pMesh = new THREE.Mesh(pGeo, pMat);
    pMesh.position.z = 0.18;
    logoGroup.add(pMesh);

    // 6. Impact Shockwave Shader Plane
    const shockGeo = new THREE.PlaneGeometry(14, 14);
    const shockMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uProgress: { value: 0 },
        uOpacity: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv * 2.0 - 1.0;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uProgress;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float dist = length(vUv);
          float radius = mix(0.05, 1.05, uProgress);
          float width = mix(0.09, 0.025, uProgress);
          float ring = exp(-pow((dist - radius) / width, 2.0));

          float radius2 = mix(0.02, 0.85, max(0.0, uProgress - 0.12));
          float ring2 = exp(-pow((dist - radius2) / 0.035, 2.0)) * 0.55;

          vec3 col = mix(vec3(0.0, 0.48, 1.0), vec3(0.55, 0.94, 1.0), ring);
          float alpha = (ring + ring2) * uOpacity;
          gl_FragColor = vec4(col * alpha * 1.7, alpha);
        }
      `,
    });
    const shockMesh = new THREE.Mesh(shockGeo, shockMat);
    shockMesh.position.z = 0.35;
    scene.add(shockMesh);

    // 7. Studio Optical Flash Sprite
    const flashTexture = createFlashTexture();
    const flashMat = new THREE.SpriteMaterial({
      map: flashTexture,
      color: "#ffffff",
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const flashSprite = new THREE.Sprite(flashMat);
    flashSprite.position.set(0, 0, 0.55);
    flashSprite.scale.set(0.1, 0.1, 1);
    scene.add(flashSprite);

    // 8. High-Velocity Energy Particles (Implosion -> Impact Burst -> Ambient Orbit)
    const PARTICLE_COUNT = 160;
    const pPositions = new Float32Array(PARTICLE_COUNT * 3);
    const pDirections = new Float32Array(PARTICLE_COUNT * 3);
    const pSeeds = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.85;
      const dx = Math.cos(theta) * Math.cos(phi);
      const dy = Math.sin(theta) * Math.cos(phi);
      const dz = Math.sin(phi) * 0.65;

      pDirections[i * 3] = dx;
      pDirections[i * 3 + 1] = dy;
      pDirections[i * 3 + 2] = dz;
      pSeeds[i] = 0.4 + Math.random() * 0.9;

      pPositions[i * 3] = dx * 3.5;
      pPositions[i * 3 + 1] = dy * 3.5;
      pPositions[i * 3 + 2] = dz * 2.0;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    particlesGeo.setAttribute("aSeed", new THREE.BufferAttribute(pSeeds, 1));

    const particlesMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: dpr },
        uOpacity: { value: 1 },
      },
      vertexShader: `
        attribute float aSeed;
        uniform float uPixelRatio;
        varying float vSeed;
        void main() {
          vSeed = aSeed;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = (20.0 * aSeed * uPixelRatio) / max(-mvPos.z, 1.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform float uOpacity;
        varying float vSeed;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float glow = pow(1.0 - d * 2.0, 2.0);
          vec3 col = mix(vec3(0.0, 0.48, 1.0), vec3(0.65, 0.95, 1.0), vSeed);
          gl_FragColor = vec4(col * glow * 1.4, glow * uOpacity);
        }
      `,
    });
    const particleSystem = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleSystem);

    // Mouse Parallax State
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.targetY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);

    // ResizeObserver for crisp responsive sizing
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        // Pull camera back slightly on portrait containers so emblem never clips
        camera.position.z = w / h < 1 ? 8.2 : 6.7;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // Animation Loop
    let animId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const state = timelineRef.current;
      state.elapsed += dt;
      const t = prefersReducedMotion ? Math.max(state.elapsed, INTRO_DURATION) : state.elapsed;

      // Smooth pointer parallax
      pointer.x += (pointer.targetX - pointer.x) * Math.min(1, dt * 6);
      pointer.y += (pointer.targetY - pointer.y) * Math.min(1, dt * 6);

      // --- PHASE 1: ENERGY CHARGE & MEDALLION ENTRY (0.00s -> 0.70s) ---
      const chargeT = THREE.MathUtils.clamp(t / IMPACT_TIME, 0, 1);
      ringMat.uniforms.uTime.value = t;
      ringMat.uniforms.uCharge.value = easeOutExpo(chargeT * 1.12);
      ringHaloMat.uniforms.uTime.value = t;

      if (t < IMPACT_TIME) {
        const discProgress = easeOutExpo(t / 0.55);
        discMesh.scale.setScalar(THREE.MathUtils.lerp(0.25, 1, discProgress));
        discMesh.position.z = THREE.MathUtils.lerp(-4.5, -0.1, discProgress);
        ringMesh.scale.setScalar(THREE.MathUtils.lerp(1.65, 1, discProgress));
        ringHalo.scale.setScalar(THREE.MathUtils.lerp(1.65, 1, discProgress));

        // Phone frame parts slam inward vertically
        const frameIn = easeInCubic(THREE.MathUtils.clamp((t - 0.15) / 0.55, 0, 1));
        phoneTopGroup.position.set(0, THREE.MathUtils.lerp(2.4, 0, frameIn), THREE.MathUtils.lerp(2.2, 0.07, frameIn));
        phoneBottomGroup.position.set(0, THREE.MathUtils.lerp(-2.4, 0, frameIn), THREE.MathUtils.lerp(2.2, 0.07, frameIn));
        phoneTopGroup.scale.setScalar(THREE.MathUtils.lerp(1.3, 1, frameIn));
        phoneBottomGroup.scale.setScalar(THREE.MathUtils.lerp(1.3, 1, frameIn));

        // J & P fly in from opposing 3D vectors and snap together at IMPACT_TIME
        const letterIn = easeInCubic(THREE.MathUtils.clamp((t - 0.18) / 0.52, 0, 1));
        jMesh.position.set(
          THREE.MathUtils.lerp(-2.8, 0, letterIn),
          THREE.MathUtils.lerp(0.5, 0, letterIn),
          THREE.MathUtils.lerp(3.8, 0.18, letterIn)
        );
        jMesh.rotation.set(
          THREE.MathUtils.lerp(-0.45, 0, letterIn),
          THREE.MathUtils.lerp(-0.9, 0, letterIn),
          THREE.MathUtils.lerp(-0.25, 0, letterIn)
        );

        pMesh.position.set(
          THREE.MathUtils.lerp(2.8, 0, letterIn),
          THREE.MathUtils.lerp(-0.5, 0, letterIn),
          THREE.MathUtils.lerp(3.8, 0.18, letterIn)
        );
        pMesh.rotation.set(
          THREE.MathUtils.lerp(0.45, 0, letterIn),
          THREE.MathUtils.lerp(0.9, 0, letterIn),
          THREE.MathUtils.lerp(0.25, 0, letterIn)
        );

        // Implode particles toward center before impact
        const posAttr = particlesGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const seed = pSeeds[i];
          const r = THREE.MathUtils.lerp(4.4 * seed, 0.15, chargeT * chargeT);
          posAttr.setXYZ(
            i,
            pDirections[i * 3] * r,
            pDirections[i * 3 + 1] * r,
            pDirections[i * 3 + 2] * r
          );
        }
        posAttr.needsUpdate = true;
        particlesMat.uniforms.uOpacity.value = 0.85;

        // Pre-impact camera push
        logoGroup.rotation.set(0.08 * (1 - chargeT), -0.28 * (1 - chargeT), 0);
        camera.fov = THREE.MathUtils.lerp(45, 37, chargeT);
        camera.updateProjectionMatrix();
      } else {
        // --- PHASE 2: IMPACT, SHOCKWAVE, STUDIO FLASH & SETTLE ---
        const afterImpact = t - IMPACT_TIME;

        // Lock geometry cleanly with crisp micro-rebound
        const settle = easeOutBack(THREE.MathUtils.clamp(afterImpact / 0.35, 0, 1));
        discMesh.scale.setScalar(1);
        discMesh.position.z = -0.1;
        ringMesh.scale.setScalar(1 + Math.exp(-afterImpact * 10) * 0.05);
        ringHalo.scale.setScalar(1 + Math.exp(-afterImpact * 8) * 0.12);

        phoneTopGroup.position.set(0, 0, 0.07);
        phoneBottomGroup.position.set(0, 0, 0.07);
        phoneTopGroup.scale.setScalar(1);
        phoneBottomGroup.scale.setScalar(1);

        const popScale = 1 + Math.exp(-afterImpact * 12) * 0.075 * (1 - settle * 0.5);
        jMesh.position.set(0, 0, 0.18);
        jMesh.rotation.set(0, 0, 0);
        jMesh.scale.setScalar(popScale);

        pMesh.position.set(0, 0, 0.18);
        pMesh.rotation.set(0, 0, 0);
        pMesh.scale.setScalar(popScale);

        // Shockwave expansion (0 -> 0.72s after impact)
        const shockP = THREE.MathUtils.clamp(afterImpact / 0.72, 0, 1);
        shockMat.uniforms.uProgress.value = easeOutExpo(shockP);
        shockMat.uniforms.uOpacity.value = shockP < 1 ? Math.pow(1 - shockP, 1.5) : 0;

        // Studio optical flash + intense white/cyan light burst
        const flashDecay = prefersReducedMotion ? 0 : Math.exp(-afterImpact * 9.5);
        flashMat.opacity = flashDecay * 0.95;
        const flashScale = 2.5 + easeOutExpo(Math.min(afterImpact / 0.35, 1)) * 7.5;
        flashSprite.scale.set(flashScale * 1.45, flashScale * 0.85, 1);
        impactFlashLight.intensity = flashDecay * 36;
        ringMat.uniforms.uFlash.value = flashDecay;
        ringHaloMat.uniforms.uIntensity.value = 0.78 + flashDecay * 1.4;

        // Specular studio sweep light across metallic bevels (0.12s -> 0.85s after impact, and every ~5s in hero idle)
        const periodicCycle = mode === "hero" ? (afterImpact % 5.5) : afterImpact;
        const sweepP = THREE.MathUtils.clamp((periodicCycle - 0.12) / 0.75, 0, 1);
        if (sweepP > 0 && sweepP < 1) {
          sweepLight.position.set(THREE.MathUtils.lerp(-5.5, 5.5, sweepP), 2.8, 3.8);
          sweepLight.intensity = Math.sin(sweepP * Math.PI) * 18;
        } else {
          sweepLight.intensity = 0;
        }

        // Particles: radial burst outward then transition to subtle ambient float in hero mode
        const posAttr = particlesGeo.attributes.position as THREE.BufferAttribute;
        if (afterImpact < 1.35) {
          const burstP = easeOutExpo(afterImpact / 1.35);
          for (let i = 0; i < PARTICLE_COUNT; i++) {
            const seed = pSeeds[i];
            const r = 0.2 + burstP * (3.2 + seed * 3.0);
            posAttr.setXYZ(
              i,
              pDirections[i * 3] * r,
              pDirections[i * 3 + 1] * r,
              pDirections[i * 3 + 2] * r
            );
          }
          particlesMat.uniforms.uOpacity.value = Math.max(0.22, 1 - burstP * 0.78);
        } else {
          // Gentle ambient hero particles floating around emblem
          const idleT = afterImpact - 1.35;
          for (let i = 0; i < PARTICLE_COUNT; i++) {
            const seed = pSeeds[i];
            const r = 2.35 + seed * 1.45 + Math.sin(idleT * 0.8 + i) * 0.16;
            const rot = idleT * 0.12 * (seed > 0.8 ? 1 : -0.6);
            const dx = pDirections[i * 3];
            const dy = pDirections[i * 3 + 1];
            const rx = dx * Math.cos(rot) - dy * Math.sin(rot);
            const ry = dx * Math.sin(rot) + dy * Math.cos(rot);
            posAttr.setXYZ(i, rx * r, ry * r, pDirections[i * 3 + 2] * 1.4);
          }
          particlesMat.uniforms.uOpacity.value = mode === "hero" ? 0.35 : Math.max(0, 0.22 - idleT * 0.35);
        }
        posAttr.needsUpdate = true;

        // Damped camera impact shake + FOV recovery
        const shake = !prefersReducedMotion && afterImpact < 0.45
          ? Math.exp(-afterImpact * 14) * 0.14
          : 0;
        const baseZ = camera.aspect < 1 ? 8.2 : 6.7;
        camera.position.set(
          Math.sin(afterImpact * 62) * shake,
          Math.cos(afterImpact * 54) * shake * 0.8,
          baseZ
        );
        camera.fov = THREE.MathUtils.lerp(37, 40, easeOutExpo(Math.min(afterImpact / 0.45, 1)));
        camera.updateProjectionMatrix();

        // Heroic interactive tilt + subtle breathing
        const floatY = Math.sin(t * 1.6) * 0.045;
        const idleRotY = Math.sin(t * 0.85) * 0.09;
        const idleRotX = Math.cos(t * 0.7) * 0.05;
        logoGroup.position.y = floatY;
        logoGroup.rotation.y = idleRotY + pointer.x * 0.28;
        logoGroup.rotation.x = idleRotX - pointer.y * 0.22;
      }

      if (mode === "intro" && !state.completedNotified && t >= INTRO_DURATION) {
        state.completedNotified = true;
        onCompleteRef.current?.();
      }

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);

      // Dispose all GPU resources
      discGeo.dispose();
      discMat.dispose();
      grooveGeo1.dispose();
      grooveGeo2.dispose();
      grooveMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ringHaloGeo.dispose();
      ringHaloMat.dispose();
      phoneGeos.topArch.dispose();
      phoneGeos.bottomArch.dispose();
      phoneGeos.speakerPill.dispose();
      phoneGeos.homePill.dispose();
      whiteMetalMat.dispose();
      jGeo.dispose();
      jMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      shockGeo.dispose();
      shockMat.dispose();
      flashTexture.dispose();
      flashMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      envTexture.dispose();
      renderer.dispose();
    };
  }, [mode]);

  if (webglFailed) {
    return (
      <div
        onClick={onClick}
        className={`relative flex items-center justify-center bg-[#060911] ${className}`}
      >
        <img
          src="/logo.png"
          alt="Jabour Phone 3D Logo"
          className="w-48 h-48 rounded-full object-cover shadow-[0_0_45px_rgba(0,119,254,0.65)] animate-pulse"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      className={`relative w-full h-full select-none cursor-pointer ${className}`}
      aria-label="Animation 3D du logo Jabour Phone"
    />
  );
};
