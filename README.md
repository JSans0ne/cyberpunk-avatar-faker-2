
# CYBERPUNK AVATAR FAKER — V2

## 01. Creative Concept

An interactive identity fabrication terminal situated within
a fictional cyberpunk dystopia, where individuals construct
false digital identities in response to pervasive facial
identification and surveillance systems.

V2 introduces the audience's live image into the experience
while maintaining a separation between their actual identity
and the fabricated avatar they construct.

The interface should eventually feel like stolen, hacked,
unfinished identity fabrication technology.

This project is a fictional artistic experience, not a tool
for real-world identity verification circumvention.


## 02. Development Philosophy

FUNCTIONALITY FIRST. CREATIVE DESIGN SECOND.

- Preserve V1 as an independent, playable project.
- Develop V2 in its own repository.
- Retain the existing V1 design during functional development.
- Establish and test core functionality before redesigning.
- Introduce temporary placeholders only when structurally
  or functionally necessary.
- Make visual elements and application systems independently
  replaceable wherever practical.
- Avoid unnecessary dependencies and complexity.
- Test each development phase before proceeding.
- Preserve successful development milestones through Git.
- Do not implement later phases prematurely.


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

### Selection Interface

- Cyan and orange line-drawn facial elements.
- Retain the abnormal separation between eyes, nose, and mouth
  established in V1.
- Hacked, salvaged, imperfect cyberpunk visual language.

### Downloaded Avatar

- Selected facial elements assembled into a complete face.
- Black background.
- More natural anatomical spacing than the selection interface.
- Preserve an element of surprise in the assembled result.
- Eventually upgrade the facial artwork from line drawings
  to soft raster and pixel-based imagery.

### Artistic References

- Rounded, low-resolution pixels inspired by DOOM-era
  video game portraits.
- Frosted, degraded photographic imagery.
- Dithering and imperfect digital textures.
- Avoid literal robotic anatomy or exposed machinery.

These aesthetic developments are deferred until the
functional foundation is complete.


## 05. Development Roadmap

### Phase 1 — Foundation

- Establish the independent V2 repository.
- Transfer the working V1 application into V2.
- Leave the original V1 repository untouched.
- Organize the application into modular components.
- Verify that existing functionality and appearance
  remain unchanged.

### Phase 2 — Webcam Integration

- Implement browser-based webcam access.
- Introduce live video behind the existing HUD.
- Establish responsive video positioning and scaling.
- Preserve independent facial feature selection.
- Display selected line-drawn features over live video.
- Use fixed positions without facial tracking.
- Establish camera authorization and deactivation.
- Use simple functional placeholders where necessary.
- Preserve avatar creation without webcam access.

### Phase 3 — RIPLEY Image Processing

- Adapt the Yautja RIPLEY image treatment for real-time
  browser-based video processing.
- Retain the relevant visual characteristics of RIPLEY
  without requiring the complete Python processing pipeline.
- Establish an interchangeable filter system.
- Test visual quality and performance.
- Retain applicable source-code attribution and licensing.

### Phase 4 — Avatar Export

- Preserve the existing V1 export functionality.
- Assemble the independently selected facial elements into
  a complete avatar on a black background.
- Keep the export renderer independent of the HUD renderer.
- Exclude webcam footage, interface controls, and decorative
  HUD graphics from the exported image.
- Verify composition, resolution, and download functionality.
- Prepare the export renderer for future raster artwork.

### Phase 5 — Creative Visual Development

Begin only after the functional foundation is verified.

- Redesign the HUD.
- Refine typography and interface language.
- Develop the hacked, stolen, and unfinished visual identity.
- Refine the line-drawn facial selection artwork.
- Develop upgraded raster facial artwork for avatar exports.
- Establish visual contrast between the selection interface
  and the assembled downloaded avatar.
- Refine the RIPLEY treatment as needed.

### Phase 6 — Atmospheric Graphics

- Introduce independent scanning graphics.
- Explore intermittent lines and changing numerical readouts.
- Introduce meaningless computational activity and code.
- Explore temporary striped bars and visual obstructions.
- Create the impression of facial analysis without requiring
  actual biometric analysis.
- Keep atmospheric graphics independent of core functionality.
- Maintain interface readability and performance.

### Phase 7 — Branded Webcam Authorization

Complete the creative design of the webcam authorization
experience after the overall V2 visual identity is established.

- Replace the functional authorization placeholder.
- Integrate the authorization screen into the project's
  established branding and visual language.
- Preserve the previously verified camera permission logic.
- Trigger the browser's native camera permission request
  through explicit user interaction.
- Maintain genuine transparency regarding webcam access.

The branded authorization interface should be among the
final creative implementations.


## 06. Application Architecture

The following is a proposed modular file structure.
Adjustments may be made where technically appropriate.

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

assets/
    Raster artwork, textures, fonts, and visual resources.

### Architectural Requirements

- Separate visual presentation from application logic.
- Maintain a shared selection state for the HUD and export.
- Allow HUD artwork and exported artwork to differ visually
  while representing the same selected facial elements.
- Keep webcam processing independent of avatar export.
- Keep interface text easily editable.
- Keep filters interchangeable.
- Keep decorative graphics independent of functional controls.
- Allow placeholders to be replaced without restructuring
  the underlying application.


## 07. Webcam Authorization and Privacy

- Request camera access only after explicit user interaction.
- Use the browser's getUserMedia() API.
- Request video access only, not microphone access.
- Process webcam footage locally within the browser.
- Do not record, store, or transmit webcam footage.
- Allow the user to deactivate the camera.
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

Maintain this README as a consolidated living document.
When approved decisions change, revise the relevant section
rather than accumulating contradictory addendums.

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

