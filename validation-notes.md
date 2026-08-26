# Scroll camera verification

The live preview renders the Ilé-Ayé terrain and particle field. The internal three-page ScrollControls container accepts scroll input; moving it downward visibly raises the camera through the particle field without a hard positional jump. The camera rig uses `THREE.MathUtils.damp` for both position and look target, layered after ScrollControls damping, to maintain a cinematic eased response.

At the end of the internal journey, the camera settles into the elevated final view with the ground mostly below the frame and a sparse particle field remaining in view. This confirms the intended ascent from the initial low-earth framing through the higher keyframes.

## Threshold verification

The refreshed browser preview initially displayed a black canvas while the browser console reported no client-side error. Further live inspection is required before the threshold transition can be signed off.

The root cause was an incompatible assumption about the Sparkles shader material. The particle transition now updates the supported color and opacity buffer attributes directly; the repaired preview again renders the warm terrain and dust field at the beginning of the journey.

Scrolling into the threshold interval raises the camera through a visibly denser particle field while the background and fog evolve into muted violet. The scene changes continuously rather than cutting between color states, producing the intended threshold effect.
