# Cyberpunk Avatar Faker V2

**Repository:** `cyberpunk-avatar-faker-2`  
**Development status** — Phase 5A schematics integrated. Two independent Phase 5B prototypes validated locally. Production raster rendering remains planned.

**Last updated** — December 30, 2026

## 1. Creative concept

Cyberpunk Avatar Faker is an interactive experience presented as a hacked identity-fabrication terminal in a fictional cyberpunk dystopia. In a world of pervasive facial identification and surveillance, the audience constructs a synthetic identity by selecting from a library of facial configurations.

> The Avatar Faker has analyzed an immense database of human faces, identifying recurring anatomical characteristics and consolidating their variations into five representative configurations for each facial feature. The HUD displays the machine's schematic interpretation of these configurations, while the downloaded avatar represents its biological reconstruction of them.

This is the fictional premise of the experience, not a description of an actual facial database or analysis performed by the application. The artwork is derived from original hand drawings. The application does not perform facial recognition, biometric analysis, identity verification or real-world identity evasion.

The creative distinction between the two representations is fundamental:

- **HUD — schematic interpretation:** primitive technical imaging, angular anatomical contours, computational classifications and reference markings. The machine expresses its understanding of human anatomy through a simplified visual language.
- **Downloaded avatar — biological reconstruction:** the same selected configurations assembled into a more biological, monochromatic portrait. The machine attempts to reconstruct a recognizable human face from its schematic understanding.

The finished portrait should resemble an ordinary fictional license or security-badge photograph, with subtle, benign anatomical variation rather than exaggerated expressions or mechanical anatomy. The selected configuration must remain recognizable in its reconstructed form. The visual payoff comes from the quality of assembly and reconstruction, not from unexpected changes to anatomy.

## 2. Version history and scope

V1 (`cyberpunk-avatar-faker`) is an independently playable historical experience, recovered from an original Claude React project and implemented using browser-native HTML, CSS and JavaScript. Preserve it in its separate repository.

V2 (`cyberpunk-avatar-faker-2`) builds on that foundation with modular code, optional live webcam footage, surveillance-inspired image processing, original facial artwork and an eventual redesign of the fictional terminal.

Five eye configurations, five nasal configurations and five oral configurations yield **125 possible avatars**. Each feature has an independent selector. The selected configurations share a common selection state with the export renderer.

V2 is a browser-native project. No React, Node.js runtime, Python backend or new application dependencies are required for the established experience. Use a local web server, such as VS Code Live Server, for development and testing. Camera access requires a secure context (localhost or HTTPS).

## 3. Current application architecture

| File | Responsibility |
|---|---|
| `index.html` | Application structure and existing HUD controls |
| `style.css` | HUD presentation, responsive layout and visual styling |
| `main.js` | Application coordination, selection state and interaction |
| `face-parts.js` | Maps each selection to its HUD schematic and separate PNG artwork |
| `export.js` | Avatar composition and PNG download |
| `webcam.js` | Optional camera access, video lifecycle and preview |
| `filters.js` | RIPLEY-inspired image-processing pipeline and adjustable settings |
| `experiments/identity-token/` | Standalone synthetic token generator and pixel decoder |
| `experiments/mediapipe/` | Standalone camera landmark test with local runtime and model |
| `README.md` | Living project specification, status, creative direction and development roadmap |
| `AGENTS.md` | Persistent coding-agent instructions |

The responsibilities above describe the established modular structure; inspect the actual current files before changing interfaces or implementation. Preserve separation between selection state, HUD artwork, camera rendering, image processing and export rendering.

### Established production behavior to preserve

- Independent selectors for eyes, nose and mouth; five configurations per feature; selection ID and existing download functionality.
- Feature previews positioned independently and intentionally separated vertically over the optional webcam image. The audience may align their face physically or choose not to do so.
- No face tracking, recognition, automatic alignment or morphing.
- A 600 × 600 PNG avatar export on black, independent of webcam footage, camera permission and filter state. No HUD controls, classification text, guides or other interface graphics in the export.
- Full usability without a camera. Preserve responsive presentation and the current functioning application while developing the artwork.

## 4. Webcam and RIPLEY image processing

### Webcam

Phase 2 is implemented and approved following physical webcam testing.

- Explicit temporary camera on/off control and native browser permission prompt.
- Video only; no microphone access.
- Local processing only; no recording, storage or transmission of webcam footage.
- Centered, mirrored, responsive video behind the HUD; reported preview opacity is 60%.
- Release camera resources when switched off and handle denied permission or unavailable hardware gracefully.
- The eventual branded authorization screen must initiate, not replace or imitate, the browser's actual permission mechanism and must preserve accurate privacy information.

### RIPLEY

Phase 3 adapts the RIPLEY preset from Pete Hottelet's [Yautja](https://github.com/petehottelet/yautja) into a lightweight, real-time browser filter.

The implementation uses the original six-stop palette, spatial smoothing and thermal-like banding driven by image luminance and color approximations. It is not thermal imaging or anatomical segmentation. Bright background objects can appear warm.

The filter is enabled by default, with a temporary comparison checkbox. `ripleySettings` in `filters.js` exposes controls for resolution, contrast, warmth, gamma, smoothing, banding and palette. Previously reported processing-grid resolution was 256 pixels; simulated Chrome tests reported approximately 4.85–6.31 ms per frame at 20/30 fps. These are historical test results, not new performance guarantees.

Physical testing identified loss of shadow detail under low-light and backlit conditions. Functional behavior is approved; visual refinement is deferred to Phase 5D. Do not adjust the filter during Phase 5A asset integration.

## 5. Phase 5A — original facial schematic artwork

### Approved visual language

All 15 original facial schematic assets have been developed and approved for the current baseline. Each derives from an original hand-drawn configuration by Jonas Sansone. The drawings establish anatomical variation; the HUD does not derive configurations from a real population dataset.

The visual language combines angular digitization with primitive machine reconstruction. The successful **Version C — Essential Contour** approach retains the distinctive anatomy of each drawing while removing redundant sketch strokes and unnecessary detail. Angular segmentation is selective, not a requirement to replace every contour with an aggressively geometric shape.

The eyes established the reference style. The noses and mouths extend it with feature-specific contours and technical classifications. Preserve genuine variations and slight asymmetries. Do not introduce invented internal structures, impose uniform symmetry, or add generic geometric embellishments. Retain neutral or benign facial attitudes and compatibility with a forward-facing portrait.

Shared artwork characteristics:

- Cyan anatomy (`#00eeee`), using open segmented paths and selective angular contours.
- Beveled joins, square caps and consistent relative line weight.
- Faint dashed axes, reference brackets and sparse square contour nodes.
- Small monospace classifiers and feature-specific anatomical descriptors; secondary to the anatomy.
- Transparent SVG backgrounds. Black backgrounds are for review presentation, not part of the production SVG assets.
- Eye-center `+` markers intentionally retained as iris crosshairs. Do not add ocular crosshairs or pupil-like structures to unrelated features.

Classifiers are fictional computational archetypes using descriptive anatomical language. They are not real scientific categories, diagnoses or demographic classifications. Do not associate feature shapes with race, ethnicity, ancestry, personality or trustworthiness.

### Approved asset library

The production HUD uses these files.

```text
assets/
  hud/
    eyes/
      eyes_01.svg
      eyes_02.svg
      eyes_03.svg
      eyes_04.svg
      eyes_05.svg
    noses/
      nose_01.svg
      nose_02.svg
      nose_03.svg
      nose_04.svg
      nose_05.svg
    mouths/
      mouth_01.svg
      mouth_02.svg
      mouth_03.svg
      mouth_04.svg
      mouth_05.svg
```

The asset filenames and visible descriptors below match the finalized SVG packages. Use stable feature identities 01–05 for the mapping between each selector and its corresponding artwork. Preserve the application's existing selection-index conventions when implementing the mapping.

#### Ocular — `OC–TYPE`

| File | Classifier | Defining configuration |
|---|---|---|
| `eyes_01.svg` | OC–TYPE 01 | ASYMMETRIC CONTOUR |
| `eyes_02.svg` | OC–TYPE 02 | DEFINED LID FOLD |
| `eyes_03.svg` | OC–TYPE 03 | REDUCED APERTURE |
| `eyes_04.svg` | OC–TYPE 04 | ROUNDED APERTURE |
| `eyes_05.svg` | OC–TYPE 05 | LOW INCLINATION |

Eye assets use a `620 × 200` viewBox, anatomy stroke width 3 and iris crosshair stroke width 1.8. The eye pairs retain characteristic contour differences and common horizontal alignment. Types 02 and 04 have centered iris markers; Type 05 uses relaxed, low-inclination contours rather than aggressive converging angles. Technical labels include PFW (palpebral fissure width), PFH (palpebral fissure height), CT (canthal tilt) and IPD (interpupillary distance). Illustrative values and classifications are fictional.

#### Nasal — `NS–TYPE`

| File | Classifier | Defining configuration |
|---|---|---|
| `nose_01.svg` | NS–TYPE 01 | ASYMMETRIC LONG DORSUM |
| `nose_02.svg` | NS–TYPE 02 | BROAD ALAR BASE |
| `nose_03.svg` | NS–TYPE 03 | SHALLOW BASE |
| `nose_04.svg` | NS–TYPE 04 | COMPACT TIP |
| `nose_05.svg` | NS–TYPE 05 | TAPERED CONTOUR |

Nasal assets use a `420 × 266` viewBox and approximately 2.5 units of visual anatomy stroke weight. Type 01 retains the original drawing's distinctive single-sided long bridge and asymmetric rounded tip; Type 02 preserves two uneven bridge marks and a broad alar base; Type 03 retains the minimal shallow contour without an invented bridge; Type 04 retains the compact central tip and separate small nostril marks; Type 05 retains its unequal elongated bridge marks and tapered outline without interior nostril arrows.

The earlier symmetrical, excessively geometric nasal experiments were rejected. Use only the approved Version C SVGs; do not regenerate or substitute earlier drafts.

#### Oral — `OR–TYPE`

| File | Classifier | Defining configuration |
|---|---|---|
| `mouth_01.svg` | OR–TYPE 01 | FULL TAPERED CONTOUR |
| `mouth_02.svg` | OR–TYPE 02 | FULL LOWER LIP |
| `mouth_03.svg` | OR–TYPE 03 | SLIGHT ORAL APERTURE |
| `mouth_04.svg` | OR–TYPE 04 | REDUCED LIP HEIGHT |
| `mouth_05.svg` | OR–TYPE 05 | CENTRAL LIP FULLNESS |

Oral assets use a `620 × 200` viewBox and anatomy stroke width 3. Preserve lip contours, relative upper/lower fullness, aperture and commissure geometry. Original interior sketch hatching is intentionally removed. Mouth 03 retains a slight aperture; Mouth 04 has a long, low-profile configuration; Mouth 05 retains the defined central upper-lip contour. The five mouths are approved as the current baseline, subject to future creative refinement only if explicitly requested.

### Artwork development workflow

Original drawings, approved HUD SVGs and future raster assets are distinct materials. Preserve the originals and finalized SVG geometry. Review actual vector paths or direct renders of those paths, not generated approximations. Do not ask Codex to redesign approved anatomy during integration.

## 6. Phase 5A — HUD integration

All 15 approved SVGs are integrated in commit `076d9ad`. The production HUD loads them directly from `assets/hud/`. Each image fits between the arrows in its original selector row and retains its intrinsic aspect ratio, including the taller nasal viewBox. Preserve the original anatomy, classifications, dashed guides, brackets, nodes and ocular crosshairs. Small annotations can be difficult to read at phone widths.

Selection indices and the displayed avatar ID remain zero-based. Each index maps to a schematic numbered 01–05 and its corresponding original export paths. Only those paths reach `export.js`. The webcam preview, RIPLEY filter and HUD annotations stay separate from the download.

### Phase 5A acceptance checks

- Confirm all 15 SVG files resolve and render; inspect every feature choice in the real application.
- Verify centering, aspect ratio, visible anatomy, guide markings, clipping and relative visual weight at desktop and mobile viewport sizes.
- Verify independent selection, stable IDs and correct mappings for all 125 combinations.
- Retest existing 600 × 600 PNG downloads across all 125 combinations against the previous export baseline where available. HUD changes must not leak labels, guides, webcam imagery or other interface graphics into the export.
- Test camera off/on, filter off/on, camera-denied/unavailable behavior and camera resource release; preserve previous behavior. Distinguish simulated checks from physical webcam tests.
- Report actual tests, failures, changed files and remaining manual checks. Review the running application through Live Server with Jonas.

## 7. Phase 5B experiments and subsequent creative development

### Independent Phase 5B prototypes

Open the repository root in VS Code and start Live Server. Open either page directly using the paths below. Substitute the displayed port if Live Server uses a port other than 5500. Each page runs on its own. Production loads neither experiment, and no camera data flows into the token generator or avatar export.

#### Identity Token Lab

Open [Identity Token Lab](http://127.0.0.1:5500/experiments/identity-token/index.html). Choose eyes, nose and mouth, set a seed or click **New seed**, then inspect the decoded values below **Save experimental PNG**. The default choices are 02, 02 and 05 with seed 27.

- **Dependencies** — `experiments/identity-token/index.html` contains all code and geometry derived from the approved anatomical paths. It uses browser JavaScript, Canvas 2D, `crypto.getRandomValues()` for new seeds and native PNG download. It requires no camera, model, library or runtime artwork fetch. The adjacent `identity-token.png` is a sample output.
- **Format** — A 600 × 600 canvas contains a 50 × 50 grid of 12-pixel cells. Four regions each carry 16 bits. The 64-bit packet contains a format marker, three feature IDs (01–05), an unsigned 32-bit seed and a CRC-8 checksum. The decoder reads the rendered pixels. A successful read displays `"valid": true`.
- **Limits** — Spacing, tilt and illumination are simulated. These controls and the cyan/green palette affect appearance but are absent from the packet. Keep all settings to reproduce the same image. This fictional format assumes the original pixel grid and offers no QR compatibility, scanner, file import or identity authentication. Resizing, cropping or lossy compression may prevent decoding.

#### MediaPipe Face Landmarker

Open [Face Landmarker](http://127.0.0.1:5500/experiments/mediapipe/index.html), click **Start camera** and allow video access. Move out of frame and back to check the overlay, then click **Stop camera**. Use localhost, 127.0.0.1 or HTTPS. Opening the HTML as a local file is unsupported.

- **Dependencies** — Keep `experiments/mediapipe/vendor/` intact (about 22 MB). It contains [@mediapipe/tasks-vision 0.10.21](https://www.npmjs.com/package/@mediapipe/tasks-vision/v/0.10.21), its matching WebAssembly loaders and binaries with and without SIMD, the [Google Face Landmarker float16 model, version 1](https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task) and the [runtime license](experiments/mediapipe/vendor/LICENSE). A browser with JavaScript modules, WebAssembly, WebGL, Canvas 2D and camera support is required. There is no build step, CDN, API key or backend.
- **Processing** — `experiment.js` loads the local model before requesting video only. It runs in video mode on the CPU and draws transient landmarks over a mirrored preview of one face. The overlay clears when the face disappears. Stop and page exit release the camera and close the model. The page does not record, persist or transmit frames or landmarks, identify people, or request expression scores or transformation matrices.
- **Limits** — Inference runs synchronously on the browser’s main thread. Responsiveness depends on the device. If startup fails, check the local files, browser support and camera permissions. This page supplies no measurements to production.

### Prototype validation — December 30, 2026

Headless Chrome 159 ran both pages through VS Code Live Server with the other prototype’s directory blocked. The token page required no additional application resources. MediaPipe loaded its script, model and runtime from its own folder.

| Check | Observed result |
|---|---|
| Token generation and decoding | All 125 feature combinations decoded correctly in each palette at seed 27 (250 cases). Both seed bounds, **New seed**, slider changes and repeat rendering passed. |
| Token PNG round trip | A test harness decoded a fresh 600 × 600 download as 05/05/05, seed 123456789. The included sample decoded as 03/02/02, seed 24. |
| Landmark detection | The real model found 478 landmarks on Google’s sample portrait in a simulated video stream. Dots cleared and returned with the face. Video and overlay bounds matched at desktop and mobile viewport sizes. |
| Camera and dependency handling | Start, stop, restart, disconnect, permission denial, missing camera, cancellation, late permission grant, page exit and model cleanup passed. Blocking the module, model, WASM binary or loader produced an error before any camera request. |
| Production isolation | With both experiment directories blocked, production loaded all 15 HUD SVGs, cycled the selectors and downloaded a 600 × 600 avatar PNG. |

Outstanding checks include physical webcam motion and lighting, sustained performance, the non-SIMD runtime, physical mobile devices, Safari and Firefox. The token tests covered original-size PNGs and selected settings. Decoding after image transformations remains untested.

### Phase 5B — biological reconstruction and raster export

The production raster renderer remains planned. Neither prototype implements it. Develop one corresponding raster feature for each approved schematic, maintaining recognizable anatomical continuity between the selector and the downloaded portrait.

The intended reconstruction is a monochromatic, biological-looking image on black, with a soft, frosty, low-resolution or chunky-pixel photographic texture. References are the imaging texture of Terminator (not exposed robot anatomy) and the rounded pixel qualities of classic DOOM portraits (not aggressive or screaming expressions).

Approved constraints and unresolved decisions:

- One monochromatic palette: cyan or ALIEN-inspired green. Final color choice remains unresolved.
- No natural skin tones, individually colored irises, exposed mechanical anatomy or unexpected changes to the chosen feature's shape.
- Neutral or benign facial attitudes, suitable for a fictional identification portrait.
- Corresponding HUD SVG and transparent raster artwork keyed by the same stable feature identity. Exact raster dimensions, asset paths, framing and blending strategy to be decided through an initial prototype.
- Test an initial example before developing all 15 raster assets. Do not batch-create the library before the visual language is approved.
- Preserve the 600 × 600 PNG export size unless a change is explicitly approved. The final export must contain only the assembled fictional avatar on black, independent of the webcam and technical HUD graphics.
- Retest all 125 combinations and actual downloads after implementation.

### Phase 5C — broader HUD visual design

Redesign the larger terminal interface after schematic and reconstruction artwork are established. Develop the overall layout, typography, interface wording, controls, visual hierarchy and worldbuilding presentation. The existing layout is a functional foundation, not the final design.

### Phase 5D — RIPLEY visual refinement

Review the filter in daylight, low light and backlit conditions. Evaluate shadow recovery, exposure, gamma, opacity and other settings as appropriate. Preserve the real-time performance, source license and local processing architecture. These are potential refinements, not implemented changes.

### Phase 6 — independent atmospheric graphics

Develop intermittent scanning lines, fictional code, numerical readouts and striped obstructions as atmosphere, independent of actual biometric measurements or face tracking. Exact visual behavior remains to be developed and approved.

### Phase 7 — branded camera authorization

Develop a custom in-world authorization experience only after the terminal's visual identity is established. It must trigger the real browser camera permission mechanism, accurately explain privacy behavior and retain full operation without camera access.

TouchDesigner integration, biometric recognition, facial tracking, morphing and webcam-based export remain outside the production application’s scope. The landmark experiment stays isolated.

## 8. Development status and validation record

| Phase | Status as of December 30, 2026 |
|---|---|
| 1 — Modular foundation | Implemented, manually tested and approved; baseline committed as previously reported. |
| 2 — Webcam integration | Implemented and approved after physical webcam testing. |
| 3 — RIPLEY processing | Functionally implemented and approved; appearance refinement deferred. |
| 4 — Avatar export | Existing PNG export implemented, approved and retested after schematic integration. |
| 5A — Facial schematic artwork | All 15 assets approved and integrated. |
| 5B — Technical prototypes | Identity Token Lab and MediaPipe Face Landmarker independently validated in Chrome. See Section 7 for limits. |
| 5B — Raster artwork and export assembly | Production renderer and creative decisions remain open. |
| 5C — HUD redesign | Deferred. |
| 5D — RIPLEY refinement | Deferred. |
| 6 — Atmospheric graphics | Deferred. |
| 7 — Branded camera authorization | Deferred. |

Jonas manually verified production webcam operation and downloads before the schematic upgrade. The earlier Phase 5A Chrome regression run verified all 125 selection mappings and byte-identical PNG exports against the pre-integration baseline with the camera off, simulated camera on and RIPLEY enabled. The December 30 production check covered isolation only. Physical webcam validation of the separate MediaPipe experiment remains outstanding.

## 9. Collaboration, testing and version control

Work one approved phase at a time. ChatGPT supports creative direction, visual experimentation and assessment; Codex implements and tests within the local repository. Do not interpret a proposed design or roadmap item as permission to implement it.

Read `README.md` and `AGENTS.md` before each new implementation task. Preserve approved functionality and unrelated files. Test the actual experience locally, report what was changed and review the results with Jonas before advancing to the next phase. Use descriptive commits only after approval, and do not automatically push or publish.

Keep this README as the single living project specification. Revise the relevant sections when approved requirements or actual implementation status changes. Distinguish approved artwork, implemented functionality, reported tests and future work. Preserve development history through Git instead of accumulating contradictory addenda. Do not restructure the documentation into additional files unless approved.

The portfolio will eventually present V1 and V2 as separate experiences, preserving their creative evolution. Publishing decisions are deliberate; do not enable GitHub Pages automatically.

## 10. Credits and attribution

- Original facial drawings: Jonas Sansone.
- The landmark prototype uses Google’s [MediaPipe Face Landmarker for web](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker/web_js). Section 7 lists the bundled runtime, license and model versions.
- RIPLEY image-processing reference and adapted implementation: Pete Hottelet, [Yautja](https://github.com/petehottelet/yautja). The original MIT license notice is retained in `filters.js` as previously reported; verify and preserve the exact license text. Retain source attribution in the project documentation and eventual portfolio project page.
- V1 development originated from a Claude-generated React project and was subsequently converted into a browser-native experience; preserve its independent historical archive.
- Terminator, DOOM and ALIEN are visual references for the planned raster reconstruction aesthetic, not claims of affiliation or licensed assets incorporated into the project.
