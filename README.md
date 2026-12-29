
# CYBERPUNK AVATAR FAKER — V2

## 01. Creative Concept

An interactive identity fabrication terminal situated within
a fictional cyberpunk dystopia, where individuals construct
false digital identities in response to pervasive surveillance.

V2 introduces the audience's live image into the experience
while maintaining a separation between their actual identity
and the fabricated avatar they construct.

The interface should feel like stolen, hacked, unfinished
identity fabrication technology.

This project is a fictional artistic experience, not a tool
for real-world identity verification circumvention.


## 02. Development Philosophy

FUNCTIONALITY FIRST. CREATIVE DESIGN SECOND.

- Preserve V1 as an independent, playable project.
- Develop V2 in its own repository.
- Test each development phase before proceeding.
- Preserve successful milestones through Git.
- Maintain modular and independently replaceable systems.
- Avoid unnecessary dependencies and complexity.
- Introduce placeholders only when functionally necessary.
- Do not implement later phases prematurely.
- Preserve approved functionality during creative development.


## 03. Intended User Experience

- The user enters the identity fabrication terminal.
- The user optionally authorizes webcam access.
- Live webcam footage appears behind the interface.
- The RIPLEY image treatment processes the live footage.
- The user independently selects eyes, nose, and mouth.
- Selected facial elements appear over the webcam footage.
- Facial elements remain in fixed interface positions.
- The user may physically align their face with the elements
  but is not required to do so.
- The user downloads an assembled fictional avatar.
- The downloaded avatar contains no webcam imagery.


## 04. Visual Direction

### HUD Facial Artwork

- Hand-drawn anatomy digitized through primitive technology.
- Schematic, technical, and imperfect line drawings.
- Retain the human characteristics of the original drawings.
- Preserve the abnormal separation between eyes, nose,
  and mouth established in V1.
- Retain the existing cyan and orange interface palette
  until the broader HUD redesign.

### Downloaded Avatar

- Assemble the selected facial elements into a complete face.
- Black background.
- More natural anatomical spacing than the selection interface.
- Preserve an element of surprise in the assembled result.
- Upgrade the facial artwork to a soft, low-resolution,
  frosted raster aesthetic.
- Use a monochromatic cyan or ALIEN-inspired green treatment.
- Final monochromatic palette remains to be selected.
- No natural skin tones or individually colored facial features.
- Avoid literal robotic anatomy or exposed machinery.

### Artistic References

- Rounded, low-resolution pixels inspired by DOOM-era portraits.
- Frosted, pixelated photographic qualities inspired by
  Terminator imagery.
- Primitive digital imaging technology.
- Dithering and degraded digital textures.
- Hacked, salvaged, unfinished visual systems.


## 05. Development Roadmap

### Phase 1 — Foundation
STATUS: COMPLETE

- Established independent V2 repository.
- Preserved original V1 application.
- Separated application into modular files.
- Preserved existing appearance and functionality.
- Verified all 125 avatar combinations.
- Completed automated Chrome and manual browser testing.


### Phase 2 — Webcam Integration
STATUS: COMPLETE

- Implemented browser-based webcam access.
- Introduced mirrored, responsive live video behind the HUD.
- Established fixed facial element positioning.
- Implemented camera authorization and deactivation.
- Preserved avatar creation without webcam access.
- Established local-only video processing.
- Verified physical webcam functionality.
- Retained existing HUD and avatar export functionality.


### Phase 3 — RIPLEY Image Processing
STATUS: FUNCTIONALLY COMPLETE

- Adapted Yautja's RIPLEY treatment for browser-based
  JavaScript processing.
- Preserved the original six-stop RIPLEY palette.
- Established modular and interchangeable filter architecture.
- Introduced adjustable processing parameters.
- Implemented a temporary RIPLEY comparison checkbox.
- Enabled RIPLEY by default.
- Verified real-time processing and physical webcam operation.
- Preserved existing webcam opacity and positioning.

Implementation distinction:

The browser adaptation uses lightweight luminance and color
calculations rather than the original subject segmentation
and anatomical heat-mapping systems.

Bright background objects may therefore appear warm.

Initial testing revealed reduced facial visibility in low
light and backlit conditions.

Visual refinement is deferred until Phase 5D.


### Phase 4 — Avatar Export
STATUS: COMPLETE

- Verified independent avatar composition and PNG download.
- Preserved the original 600 x 600 export resolution.
- Verified all 125 original avatar combinations.
- Verified identical exports with the camera and filter
  enabled or disabled.
- Confirmed that webcam imagery and HUD graphics are excluded.

Export testing will be repeated when upgraded raster
artwork is introduced.

Safari and Firefox remain unverified.


### Phase 5 — Creative Visual Development
STATUS: IN DEVELOPMENT

#### 5A — HUD Facial Artwork

CURRENT PRIORITY

- The artist will produce original hand-drawn facial features.
- Initially retain five eyes, five noses, and five mouths.
- Convert the drawings into simplified SVG line artwork.
- Preserve the anatomical personality and imperfections
  of the original drawings.
- Establish a schematic, technical, primitive digitized look.
- Preserve independent selection and abnormal spacing.
- Do not redesign the broader HUD at this stage.

Do not create replacement facial artwork until the artist
has supplied the original drawings.


#### 5B — Raster Avatar Artwork

- Use the original hand-drawn features as the anatomical basis
  for corresponding raster artwork.
- Create a separate export asset for each selectable feature.
- Develop a frosted, pixel-soft, low-resolution appearance.
- Explore rounded pixels, dithering, and degraded textures.
- Maintain monochromatic cyan or ALIEN-inspired green imagery.
- Avoid naturalistic coloring.
- Use transparent PNG assets where appropriate.
- Assemble selected features into a complete face on black.
- Preserve the visual surprise of the downloaded result.
- Verify correspondence between HUD selections and exports.
- Test all possible feature combinations for composition
  and download functionality.


#### 5C — HUD Redesign

- Redesign the broader interface.
- Refine typography, layout, text, and controls.
- Establish the hacked, stolen, unfinished visual identity.
- Preserve the separation of facial feature selections.
- Preserve previously verified application functionality.


#### 5D — RIPLEY Refinement

- Evaluate RIPLEY under daylight, low light, and backlighting.
- Explore shadow recovery, adaptive exposure, gamma,
  and preview opacity to preserve facial visibility.
- Maintain the distinctive RIPLEY palette and degraded
  imaging aesthetic.
- Avoid requiring specific environmental lighting.
- Preserve real-time performance.


### Phase 6 — Atmospheric Graphics
STATUS: DEFERRED

- Introduce independent scanning graphics.
- Explore intermittent lines and changing numerical readouts.
- Introduce meaningless computational activity and code.
- Explore temporary striped bars and visual obstructions.
- Create the impression of facial analysis without requiring
  actual biometric analysis.
- Keep atmospheric graphics independent of core functionality.
- Maintain interface readability and performance.


### Phase 7 — Branded Webcam Authorization
STATUS: DEFERRED

Complete after the overall V2 visual identity is established.

- Replace the functional authorization placeholder.
- Integrate authorization into the established branding.
- Preserve verified camera permission logic.
- Trigger the browser's native permission request through
  explicit user interaction.
- Maintain genuine transparency regarding webcam access.


## 06. Application Architecture

index.html
    Interface structure and editable text.

style.css
    HUD design, layout, typography, colors, and styling.

main.js
    Application interaction, selection state, and coordination.

webcam.js
    Camera authorization, activation, deactivation,
    and video input.

filters.js
    RIPLEY and future interchangeable video treatments.

face-parts.js
    Facial feature definitions, artwork, and selection data.

export.js
    Independent avatar composition, rendering, and download.


### Proposed Artwork Directory Structure

To be established when original drawings are available.

reference-drawings/
    eyes/
    noses/
    mouths/

assets/
    hud/
        eyes/
        noses/
        mouths/
    export/
        eyes/
        noses/
        mouths/


### Artwork Pipeline

1. Artist produces original hand-drawn facial features.
2. Original drawings are digitally imported and preserved.
3. Drawings are converted into schematic SVG line artwork
   for the HUD.
4. Corresponding raster artwork is developed for export.
5. HUD and export assets are linked through shared feature IDs.
6. Selected features are assembled into downloadable avatars.
7. All feature combinations are tested.


### Architectural Requirements

- Maintain shared selection state for HUD and export.
- Allow each facial feature to have two independent visual
  representations: HUD artwork and export artwork.
- Keep original reference drawings separate from final assets.
- Keep artwork replaceable without rewriting selection logic.
- Keep webcam processing independent of avatar export.
- Keep filters and their parameters interchangeable.
- Keep interface text easily editable.
- Keep decorative graphics independent of functional controls.
- Allow placeholders to be replaced without restructuring
  underlying application logic.


## 07. Webcam Authorization and Privacy

- Request camera access only after explicit user interaction.
- Use the browser's getUserMedia() API.
- Request video access only, not microphone access.
- Process webcam footage locally within the browser.
- Do not record, store, or transmit webcam footage.
- Allow users to deactivate the camera.
- Properly release camera resources when deactivated.
- Handle denied permissions and unavailable cameras gracefully.
- Allow avatar creation without webcam access.
- Never include webcam imagery in downloaded avatars.
- Support localhost during development and HTTPS when published.

The browser's native camera permission interface cannot
be replaced by custom project branding.


## 08. Development Environment

- Visual Studio Code
- OpenAI Codex
- HTML, CSS, and JavaScript
- SVG and PNG artwork
- Live Server
- GitHub Desktop
- GitHub


## 09. V2 Scope Limitations

The following are outside the scope of V2:

- Facial tracking
- Facial recognition
- Biometric identification
- Facial morphing
- Webcam recording
- Webcam image inclusion in downloaded avatars
- Real-world identity verification circumvention
- TouchDesigner integration


## 10. Development and Archival Workflow

README.md
    Current creative direction, approved requirements,
    technical constraints, and development roadmap.

AGENTS.md
    Persistent instructions governing Codex's approach
    to implementing and modifying the application.

Git Commits
    Historical record of completed and tested developments.

Original Artwork
    Preserve artist-created reference drawings independently
    of processed HUD and export assets.

Maintain this README as a consolidated living document.
When approved decisions change, revise the relevant section.

Distinguish planned functionality from completed work.

Do not treat the roadmap as authorization to implement
every phase simultaneously.


## 11. External References and Attribution

### Yautja — Pete Hottelet

https://github.com/petehottelet/yautja

Copyright (c) 2026 Pete Hottelet
Licensed under the MIT License.

The RIPLEY webcam treatment in Cyberpunk Avatar Faker V2
is adapted from Yautja's original RIPLEY palette and
thermal image-processing techniques.

The implementation has been adapted for real-time,
browser-based JavaScript processing without Python,
machine learning models, or external dependencies.

The original copyright and MIT license are retained
within filters.js.

Original license:
https://github.com/petehottelet/yautja/blob/main/LICENSE

Additional public attribution will be included on the
portfolio website when the project is published.
