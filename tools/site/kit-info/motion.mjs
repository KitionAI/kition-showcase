// motion: what the kit is, for the Info tab of its showcase page (/showcase/motion/info). The
// shape and the rules are in index.mjs.

export default {
  id: 'motion',
  verb: 'Animate.',
  commands: 619,
  pitch:
    'Motion is a motion graphics editor built around compositions, layers and keyframes, the way After Effects works. It ships 306 effects, 9 layer styles and 38 blend modes, and renders the active composition to MP4. Your AI agent drives the same engine: it can build a title, animate it, check the result and export the video.',
  forWho: 'For people who make titles, social clips, product promos and animated graphics, alone or with an AI agent.',
  features: [
    {
      title: 'Compositions and layers',
      lead: 'Build a scene from stacked layers inside a composition with its own size, frame rate and duration.',
      items: [
        'New projects start as a 1920 × 1080 composition at 30 fps',
        'Text, shape, solid, null, adjustment, camera and light layers',
        'Shapes as rectangles, rounded rectangles, ellipses, stars and polygons, with solid, linear or radial gradient fills',
        'Parenting, precomposing, splitting, trimming and moving layers in time',
        'Track mattes (alpha, luma and their inverts) and 38 blend modes',
      ],
    },
    {
      title: 'Keyframes and easing',
      lead: 'Animate any property with keyframes, then shape the motion between them.',
      items: [
        'Keyframe position, scale, rotation, opacity and effect settings at any time',
        'Easy Ease, Easy Ease In and Out, and hold keyframes',
        '9 named ease curves (snappy, out, smooth, swift, settle, pop, reseat, fly, linear) or your own cubic-bezier',
        '4 spring presets plus a custom spring with damping, stiffness and mass',
        'Expressions in After Effects syntax: thisComp, thisLayer, wiggle, loopOut, valueAtTime',
      ],
    },
    {
      title: 'Effects and layer styles',
      lead: 'Apply effects and styles to any layer and set their values in one step.',
      items: [
        '306 effects in 21 categories, with 3,014 parameters in total',
        '40 color correction, 39 distort, 26 generate and 25 stylize effects',
        '17 transition effects, including Linear Wipe, Radial Wipe, Iris Wipe, Card Wipe and Venetian Blinds',
        '9 layer styles: drop shadow, inner shadow, outer and inner glow, bevel and emboss, satin, color and gradient overlay, stroke',
        'Effects process 32-bit float pixels without clamping',
      ],
    },
    {
      title: 'Text and masks',
      lead: 'Set type, animate it word by word or letter by letter, and cut layers with masks.',
      items: [
        '6 text entrance presets: Blur Slide, Letterpress, Lead Word Zoom, Typewriter Fast, Digit Roll and Count Up',
        '8 text animator presets, such as Typewriter, Tracking In, Scramble and Drop In Lines',
        'Range, wiggly and expression selectors on text animators',
        'CJK text and emoji are kept as typed; CJK text animates per character',
        'Masks drawn from vertices, with 7 mask modes, feather and closed or open paths',
      ],
    },
    {
      title: 'Camera, light and transitions',
      lead: 'Add promo-style motion with single commands instead of hand-built keyframes.',
      items: [
        '4 camera moves: push and hover, crane rise, orbit and parallax',
        'Spotlight, a one-pass sheen and a lift shadow that raises cards off the background',
        '3 carry transitions: iris, rectangle morph and zoom-through',
        'Shake, handheld, hop and gather moves for layers',
        'Each of these is one undo step',
      ],
    },
    {
      title: 'Preview and export',
      lead: 'Scrub and play the composition in the editor, then render it out.',
      items: [
        'A timeline with every layer, its in and out points and its keyframe times',
        'Play, step frame by frame and jump to start or end from the keyboard',
        'Render MP4 writes the active composition as H.264 video with AAC audio',
        'Renders run from a copy of the project, so the project itself is unchanged',
      ],
    },
  ],
  formats: [
    {
      ext: 'kmotion',
      open: true,
      save: true,
      note: 'Kition motion project: compositions, layers, keyframes, effects, masks and expressions. Footage is stored as absolute paths.',
    },
    {
      ext: 'mp4',
      open: false,
      save: true,
      note: 'Export only: the active composition as H.264 video with AAC audio. MP4 files can be brought into a project as footage.',
    },
  ],
  prompts: [
    {
      ask: 'Make a 4-second title card that says "Spring Sale" with a subtitle under it, and export it as an MP4.',
      does:
        'Sets the length with `comp.settings`, adds a background with `layer.newSolid` and two `layer.newText` layers, gives them a `blurSlide` entrance with `layer.applyTextPreset`, then renders with `motion_export`.',
    },
    {
      ask: 'Fade the Logo layer out: full opacity at 1 second, gone by frame 60.',
      does: 'Adds two keyframes on `transform/opacity` with `prop.addKey`, converting frame 60 to seconds, and can smooth them with `keyframe.applyEase`.',
    },
    {
      ask: 'Give the headline a soft glow and put a drop shadow under the subtitle.',
      does: 'Adds an `outerGlow` and a `dropShadow` with `layer.style.add`, with size, distance and opacity set in the same step.',
    },
    {
      ask: 'Push the camera in on the product shot, then orbit around it a little.',
      does: 'Runs `camera.move` with the `pushHover` or `orbit` preset, which adds a camera rig aimed at that layer.',
    },
    {
      ask: 'Make the number 12,500 count up from zero.',
      does: 'Applies the `countUp` preset with `layer.applyTextPreset`, which counts with an ease-out and keeps the thousands separators.',
    },
  ],
  agentChecks: [
    'motion_check finds missing footage, layers whose source, parent or track matte is gone, layers that never show, and empty compositions, each with the exact command that fixes it.',
    'The check also gives design advice on the active composition (flat background, no depth, small or thin type, low contrast, text that never moves, missing fonts) with fixes that run as written.',
    'motion_inspect lists the layers with their keyframe times and can return a preview frame at the current time.',
    'The agent can work in a draft for you to review; the project file stays as it was.',
  ],
  switchingFrom: [
    {
      from: 'After Effects',
      line: 'Uses the same ideas: compositions, layers, keyframes, Easy Ease, track mattes, precomps, and expressions written in the same syntax. Effect names and parameters follow the After Effects list.',
    },
  ],
  limits: [
    'Does not open After Effects projects (.aep, .aepx), Motion Graphics templates (.mogrt) or .ffx animation presets.',
    'Export from Kition is MP4 (H.264) only.',
    'The timeline shows layers and keyframes for selecting and scrubbing; moving layers and keys is done through menus, commands or your agent, not by dragging. The Properties panel edits the transform only.',
    'Preview playback skips frames it cannot draw in time and plays no sound.',
    'Behaviour has been measured against After Effects only for keyframe easing; effects and rendering have not been compared side by side yet.',
  ],
  faq: [
    {
      q: 'Can it open my After Effects projects?',
      a: 'No. Motion opens and saves its own .kmotion projects. It does not read .aep, .aepx, .mogrt or .ffx files yet.',
    },
    {
      q: 'What video format does it export?',
      a: 'MP4 with H.264 video and AAC audio, rendered from the active composition. The render runs from a copy, so your project is not changed.',
    },
    {
      q: 'Do After Effects expressions work?',
      a: 'Expressions use the After Effects syntax and objects, such as thisComp, thisLayer, wiggle, loopOut and valueAtTime. Easing has been compared with After Effects directly; other behaviour has not been measured yet.',
    },
    {
      q: 'How many effects does it have?',
      a: '306 effects in 21 categories, from Gaussian Blur and Glow to keying, distort, generate and 17 transition effects. Names and parameters follow After Effects.',
    },
    {
      q: 'Can an AI agent make a motion graphic from a text request?',
      a: 'Yes. The agent creates layers, animates them, applies effects and presets, checks the composition for problems and design issues, and exports an MP4. It can also work in a draft you review first.',
    },
    {
      q: 'Is it free?',
      a: 'Motion is free in the Kition desktop app.',
    },
  ],
  sources: [
    'kition-motion kit.json (version 0.3.26, formats kmotion, exports mp4, agent drafts true)',
    'kition-motion docs/effects.md (generated from crates/engine/effects/src/catalog.rs: 306 effects, 3014 parameters, 21 categories, 17 Transition, 32-bit)',
    'kition-motion crates/support/color/src/blend.rs (BlendMode::ALL, 38)',
    'kition-motion crates/engine/project/src/styles.rs (STYLES, 9 layer styles)',
    'kition-motion crates/engine/project/src/props.rs (MaskMode::ALL, 7)',
    'kition-motion crates/engine/engine/src/commands/promo_ease.rs (9 curves, 4 springs + custom spring)',
    'kition-motion crates/engine/engine/src/commands/promo_text.rs (6 promo text presets); crates/engine/engine/presets/text_animators.json (8 presets)',
    'kition-motion agent/guide.md (camera.move 4 presets, light.*, transition.iris/morphRect/zoomThrough, workflow, export never overwrites)',
    'kition-motion docs/writing-format.md (678 commands; value lists for layer.newShape kinds, track mattes, text selectors)',
    'kition-motion crates/engine/expr/Cargo.toml (boa runtime with thisComp, thisLayer, wiggle, loopOut, valueAtTime)',
    'kition-motion bindings/wasm/src/lib.rs (render_movie from a copy, export mp4 only, file.exportMovie)',
    'kition-motion crates/formats/export/src/encode.rs (H.264 MP4 + AAC)',
    'kition-motion bindings/wasm/src/check.rs (check catalogue: 7 structural codes, 9 design advice codes, fixes)',
    'kition-motion cases/motion.agent.draft/title-solid/case.yaml (draft leaves the file unchanged)',
    'kition-motion bindings/wasm/src/files.rs (file.import extensions incl. mp4)',
    'kition-motion web/src/App.tsx, Timeline.tsx, PropertiesPanel.tsx, HomeTab.tsx, Transport.tsx (editor: timeline select/scrub, transform-only properties, playback via time.set, Render MP4)',
    'kition-motion docs/fidelity/README.md (only scalar keyframe ease measured against After Effects)',
    'kition-motion docs/file-format-parity.md (no .aep/.aepx/.mogrt/.ffx reading)',
    'kition-motion features.yaml (motion.layer.basics: CJK and emoji kept)',
  ],
}
