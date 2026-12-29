// mockup: what the kit is, for the Info tab of its showcase page (/showcase/mockup/info). The
// shape and the rules are in index.mjs.

export default {
  id: 'mockup',
  verb: 'Prototype.',
  commands: 510,
  pitch:
    'Mockup app screens and click-through prototypes on an infinite canvas. Build with frames, auto layout, components with variants, styles and variables, then wire screens together and present them. Your AI works on the same file: it reads the layers, makes changes, and checks the result for overflowing text, low contrast and broken links.',
  forWho: 'Product and UI designers, and the people who hand designs to developers.',
  features: [
    {
      title: 'Frames, shapes and vectors',
      lead: 'Lay out screens with frames and draw everything inside them.',
      items: [
        'Frames with device presets, sections, groups, masks and slices',
        'Rectangles, ellipses, polygons, stars, lines and arrows',
        'Pen and pencil, with point editing: bend, cut, lasso, eraser and width tools',
        'Boolean union, subtract, intersect and exclude, plus flatten and Shape Builder',
        'Variable-width strokes with six width profiles, and brush strokes',
        'Align, distribute, tidy up and round layers to whole pixels',
      ],
    },
    {
      title: 'Auto layout',
      lead: 'Frames that size and space their contents for you.',
      items: [
        'Horizontal, vertical and grid auto layout',
        'Padding, gap and alignment on the frame; children hug, fill or stay fixed',
        'Grid tracks sized as fixed, hug or fill',
        'Suggest auto layout: picks the direction that fits what you have already placed',
        'Layout grids on frames',
      ],
    },
    {
      title: 'Components, styles and variables',
      lead: 'Build a design system once and reuse it everywhere.',
      items: [
        'Components and component sets with variants',
        'Component properties: boolean, text, instance swap, variant and slot',
        'Instances keep their overrides; swap, reset or detach them',
        'Paint, text, effect and grid styles',
        'Color, number, string and boolean variables in collections with modes, bound to layer properties',
        'Variables import and export as JSON or CSS; publish a file as a library and use it in other files',
      ],
    },
    {
      title: 'Fills, text and effects',
      lead: 'Style every layer the way it will ship.',
      items: [
        'Solid, linear, radial, angular and diamond gradient, image and pattern fills',
        '19 blend modes, including pass-through',
        'Drop shadow, inner shadow, layer blur, background blur, noise, texture and glass effects',
        'Text styles, bulleted and numbered lists, case, decoration and text on a path',
        'Image adjustments (exposure, contrast, saturation, temperature and more) with presets',
      ],
    },
    {
      title: 'Prototyping',
      lead: 'Turn static screens into a flow you can click through.',
      items: [
        '10 triggers: click, hover, press, drag, mouse enter, leave, down and up, after delay, key press',
        '11 actions, including navigate, back, scroll to, overlays, open link, change to, set variable and conditionals',
        '8 transitions, including Smart Animate, push and slide',
        '13 easings, plus custom bezier curves and springs',
        'Named flows and a player that presents them',
      ],
    },
    {
      title: 'Developer handoff',
      lead: 'Dev Mode shows developers what they need to build the screen.',
      items: [
        'Inspect properties, colors and assets of any layer',
        'Code for a layer in CSS, HTML, React, Vue, Tailwind, SwiftUI, Jetpack Compose, ArkUI and Leptos, in px or rem',
        'Measurements, annotations and links to dev resources',
        'Mark frames ready for development and compare what changed',
        'Comments, version history and branches you can merge back',
      ],
    },
  ],
  formats: [
    {
      ext: 'kmockup',
      open: true,
      save: true,
      note: 'The native format. Pages, layers, components, styles, variables, prototypes and comments are kept exactly.',
    },
    {
      ext: 'fig',
      open: true,
      save: true,
      note: 'Opens read-only, best effort: layers, auto layout, components and instances, styles, variables and prototype links come across. Saving to .fig is an experimental export, and other apps may not open every file. Not yet checked against a broad set of real files.',
    },
    {
      ext: 'sketch',
      open: true,
      save: false,
      note: 'Opens read-only, best effort, for files from Sketch 48 and newer: artboards, symbols as components with overrides, shared styles, Color Variables and prototype links. Older files are refused with a message to resave them.',
    },
    {
      ext: 'svg',
      open: false,
      save: true,
      note: 'Exports layers as SVG. SVG files can also be imported into a design as editable shapes and text.',
    },
    { ext: 'png', open: false, save: true, note: 'Exports layers or pages at 1x, 2x, 3x or a scale of your own, up to 33 million pixels: a larger picture is scaled down. PNG and JPG images can be placed in a design.' },
    { ext: 'jpg', open: false, save: true, note: 'Exports layers or pages as JPEG, at the same sizes as PNG.' },
    { ext: 'pdf', open: false, save: true, note: 'Exports frames as PDF, with optional bleed, crop marks, bleed marks and CMYK color.' },
  ],
  prompts: [
    {
      ask: 'Make a primary button with the label "Get started", 24 px side padding, and turn it into a component.',
      does: 'Creates the frame and label with `node.add` and `text.add`, adds horizontal auto layout with `layout.add`, sets padding with `node.set`, then runs `component.add`.',
    },
    {
      ask: 'Add a dark mode to my color variables and show the settings screen in it.',
      does: 'Adds a mode to the collection with `variable.addMode`, sets each color with `variable.set`, and switches the frame to that mode with `variable.setMode`.',
    },
    {
      ask: 'Link the "Sign in" button to the Home screen with a Smart Animate transition.',
      does: 'Adds an on-click navigate interaction with `proto.interaction.add`, using the `smartAnimate` transition and an easing you choose.',
    },
    {
      ask: 'Check this screen for problems and fix what you can.',
      does: 'Runs the kit check, then applies the suggested fixes, such as `arrange.roundToPixels` for layers off whole pixels, and checks again.',
    },
    {
      ask: 'Give me the React code for the pricing card and export it as a 2x PNG.',
      does: 'Reads code with `inspect.code` in `react`, then writes the PNG with `file.export`.',
    },
  ],
  agentChecks: [
    '19 checks across a file: text that overflows or is cut off, low contrast against WCAG AA, layers off whole pixels or outside their clip, empty frames and components',
    'Finds missing components, images, styles, variables and fonts, and prototype links or flows that point at layers no longer there',
    'A finding can carry a ready fix command, such as rounding a layer to whole pixels; the agent runs it and checks again',
    'Renders a preview of a page or a single layer so the agent can look at what it made',
  ],
  switchingFrom: [
    {
      from: 'Figma',
      line: 'Opens your .fig files with layers, auto layout, components, variants, variables and prototype links, best effort, and works in the same frames-and-components way.',
    },
    {
      from: 'Sketch',
      line: 'Opens .sketch files from Sketch 48 and newer, with symbols as components, shared styles, Color Variables and prototype links.',
    },
  ],
  limits: [
    '.fig import has been tested mostly on files built for testing, not yet on a broad set of real-world files.',
    '.fig and .sketch files open read-only; import them into a .kmockup design to edit. Export to .fig is experimental.',
    'Text is laid out again on open, and a font the kit does not have is drawn with a substitute, so text can wrap differently; the check reports substituted fonts.',
    'Video fills and HEIC images are not supported. Figma plugins do not run.',
    'Connectors, tables and other whiteboard layers in .fig files come in as the closest frames, text and vectors, with a warning.',
  ],
  faq: [
    {
      q: 'Can I open Figma files?',
      a: 'Yes, .fig files open read-only on a best-effort basis: pages, layers, auto layout, components and instances, styles, variables and prototype links come across. Anything left out is listed in a warning. Import the file into a .kmockup design to edit it.',
    },
    {
      q: 'Can I open Sketch files?',
      a: 'Yes, files saved by Sketch 48 and newer. Symbols become components with their overrides, and shared styles, Color Variables and prototype links come across. Older Sketch files are refused with a message asking you to resave them in a newer Sketch.',
    },
    {
      q: 'Can I save back to .fig?',
      a: 'There is an experimental .fig export in the Export dialog. It writes layers, components, instances, styles, variables and prototype interactions, but other apps may not open every exported file. Your work stays in .kmockup.',
    },
    {
      q: 'Does it support auto layout, variants and variables?',
      a: 'Yes. Auto layout runs horizontally, vertically or as a grid. Components can have variants and boolean, text, instance-swap, variant and slot properties. Variables can be color, number, string or boolean, with modes such as light and dark.',
    },
    {
      q: 'Can I build clickable prototypes?',
      a: 'Yes. Add interactions with 10 triggers and 11 actions, including conditionals and setting variables, choose from 8 transitions such as Smart Animate, group screens into flows and present them in the player.',
    },
    {
      q: 'How much does it cost?',
      a: 'Design is free in the Kition desktop app.',
    },
  ],
  sources: [
    'kition-mockup kit.json (formats: kmockup edit, fig/sketch view; exports png/jpg/svg/pdf; version 0.1.4)',
    'kition-mockup docs/writing-format.md (512-command catalogue; value lists for layout, components, styles, effects, export, inspect.code)',
    'kition-mockup crates/support/color/src/blend.rs (19 blend modes); crates/support/color/src/lib.rs GradientKind (4 gradients)',
    'kition-mockup crates/engine/doc/src/proto.rs (10 triggers, 11 actions, 8 transitions, 13 easings incl. custom bezier/spring)',
    'kition-mockup crates/engine/doc/src/props.rs EffectKind (7 effects); crates/engine/doc/src/styles.rs VariableType (4 types)',
    'kition-mockup agent/checks.json (19 checks); agent/guide.md (mockup_check, mockup_inspect preview, fixes)',
    'kition-mockup web/src/dialogs/FileDialogs.tsx (export presets, PDF bleed/crop marks/CMYK, .fig experimental export)',
    'kition-mockup web/src/strings.ts view.onlyTip; web/src/shell/Toolbar.tsx (read-only view for imported files)',
    'kition-mockup docs/file-format-parity.md, docs/gaps.md (.fig best effort, not checked on real files; .sketch 48+; HEIC/video missing; plugins)',
    'kition-mockup crates/formats/format/src/fig/, crates/formats/format/src/sketch/ (importers and tests; sketch/tests.rs TOO_OLD refusal)',
    'kition-mockup features.yaml (42 features: 9 P0 has, rest partial)',
  ],
}
