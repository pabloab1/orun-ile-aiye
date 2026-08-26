# Scroll camera verification

The live preview renders the Ilé-Ayé terrain and particle field. The internal three-page ScrollControls container accepts scroll input; moving it downward visibly raises the camera through the particle field without a hard positional jump. The camera rig uses `THREE.MathUtils.damp` for both position and look target, layered after ScrollControls damping, to maintain a cinematic eased response.

At the end of the internal journey, the camera settles into the elevated final view with the ground mostly below the frame and a sparse particle field remaining in view. This confirms the intended ascent from the initial low-earth framing through the higher keyframes.
