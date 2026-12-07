# Guilherme Banha — Developer Portfolio (AETHER)

An experimental, ethereal developer portfolio engineered for **Guilherme Banha**, an Informatics Engineering student based in Barreiro, Portugal.

The interface pairs contemporary editorial typography with a real-time, interactive **Three.js kinetic sculpture** rendered in translucent fluid silver and pearlescent titanium glass.

---

## ✦ Key Features

- **Kinetic Three.js Sculpture:**
  - Real-time procedural parametric ribbon membranes with custom GLSL vertex displacement and Fresnel edge luminescence.
  - Continuous narrative progression across sections: expansive hero form, structured work folds, interactive generative laboratory, serene about drift, and quiet contact loop.
  - Interactive cursor and touch deflection.
- **Interactive Generative Laboratory (Section C):**
  - Live control console with sliders for *Wave Intensity*, *Deformation Amplitude*, *Light Refraction*, and *Kinetic Velocity*.
  - Curated harmonic presets: `Ethereal`, `Flow`, and `Stillness`, plus full state reset.
- **Bilingual Internationalization (EN / PT):**
  - Seamless toggle between English and European Portuguese (PT-PT) with instant dictionary translation and local storage persistence.
- **Verified Editorial Content:**
  - Honest presentation of academic trajectory: *Licenciatura em Engenharia Informática* (in progress).
  - Categorized technical stack: Web (`HTML`, `CSS`, `JavaScript`), Programming (`C#`, `Java`, `Kotlin`), Mobile (`Jetpack Compose`), Databases (`MySQL`), and Embedded (`Arduino IDE`).
  - No fabricated achievements, fake metrics, or artificial proficiency bars.
- **Engineered CV Activation Flow:**
  - Configurable CV handler with dedicated status dialog when document is in preparation, preventing broken asset links.
- **Accessibility & Motion Discipline:**
  - Full keyboard focus trap and ARIA labels.
  - `prefers-reduced-motion` compliance.
  - Graceful parametric SVG vector fallback for environments without WebGL acceleration.

---

## ✦ Tech Stack

- **Runtime & Bundler:** Vite 8 + TypeScript
- **UI Framework:** React 19
- **Styling:** Tailwind CSS v4 + Custom Double-Bezel (Doppelrand) Architecture
- **3D Graphics:** Three.js + Custom GLSL Vertex & Fragment Shaders
- **Smooth Motion:** Lenis smooth momentum scrolling + requestAnimationFrame lerp choreography

---

## ✦ Project Structure

```
├── public/
│   ├── cv/                  # Place guilherme-banha-cv.pdf here
│   │   └── README.md
│   ├── favicon.svg          # Custom monograph favicon
│   └── ...
├── src/
│   ├── config/
│   │   └── site.ts          # Central site configuration, CV flags, contact info
│   ├── content/
│   │   ├── projects.ts      # Extensible project data (genuine + upcoming slots)
│   │   └── skills.ts        # Categorized technology competencies
│   ├── i18n/
│   │   ├── translations.ts  # English & European Portuguese dictionaries
│   │   └── LanguageContext.tsx # Reactive language provider with persistence
│   ├── components/
│   │   ├── scene/
│   │   │   ├── SculptureScene.tsx    # Three.js canvas, lifecycle & scroll choreography
│   │   │   ├── shaders.ts           # Custom GLSL vertex & fragment displacement shaders
│   │   │   └── SculptureFallback.tsx # Parametric SVG fallback for non-WebGL devices
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx       # Opening screen with editorial statement
│   │   │   ├── SelectedWorkSection.tsx # Asymmetric bento showcase & case inspector
│   │   │   ├── ExperimentsSection.tsx  # Generative art playground with live controls
│   │   │   ├── AboutSection.tsx      # Honest academic trajectory & technical stack
│   │   │   ├── ContactSection.tsx    # Direct contact channels & copy utilities
│   │   │   └── Footer.tsx            # Colophon & geographic coordinates
│   │   └── ui/
│   │       ├── Navbar.tsx            # Detached floating pill navigation & mobile menu
│   │       ├── Button.tsx            # Button-in-button nested architecture
│   │       ├── CvModal.tsx           # Controlled CV preparation dialog
│   │       ├── ProjectModal.tsx      # Technical case study inspection drawer
│   │       └── Icons.tsx             # Precision line vector primitives
│   ├── App.tsx              # Root coordinator & scroll listener
│   ├── main.tsx             # Application bootstrap
│   └── index.css            # Design tokens, typography variables & base reset
├── DESIGN.md                # Comprehensive design system & specification
└── package.json
```

---

## ✦ Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run the development server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Build for production
```bash
npm run build
```
Generates optimized client assets in `dist/`.

---

## ✦ How to Activate the Real CV Download

When Guilherme Banha is ready to publish his official CV PDF:

1. Copy the PDF file into the public directory:
   ```
   public/cv/guilherme-banha-cv.pdf
   ```
2. Open `src/config/site.ts`:
   ```ts
   cv: {
     filePath: "/cv/guilherme-banha-cv.pdf",
     downloadFileName: "Guilherme_Banha_CV.pdf",
     isAvailable: true, // <-- Change from false to true
   }
   ```
3. Rebuild or deploy. The navigation "Download CV" button will immediately trigger direct browser downloading of the file.

---

## ✦ Verified Contact & Links

- **Email:** [guilhermebanha.dev@gmail.com](mailto:guilhermebanha.dev@gmail.com)
- **GitHub:** [https://github.com/guilhermebanha](https://github.com/guilhermebanha)
- **LinkedIn:** [https://www.linkedin.com/in/guilherme-banha/](https://www.linkedin.com/in/guilherme-banha/)
- **Location:** Barreiro, Portugal
