import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { SculptureParameters } from '../../config/site';
import { useTheme } from '../../theme/ThemeContext';
import { SculptureFallback } from './SculptureFallback';
import { sculptureFragmentShader, sculptureVertexShader } from './shaders';

interface SculptureSceneProps {
  parameters: SculptureParameters;
  scrollProgress: number; // 0 (Hero) -> 1 (Work) -> 2 (Experiments) -> 3 (About) -> 4 (Contact)
  className?: string;
  isInteractiveMode?: boolean; // When in experiments section
}

const lightVeilPalette = {
  veil1: { colorBase: '#1D2024', colorEdge: '#69727E', colorDepth: '#0C0D0F' },
  veil2: { colorBase: '#25292F', colorEdge: '#7B8491', colorDepth: '#101215' },
  veil3: { colorBase: '#17191C', colorEdge: '#545D69', colorDepth: '#08090A' },
};

const darkVeilPalette = {
  veil1: { colorBase: '#BAC1CB', colorEdge: '#FFFFFF', colorDepth: '#4B5361' },
  veil2: { colorBase: '#9CA6B5', colorEdge: '#E6EBF2', depth: '#3A424F', colorDepth: '#3A424F' },
  veil3: { colorBase: '#CBD2DC', colorEdge: '#FFFFFF', depth: '#5B6575', colorDepth: '#5B6575' },
};

type VeilUniforms = {
  uTime: { value: number };
  uWaveIntensity: { value: number };
  uDeformAmplitude: { value: number };
  uLightIntensity: { value: number };
  uSpeed: { value: number };
  uMorphProgress: { value: number };
  uPointer: { value: THREE.Vector2 };
  uPointerProximity: { value: number };
  uDensityScale: { value: number };
  uColorBase: { value: THREE.Color };
  uColorEdge: { value: THREE.Color };
  uColorDepth: { value: THREE.Color };
  uOpacity: { value: number };
  uScreenResolution: { value: THREE.Vector2 };
  uPixelRatio: { value: number };
  uMaskRects: { value: THREE.Vector4[] };
  uMaskCount: { value: number };
};

export const SculptureScene: React.FC<SculptureSceneProps> = ({
  parameters,
  scrollProgress,
  className = '',
  isInteractiveMode = false,
}) => {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const [isContextLost, setIsContextLost] = useState<boolean>(false);
  const [isSceneReady, setIsSceneReady] = useState<boolean>(false);

  // References for mutable animation variables to avoid recreation
  const paramsRef = useRef(parameters);
  const scrollRef = useRef(scrollProgress);
  const interactiveRef = useRef(isInteractiveMode);
  const themeRef = useRef(theme);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const uniformsRef = useRef<{
    u1: VeilUniforms;
    u2: VeilUniforms;
    u3: VeilUniforms;
  } | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    if (rendererRef.current && uniformsRef.current) {
      const isDark = theme === 'dark';
      rendererRef.current.setClearColor(isDark ? 0x0a0b0e : 0xffffff, 0);

      const palette = isDark ? darkVeilPalette : lightVeilPalette;
      const { u1, u2, u3 } = uniformsRef.current;

      u1.uColorBase.value.set(palette.veil1.colorBase);
      u1.uColorEdge.value.set(palette.veil1.colorEdge);
      u1.uColorDepth.value.set(palette.veil1.colorDepth);

      u2.uColorBase.value.set(palette.veil2.colorBase);
      u2.uColorEdge.value.set(palette.veil2.colorEdge);
      u2.uColorDepth.value.set(palette.veil2.colorDepth);

      u3.uColorBase.value.set(palette.veil3.colorBase);
      u3.uColorEdge.value.set(palette.veil3.colorEdge);
      u3.uColorDepth.value.set(palette.veil3.colorDepth);
    }
  }, [theme]);

  useEffect(() => {
    paramsRef.current = parameters;
  }, [parameters]);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    interactiveRef.current = isInteractiveMode;
  }, [isInteractiveMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL availability
    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas');
        return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
      } catch {
        return false;
      }
    };

    if (!checkWebGL()) {
      setHasWebGL(false);
      return;
    }

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    
    // Camera: Crisp focal length for elegant architectural framing
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.2);

    // Renderer
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      const initialIsDark = themeRef.current === 'dark';
      renderer.setClearColor(initialIsDark ? 0x0a0b0e : 0xffffff, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      
      // Explicitly reset canvas styling to prevent border flashes or baseline layout shifts
      renderer.domElement.style.outline = 'none';
      renderer.domElement.style.border = 'none';
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.backgroundColor = 'transparent';
      
      container.appendChild(renderer.domElement);
      rendererRef.current = renderer;
    } catch {
      setHasWebGL(false);
      return;
    }

    const initialPalette = themeRef.current === 'dark' ? darkVeilPalette : lightVeilPalette;

    // --- Shader Uniforms Generator ---
    const createVeilUniforms = (options: {
      colorBase: string;
      colorEdge: string;
      colorDepth: string;
      opacity: number;
      densityScale: number;
    }): VeilUniforms => ({
      uTime: { value: 0 },
      uWaveIntensity: { value: paramsRef.current.waveIntensity },
      uDeformAmplitude: { value: paramsRef.current.deformationAmplitude },
      uLightIntensity: { value: paramsRef.current.lightIntensity },
      uSpeed: { value: paramsRef.current.animationSpeed },
      uMorphProgress: { value: scrollRef.current },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPointerProximity: { value: 0 },
      uDensityScale: { value: options.densityScale },
      uColorBase: { value: new THREE.Color(options.colorBase) },
      uColorEdge: { value: new THREE.Color(options.colorEdge) },
      uColorDepth: { value: new THREE.Color(options.colorDepth) },
      uOpacity: { value: options.opacity },
      uScreenResolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uMaskRects: { value: Array.from({ length: 12 }, () => new THREE.Vector4(0, 0, 0, 0)) },
      uMaskCount: { value: 0 },
    });

    // Uniform sets for 3 interwoven veil streams
    const uniforms1 = createVeilUniforms({
      colorBase: initialPalette.veil1.colorBase,
      colorEdge: initialPalette.veil1.colorEdge,
      colorDepth: initialPalette.veil1.colorDepth,
      opacity: 0.94,
      densityScale: 1.0,
    });

    const uniforms2 = createVeilUniforms({
      colorBase: initialPalette.veil2.colorBase,
      colorEdge: initialPalette.veil2.colorEdge,
      colorDepth: initialPalette.veil2.colorDepth,
      opacity: 0.88,
      densityScale: 1.18,
    });

    const uniforms3 = createVeilUniforms({
      colorBase: initialPalette.veil3.colorBase,
      colorEdge: initialPalette.veil3.colorEdge,
      colorDepth: initialPalette.veil3.colorDepth,
      opacity: 0.82,
      densityScale: 0.88,
    });

    uniformsRef.current = { u1: uniforms1, u2: uniforms2, u3: uniforms3 };

    // Create Shader Materials
    const material1 = new THREE.ShaderMaterial({
      vertexShader: sculptureVertexShader,
      fragmentShader: sculptureFragmentShader,
      uniforms: uniforms1,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const material2 = new THREE.ShaderMaterial({
      vertexShader: sculptureVertexShader,
      fragmentShader: sculptureFragmentShader,
      uniforms: uniforms2,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const material3 = new THREE.ShaderMaterial({
      vertexShader: sculptureVertexShader,
      fragmentShader: sculptureFragmentShader,
      uniforms: uniforms3,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    // --- Parametric Curved Mesh Generation ---
    // Helper to generate a contoured 3D flowing veil with transverse drape
    const generateVeilMesh = (
      widthSegments: number,
      heightSegments: number,
      spineFunc: (v: number) => { x: number; y: number; z: number; width: number; twist: number; arch: number },
      mat: THREE.ShaderMaterial
    ) => {
      const geometry = new THREE.PlaneGeometry(1, 1, widthSegments, heightSegments);
      const pos = geometry.attributes.position;

      for (let i = 0; i < pos.count; i++) {
        const u = pos.getX(i) + 0.5; // [0, 1] across width
        const v = pos.getY(i) + 0.5; // [0, 1] along length

        const spine = spineFunc(v);

        const lateral = (u - 0.5) * spine.width;
        const normX = Math.cos(spine.twist);
        const normZ = Math.sin(spine.twist);

        // Transverse arch: introduces subtle natural cylindrical cupping so it holds 3D volume
        const archProfile = Math.sin(u * Math.PI) * spine.arch;

        pos.setXYZ(
          i,
          spine.x + lateral * normX - archProfile * normZ * 0.45,
          spine.y + archProfile * 0.22,
          spine.z + lateral * normZ + archProfile * normX * 0.45
        );
      }
      geometry.computeVertexNormals();
      return new THREE.Mesh(geometry, mat);
    };

    // 1. Primary Flowing Veil (Graceful sweeping billow)
    const veil1Mesh = generateVeilMesh(140, 220, (v) => {
      const y = THREE.MathUtils.lerp(-1.2, 4.0, v);
      const x = Math.sin(v * Math.PI * 1.1) * 1.65 + (v - 0.4) * 0.6;
      const z = Math.cos(v * Math.PI * 1.25) * 1.05 - 0.1;
      const width = 2.45 * (0.28 + 0.72 * Math.sin(v * Math.PI * 0.94));
      const twist = v * Math.PI * 1.45 + 0.3;
      const arch = Math.sin(v * Math.PI) * 0.38;
      return { x, y, z, width, twist, arch };
    }, material1);

    // 2. Counter-Flowing Veil (Crossing loop through the negative space)
    const veil2Mesh = generateVeilMesh(120, 200, (v) => {
      const y = THREE.MathUtils.lerp(-4.0, 1.2, v);
      const x = Math.cos(v * Math.PI * 1.15) * 1.55 + (0.45 - v) * 0.95;
      const z = Math.sin(v * Math.PI * 1.3) * 1.15 + 0.15;
      const width = 2.55 * (0.25 + 0.75 * Math.sin(v * Math.PI * 0.92));
      const twist = -v * Math.PI * 1.55 + 0.6;
      const arch = Math.sin(v * Math.PI) * 0.34;
      return { x, y, z, width, twist, arch };
    }, material2);

    // 3. Inner Whispering Ribbon (Intimate winding spine adding deep velvety depth)
    const veil3Mesh = generateVeilMesh(90, 160, (v) => {
      const y = THREE.MathUtils.lerp(-2.2, 2.8, v);
      const x = Math.sin(v * Math.PI * 1.8 + 0.8) * 1.1 + 0.2;
      const z = Math.cos(v * Math.PI * 1.6 - 0.4) * 0.85 + 0.1;
      const width = 1.6 * (0.35 + 0.65 * Math.sin(v * Math.PI * 0.96));
      const twist = v * Math.PI * 2.2 - 0.4;
      const arch = Math.sin(v * Math.PI) * 0.28;
      return { x, y, z, width, twist, arch };
    }, material3);

    // Sculpture Ensemble Group
    const sculptureGroup = new THREE.Group();
    sculptureGroup.add(veil1Mesh);
    sculptureGroup.add(veil2Mesh);
    sculptureGroup.add(veil3Mesh);
    scene.add(sculptureGroup);

    // Pointer Tracking with Processing Gap
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0, smoothProximity: 0 };
    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      let clientX = 0;
      let clientY = 0;
      if ('touches' in e && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else if ('clientX' in e) {
        clientX = e.clientX;
        clientY = e.clientY;
      }
      mouse.targetX = (clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });

    // Handle Context Loss & Recovery
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setIsContextLost(true);
    };
    const handleContextRestored = () => {
      setIsContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored, false);

    // Responsive Resize Handler
    const handleResize = () => {
      if (!container || !renderer) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(dpr);
      masksDirty = true;
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Section Target Transformations: [Hero (0), Work (1), Experiments (2), About (3), Contact (4)]
    const getSpatialTarget = (progress: number, isMobile: boolean) => {
      const p = Math.max(0, Math.min(4, progress));
      
      if (isMobile) {
        if (p < 0.8) {
          return { posX: 0.0, posY: 0.5, posZ: -0.8, rotX: 0.2, rotY: 0.4, scale: 0.75 };
        } else if (p < 1.8) {
          return { posX: 0.0, posY: 0.3, posZ: -1.0, rotX: 0.3, rotY: 1.1, scale: 0.65 };
        } else if (p < 2.8) {
          return { posX: 0.0, posY: 0.1, posZ: -0.2, rotX: 0.1, rotY: 0.0, scale: 0.95 };
        } else if (p < 3.8) {
          return { posX: 0.0, posY: 0.4, posZ: -0.9, rotX: 0.2, rotY: 1.6, scale: 0.65 };
        } else {
          return { posX: 0.0, posY: -0.3, posZ: -0.6, rotX: 0.1, rotY: 2.3, scale: 0.6 };
        }
      }

      // Desktop layout:
      // Hero (0): Expansive on the right side
      if (p <= 0.5) {
        const factor = p / 0.5;
        return {
          posX: THREE.MathUtils.lerp(1.9, 2.1, factor),
          posY: THREE.MathUtils.lerp(0.05, -0.1, factor),
          posZ: THREE.MathUtils.lerp(0.2, 0.0, factor),
          rotX: THREE.MathUtils.lerp(0.25, 0.35, factor),
          rotY: THREE.MathUtils.lerp(0.3, 0.7, factor),
          scale: THREE.MathUtils.lerp(1.08, 0.95, factor),
        };
      }
      // Selected Work (1.0): Structured fold framing the left bento
      if (p <= 1.5) {
        const factor = (p - 0.5) / 1.0;
        return {
          posX: THREE.MathUtils.lerp(2.1, 1.8, factor),
          posY: THREE.MathUtils.lerp(-0.1, -0.25, factor),
          posZ: THREE.MathUtils.lerp(0.0, -0.3, factor),
          rotX: THREE.MathUtils.lerp(0.35, 0.45, factor),
          rotY: THREE.MathUtils.lerp(0.7, 1.25, factor),
          scale: THREE.MathUtils.lerp(0.95, 0.88, factor),
        };
      }
      // Experiments (2.0): Full focal presence in laboratory
      if (p <= 2.5) {
        const factor = (p - 1.5) / 1.0;
        return {
          posX: THREE.MathUtils.lerp(1.8, 0.0, factor),
          posY: THREE.MathUtils.lerp(-0.25, 0.05, factor),
          posZ: THREE.MathUtils.lerp(-0.3, 0.4, factor),
          rotX: THREE.MathUtils.lerp(0.45, 0.15, factor),
          rotY: THREE.MathUtils.lerp(1.25, 0.0, factor),
          scale: THREE.MathUtils.lerp(0.88, 1.2, factor),
        };
      }
      // About (3.0): Serene drift back to the right
      if (p <= 3.5) {
        const factor = (p - 2.5) / 1.0;
        return {
          posX: THREE.MathUtils.lerp(0.0, 2.0, factor),
          posY: THREE.MathUtils.lerp(0.05, -0.2, factor),
          posZ: THREE.MathUtils.lerp(0.4, -0.4, factor),
          rotX: THREE.MathUtils.lerp(0.15, 0.3, factor),
          rotY: THREE.MathUtils.lerp(0.0, 1.6, factor),
          scale: THREE.MathUtils.lerp(1.2, 0.82, factor),
        };
      }
      // Contact (4.0): Quiet restrained loop
      const factor = (p - 3.5) / 0.5;
      return {
        posX: THREE.MathUtils.lerp(2.0, 0.0, factor),
        posY: THREE.MathUtils.lerp(-0.2, -0.65, factor),
        posZ: THREE.MathUtils.lerp(-0.4, -0.2, factor),
        rotX: THREE.MathUtils.lerp(0.3, 0.1, factor),
        rotY: THREE.MathUtils.lerp(1.6, 2.2, factor),
        scale: THREE.MathUtils.lerp(0.82, 0.72, factor),
      };
    };

    // Immediately snap initial spatial transform to avoid initial jump / 1-second lerp lag
    const initialTarget = getSpatialTarget(scrollRef.current, window.innerWidth < 768);
    sculptureGroup.position.set(initialTarget.posX, initialTarget.posY, initialTarget.posZ);
    sculptureGroup.scale.set(initialTarget.scale, initialTarget.scale, initialTarget.scale);
    sculptureGroup.rotation.set(initialTarget.rotX, initialTarget.rotY, 0);

    // Animation Loop with high-precision timestamping (avoids deprecated THREE.Clock)
    let animationFrameId: number;
    let lastTime = performance.now();
    let isVisible = true;

    // Responsive mask caching: avoids 60fps forced reflow layout recalculations
    let masksDirty = true;
    const markMasksDirty = () => {
      masksDirty = true;
    };

    window.addEventListener('scroll', markMasksDirty, { passive: true });
    window.addEventListener('resize', markMasksDirty, { passive: true });

    // Visibility observer to pause loop when offscreen
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    const checkReducedMotion = () => {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    };

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible || isContextLost) return;

      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const isReduced = checkReducedMotion();
      const isMobile = window.innerWidth < 768;

      // Mouse smoothing
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Update Uniforms
      const currentParams = paramsRef.current;
      const targetSpeed = isReduced ? 0.04 : currentParams.animationSpeed;

      const updateUniformSet = (u: ReturnType<typeof createVeilUniforms>, intensityMult: number) => {
        u.uSpeed.value = THREE.MathUtils.lerp(u.uSpeed.value, targetSpeed, 0.08);
        u.uWaveIntensity.value = THREE.MathUtils.lerp(u.uWaveIntensity.value, currentParams.waveIntensity * intensityMult, 0.08);
        u.uDeformAmplitude.value = THREE.MathUtils.lerp(u.uDeformAmplitude.value, currentParams.deformationAmplitude * intensityMult, 0.08);
        u.uLightIntensity.value = THREE.MathUtils.lerp(u.uLightIntensity.value, currentParams.lightIntensity, 0.08);
        u.uMorphProgress.value = THREE.MathUtils.lerp(u.uMorphProgress.value, scrollRef.current, 0.06);
        u.uTime.value += delta;
      };

      updateUniformSet(uniforms1, 1.0);
      updateUniformSet(uniforms2, 0.92);
      updateUniformSet(uniforms3, 1.15);

      // Update screen-space text occlusion mask uniforms strictly when scroll/layout shifts
      // (Eliminates forced reflow violations during idle presentation)
      if (masksDirty) {
        const winW = container.clientWidth;
        const winH = container.clientHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const maskElements = document.querySelectorAll<HTMLElement>('[data-sculpture-mask]');
        let activeMaskCount = 0;

        maskElements.forEach((el) => {
          if (activeMaskCount >= 12) return;
          const rect = el.getBoundingClientRect();

          // Check if element is within or immediately adjacent to viewport
          if (rect.bottom > -40 && rect.top < winH + 40 && rect.right > -40 && rect.left < winW + 40) {
            const x1 = Math.max(0, rect.left);
            const y1 = Math.max(0, winH - rect.bottom);
            const x2 = Math.min(winW, rect.right);
            const y2 = Math.min(winH, winH - rect.top);

            uniforms1.uMaskRects.value[activeMaskCount].set(x1, y1, x2, y2);
            uniforms2.uMaskRects.value[activeMaskCount].set(x1, y1, x2, y2);
            uniforms3.uMaskRects.value[activeMaskCount].set(x1, y1, x2, y2);
            activeMaskCount++;
          }
        });

        uniforms1.uMaskCount.value = activeMaskCount;
        uniforms2.uMaskCount.value = activeMaskCount;
        uniforms3.uMaskCount.value = activeMaskCount;

        uniforms1.uScreenResolution.value.set(winW, winH);
        uniforms2.uScreenResolution.value.set(winW, winH);
        uniforms3.uScreenResolution.value.set(winW, winH);

        uniforms1.uPixelRatio.value = dpr;
        uniforms2.uPixelRatio.value = dpr;
        uniforms3.uPixelRatio.value = dpr;

        masksDirty = false;
      }

      // --- Processing Gap & Proximity Calculation ---
      const targetTransform = getSpatialTarget(scrollRef.current, isMobile);
      const sculptureScreenX = isMobile ? 0.0 : 0.42;
      const sculptureScreenY = (targetTransform.posY / 3.8);

      const dx = mouse.x - sculptureScreenX;
      const dy = mouse.y - sculptureScreenY;
      const distToSculpture = Math.sqrt(dx * dx + dy * dy);

      // Processing Gap:
      // Outside 0.72 normalized screen units (e.g. left side reading column), proximity is strictly 0.0.
      // Inside 0.72 down to 0.16, smoothly awakens from 0.0 to 1.0.
      const gapThreshold = isMobile ? 0.85 : 0.72;
      const activeThreshold = isMobile ? 0.2 : 0.16;
      const rawProximity = THREE.MathUtils.smoothstep(gapThreshold, activeThreshold, distToSculpture);

      // Smooth proximity with spring dampening
      mouse.smoothProximity += (rawProximity - mouse.smoothProximity) * 0.07;
      const proximity = mouse.smoothProximity;

      // Project pointer into sculpture local space
      const pointerLocalX = (mouse.x * 3.6) - sculptureGroup.position.x;
      const pointerLocalY = (mouse.y * 3.6) - sculptureGroup.position.y;
      
      const setPointerUniforms = (u: ReturnType<typeof createVeilUniforms>) => {
        u.uPointer.value.set(pointerLocalX, pointerLocalY);
        u.uPointerProximity.value = proximity;
      };

      setPointerUniforms(uniforms1);
      setPointerUniforms(uniforms2);
      setPointerUniforms(uniforms3);

      // Group translation and rotation only react when the cursor is in proximity!
      const activeMouseX = mouse.x * proximity;
      const activeMouseY = mouse.y * proximity;

      sculptureGroup.position.x = THREE.MathUtils.lerp(
        sculptureGroup.position.x,
        targetTransform.posX + (isReduced ? 0 : activeMouseX * 0.14),
        0.05
      );
      sculptureGroup.position.y = THREE.MathUtils.lerp(
        sculptureGroup.position.y,
        targetTransform.posY + (isReduced ? 0 : activeMouseY * 0.12),
        0.05
      );
      sculptureGroup.position.z = THREE.MathUtils.lerp(
        sculptureGroup.position.z,
        targetTransform.posZ,
        0.05
      );

      const targetScale = targetTransform.scale;
      sculptureGroup.scale.set(
        THREE.MathUtils.lerp(sculptureGroup.scale.x, targetScale, 0.05),
        THREE.MathUtils.lerp(sculptureGroup.scale.y, targetScale, 0.05),
        THREE.MathUtils.lerp(sculptureGroup.scale.z, targetScale, 0.05)
      );

      // Continuous ambient rotation
      const ambientRotSpeed = isReduced ? 0.012 : 0.07 * uniforms1.uSpeed.value;
      sculptureGroup.rotation.y += delta * ambientRotSpeed;
      sculptureGroup.rotation.x = THREE.MathUtils.lerp(
        sculptureGroup.rotation.x,
        targetTransform.rotX + (isReduced ? 0 : activeMouseY * 0.08),
        0.05
      );
      sculptureGroup.rotation.z = THREE.MathUtils.lerp(
        sculptureGroup.rotation.z,
        (isReduced ? 0 : activeMouseX * -0.06),
        0.05
      );

      // Independent multi-layer counter-harmonics (luxurious liquid parallax)
      veil2Mesh.rotation.y -= delta * ambientRotSpeed * 0.55;
      veil2Mesh.rotation.z = Math.sin(uniforms1.uTime.value * 0.22) * 0.035;

      veil3Mesh.rotation.y += delta * ambientRotSpeed * 0.35;
      veil3Mesh.rotation.x = Math.cos(uniforms1.uTime.value * 0.18) * 0.025;

      renderer.render(scene, camera);
    };

    // Render initial pre-warmed frame and trigger smooth fade-in
    renderer.render(scene, camera);
    requestAnimationFrame(() => {
      setIsSceneReady(true);
    });

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('scroll', markMasksDirty);
      window.removeEventListener('resize', markMasksDirty);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();

      if (renderer) {
        renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      }

      rendererRef.current = null;
      uniformsRef.current = null;

      veil1Mesh.geometry.dispose();
      veil2Mesh.geometry.dispose();
      veil3Mesh.geometry.dispose();
      material1.dispose();
      material2.dispose();
      material3.dispose();
    };
  }, []);

  if (!hasWebGL || isContextLost) {
    return <SculptureFallback className={className} />;
  }

  return (
    <div
      ref={containerRef}
      className={`w-full h-full relative overflow-hidden pointer-events-none select-none transition-opacity duration-700 ease-out ${
        isSceneReady ? 'opacity-100' : 'opacity-0'
      } ${className}`}
      aria-hidden="true"
    />
  );
};
