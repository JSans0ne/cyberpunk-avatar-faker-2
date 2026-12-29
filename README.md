# cyberpunk-avatar-faker-2

# CYBERPUNK AVATAR FAKER — V2

## Creative Concept

An interactive identity fabrication terminal situated within
a fictional cyberpunk dystopia, where individuals construct
false digital identities in response to pervasive facial
identification and surveillance systems.

V2 introduces the audience's live image into the experience
while maintaining the separation between their actual identity
and the fabricated avatar they construct.

## Development Goals

- Preserve V1 as an independent, playable project.
- Introduce real-time webcam input.
- Adapt the Yautja RIPLEY filter for live video processing.
- Overlay independently selectable facial features onto the
  webcam image.
- Retain the existing HUD design during initial development.
- Preserve the separation of eyes, nose, and mouth selections.
- Export the selected features as an assembled avatar on black,
  independent of the webcam image.
- Eventually upgrade the exported facial artwork to a frosted,
  pixelated, low-resolution raster aesthetic.
- Develop a hacked, salvaged, and imperfect cyberpunk interface.
- Introduce atmospheric scanning graphics after establishing
  the core functionality.

## Development Process

### Phase 1 — Foundation
- Establish an independent V2 repository.
- Transfer the functional V1 code without modifying the original.
- Separate the application into modular files.
- Verify all existing functionality.

### Phase 2 — Webcam Integration
- Implement browser-based webcam access.
- Introduce live video behind the existing facial feature HUD.
- Establish responsive positioning and scaling.
- Overlay selectable facial features without facial tracking.

### Phase 3 — Image Processing
- Adapt Yautja's RIPLEY image treatment for real-time
  browser-based processing.
- Establish an interchangeable filter system.
- Test visual quality and performance.

### Phase 4 — Avatar Export
- Preserve the existing facial feature selection system.
- Assemble selected components into a complete avatar.
- Export the fabricated face independently of webcam footage.
- Verify image quality and anatomical composition.

### Phase 5 — Visual Development
- Redesign the HUD and typography.
- Develop upgraded raster facial artwork.
- Retain simplified line drawings within the selection interface.
- Create visual contrast between the selection interface and
  the downloaded avatar.
- Explore frosted imagery, rounded pixels, dithering,
  degraded resolution, and imperfect digital textures.

### Phase 6 — Atmospheric Graphics
- Introduce intermittent scanning lines and numerical readouts.
- Explore meaningless computational activity and diagnostic code.
- Introduce temporary visual obstructions over facial features.
- Balance atmospheric activity with interface usability.

## Proposed File Structure

index.html      — Interface structure and text
style.css       — Visual design and HUD styling
main.js         — Interaction and selection logic
webcam.js       — Webcam access and video processing
filters.js      — Interchangeable image treatments
face-parts.js   — Facial feature artwork and data
export.js       — Avatar assembly and image export
assets/         — Artwork, textures, and other visual resources

## Development Environment

- Visual Studio Code
- OpenAI Codex
- HTML, CSS, and JavaScript
- Live Server
- GitHub Desktop
- GitHub

## Development Principles

- Establish functionality before redesigning aesthetics.
- Maintain independent and replaceable application components.
- Test each development phase before proceeding.
- Preserve working versions through Git commits.
- Avoid unnecessary external dependencies.
- Keep webcam processing local to the browser.
- Do not include webcam footage in downloaded avatars.

## V2 Scope Limitations

- No facial tracking required.
- No facial morphing.
- No real-world identity verification or circumvention functionality.
- No TouchDesigner integration at this stage.

## External References

Yautja by Pete Hottelet
https://github.com/petehottelet/yautja

Retain applicable license notices and attribution for any
adapted source code.

