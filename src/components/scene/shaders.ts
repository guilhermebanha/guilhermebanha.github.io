export const sculptureVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uWaveIntensity;
  uniform float uDeformAmplitude;
  uniform float uSpeed;
  uniform float uMorphProgress;
  uniform vec2 uPointer;
  uniform float uPointerProximity;
  
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec2 vUv;
  varying float vDisplacement;
  varying float vDepthDensity;

  // --- 3D Simplex Noise Formulation ---
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + 1.0 * C.xxx;
    vec3 x2 = x0 - i2 + 2.0 * C.xxx;
    vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;

    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
               i.z + vec4(0.0, i1.z, i2.z, 1.0))
             + i.y + vec4(0.0, i1.y, i2.y, 1.0))
             + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  // Smooth organic multi-frequency fluid displacement
  float getHarmonicDisplacement(vec3 p, vec2 uvCoord, float t, float intensity, float amplitude, float morph, vec2 pointer, float proximity) {
    // 1. Primary traveling fluid spine harmonic
    float wave1 = sin(uvCoord.y * 6.28 - t * 0.95 + uvCoord.x * 2.1) * 0.35;
    float wave2 = cos(uvCoord.y * 12.56 + t * 0.7 - uvCoord.x * 3.4) * 0.16;
    
    // 2. High-precision 3D organic turbulence (silk billow in gentle laminar flow)
    vec3 noiseP = p * 0.45 * intensity;
    float turb1 = snoise(noiseP + vec3(0.0, t * 0.22, 1.2)) * 0.42;
    float turb2 = snoise(noiseP * 1.8 + vec3(t * 0.35, -t * 0.2, 0.5)) * 0.14;

    // 3. Section Morphing transformation
    float morphWave = sin(uvCoord.y * 4.71 + morph * 1.57) * cos(uvCoord.x * 2.5 + morph * 0.8) * 0.35 * morph;

    // 4. Proximity-Gated Pointer Distortion (Processing Gap)
    // Outside the processing gap threshold, proximity is strictly 0.0.
    // Within range, the cursor creates a gentle localized liquid eddy.
    float pDist = length(p.xy - pointer);
    float pRadius = 1.85;
    float pFactor = smoothstep(pRadius, 0.0, pDist) * proximity;
    float pRipple = sin(pDist * 5.5 - t * 3.2) * exp(-pDist * 1.1) * 0.48 * pFactor;

    return (wave1 + wave2 + turb1 + turb2 + morphWave) * amplitude * 1.1 + pRipple;
  }

  void main() {
    vUv = uv;
    vec3 transformed = position;
    
    float t = uTime * uSpeed * 0.65;

    // Calculate fluid displacement along the geometric normal
    float disp = getHarmonicDisplacement(transformed, uv, t, uWaveIntensity, uDeformAmplitude, uMorphProgress, uPointer, uPointerProximity);
    vDisplacement = disp;

    // Displace vertex along original geometric normal
    transformed += normal * disp;

    // Store local fold density hint for fragment depth
    vDepthDensity = abs(disp) * 1.2 + abs(transformed.z) * 0.15;

    // Transform position and normal to view space
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const sculptureFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uLightIntensity;
  uniform vec3 uColorBase;
  uniform vec3 uColorEdge;
  uniform vec3 uColorDepth;
  uniform float uOpacity;
  uniform float uDensityScale; // Typically 1.0, scalable per veil layer
  uniform vec4 uMaskRects[12];
  uniform int uMaskCount;
  uniform vec2 uScreenResolution;
  uniform float uPixelRatio;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec2 vUv;
  varying float vDisplacement;
  varying float vDepthDensity;

  void main() {
    // 1. Pixel-Accurate View-Space Normal
    // Use geometric derivatives for flawless smooth shading without faceting
    vec3 dX = dFdx(vViewPosition);
    vec3 dY = dFdy(vViewPosition);
    vec3 geomNormal = normalize(cross(dX, dY));
    
    // Blend with interpolated normal for silky smooth highlights
    vec3 normal = normalize(mix(normalize(vNormal), geomNormal, 0.4));
    vec3 viewDir = normalize(vViewPosition);

    float NdotV = abs(dot(normal, viewDir));
    float fresnel = pow(1.0 - NdotV, 2.4);

    // 2. High-Precision Screen-Space Analytic Hairline Filaments
    // Base density of silk filaments across veil width
    float density = 185.0 * max(uDensityScale, 0.7);

    // Subtle fluid wave perturbation creates the hand-drawn organic tension of natural silk
    float flowPerturb = sin(vUv.y * 14.0 + vDisplacement * 2.8 + uTime * 0.3) * 0.016
                      + cos(vUv.y * 31.0 - vDisplacement * 1.5 - uTime * 0.2) * 0.008
                      + sin(vUv.y * 67.0 + uTime * 0.4) * 0.003;

    // Non-linear organic bundling: creates natural clusters with airy breathing space between them
    float s = vUv.x + flowPerturb;
    float bundledS = s + sin(s * 15.7) * 0.018 + cos(s * 31.4) * 0.008;

    // --- Primary Silk Filaments (Analytic Screen-Space 1.1px Hairlines) ---
    float strandCoord = bundledS * density;
    float distToCenter = abs(fract(strandCoord) - 0.5);
    float pixelWidth = max(fwidth(strandCoord), 0.0001);
    
    // Convert distance to screen pixels: guarantees 1.15px crisp hairline on ANY display
    float distInPixels = distToCenter / pixelWidth;
    float primaryHairline = 1.0 - smoothstep(0.55, 1.25, distInPixels);

    // --- Secondary Interleaved Micro-Wisps (Ultra-fine 0.8px filaments) ---
    float microCoord = (bundledS + 0.5 / density) * (density * 1.6);
    float microDist = abs(fract(microCoord) - 0.5);
    float microPixelW = max(fwidth(microCoord), 0.0001);
    float microDistInPixels = microDist / microPixelW;
    float secondaryHairline = 1.0 - smoothstep(0.4, 0.95, microDistInPixels);

    // --- Dynamic Subpixel Anti-Aliasing (Moiré Protection) ---
    // When strands compress into subpixel space in the distance (pixelWidth > 0.4),
    // blend smoothly into continuous silky tone to prevent flickering or static crawling.
    float subpixelFactor = smoothstep(0.2, 0.55, pixelWidth);
    float combinedStrands = mix(
      primaryHairline * 0.85 + secondaryHairline * 0.35,
      0.45,
      subpixelFactor
    );

    // 3. Ethereal Strand Tapering & Soft Edge Dissolution
    // Feather out lateral edges into delicate individual hairs rather than a blunt cutoff
    float edgeProfile = smoothstep(0.01, 0.12, vUv.x) * smoothstep(0.99, 0.88, vUv.x);
    // Asynchronous tip dissolve on both ends (vUv.y)
    float startDissolve = smoothstep(0.0, 0.08, vUv.y);
    float endDissolve = smoothstep(1.0, 0.90, vUv.y);
    float lengthDissolve = startDissolve * endDissolve;

    // Subtle individual strand length modulation at ends for organic fringe
    float strandSeed = sin(floor(strandCoord) * 78.233);
    float fringeMod = 1.0 - smoothstep(0.85 + strandSeed * 0.1, 0.99, vUv.y) * 0.4;

    float veilMask = edgeProfile * lengthDissolve * fringeMod;

    // 4. Ink Density & Tonal Stratification (Editorial Fine Art Palette)
    // Deep Velvet Charcoal Core -> Atmospheric Graphite -> Silvery Silk Edge
    float foldDepth = clamp(vDepthDensity * 0.6 + (1.0 - NdotV) * 0.4, 0.0, 1.0);
    
    // Core color gradient
    vec3 inkColor = mix(uColorDepth, uColorBase, clamp(NdotV * 0.8 + 0.15, 0.0, 1.0));
    inkColor = mix(inkColor, uColorEdge, fresnel * 0.7);

    // Contrast modulation driven by lightIntensity parameter
    inkColor = mix(inkColor, uColorDepth * 0.8, (1.0 - NdotV) * 0.35 * uLightIntensity);

    // 5. Interactive Screen-Space Text Masking & Dynamic Transparency
    // When dark typography overlays the sculpture, this dynamically carves out a silky
    // transparent region directly behind the text, ensuring 100% contrast against the pure white page.
    float textMask = 0.0;
    if (uMaskCount > 0) {
      vec2 cssCoord = gl_FragCoord.xy / max(uPixelRatio, 0.001);

      for (int i = 0; i < 12; i++) {
        if (i >= uMaskCount) break;
        vec4 r = uMaskRects[i];
        
        // Expand box with generous padding for breathable reading comfort (36px horizontal, 26px vertical)
        vec2 rMin = r.xy - vec2(36.0, 26.0);
        vec2 rMax = r.zw + vec2(36.0, 26.0);
        
        vec2 center = (rMin + rMax) * 0.5;
        vec2 halfSize = (rMax - rMin) * 0.5;
        
        // 2D Signed Distance Field for rounded box
        vec2 d = abs(cssCoord - center) - halfSize;
        float dist = length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0);
        
        // Ultra-soft 54px feather falloff ensures no boxy or harsh cutout edges
        float m = 1.0 - smoothstep(-54.0, 0.0, dist);
        textMask = max(textMask, m);
      }
    }

    // 6. Alpha Composition & Atmospheric Veil Accumulation
    // Strands are rich dark ink; spaces between are pure light / airy
    float strandDensity = combinedStrands * (0.35 + 0.65 * foldDepth);
    float alpha = strandDensity * veilMask * uOpacity;

    // Dissolve sculpture into pure transparency directly behind text
    alpha *= (1.0 - textMask);

    // Ensure velvety build-up where layers overlap
    alpha = clamp(alpha * (0.9 + 0.25 * uLightIntensity), 0.0, 0.96);

    gl_FragColor = vec4(inkColor, alpha);
  }
`;
