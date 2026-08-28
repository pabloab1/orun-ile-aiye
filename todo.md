# Enhancement checklist

- [x] Define resilient loading progress for the generated artwork.
- [x] Implement a refined loading overlay and handoff into the installation.
- [x] Add an opt-in ambient Web Audio soundscape with gentle fades.
- [x] Validate the interaction and production build.
- [x] Diagnose and repair the ambient sound toggle playback failure.
- [x] Replace the synthetic ambient layer with a natural rain-and-forest soundscape.
- [x] Create and blend distinct Ilé-Ayé, Veil, and Òrun ambience layers by scroll position.
- [x] Replace the current experience with a minimal rotating-cube render-pipeline check.
- [x] Replace the cube with the static warm Ilé-Ayé terrain and dust scene.
- [x] Add a three-page ScrollControls camera path with damped cinematic keyframes.
- [x] Add the continuous 0.25–0.55 particle, background, and fog threshold transition.
- [x] Add the Òrun transition, sparse cosmic particles, and three staged abstract light-forms after offset 0.7.
- [x] Audit every requested scene requirement and correct any variance before confirmation.
- [x] Add empty scroll-fading HTML label slots for the three Òrun light-forms.
- [x] Add Bloom and Vignette post-processing, preserving bloom quality as the visual priority.
- [x] Reduce particle budgets and remeasure frame pacing while retaining the specified Bloom settings.
- [x] Add simplex-displaced Ilé-Ayé terrain and amber-backlit low-poly horizon silhouettes.
- [x] Add a subtle abstract resist-dye-inspired motif across Ilé-Ayé and the Veil.
- [x] Add slow parallax background layers for Ilé-Ayé, the Veil, and Òrun.
- [x] Recheck every requested scene requirement and correct any remaining variance.
- [x] Refine the three Òrun light-form animations into distinct lightning, water, and radiant personalities.
- [x] Add muted-by-default ambient realm audio with a user toggle and scroll-driven crossfades.
- [x] Reproduce and repair scroll loss when the ambient audio toggle is either off or on.
- [x] Verify pointer layering, scroll input, both audio states, and the production build after the fix.
- [x] Add a brief black intro state with a fade-in “scroll to begin” invitation before the first scroll.
- [x] Dismiss the intro on first scroll input without blocking ScrollControls, audio, or existing scene behavior.
- [x] Validate the intro timing, first-scroll fade, responsive layout, and production build.
- [x] Confirm touch and trackpad-style scrolling across the full realm journey.
- [x] Verify canvas resizing, camera FOV/framing, and editorial/audio overlay behavior at a narrow mobile width.
- [x] Repair any responsive interaction or layout issue and re-run the validation suite.
- [x] Run a controlled mid-range-laptop performance check against the 60fps target and preserve Bloom quality.
- [x] Add a non-blank loading state for initial WebGL scene and font readiness; keep optional audio lazy and user-initiated.
- [x] Evaluate Òrun Sparkles before touching Bloom; no reduction was needed because the measured scene held the 60fps target.
- [x] Re-test performance, loading handoff, responsive behavior, and production build.
- [x] Replace the hand-sketched constellation treatment with Three.js-generated points and connecting lines.
- [x] Integrate constellation motion, scroll staging, Bloom, and mobile sizing without regressing the realm journey.
- [x] Validate the constellation visually, run tests/build, and save the updated project checkpoint.
- [x] Re-run narrow mobile and touch verification after the Three.js constellation change, confirming fit and journey progression.
- [x] Save a new checkpoint for the validated Three.js constellation update.
- [x] Reproduce and diagnose the ambient sound-button issue in the live preview and source.
- [x] Stress-test scroll, touch, trackpad, responsive overlays, audio lifecycle, and realm transitions.
- [x] Fix the sound button and any related regression found during the audit.
- [x] Re-run the full validation suite and save the corrected audited checkpoint.
- [x] Re-run touch, trackpad-style, and narrow responsive overlay checks after the sound-button fix and record the results.
- [x] Save a new checkpoint for the corrected audited build after the post-fix validation completes.
- [x] Save a new checkpoint for the corrected audited build after the sound-button mute fix and post-fix touch/trackpad/mobile regression validation.

- [x] Add a 3–5 stone shrine-circle in Ilé-Ayé using dark procedural pillar geometry.
- [x] Add two tall procedural threshold pillars framing the Veil transition.
- [x] Add distinct low altar platforms beneath each Òrun light-form.
- [x] Validate landmark staging, scroll integration, mobile framing, performance, and production build.

- [x] Add a 3–5 stone shrine-circle in Ilé-Ayé using dark procedural pillar geometry.
- [x] Add two tall procedural threshold pillars framing the Veil transition.
- [x] Add distinct low altar platforms beneath each Òrun light-form.
- [x] Validate landmark staging, scroll integration, mobile framing, performance, and production build.

- [x] Assess landmark performance in the available software-WebGL environment, document the representative-hardware limitation, and preserve Bloom quality.
- [x] Keep the low-segment landmark geometry unchanged because no representative-hardware regression is available to justify a geometry-first reduction.

- [x] Investigate the reported absence of the shrine stones, Veil gate, and Òrun altars directly in the live preview; all three are present.
- [x] Confirm no rendering repair was needed after direct recheck: the live preview already contains the landmark components.
- [x] Verify all three landmark stages in the refreshed preview and save a confirmed checkpoint.

- [x] Save a new checkpoint after the direct live landmark recheck confirming the shrine stones, Veil gate, and Òrun altars are present in the active preview.

- [x] Add approved praise-name, proverb, and meaning/context records for the three Òrun light-form interactions.
- [x] Make each Òrun light-form keyboard- and pointer-clickable with clear focus feedback.
- [x] Pause scroll-driven camera updates and smoothly frame the selected form in close-up, preserving the prior scroll location.
- [x] Add an accessible expanded HTML information panel and a return control that resumes the journey.
- [x] Validate desktop/mobile interaction, camera return, audio crossfade continuity, scrolling, tests, and production build.
- [x] Exercise one complete click-to-focus and return cycle at 360×740, including mobile panel bounds and preserved scroll position.
- [x] Verify the enabled audio layers continue to crossfade after returning from focused Òrun view and record the measured states.

- [x] Replace the bare opening scroll prompt with the Òrun / Ilé-Ayé title, subtitle, and scroll invitation.
- [x] Preserve load fade-in, first-scroll dismissal, reduced-motion behavior, and responsive mobile sizing for the title sequence.
- [x] Validate title sequence rendering, first-scroll fade, mobile bounds, tests, and production build.
- [x] Save a checkpoint for the validated identity-led title sequence.

- [x] Start the ambient song automatically when the loading handoff completes, with a safe fallback if browser autoplay policy blocks playback.
- [x] Let the title sequence fade in and hand off automatically to the main page without requiring a scroll-to-begin action.
- [x] Add an end-of-journey closing screen with a closing line, attribution, GitHub and creator links, and a revisit hint.
- [x] Validate automatic loading/audio/title behavior, end-state reveal, links, responsive layout, tests, and production build.
- [x] Save a checkpoint for the automatic opening and actual ending refinement.

- [x] Improve audio startup reliability with an immediate post-load attempt and clear browser-policy recovery behavior.
- [x] Add a fluid book-page-flip reveal between the title sequence and the main scene.
- [x] Extend the total scroll journey and move the ending into dedicated Òrun star-field space below the orb platforms.
- [x] Add page title, favicon, meta description, and an intentional Òrun Open Graph image.
- [x] Validate audio, page flip, ending separation, metadata, responsive layout, tests, and production build.
- [x] Save a checkpoint for the presentation and site-chrome refinement.

- [x] Place the closing copy inside a dedicated scroll-native final star-field section rather than relying only on a fixed overlay.
- [x] Live-verify the page-turn reveal and the separated terminal section after the longer scroll length.
- [x] Inspect the live document head for title, favicon, description, Open Graph tags, and the uploaded share image.
- [x] Save a fresh checkpoint after the remaining presentation/site-chrome verification is complete.

- [x] Move the closing copy into the user-marked open star-field region above the purple altar/platform.
- [x] Preserve the purple orb’s normal pulse and glow through the terminal scroll state without end-state dimming.
- [x] Validate the mobile terminal composition, purple-form glow continuity, tests, and production build.
- [x] Save a checkpoint for the terminal composition refinement.

- [x] Raise the violet orb into the upper terminal viewport through an explicit end-frame camera target.
- [x] Place the ending copy below the elevated orb with ample reserved vertical separation on desktop and mobile.
- [x] Validate the final terminal composition, violet glow continuity, tests, and production build.
- [x] Save a checkpoint for the elevated-orb terminal layout.

- [x] Re-run the unit test suite after the elevated-orb terminal frame update.
- [x] Perform and record a fresh 360×740 terminal verification showing the violet orb above the lower ending copy.
- [x] Save a new checkpoint after the elevated-orb layout verification completes.

- [x] Measure the settled live terminal render and confirm the violet orb is visibly above the ending copy.
- [x] Correct the terminal framing and copy placement only if the measured render still overlaps or reverses that hierarchy.
- [x] Recheck the settled terminal render, tests, and production build before saving the verified correction.

- [x] Replace the timed boot overlay with a loading screen driven by Drei loading progress and document-font readiness.
- [x] Show a real progress indicator and fade it cleanly into the title sequence only after the scene is ready.
- [x] Validate loading progress, loader-to-title handoff, responsive layout, tests, and production build.
- [x] Save a checkpoint for the verified asset-aware loading experience.

- [x] Verify the asset-aware loading screen and title handoff at 360×740 with inspectable evidence.
- [x] Save a new checkpoint after the asset-aware loader validation is complete.

- [x] Smooth the displayed loading-progress motion while retaining the real canvas, Drei, font, and audio readiness gates.
- [x] Refine the loader fade and title handoff so the opening sequence feels continuous rather than abrupt.
- [x] Validate the smoother loader at mobile width, tests, and production build.
- [x] Save a checkpoint for the smoother loading refinement.

- [x] Capture and inspect the smoothed loader-to-title sequence at 360×740 after the interpolation refinement.
- [x] Save a new checkpoint after the smoothed loader refinement is validated.

- [x] Perform and record a normal 360×740 startup inspection of the smoothed loader fading into the title sequence without any capture-only hold.
- [x] Capture inspectable evidence of both the moving smoothed loader and subsequent title overlay at 360×740 after interpolation refinement.

- [x] Reframe the opening Ilé-Ayé camera lower and closer to the shrine pillars at human scale.
- [x] Make the displaced terrain visibly occupy the lower opening viewport rather than a thin horizon strip.
- [x] Lower and localize the Ilé-Ayé Sparkles field so it reads as near-ground rising dust.
- [x] Reduce opening sky dominance and validate the revised framing on desktop and 360×740 mobile.
- [x] Run regression checks and save a checkpoint for the opening-composition refinement.

- [x] Increase the opening terrain’s visible share to the lower half through two-thirds of the frame.
- [x] Bring the nearest shrine pillars closer and enlarge their framing presence without obscuring the terrain.
- [x] Constrain the amber sky to an upper backdrop band of roughly one third of the opening frame.
- [x] Replace evenly distributed opening Sparkles with a visibly denser low dust field that thins as it rises.
- [x] Inspect the shrine-scale opening at desktop and 360×740, run regressions, and save a checkpoint.

- [x] Make the Ilé-Ayé ground visibly read as matte displaced earth rather than a uniformly glowing amber plane.
- [x] Increase perceptible terrain relief through multi-scale low-amplitude displacement and non-emissive material contrast.
- [x] Preserve and reinforce the dark, amber-backlit low-poly horizon silhouettes as environmental depth cues.
- [x] Inspect revised ground and horizon rendering at desktop and 360×740, run regressions, and save a checkpoint.
- [x] Directly inspect saved desktop and 360×740 artifacts of the matte-terrain pass and record the observed relief, shadows, and horizon silhouettes.

- [x] Measure and record the actual simplex-displaced geometry height range used by the Ilé-Ayé ground buffer.
- [x] Increase ground displacement only as needed for clear readable relief at the opening camera distance.
- [x] Ensure non-emissive terrain material receives directional and point-light shading with visible bump and shadow variation.
- [x] Inspect the final ground treatment at desktop and 360×740, run regression checks, and save a checkpoint.
- [x] Directly inspect final desktop and 360×740 artifacts for readable geometry relief and directional/point-light shading variation.

- [x] Add restrained mouse-position parallax to the Ilé-Ayé landing camera before the first scroll.
- [x] Add bounded device-orientation parallax on supported mobile browsers with a safe no-parallax fallback.
- [x] Disable all landing parallax at the first user scroll input and preserve the existing scroll camera path.
- [x] Validate desktop/mobile landing behavior and initial scroll handoff, run regressions, and save a checkpoint.

- [x] Measure the rendered landing parallax against a neutral opening frame to establish why it is not perceptible.
- [x] Increase the bounded desktop and mobile parallax response enough to be noticeable while preserving dressed framing.
- [x] Re-inspect the stronger response and verify it still disables on first scroll input.
- [x] Run regression checks and save a checkpoint for the parallax perceptibility refinement.

- [x] Verify the connected GitHub account and confirm repository ownership before any submission push.

- [x] Verify the newly connected GitHub account identity and create the submission repository only under that account.

- [x] Create and push the submission source to a public repository under pabloab1 after the user’s explicit confirmation.

- [x] Commit and push the remaining local project changes, then verify the public GitHub repository matches the final project state.

- [x] Verify the connected Netlify account and its available deployment context.
- [x] Review the repository build settings and prepare the Òrun / Ilé-Ayé project for Netlify deployment.
- [x] Confirm the proposed Netlify site and deployment settings before making the public deployment.
- [x] Deploy the verified source to Netlify and verify the resulting public URL.

- [x] Add explicit Netlify build and static publish configuration to the repository.
- [x] Validate the exact Netlify publish path and that the project requires no additional server runtime configuration.

- [x] Commit and push the Netlify configuration to the public GitHub repository, then verify the remote source contains it.

- [x] Migrate the image and audio assets referenced through Manus storage paths into Netlify-compatible static hosting.
- [x] Rebuild and verify the deployment bundle contains only Netlify-resolvable asset URLs.
- [x] Create a new public Netlify site for Òrun / Ilé-Ayé under the connected account and deploy the verified bundle.
- [x] Verify the public Netlify URL, asset loading, and initial installation experience after deployment.

- [x] Audit the final Three.js scene for active GridHelper, AxesHelper, or wireframe debug rendering and remove any confirmed artifacts.
- [x] Confirm the exact shipped technology list and package versions from the final source and lockfile.
- [x] Verify the current implementation status of the Òrun focus interaction, landing title sequence, and terminal closing sequence.
- [x] Run regression checks after the audit and record only evidence-based submission status.
