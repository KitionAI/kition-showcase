// scene: what the kit is, for the Info tab of its showcase page (/showcase/scene/info). The
// shape and the rules are in index.mjs.

export default {
  id: 'scene',
  verb: 'Model.',
  commands: 311,
  pitch:
    'Scene is a 3D editor for modelling, sculpting, rigging, animation, simulation and rendering. ' +
    'Scenes save as .kscene. Models come in from glTF, FBX, USD, OBJ, STL and .blend, and go back out to all of them except .blend. ' +
    'Your AI works in the same scene as you, through the same engine, and you can undo its steps without losing yours.',
  forWho: '3D artists, product designers and makers who want a modeller their AI can drive, with Blender-style tools and names.',
  features: [
    {
      title: 'Modelling',
      lead: 'Build meshes from primitives and shape them in edit mode or with a modifier stack.',
      items: [
        '9 mesh primitives (plane, cube, circle, UV sphere, icosphere, cylinder, cone, torus, grid), plus Bézier curves, paths, text, lattices and empties',
        'Edit mode tools: extrude, inset, bevel, loop cut, knife, bridge, bisect, spin, symmetrize, merge, dissolve, edge slide and proportional editing with 6 falloffs',
        '19 modifier types, including mirror, array, subdivision, solidify, bevel, boolean, screw, shrinkwrap, lattice, multiresolution and Geometry Nodes',
        'Geometry Nodes with node groups, repeat and simulation zones, and Bézier, Catmull-Rom and NURBS splines',
        'Sculpt mode with 11 brushes, masks, face sets, dynamic topology, remesh and multiresolution levels',
        'Seams and UV unwrapping (angle-based, conformal or minimum-stretch), box, cylinder, sphere and smart projections, pins and live relaxation in the UV editor',
      ],
    },
    {
      title: 'Materials and lighting',
      lead: 'Give objects physically based materials and light the scene.',
      items: [
        'Materials with base colour, metallic, roughness, transmission, IOR and emission',
        'Image textures for base colour, metallic-roughness and normal maps',
        'Shader node trees with Principled BSDF, glass, emission, volume, noise, Voronoi, colour ramp, bump and normal-map nodes',
        'Point, sun, spot and area lights; world colour or an HDR environment image',
        '`light.studio` builds a three-point key, fill and rim rig aimed at an object, in product, dramatic or soft presets',
      ],
    },
    {
      title: 'Rigging',
      lead: 'Make characters and mechanisms move with bones, weights and constraints.',
      items: [
        'Armatures with bones, pose mode, envelopes, dual-quaternion skinning and custom bone shapes',
        'Weight painting with brushes, linear and radial gradients and X mirror',
        '13 constraint types, including Track To, Child Of, IK, Stretch To, Floor and Spline IK',
        'Vertex groups and shape keys',
      ],
    },
    {
      title: 'Animation',
      lead: 'Key anything on a timeline and refine the motion in the graph editor and NLA.',
      items: [
        'Keyframes with Bézier, linear or constant interpolation on a timeline',
        'Graph editor with 7 F-curve modifiers: generator, function, envelope, cycles, noise, stepped and limits',
        'Actions, keying sets, drivers, and NLA tracks with transition and meta strips',
        'Product-shot moves baked to keys in one step: `camera.move` with 10 presets (push in, orbit, crane rise, reveal, whip, follow, zoom through and more), `camera.shake`, `camera.handheld`, and `object.drop`, `object.pop`, `object.hop`, `object.gather`, `object.wave`',
      ],
    },
    {
      title: 'Simulation',
      lead: 'Let physics and particles do the motion for you, then bake it.',
      items: [
        'Rigid bodies with 6 collision shapes and fixed, point, hinge, slider, spring and motor constraints',
        'Cloth and soft bodies, with per-body weights for force fields',
        'Force, wind, vortex, turbulence and drag fields, and collision objects',
        'Emitter and hair particles, hair grooming brushes, and airborne boids that flock, seek and avoid',
      ],
    },
    {
      title: 'Rendering',
      lead: 'Look through the camera and render a still, a frame range, or a path-traced picture.',
      items: [
        'Solid, wireframe, material and rendered views; the editor draws the viewport on the GPU (WebGL2)',
        'Fast renders with ambient occlusion, or a progressive path tracer with denoising',
        'Glass, depth of field with bokeh, motion blur and volumes in path-traced renders',
        'Colour management with the Standard or AgX view, looks and exposure',
        'A compositor with render passes, Cryptomatte mattes, blur, glare, defocus, keying and colour nodes',
        'Animations render to a zip of PNG frames',
      ],
    },
  ],
  formats: [
    { ext: 'kscene', open: true, save: true, note: 'Scene\'s own file: the whole scene and its editing history in one ZIP.' },
    {
      ext: 'glb',
      open: false,
      imports: true,
      save: true,
      note: 'Imports into a scene and exports from one. Hierarchy, PBR materials and textures, cameras, lights, skins, shape keys and transform animation. Modifiers are applied on export.',
    },
    {
      ext: 'gltf',
      open: false,
      imports: true,
      save: true,
      note: 'Imports into a scene and exports from one, as GLB with the buffer embedded in the file. Imports need embedded buffers and images; a .gltf that points at separate .bin or image files is refused.',
    },
    {
      ext: 'fbx',
      open: false,
      imports: true,
      save: true,
      note: 'Imports into a scene and exports from one. Reads binary 7.x and ASCII FBX; writes binary FBX 7400. Hierarchy, materials with their base colour image, cameras, lights, skins, blend shapes, and animation baked to one key per frame.',
    },
    {
      ext: 'usdz',
      open: false,
      imports: true,
      save: true,
      note: 'Imports into a scene and exports from one, with the material images packaged. USDA and USDC layers are also read and written, but raw layers carry material values without image files.',
    },
    { ext: 'obj', open: false, imports: true, save: true, note: 'Imports into a scene and exports from one. Positions, UVs, n-gon faces and object names in world space. Material names only; no .mtl file is read or written.' },
    { ext: 'stl', open: false, imports: true, save: true, note: 'Imports into a scene and exports from one. Triangles in world space. Reads binary and ASCII STL; writes binary. Geometry only.' },
    {
      ext: 'blend',
      open: false,
      imports: true,
      save: false,
      note: 'Imports into a scene; not saved back. Objects, hierarchy, meshes, curves, text, materials, cameras, lights, empties, object keyframes and 10 common modifiers. Armatures, UVs and image textures are not read.',
    },
    { ext: 'png', open: false, save: true, note: 'Renders of the camera view, or a zip of PNG frames for an animation. PNG and JPEG images also load as textures.' },
  ],
  prompts: [
    {
      ask: 'Make a simple wooden table: a top and four legs, with a camera that shows all of it.',
      does: 'Adds and names the parts with `object.addCube` and `object.transform`, gives them a material with `material.new` and `material.assign`, aims the camera with `object.lookAt`, then runs `scene_check`.',
    },
    {
      ask: 'Light this product for a studio shot and do a slow orbit around it over five seconds.',
      does: 'Builds a key, fill and rim rig with `light.studio`, then keys the camera with `camera.move` using the `orbit` preset.',
    },
    {
      ask: 'Round off the edges of the box and make it look like frosted glass.',
      does: 'Adds a bevel modifier with `modifier.add`, then sets roughness, transmission and IOR with `material.set`.',
    },
    {
      ask: 'Drop the five cubes onto the floor one after another, then shake the camera when the last one lands.',
      does: 'Keys the falls with `object.drop` and adds a decaying jolt at the landing frame with `camera.shake`.',
    },
    {
      ask: 'This imported model renders black on one side. Fix it.',
      does: 'Runs `scene_check`, which flags inside-out or mixed normals, then applies the suggested `mesh.recalculateNormals` fix.',
    },
  ],
  agentChecks: [
    '`scene_check` lists problems with a code and, where one exists, a ready-to-run fix: zero scale, broken Geometry Nodes, empty or inside-out meshes, zero-area faces, mixed normals, image materials without UVs, no camera, no light, objects outside the shot, and unused materials.',
    '`scene_inspect` reports every object with its transform, dimensions and material, plus the camera, world and render size, and returns a preview of the current viewport.',
    'Renders through the scene camera (`render.image`, `render.animation`) let the agent look at the result before it reports back.',
    'Undo is kept per author: the agent can take back its own steps, and you can take back yours, without touching the other\'s edits.',
  ],
  switchingFrom: [
    {
      from: 'Blender',
      line: 'Brings in your .blend files (meshes, curves, text, materials, cameras, lights, keyframes and common modifiers), and uses Blender\'s names for modes, modifiers, nodes and the NLA.',
    },
  ],
  limits: [
    '20 of its 44 catalogued features have no end-to-end test yet showing them working in the editor and surviving save and reopen.',
    'You cannot save back to .blend, and .blend import skips armatures, UVs and image textures.',
    'Animations render to PNG frames, not to a video file.',
    'glTF export carries transforms, bones and shape keys, sampled once per frame; other animated properties (light power, lens, material colour) stay out.',
    'The rendered viewport preview tops out at 512 pixels per side and 256 samples; motion blur and compositing appear only in final renders.',
  ],
  faq: [
    {
      q: 'Can Scene open Blender files?',
      a: 'It imports .blend files: objects and their hierarchy, meshes, curves, text, materials (the Principled BSDF values), cameras, lights, empties, object keyframes and 10 common modifiers. Armatures, UVs and image textures are not read yet, and it cannot save .blend.',
    },
    {
      q: 'Which 3D formats can I export?',
      a: 'GLB and glTF, FBX, USD (USDA, USDC and USDZ), OBJ and STL, plus PNG renders. Your editable scene stays in .kscene.',
    },
    {
      q: 'Can I export STL for 3D printing?',
      a: 'Yes. STL export writes binary triangles of the visible meshes in world space, with modifiers applied. Run the check first: it flags inside-out meshes, mixed normals and faces with no area.',
    },
    {
      q: 'Does Scene render photoreal images?',
      a: 'It has a fast renderer and a progressive path tracer with denoising, glass, depth of field, motion blur, volumes and HDR environment lighting, plus a compositor for the result.',
    },
    {
      q: 'Can my AI build and animate a scene?',
      a: 'Yes. The agent finds commands with `scene_commands`, runs them in steps with `scene_run`, inspects the scene and checks it. It can model, assign materials, key animation and stage camera moves, and you can undo its steps separately from yours.',
    },
    {
      q: 'Is Scene free?',
      a: 'Yes, Scene is free in the Kition desktop app.',
    },
  ],
  sources: [
    'kition-scene README.md, kit.json (formats, exports, imports, headless executable kition-scene, agent.drafts false)',
    'kition-scene docs/writing-format.md (command catalogue: primitives, edit tools, 19 modifier types, 13 constraint types, 7 F-curve modifiers, 11 sculpt brushes, UV methods, physics and particle values, node kinds)',
    'kition-scene bindings/wasm/src/commands_promo.rs, bindings/wasm/src/commands.rs (camera.move 10 presets, camera.shake, camera.handheld, light.studio presets, object.drop/pop/hop/gather/wave, object.addBackdrop)',
    'kition-scene bindings/wasm/src/check.rs, agent/checks.json, agent/guide.md (11 check codes, tools, fixes, undo scope)',
    'kition-scene bindings/wasm/src/commands_anim.rs (render.animation answers a zip of PNG frames)',
    'kition-scene crates/formats/exchange/src/{lib,gltf,gltf_anim,gltf_skin,obj,stl}.rs, tests/round_trip.rs (glTF/OBJ/STL fidelity, embedded-buffer requirement)',
    'kition-scene crates/formats/fbx/src/{lib,import,export}.rs (FBX read binary/ASCII, write binary 7400)',
    'kition-scene crates/formats/usd/src/{lib,import,export,skel}.rs, docs/usdc.md (USDA/USDC/USDZ, raw layers without images)',
    'kition-scene crates/formats/blend/src/{lib,mesh,anim,shape}.rs (.blend import scope, 10 modifier kinds, no UVs/armatures/images)',
    'kition-scene crates/render/raster/src/lib.rs, crates/render/trace/src/{lib,denoise}.rs, web/src/GlViewport.tsx (renderers)',
    'kition-scene docs/gaps.md, docs/target-app-parity.md, docs/roadmap.md (20 of 44 features partial, viewport and colour-management limits)',
  ],
}
