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
