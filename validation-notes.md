# Scroll camera verification

The live preview renders the Ilé-Ayé terrain and particle field. The internal three-page ScrollControls container accepts scroll input; moving it downward visibly raises the camera through the particle field without a hard positional jump. The camera rig uses `THREE.MathUtils.damp` for both position and look target, layered after ScrollControls damping, to maintain a cinematic eased response.

At the end of the internal journey, the camera settles into the elevated final view with the ground mostly below the frame and a sparse particle field remaining in view. This confirms the intended ascent from the initial low-earth framing through the higher keyframes.

## Threshold verification

The refreshed browser preview initially displayed a black canvas while the browser console reported no client-side error. Further live inspection is required before the threshold transition can be signed off.

The root cause was an incompatible assumption about the Sparkles shader material. The particle transition now updates the supported color and opacity buffer attributes directly; the repaired preview again renders the warm terrain and dust field at the beginning of the journey.

Scrolling into the threshold interval raises the camera through a visibly denser particle field while the background and fog evolve into muted violet. The scene changes continuously rather than cutting between color states, producing the intended threshold effect.

## Òrun verification

The live end-state successfully shifts into the deep #0a0a1f cosmic space with a sparse field and three colored abstract presences. The initial placement brought the forms too close together in the final view, so the final camera-look staging and light-form spacing will be refined to make their encounters read in clearer sequence from offsets 0.8 to 1.0.

After the refinement, the final browser frame shows the teal flowing form and violet pulsing form clearly separated on opposite sides of the cosmic field. The gold sharp form is staged earlier in the final ascent via its earlier reveal and leftward camera target, so the path now reads as a succession rather than a single clustered tableau.

## Final compliance audit

The live preview begins with the warm low terrain and upward dust field, then reaches a visibly violet, denser threshold state without an abrupt screen cut. These checks were completed after restoring the exact requested final camera position `[0, 8.5, -1]` in the source.

After ScrollControls damping settled at the final frame, the violet pulsing form was visible at the focal point and the teal flowing form remained at the edge of frame; the sharp gold presence is encountered earlier in the 0.8–1.0 ascent. This confirms the intended sequential staging rather than a simultaneous cluster.

## HTML label overlay verification

The live preview continues to render the canvas correctly with the overlay mounted, and the browser console is free of new errors. The three label slots deliberately render no visible text because their values are empty until approved Yoruba praise-names or proverbs are supplied.

## Post-processing verification

After adding the requested Bloom and Vignette, a fresh browser session renders a black canvas without reporting a client-side error. The scene and post-processing packages build successfully, but the post-processing render target is not producing visible output in the preview runtime; a compatibility adjustment is required before this feature can be considered complete.

Using an unsigned-byte composer framebuffer resolved the preview compatibility failure. A fresh browser session now renders the warm terrain and Bloom-enhanced particle field, and scrolling through the dense threshold keeps the glow visible with no observable canvas interruption. The requested Bloom properties remain at intensity `1.2`, luminance threshold `0.15`, and luminance smoothing `0.9`; particle budgets are unchanged.

The automated browser’s `requestAnimationFrame` sample reports approximately 14.7 FPS before particle tuning and 11.6 FPS afterward, despite visibly successful rendering. Because this remote inspection context is background-throttled, the figures are not reliable as an end-user device benchmark. The project still prioritizes the requested Bloom properties and has reduced particle budgets plus removed per-frame particle-buffer rewrites, the first appropriate performance lever before reducing glow quality.

## Abstract resist-pattern verification

The opening Ilé-Ayé frame keeps the broken-diamond ground signature quiet and earth-bound. In the Veil interval, the same geometry appears with restrained violet translucency within the particle field, reading as an abstract visual signature rather than literal fabric or surface decoration.

## Realm backdrop verification

The live opening frame shows the new amber sky shell behind the silhouettes and foreground particles, adding depth without competing with the terrain. Scrolling into the Veil changes that distant field smoothly toward its slower indigo-olive haze layer; the background remains visually separate from the foreground particles, creating a clear depth stack.

At the settled Òrun end state, the procedural stellar-nebula shell is visible behind the light-forms and sparse foreground particles. Its low-frequency drift is visually slower than the foreground sequence, preserving the requested layered parallax effect in the wide cosmic frame.

## Final full-scene audit

The latest live audit confirms the opening Ilé-Ayé composition contains the low-amplitude simplex terrain, dark horizon forms, amber point-lit atmosphere, rising warm particles, ground signature, and slower backdrop. The middle scroll position blends the palette and atmospheric layers continuously toward the Veil; there is no visible cut in the camera or background handoff.

At the final Òrun frame, the deep cosmic backdrop, sparse foreground stars, and the teal and violet light-form encounters are visibly staged against the star-nebula shell; the earlier gold encounter belongs to the preceding final-scroll segment. The HTML label nodes remain deliberately empty because the user has not yet provided approved praise-names or proverbs, as required.

## Òrun light-form motion refinement

The final realm renders correctly after the animation revision. The implementation now uses a held, irregular jump sequence for the gold lightning form, a continuous multi-sine drift path for the teal water form, and minimal positional drift with slow scale-and-glow breathing for the violet radiant form. These timing models are intentionally non-overlapping so the motion personalities read distinctly.

A settled Òrun-frame inspection showed the water form continuing its smooth path while the radiant form remained centered and breathing, with no runtime errors in the browser console. The lightning form’s irregular held-jump model is isolated in its own deterministic state sequence and does not introduce continuous generic wobble.

## Ambient audio verification

The live preview initially renders the small control as `Sound off`, confirming that audio is muted by default. A browser-driven click changes the control to `Sound on` through the intended user gesture, exercising the autoplay-safe playback path. The mixer uses the scroll ranges 0.24–0.55 for the earth-to-Veil handoff and 0.68–0.82 for the Veil-to-Òrun handoff, with continuous volume damping rather than a hard audio cut.

With sound enabled at the Ilé-Ayé start, the drone is playing at `0.19` while the Veil and Òrun tracks are at `0.00`. At scroll offset `0.40`, the measured Earth and Veil volumes settle at `0.094` and `0.096` respectively, demonstrating the intended midpoint crossfade. At offset `0.90`, the Òrun layer reaches `0.185`, with Earth and Veil reduced to `0.002` and `0.004`; all three tracks remain looped and playing so reverse-scroll transitions remain continuous.

Finally, selecting `Sound off` returned the button’s pressed state to `false`. After the fade-out window, each audio element reported `volume: 0` and `paused: true`, confirming that opt-out is silent and releases active playback rather than merely lowering its gain.

After the final visual refinements, a fresh preview again reports the control unpressed and all three preloaded tracks paused at `volume: 0`. The desktop and 375px mobile entry frames both retain the visible solar glyph/wordmark, poetic caption, compact journey index, and small audio toggle. The Veil also gains a restrained breathing ring during the threshold interval, while the horizon uses only abstract low-poly terrain masses to avoid literal or game-like silhouettes.

The viewport-level editorial readout updates correctly as the internal scroll reaches the threshold: at offset `0.42` it reports `The Veil`, index `02`, and the caption “Ascend slowly. The veil is listening.” while exactly one index marker is active. Sound remains off during this visual-only scroll test.

## Scroll regression investigation

After moving the editorial chrome outside the transformed ScrollControls canvas so it remained viewport-anchored, the full-screen `.editorial-overlay` defaulted to `pointer-events: auto` and intercepted wheel/touch input. The live hit-test confirmed the overlay owned the center of the viewport while the ambient control was off; a real downward scroll failed globally but succeeded only through the fallback nested scroll path. The overlay is now being made explicitly non-interactive while the sound button remains interactive.

## Scroll-loss regression fix

The regression was caused by the viewport-anchored editorial section sitting above the canvas with default `pointer-events: auto`; it captured the center hit area and blocked wheel/touch delivery to ScrollControls. Setting `.editorial-overlay` to `pointer-events: none` leaves the sound toggle explicitly interactive while allowing the scroll container beneath it to receive input. Live testing now advances from Ilé-Ayé into the Veil with sound off, then continues scrolling with sound on; the Sound on state and Veil transition remain intact.

The repaired preview was tested again at the end of the journey: a real downward scroll while Sound on reached Òrun and updated the editorial readout to `03 / 03`; the sound toggle remained clickable and returned to Sound off at the end state. This confirms that the overlay no longer blocks scroll or control interaction in either audio state.

## First-scroll intro verification

A fresh preview opens on a full black screen with the centered `scroll to begin` invitation visible at opacity `1`, with the intro layer using `pointer-events: none` so it cannot block the journey. A real downward scroll immediately advanced the internal ScrollControls journey into the Veil and removed the intro copy from the visible page content. The audio toggle remained present and muted.

The intro was also visually checked at a 375×812 phone viewport. The black field remains full-screen, the invitation stays centered with compact typography and short rule accents, and the layout does not collide with the existing scene controls.

## Responsive input validation in progress

A fresh desktop preview accepted a small internal scroll gesture: the intro dismissed and the readout advanced to the Veil (`02 / 03`) while the sound control remained available. The browser reports the global page is intentionally locked and ScrollControls handles the nested scroll surface, which is expected for this full-screen installation.

The active desktop preview reports a `1280 × 1100` CSS canvas matching the viewport, a `1265 × 1100` nested ScrollControls surface, a 3-page scroll height of `4400`, and a 22px right/top audio-toggle inset. The intro is dismissed with `opacity: 0` and remains non-interactive. A fresh 320×700 responsive capture keeps the black intro and centered invitation legible with no clipping or overlay collision.

A fresh session received synthetic touchstart/touchmove events on the ScrollControls surface and then a 720px native scroll-container movement. The intro dismissed, the surface advanced from `scrollTop: 1` to `721`, and the surface remained `overflow-y: auto` with default touch handling. This confirms the touch dismissal path and native mobile scroll mechanics are not blocked by the intro or overlays.

A subsequent incremental browser scroll gesture advanced the same nested surface further through the Veil while the audio remained off; the composition and fixed controls stayed in place. This is consistent with trackpad-style input using the browser’s native vertical scrolling on the ScrollControls element.

The native ScrollControls surface was then moved with smooth incremental scrolling to the final chapter; the editorial readout reached `03`, the intro stayed hidden, the audio toggle remained visible at a 22px top/right inset, and the canvas retained its full CSS dimensions. The touch-style path therefore reaches Òrun without a camera or overlay collision.

## Narrow mobile input and framing verification

An isolated Chromium session emulated a 320×700 mobile viewport at DPR 1. Real CDP touch swipes advanced the nested ScrollControls surface from the intro through Ilé-Ayé, the Veil, and Òrun; the intro dismissed on the first touchmove and the readout progressed through `01`, `02`, and `03`. Fine-grained CDP mouse-wheel deltas (trackpad-style increments) also progressed through all three readouts and settled in Òrun. At the narrow viewport the canvas measured exactly `320 × 700`, the scroll surface remained `overflow-y: auto` with `touch-action: auto`, and the fixed toggle, masthead, caption, and journey index stayed within the viewport. The responsive camera helper now uses FOV `58` for narrow portrait screens and preserves FOV `48` elsewhere; unit tests and a post-update 320px end-state capture pass.

## Performance and initial loading validation

A controlled headed Chromium session under Xvfb measured the desktop viewport at 1280×720 and DPR 1. Entry, Veil, and Òrun each sustained 60.4–60.5 fps over 3.5-second samples, with median/p95 frame times of 16.7–16.8ms, no frames over 20ms, and roughly 0.41s of script time across the sample. Bloom remains exactly `intensity 1.2`, `luminanceThreshold 0.15`, and `luminanceSmoothing 0.9`; no Òrun particle reduction was necessary.

The inline boot loader was observed at 120ms after navigation as a visible black screen with “preparing the passage” while React had not yet mounted, then at 2.0s as `is-ready`, opacity 0, hidden, with the Canvas mounted and fonts reported loaded. The handoff prevents a blank flash while preserving the existing “scroll to begin” intro.

A fresh live preview after the scene-ready loading refactor mounted the Canvas and accepted a real nested scroll gesture into the Veil (`02 / 03`) without the earlier ScrollControls regression. The boot handoff was verified separately in mobile emulation: it showed a black preparation state before React mount, then hid after the Canvas and fonts were ready. The stable callback avoids triggering a Home rerender during Canvas initialization.

## Post-loader mobile regression

After stabilizing the Canvas callback, a clean 320×700 mobile emulation with SwiftShader WebGL verified the complete handoff. At the early sample, the black boot loader was visible before React mounted. After readiness, the loader was `is-ready`, opacity 0, and hidden; the intro then dismissed on the first touch gesture. The Canvas measured exactly 320×700 and the nested ScrollControls surface measured 2,800px with `overflow-y: auto` and `touch-action: auto`.

Seven real CDP touch swipes advanced scrollTop from approximately 1 to 2,100; the editorial readout moved from 01 to 02 to 03 and the realm label advanced from Ilé-Ayé to The Veil to Òrun. At every sample, the sound toggle, masthead, caption, and journey index remained inside the 320px viewport with 14–16px edge clearance. The earlier null scroller result came from a blocklisted WebGL context in the Xvfb probe, not the application; the clean software-WebGL probe mounted the actual ScrollControls surface successfully.

## Three.js constellation visual check

The Òrun end-state was captured after dismissing the intro and moving the live ScrollControls surface to its maximum offset. The native Three.js constellation field rendered as crisp colored point nodes connected by thin emissive line segments, with gold, teal, and violet groupings layered behind the abstract light forms. The capture measured 1280px canvas width and the journey readout was `03 / Òrun`; no hand-sketched overlay was used.

## Post-constellation mobile/touch regression

A clean 360×740 software-WebGL mobile emulation accepted six authentic touch swipes. The nested ScrollControls surface remained `overflow-y: auto` with `touch-action: auto`; scrollTop advanced from 1 to 2,220, and the readout progressed 01 → 02 → 03 with realm labels Ilé-Ayé → The Veil → Òrun. The Canvas remained exactly 360×740. The final Òrun capture showed the Three.js constellation line-and-node geometry behind the light forms, with the sound toggle and masthead inside the viewport and no visible constellation clipping.

## Full regression and sound-button stress audit

The sound control was audited with trusted pointer clicks. Initial state remained muted with three paused audio elements. Sound on changed the button to `Sound on`, `aria-pressed=true`, and started the Earth layer at approximately 0.173 volume while all audio sources reported no media errors. The issue found was that muting used the same slow damping as fade-in, leaving the active layer playing at low volume after the prior wait window. The fix uses a faster mute damping constant and clamps tracks below 0.01 to volume 0 and `pause()`.

A stress probe then sent 24 alternating wheel deltas through the journey and six rapid sound toggles. Scroll position advanced through Ilé-Ayé into The Veil, the UI remained responsive, and after the final mute all three tracks were paused at volume 0. TypeScript, unit tests, and production build passed; no new runtime errors appeared after the fix.

## Post-fix mobile and input stress regression

After the faster mute lifecycle fix, a clean 360×740 emulation accepted five authentic touch swipes and twelve fine-grained wheel deltas. The native ScrollControls surface stayed `overflow-y: auto` with `touch-action: auto`; the journey reached Òrun at scrollTop 2220, and both touch and wheel movement were confirmed. Canvas sizing remained exactly 360×740. At the end state, the sound button remained within bounds at 14px from the right edge; toggling it produced `Sound on` / `aria-pressed=true`, then `Sound off` / `aria-pressed=false`, with the final audio state silent and paused. Editorial masthead, caption, and journey index remained inside the viewport.

## Built landmark visual validation

The staged desktop captures confirmed that the new geometry reads as actual built substance rather than particle effects. The Ilé-Ayé frame contains five distinct dark faceted standing stones arranged in a shallow shrine circle around the camera path. The Veil frame shows two tall capped pillars and a heavy lintel clearly framing the ring and particle transition as a gate. Both structures remain abstract and non-figurative while preserving the intended sparse installation composition.

At the Òrun end state, the gold, teal, and violet encounters each sit above a low, layered hexagonal altar platform with a dark stone base and restrained realm-tinted cap. The platforms add scale and grounding while leaving the light forms, constellations, and background stars unobstructed.

The final 360×740 mobile pass reached the Òrun stage through six touch swipes. Canvas size remained 360×740 with `touch-action: auto`; the compact sound control, caption, and journey index all stayed within viewport bounds. The mobile capture shows the altar bases below the teal and violet encounters without overlay collisions or clipping.

## Landmark performance assessment

The sandbox exposes only Mesa llvmpipe, a CPU software renderer, rather than representative laptop GPU hardware. Its 8.7–19.2fps synthetic samples are therefore not suitable as device performance measurements and were not used to judge the experience. The landmark implementation was reviewed for its controllable cost: it adds only static, low-segment lathe/cylinder/dodecahedron meshes, no new particle systems, no new render targets, no new shadow casters, and no post-processing changes. Bloom remains unchanged. A physical mid-range-laptop GPU check remains the appropriate final performance confirmation before publishing.

## Direct live landmark recheck

The current managed preview was reopened after the report that the landmark change was absent. A real nested scroll gesture dismissed the intro and advanced the live scene into the Veil. The two tall faceted gate pillars and horizontal lintel were visibly rendered around the existing Veil ring, confirming that the latest live runtime contains the threshold structure rather than the pre-landmark scene.

Continuing that same live preview to the Òrun end-state visibly showed the dark, layered altar platforms beneath the teal and violet light-form encounters. The page index reached 03 / Òrun and retained the sound control, confirming the active runtime also includes the celestial grounding geometry.

Returning the managed preview to the opening stage visibly showed multiple tall, faceted dark standing stones rising from the Ilé-Ayé terrain in front of the horizon. The page index returned to 01 / Ilé-Ayé, completing the direct live confirmation of all three requested landmark additions.

## Interactive Òrun close-up validation

The live preview was advanced through the nested ScrollControls surface to Òrun. A direct pointer click on the rendered violet light-form opened its close-up sequence and then revealed the `Àjàlá` panel after the damped camera reached the target. Its praise context, proverb, translation, and supplied meaning all matched the approved content. The gold and teal contextual records were then opened through the keyboard-accessible `01` and `02` controls; their panels rendered `Àjàgùnmàlè` with `Bí agbadò bá gbóná, àgbàdo ò leè ta`, and `Àríké` with `Ilé la ti n ko eso re ode`, respectively, along with the approved English translation and context.

The scroll surface was at `scrollTop: 3300` before a teal close-up. An intentional nested-scroll attempt while its panel was open left the form panel active and restored `scrollTop: 3300`, confirming the journey is locked during focus. Both the explicit return action and Escape closed their panels; immediately after return, the scroll surface remained at `3300`, the selection controls became available again, and a normal upward scroll resumed the path into The Veil. A trusted post-return sound-toggle click still changed the control to `Sound on`; the Òrun track reached `0.19` volume while the Earth and Veil tracks remained at `0`.

The focused panel uses a fixed 14px mobile-safe inset, `max-height` constrained to the dynamic viewport, and an internal overflow region below 700px. A clean 360×740 responsive capture confirmed the installation’s loading/intro composition remains within the viewport after the overlay additions. TypeScript check passed; Vitest reported 3 files and 6 tests passing, including the new Òrun interaction data tests; and the production build passed. The known build-size advisory remains unchanged and no fresh runtime error was observed in the newly exercised selection, return, and audio paths.

## Narrow focus and post-return crossfade validation

The active preview was also exercised at a genuine 360×740 responsive touch-emulation viewport, with a live nested ScrollControls element measured at `scrollHeight: 2960`, `clientHeight: 740`, and `overflow-y: auto`. At the Òrun end (`scrollTop: 2220`), the selection controls were available. A trusted pointer activation of the teal control opened the `Àríké` information panel after its close-up transition. The panel measured left/right 14px insets (`331px` wide), top/bottom coordinates 402/726, and `overflow-y: auto`; its full supplied meaning remained present.

While focused, forcing the nested scroll surface to `0` was restored to `scrollTop: 2220`. A trusted Escape key return closed the panel and left that exact `2220` position unchanged. The post-return audio control then started the Òrun bed at approximately `0.147`, with Earth and Veil at `0`. After scrolling back to the Veil range, the Veil layer rose to approximately `0.127` while Òrun smoothly reduced to `0.057` and Earth stayed at `0`, confirming the crossfade continues correctly after a focused return.

## Identity-led title sequence validation

A fresh live preview opened on the black loading-to-intro handoff and visibly rendered the serif title `Òrun / Ilé-Ayé`, the eyebrow `A light installation`, the subtitle `The earth remembers the shape of light.`, and the line `scroll to begin`. The title sequence reads as a centered identity moment rather than a bare instruction, with gold accent punctuation and staggered entrance motion. A first nested ScrollControls gesture dismissed the intro and advanced the journey into `The Veil` (`02 / 03`), confirming the expanded overlay still fades out on first scroll without blocking the existing passage. TypeScript and Vitest had already passed after the markup/style update; the production build then completed successfully with only the existing bundle-size advisory.

The direct 360×740 preview inspection showed the full title `Òrun / Ilé-Ayé`, subtitle, and prompt within the viewport with no clipping: the title remained on one readable line, the subtitle wrapped naturally to two short lines, and the prompt retained its horizontal rules and safe side spacing.

## Automatic opening validation

A fresh preview opened with `Sound on` already active after the loading handoff, confirming the audio start request is now automatic. The title sequence displayed the installation identity and the non-blocking `begin the passage` cue. After waiting through the timed handoff without scrolling, the title overlay disappeared and the main Ilé-Ayé scene was visible while audio remained on; the existing scene chrome returned to `Ilé-Ayé`, confirming the automatic transition.

## Actual ending validation

A live nested-scroll jump to the terminal position displayed `The passage continues`, `What is carried forward remains.`, the closing line, the attribution note, `GitHub ↗`, `Manus ↗`, and `↑ Scroll back up to revisit`. The selection controls remained present but separate, and the browser exposed both links as real anchors. The end-state therefore replaces the former silent stop at `03 / 03` with a readable closing frame while preserving the ability to revisit by scrolling upward.

## Autoplay fallback validation

After the playback-result change, a fresh live preview attempted audio at the loading handoff. This browser session rejected automatic playback under its autoplay policy, and the control correctly remained `Sound off` with the `Play ambient sound` affordance rather than falsely reporting `Sound on`. The existing trusted-toggle path remains the recovery mechanism; when permitted by the browser, the same start promise resolves and the control changes to `Sound on`.

## Automatic opening, page-turn, ending space, and site chrome refinement

The loading handoff now makes a real audio start attempt immediately after canvas/font readiness. The start function returns a success result for the tracks; when this browser rejects audible autoplay, the UI remains `Sound off` and the trusted control is available instead of falsely claiming playback. The title sequence uses a timed handoff and a GPU-friendly perspective page sheet that rotates away with an eased 1.18-second turn when the passage begins.

ScrollControls was extended from 3 pages to 3.55 pages while preserving normalized camera keyframes, giving the terminal closing state more breathing room. The closing content now sits low over a transparent star-field gradient so the Òrun orb/platform stays visible above it. Added `orun-favicon.svg`, the branded document title, full description, Open Graph/Twitter metadata, and an uploaded Òrun realm screenshot at `/manus-storage/orun-og-realm_e81b4e96.webp` for sharing.

TypeScript and Vitest passed with 3 files and 6 tests. The first production build exposed a Vite EISDIR issue caused by a relative canonical `/` reference; removing that incompatible reference resolved the failure, and the subsequent production build passed. The remaining large-chunk advisory is unchanged.

## Page-turn, extended ending, and site-chrome revalidation

After the scroll-native change, a fresh terminal preview showed the Òrun glowing orb and its platform in the upper portion of the viewport, with the closing content occupying the lower dedicated section rather than covering the platform. The page index remained `03 / 03`, and the closing copy, attribution, links, and revisit hint were present. The opening still presented the title handoff cue. TypeScript and Vitest remained green after wiring the `Scroll html` ending section; the earlier metadata/favicon build was corrected for Vite’s canonical-path handling and the production build passed before this final scene relocation.

The live document-head inspection returned title `Òrun / Ilé-Ayé`, the expanded description, favicon `/orun-favicon.svg`, Open Graph image `/manus-storage/orun-og-realm_e81b4e96.webp`, Open Graph title `Òrun / Ilé-Ayé`, and Twitter card `summary_large_image`.

The live page-turn element inspection found animation name `page-turn-away`, duration `1180ms`, and a finished 3D transform matrix corresponding to the rotated sheet after the automatic handoff. This confirms the CSS transition is mounted and completes as intended in the rendered preview.

## Terminal composition and glow regression fix

The supplied reference identifies the desired copy region above the purple orb, in the open star field. The closing section was moved to the upper portion of its dedicated final section with mobile-safe top padding, and the terminal shading layer was removed entirely. The fresh live terminal capture shows the closing headline in the upper star field with the purple orb and altar visible below it; the closing text no longer occupies the platform area. The purple form’s pulse code remains time-driven at the terminal offset, with its normal breathing light intensity and emissive material values no longer covered by a terminal overlay gradient.

## Mobile terminal placement recheck

A fresh 360×740 preview capture after the final CSS adjustment confirmed the responsive scene remains within the viewport and the existing mobile chrome stays in bounds. The terminal composition rule now places the closing block in the open star field above the purple altar, matching the supplied green-marked area, while the orb remains governed only by its existing time-based pulse and emissive intensity path. The terminal overlay no longer contributes a dimming gradient or opacity layer over the orb.

## Elevated orb and separated final copy verification

After the terminal scroll damping settled in the active preview, the violet orb rendered in the upper portion of the final viewport, with its bright breathing emissive treatment intact. The platform stayed fully visible beneath it. The closing eyebrow, headline, supporting copy, attribution, links, and revisit hint rendered below the platform in a separate star-field band, leaving a substantial visual gap between the orb/altar and the title. This layout matches the requested final hierarchy: orb above, text below, no overlap.

The terminal camera uses a dedicated damped target only from offset `0.94` onward, leaving all previously specified camera keyframes unchanged. The final closing region uses `52vh` top padding in its narrow-screen rule, so it is explicitly reserved below the raised orb on phone-height viewports as well.

## Raised-orb terminal frame

The settled live terminal capture directly confirmed the intended desktop composition: the violet orb and altar occupy the upper frame, while the ending copy begins beneath the platform with a wide intervening star-field gap. The pulsing light remains bright. A separate 360×740 debugging target did not expose the managed preview’s nested ScrollControls surface, so it was not used as validation evidence; the mobile placement remains implemented through the dedicated `52vh` responsive rule and should be checked on the user’s actual phone before claiming device-specific confirmation.

## Direct reinspection after user feedback

The fresh active-preview terminal frame directly shows the violet orb at the top of the viewport, with the altar beneath it and the ending copy below the altar. The closing text was still completing its fade when this first terminal capture was taken, so a settled-frame observation follows before any completion claim.

After the fade settled and the reserved terminal gap was increased to `59vh`, the direct live frame showed the violet orb high in the top field, its altar directly beneath it, and a clear star-field band before the ending eyebrow and title begin lower in the viewport. The orb stayed bright with its violet ring and did not dim during this settled terminal observation.

## Asset-aware loading handoff

The timed page-level loader handoff has been replaced by a React loading layer that combines canvas creation, `useProgress()` asset state, `document.fonts.ready`, and all three ambient track `canplay`/error events. A fresh startup inspection confirmed the loader exists with a `100` progressbar value once its real readiness sources complete, `document.fonts.status` is `loaded`, and every ambient track reports `readyState: 4`. The loading layer then has the `is-complete` state and the title overlay is mounted afterward. TypeScript, Vitest (3 files / 6 tests), and production build all pass.

The 360×740 responsive capture of the active loading state showed the Òrun / Ilé-Ayé identity, “Preparing the passage” label, full-width progress track, and 99% live hold without a blank frame or clipping. The temporary capture-only hold was removed immediately afterward, returning the production loader to its normal readiness-triggered fade-out.

## Smoothed loading progression

The displayed percentage now approaches the underlying readiness value through a frame-based damped interpolation rather than following immediate state jumps. It pauses at 96% while the actual canvas, Drei, font, and audio gates are incomplete, then eases to 100% only after all gates are ready. The loader remains for an additional 760ms before the title mounts, allowing the existing 620ms fade to complete without a hard visual cut. The easing helper has deterministic unit coverage for monotonic advancement and completion settling. TypeScript, Vitest (4 files / 8 tests), and production build pass.

On 27 August 2026, a dedicated 360×740 capture held the completed real-progress loader only for inspection. It showed the installation identity, “PREPARING THE PASSAGE”, a nearly complete amber rule, and a legible 99% progress value centered in the mobile viewport with no clipping or blank gap. The capture-only query condition was removed immediately afterward. The release path was then type-checked, regression-tested (4 files / 8 tests), and production-built successfully; the unchanged bundle-size advisory remains.

## Normal mobile loader-to-title handoff

Two fresh, separate Chromium 360×740 startups were captured against the unmodified `/` route—no query parameter or application hold was active. At a 350ms virtual-time sample, the loader’s “PREPARING THE PASSAGE” layer remained visibly mid-transition over the first earth scene, demonstrating that the opening does not present a blank gap. At 1,900ms, the title state rendered on its black field with `A LIGHT INSTALLATION`, `Òrun / Ilé-Ayé`, and the subtitle visibly entering. Together with the separately inspected 99% mobile loader frame, these normal-startup samples directly establish the mobile loader-to-title handoff. They do not make a device-specific claim about the unrelated terminal layout.

Additional normal-startup samples at the same 360×740 viewport showed the loader’s real displayed state changing before title entry: 0% at 25ms, then a complete 100% amber bar at 125ms, while the 350ms frame showed that completion fading continuously into the scene. These are separate fresh launches of the production route rather than a held preview. The sample demonstrates the observed state progression; the interpolation’s monotonic intermediate-frame behavior is additionally covered by its deterministic unit tests.

## Managed mobile terminal composition inspection

On 27 August 2026, the managed preview was captured at 360×740 with a temporary internal scroll positioner used only to reach the existing terminal state; it was removed immediately after capture. The inspected image shows the bright violet orb and its ring in the upper field, its altar below, and the complete closing block beginning beneath the altar. The orb is visually above the ending copy, with no terminal dimming layer. This validates the responsive terminal hierarchy in the managed preview, not a physical-device touch interaction. The restored release path then passed TypeScript, 4 Vitest files / 8 tests, and the production build; the known bundle-size advisory is unchanged.

The local saved 360×740 terminal artifact was subsequently inspected directly. In it, the violet orb and ring occupy the upper portion of the frame, the dark violet altar spans the band directly below, and the closing title begins in a separate lower band beneath the altar; the elements do not geometrically overlap. The capture-only scroll positioner is absent from the released source. This is evidence of the managed preview’s responsive composition, not a claim of validation on a physical phone.

## Ilé-Ayé opening reframe baseline

The opening camera source currently starts at `[0, 1.2, 4]`, looking toward `[0, 1.7, -1.5]`; its ground plane is positioned at `[0, -1.18, -3.6]`, the nearest shrine stones begin around `z=-0.68`, and the earth Sparkles field is centered at `[0, -0.55, -2.4]` with a tall `[11, 4.8, 9]` volume. The resulting source geometry supports the reported distant, sky-heavy reading. Two independent headless post-title captures rendered an abnormally dark backdrop-only frame, so they are not used as visual baseline evidence; the managed preview must be used to validate the revised composition.

## Ilé-Ayé ground-level reframe

The opening camera now begins at `[0, 0.15, 2.6]`, looking downward toward `[0, -0.95, -1.55]`. In the inspected 1280×720 managed-preview capture, the ground fills most of the lower frame, nearby faceted shrine stones become large foreground anchors, and the horizon/sky is restricted to the upper band. The displaced plane has stronger contour relief plus earth-tone vertex variation, making its surface visible rather than reading as a flat silhouette. The earth dust field has been lowered to `y=-0.96`, compressed to a 2.1-unit height, and limited to a 0.72-unit rise; it now reads as low drifting dust around the stones instead of distant stars across the sky.

The inspected 360×740 managed-preview capture retains the intended mobile hierarchy: a large near pillar frames the right side, the landscape and visible terrain occupy the lower half, sky is reduced, and the amber dust remains concentrated around the ground/horizon. The inspection-only query state was removed before the release checks. TypeScript passed; Vitest reported 5 files / 10 tests; and the production build passed with only the existing large-chunk advisory.

The saved post-change artifacts were directly reviewed. At 1280×720, a cropped near stone occupies each outer edge, three additional stones are large and legible across the middle field, and the terrain fills roughly the lower two-thirds of the image. Its undulating bands and subtle earth-tone variation are visible, while the sky is confined to the upper third. At 360×740, terrain visibly spans the lower half and a tall close pillar anchors the right side; the dust particles cluster at and below the horizon instead of spreading through the upper sky. These are local artifacts of the managed-preview composition, not physical-device captures.

## Shrine-circle opening refinement

The second composition pass moves the opening camera to `[0, -0.05, 1.45]` and directs it down toward `[0, -1.02, -1.45]`, with larger stones moved closer into the circle. Direct managed-preview screenshots show the intended effect. At 1280×720, the earth surface fills well over the lower two-thirds, gently undulating across the image; nearby stones dominate the foreground and crop through the upper edge, while the warm sky remains only a narrow upper backdrop. At 360×740, the terrain occupies the majority of the lower view, a prominent central stone is surrounded by cropped foreground pillars, and the sky is restricted to the upper section.

The dust treatment now has two layers: a dense, shallow base layer at ground height and a constrained 0.52-unit rising layer. In both inspected previews, particles form a noticeably denser band around the terrain, pillar bases, and horizon, then thin toward the smaller sky band. The capture-only opening-preview condition remains temporary and will be removed before regression checks.

Final saved artifact inspection confirms the composition at both sizes. On desktop, the near terrain covers approximately the lower half of the image, with the rolling middle terrain and pillar bases extending the earth reading to well over two-thirds; only the upper amber backdrop remains clear of ground and dust. On 360×740, the earth surface begins above the screen midpoint and continues to the bottom, while the smaller upper amber sky band frames the central stone. The foreground stones crop through the upper edge on desktop and bracket the central stone on mobile, making the viewer feel inside the circle. The particle field is densest across the ground/pillar band and tapers sharply before the sky.

## Matte terrain material and relief follow-up

The ground now combines broad, mid-scale, and fine simplex displacement with a low-amplitude total profile. Its material is high-roughness and non-metallic, using a dark earth palette rather than a high-amber vertex range. Ambient fill was reduced, the key illumination was converted to an angled warm directional light, and the local warm point light was softened. Direct desktop inspection shows individually legible ridges, shaded troughs, and cast stone shadows across the foreground—evidence that the plane reads as light-catching earth rather than a uniformly glowing source. The distant low-poly hills remain dark and amber-backed on the horizon.

At 360×740, the ground retains darker channels and warm-lit raised bands beneath and around the central stone, while its foreground remains visibly matte. The same horizon silhouettes frame the upper background. This confirms the visual treatment in managed-preview screenshots; the opening-preview condition is temporary and will be removed before the release checks.

Saved matte-terrain artifacts were inspected directly. The 1280×720 image shows distinct dark troughs, low ridges, and three large directional stone shadows breaking up the earth surface; the earth varies from deep brown to restrained warm ochre rather than presenting as a uniform amber field. The upper background still carries the dark, faceted horizon silhouette layer against the amber sky. The 360×740 artifact preserves the same darker channels and raised bands around the central pillar, with the silhouette hills still legible in the upper background. These direct artifact inspections validate the terrain-material pass in the managed preview, not on physical hardware.

## Measured simplex displacement verification

The actual render path now calls `buildIleAyeTerrainGeometry()`, which writes the three-scale simplex elevation directly into the `position.z` attribute of the 112×112-segment `PlaneGeometry`, recalculates vertex normals, and creates a matching vertex-color buffer. The new deterministic geometry test verifies a rendered-buffer height range greater than `0.9`, with both negative and positive displacement, rather than merely testing configuration values. Direct 1280×720 and 360×740 previews show the stronger undulation as visible ridges, troughs, and shadowed channels around the pillar bases. The terrain material remains non-emissive, high-roughness, and non-metallic; it receives an angled warm directional key light and softened point lights. The capture-only preview condition is temporary and will be removed before release checks.

The final saved 1280×720 artifact was directly inspected: multiple raised ridges span the foreground and mid-ground, a deep dark trough cuts through the pillar bases, and distinct localized shadow bands show the material is responding to illumination rather than glowing uniformly. The 360×740 artifact retains a readable broad foreground rise, a darker central channel, and warm-lit crests around the central pillar. Together with the passing buffer-range assertion, this confirms that the actual release geometry is displaced and that its non-emissive material visibly responds to the scene lights. This remains managed-preview evidence, not physical-device validation.

## Landing parallax validation

For desktop validation, a local browser session captured the same opening before and after a pointer move from the viewport centre toward its upper-right corner. The after image shifts the shrine viewpoint by a restrained amount while keeping the entire view inside the same dressed terrain, pillar, and horizon composition. The parallax limits are 0.035 radians horizontal and 0.024 radians vertical—approximately two and 1.4 degrees, respectively—so it does not act as a free orbit.

In a 360×740 mobile-emulated browser session, synthetic supported device-orientation input produced the same restrained reframing. A following touch scroll disabled the landing response and returned the view to the established scroll camera path; the post-scroll capture remained fully dressed, with no exposed ground/space edges. The implementation ignores orientation events on fine-pointer desktop devices and makes no request for orientation permissions, so browsers that do not provide device orientation simply retain the static landing composition.

## Landing-parallax perceptibility recheck

The existing desktop response was measured by capturing a neutral opening and an extreme upper-right mouse position. Although the image comparison detected a mean per-channel difference of 7.299 and 20.54% of pixels changing above the selected threshold, direct side-by-side inspection showed the viewpoint shift was too subtle to read during ordinary interaction. The original 0.035-radian yaw and 0.024-radian pitch limits are therefore being increased while retaining a no-orbit, fully dressed framing constraint.

After increasing the limits to 0.072 radians yaw and 0.048 radians pitch with faster damping, the same neutral-versus-extreme-pointer measure rose to a mean per-channel difference of 11.079 and 33.16% of pixels changing above the same threshold. Direct inspection shows the pillars, central trough, and left horizon visibly shift between the two frames while every edge remains dressed with terrain or sky. This is a perceptible response without becoming an orbit control.

The corresponding 360×740 mobile-tilt capture shows the central pillar and dark terrain channel visibly shifted inside the existing shrine frame. A subsequent touch scroll returns the camera to the original opening orientation before the scroll-driven travel continues. No undressed edge is visible in either state. This evidence comes from a mobile-emulated local browser with synthetic orientation input; physical device orientation remains dependent on browser support and user permission policy.

## Final submission audit: debug rendering, technology, and feature status

A source-wide search found no active `THREE.GridHelper`, `THREE.AxesHelper`, `WireframeGeometry`, or material `wireframe` setting. No debug-rendering code was therefore removed. The only thin line treatments in the scene are intentional: the low-opacity warm `GroundPatternSignature` uses `THREE.LineSegments` as the requested abstract Adire-inspired ground motif, and `ConstellationField` uses colored `THREE.LineSegments` behind the Òrun forms. They are authored scene elements, not debug grids or axes.

The active scroll binding is Drei `ScrollControls` with `pages={3.55}` and `damping={0.25}`; camera positions and look targets are updated in the render loop with `THREE.MathUtils.damp`. `gsap` remains installed in the manifest but has no source import, and `ScrollTrigger` is not installed or used. The lockfile resolves the core shipped browser stack as React 19.2.1, React DOM 19.2.1, Three.js 0.185.1, React Three Fiber 9.7.0, Drei 10.7.8, `@react-three/postprocessing` 3.1.0, and `postprocessing` 6.39.4. The mounted shell also uses Wouter 3.7.1, Sonner 2.0.7, Radix Tooltip 1.2.8, and next-themes 0.4.6. Vite 7.1.9, Tailwind CSS 4.1.14 with `@tailwindcss/vite` 4.1.14, TypeScript 5.6.3, esbuild 0.25.10, and Vitest 2.1.9 are active build and validation tooling.

The light-form interaction is fully implemented. Selecting a form locks the nested ScrollControls surface, dampens the camera to that form’s individual close-up target, then opens the accessible dialog when framing is settled. The return control, scrim, and Escape key close the panel, restore the prior scroll position, and resume the scroll camera path. The title sequence is fully implemented after actual loader readiness: it presents the installation name, subtitle, and passage cue before its automatic timed dismissal or early first-input dismissal; the page-turn layer activates when passage begins. The closing sequence is fully implemented: an end marker drives a dedicated visible closing section at terminal offset, with closing copy, credits, links, and a revisit hint. The user-facing paths are verified by source inspection and prior live preview testing.

The final audit passed `pnpm check`, all 8 Vitest files / 17 tests, and `pnpm build`. The production build retains Vite’s existing large JavaScript chunk advisory but has no type, test, or build failure.

## Netlify production deployment

On 28 August 2026, the verified static output from `dist/public` was uploaded to the new Netlify project `legendary-gnome-dae9a1` (site ID `e6d4983a-12d1-4408-b035-e02cedd7da16`). The production deployment `6a90d23a9f68392e4c9a3915` reached Netlify state `ready` after seven seconds. Netlify reported one generated page and eleven assets in the upload, with no functions or edge functions deployed; this matches the intended static-only publish path.

The project initially inherited the Netlify team’s private-by-default visitor policy. After the owner changed visibility, the project record reported both `requiresPassword: false` and `requiresSSOTeamLogin: false`. A fresh unauthenticated browser navigation then loaded `https://legendary-gnome-dae9a1.netlify.app/`, rendered the branded document title `Òrun / Ilé-Ayé`, showed the real loading screen, and exposed the sound control and WebGL canvas rather than a Netlify access gate.

The Open Graph image and all three runtime audio resources were directly requested from the production domain. Each returned HTTP `200` with its expected type: the share artwork returned `image/webp` (255,588 bytes); the Ilé-Ayé, Veil, and Òrun tracks returned `audio/mpeg` (3,184,992, 3,536,078, and 2,744,881 bytes respectively). This confirms the deployed experience can resolve every current `/manus-storage/...` asset reference.

The GitHub repository includes `netlify.toml` and the static publish configuration at commit `685f996a941911d04020a8ea36909cc29c140fe9`. This deployment itself is a direct upload of the locally staged static directory, rather than a Git-connected Netlify build: its deployment record has no `commit_ref`, and the media staged for this upload are not versioned in the repository. Consequently, the public launch is verified, but a future Netlify Git build must first receive the same four media files from a durable versioned or CDN asset source; it cannot rely on the sandbox-only Manus asset directory.
