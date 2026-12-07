# DESIGN SYSTEM & SPECIFICATION — GUILHERME BANHA PORTFOLIO

> **Aesthetic Philosophy:** Ethereal White-and-Silver Kinetic Sculpting.
> A fusion of high-precision computational geometry and editorial restraint: translucent liquid-glass membranes suspended in an expansive porcelain-white architectural space.

---

## 1. Design Principles

1. **Ethereal Spatial Luminosity (Light over Darkness)**
   - Reject dark sci-fi tropes, heavy cybernetic neons, and generic flat cards.
   - The interface is rendered in pristine porcelain whites (`#FFFFFF`), soft atmospheric silvers (`#E7E8EA`, `#B8BDC4`), and subtle ice-haze depths (`#DDE7EC`).
   - Shadows are ultra-diffuse, low opacity (<0.04), emulating soft volumetric gallery illumination.

2. **Continuous Mathematical Matter**
   - The primary visual is an ongoing real-time Three.js generative sculpture: undulating fluid-glass ribbons driven by custom GLSL vertex deformation and Fresnel edge-refraction shaders.
   - The sculpture responds to scroll progression, ambient time, pointer presence, and visitor manipulation in the interactive generative lab.

3. **Editorial Rigor & Utilitarian Discipline**
   - Controlled typography hierarchy with tight headline line-heights (`1.05`–`1.15`) and negative letter spacing (`-0.03em`).
   - Asymmetric bento framing paired with generous macro-whitespace (`py-28` to `py-36`).
   - Micro-technical annotations (`41°11'N 9°04'W`, status badges, frame coordinates) applied with restraint.

4. **Honest Craft & Verified Identity**
   - Transparent presentation of Guilherme Banha: an Informatics Engineering student in Barreiro, Portugal exploring creative computing, software, and interactive interfaces.
   - No fabricated metrics, artificial skill percentages, or phantom client rosters.
   - Extensible modular architecture ready for future production repositories and official CV publication.

---

## 2. Color Palette & Semantic Tokens

```css
:root {
  /* Canvas & Foundations */
  --color-canvas: #FFFFFF;
  --color-surface-soft: #F9FAFB;
  --color-surface-raised: #FFFFFF;
  --color-surface-sunken: #F4F5F7;

  /* Silver & Atmospheric Tints */
  --color-silver-light: #F2F4F7;
  --color-silver-medium: #E7E8EA;
  --color-atmospheric-grey: #B8BDC4;
  --color-ice-haze: #DDE7EC;
  --color-ice-glow: rgba(221, 231, 236, 0.45);

  /* Typography */
  --color-text-primary: #1F2226;       /* Graphite charcoal */
  --color-text-secondary: #6B7280;     /* Muted slate */
  --color-text-tertiary: #9CA3AF;      /* Soft metadata */
  --color-text-inverse: #FFFFFF;

  /* Structural Hairlines & Borders */
  --color-border-subtle: #EAECEF;      /* 1px structural hairline */
  --color-border-hover: #D0D5DD;
  --color-border-active: #1F2226;

  /* Translucent Overlays */
  --color-glass-surface: rgba(255, 255, 255, 0.72);
  --color-glass-border: rgba(231, 232, 234, 0.85);

  /* Shadows (Ultra-diffuse ambient depth) */
  --shadow-ambient: 0 4px 24px -2px rgba(31, 34, 38, 0.03), 0 1px 3px 0 rgba(31, 34, 38, 0.02);
  --shadow-card-hover: 0 16px 36px -4px rgba(31, 34, 38, 0.06), 0 2px 6px -1px rgba(31, 34, 38, 0.03);
  --shadow-floating-nav: 0 8px 30px -4px rgba(31, 34, 38, 0.05), 0 0 1px 1px rgba(0, 0, 0, 0.03);
}
```

---

## 3. Typographic Architecture

| Level | Family | Size (Desktop / Mobile) | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display H1** | Plus Jakarta Sans | `clamp(2.75rem, 5.5vw, 4.75rem)` | 600 / SemiBold | `1.08` | `-0.035em` |
| **Section H2** | Plus Jakarta Sans | `clamp(2.0rem, 3.5vw, 3.0rem)` | 600 / SemiBold | `1.15` | `-0.025em` |
| **Card H3** | Plus Jakarta Sans | `1.35rem` / `1.2rem` | 600 / SemiBold | `1.25` | `-0.02em` |
| **Body Large** | Plus Jakarta Sans | `1.125rem` / `1.0rem` | 400 / Regular | `1.65` | `-0.01em` |
| **Body Default**| Plus Jakarta Sans | `0.9375rem` / `0.875rem` | 400 / Regular | `1.6` | `0em` |
| **Eyebrow Pill**| Plus Jakarta Sans | `0.6875rem` (`11px`) | 600 / Medium | `1.2` | `+0.12em` (Uppercase) |
| **Technical Mono**| Geist Mono / SF Mono | `0.75rem` (`12px`) | 500 / Medium | `1.4` | `+0.04em` |

---

## 4. Double-Bezel Component Architecture (Doppelrand)

To achieve a tangible, machined-glass hardware aesthetic:
1. **Outer Shell:** Soft border with subtle padding (`p-1.5` to `p-2`), faint hairline border (`border border-[#EAECEF]`), rounded squircle profile (`rounded-3xl` or `rounded-2xl`), ambient tinted background (`bg-gradient-to-b from-white to-[#F7F8FA]`).
2. **Inner Core:** Nested content container with concentric mathematically calculated radius (`rounded-[calc(1.5rem-0.375rem)]`), crisp inner outline (`border border-[#EAECEF]/80`), clean canvas background (`bg-white`).
3. **Interactive Buttons (Button-in-Button):** Fully rounded pill wrapper (`rounded-full`) with nested trailing circular icon housing (`w-7 h-7 rounded-full bg-[#1F2226] text-white` or `bg-white/10`).

---

## 5. Animation, Springs & Easing Curves

```css
/* Custom Spring-like Easing Curves */
--ease-out-editorial: cubic-bezier(0.23, 1, 0.32, 1);
--ease-fluid-morph: cubic-bezier(0.32, 0.72, 0, 1);
--ease-subtle-press: cubic-bezier(0.16, 1, 0.3, 1);

/* Interactive Timing */
--duration-fast: 160ms;
--duration-card: 280ms;
--duration-scene-morph: 1200ms;
```

- **Haptic Press:** Any pressable target scales down to `scale(0.97)` on `:active` with `160ms` ease-out.
- **Scroll Entry Animations:** Elements fade in and slide up from `translateY(18px)` with opacity `0` to `translateY(0)` with opacity `1` using `IntersectionObserver`.
- **Reduced Motion:** When `prefers-reduced-motion: reduce` is enabled, all non-essential transform animations, parallax layers, and continuous vertex oscillations are reduced or simplified to static rest states.

---

## 6. Three.js Kinetic Sculpture Specifications

- **Geometry:** Parametric surface mesh (`CylinderGeometry` / `ParametricRibbonGeometry` with 128x128 subdivision) creating intertwined undulating membranes.
- **Vertex Shader:** Multi-frequency sine/cosine harmonics + fractional Brownian noise displacement:
  \[
  \Delta = A \cdot \sin(\omega_1 \cdot y + \phi_1) \cdot \cos(\omega_2 \cdot x + \phi_2) + \text{FBM}(x, y, t)
  \]
- **Fragment Shader:** Translucent silver-white membrane shader with:
  - Incident angle Fresnel rim lighting (`pow(1.0 - dot(N, V), 3.0)`).
  - Subtle pearlescent color shift from silver-white (`#F8F9FB`) to icy titanium (`#DDE7EC`).
  - Additive translucent blending with depth sorting (`transparent: true`, `opacity: 0.82`, `side: THREE.DoubleSide`).
- **Section Progression States:**
  1. *Hero:* Expansive, gently breathing wave structure suspended on the right half of the screen.
  2. *Selected Work:* Structured torsion, folding into a sleeker architectural ribbon framing the work bento.
  3. *Experiments Lab:* Full viewport presence directly mapped to interactive sliders and preset state machines.
  4. *About:* Calm harmonic drift, softened amplitude and serene rotation.
  5. *Contact:* Quiet, restrained concentric loop.
- **Interactive Preset Matrix:**
  - *Ethereal:* High translucency, gentle wave frequency (`speed: 0.4`, `amplitude: 0.55`, `light: 1.2`).
  - *Flow:* Dynamic liquid current (`speed: 0.85`, `amplitude: 0.8`, `light: 1.0`).
  - *Stillness:* Minimal structural wave, meditative composure (`speed: 0.15`, `amplitude: 0.25`, `light: 0.9`).

---

## 7. Responsive & Accessibility Rules

- **Mobile Viewports (< 768px):**
  - The 3D sculpture scales to 0.7x and shifts behind or above content with lower mesh density to guarantee 60fps on mobile GPUs.
  - Interactive sliders stack into a compact bottom drawer/dock with oversized touch targets (`min-h-[44px]`).
  - Asymmetric columns collapse into clean single-column editorial cards with `px-5`.
- **Keyboard Navigation & ARIA:**
  - Every interactive control (preset buttons, sliders, language switcher, CV trigger, project modals) has high-contrast focus rings (`outline: 2px solid #1F2226`, `outline-offset: 3px`).
  - All icons include hidden `sr-only` descriptions or `aria-label` attributes.
- **WebGL Fallback:**
  - If WebGL is disabled or context is lost, an ultra-crisp generative SVG path with CSS subtle breathing gradient is rendered seamlessly without breaking layout.
