---
name: choose-web-3d-renderer
description: Choose a renderer for a new interactive browser 3D scene or evaluate a proposed migration among Three.js, WebGL 2, and WebGPU.
---

# Choose a web 3D renderer

1. **Trace one interaction to the pixels.** Pick the action the user cares about. Identify what changes each frame, which code draws the result, and which devices must run it. For an existing prototype, inspect the renderer, shader entry points, and fallback. Keep the working path as the baseline.
2. **Choose the scene tools and graphics API separately.** Name the scene work Three.js would do. Then name any operation that needs WebGPU. Use the table below and check the decisive feature against the installed library and target browser. If interactive fallback is required, verify that the feature works on that path too.
3. **Give the decision and its evidence.** State the renderer, the requirement it meets, one observable check during the interaction, and the condition that would change the choice. If a migration depends on speed or memory, isolate the suspected cost first. Compare the same interaction, device, drawing-buffer size, and visual quality. Measure frame times during motion or account for peak live texture and buffer bytes, according to the claim. Label an untested gain as a hypothesis.

| What produces the frame? | Renderer choice |
|---|---|
| Meshes share a camera, lights, shadows, or materials, and WebGL 2 supports the required passes. | Use Three.js with `WebGLRenderer`. |
| The scene still benefits from Three.js and a named WebGPU feature serves the interaction, such as a compute pass that updates positions consumed by drawing. | Use Three.js with `WebGPURenderer` when it exposes the required operation. Account for shader and post-processing changes when migrating. |
| A shader computes the entire image and a WebGL 2 fragment pass already expresses the algorithm. | Keep or choose direct WebGL 2. A full-screen draw alone gives little reason to add a scene library. |
| The application owns the GPU passes and can reuse a working WebGPU pipeline, needs an operation Three.js cannot express, or can meet a measured budget by controlling resource use directly. | Use a custom WebGPU pipeline for that work. If only one pass needs this control, check how its output reaches the rest of the scene before proposing a renderer change. |

## Playground examples

- **At the Controls (speaker bench).** Pressing Test deforms the cone inside a modeled, lit garage. Three.js with WebGL 2 supplies the room and camera while a vertex shader moves the paper. Watch the center travel and the rim stay seated throughout the stroke.
- **Clock Tower Run.** A moving camera tracks glTF models past a reflective road. Three.js with WebGL 2 serves the chase and its custom lightning pass. If the first strike stutters, measure the frame that crosses the strike and check shader warmup in its actual render target.
- **Gin & Tonic.** Dragging changes the camera rays. A WebGL 2 fragment shader traces the glass, tonic, and ice and produces the image. Keep that path for the existing viewer. A hypothetical version with modeled glassware and GPU-simulated liquid would favor Three.js with WebGPU if its compute pass feeds the visible liquid surface.
- **Flux Capacitor.** The port came with working WGSL shadow, mesh, bloom, and flare passes. Keep the custom WebGPU pipeline managed by VGPU. Check the charge effect on the GPU path and the responsive still when WebGPU is unavailable.
