// vector: what the kit is, for the Info tab of its showcase page (/showcase/vector/info). The
// shape and the rules are in index.mjs.

export default {
  id: 'vector',
  verb: 'Illustrate.',
  commands: 682,
  pitch:
    'Draw logos, icons and illustrations with the Pen, shape tools, Pathfinder and live effects. Vector opens your SVG, Illustrator .ai and EPS files with their layers and editable type, and keeps your work as .kvector. Your AI agent can draw and edit the same file with you, then check it for problems.',
  forWho: 'Illustrators, brand and logo designers, and anyone who draws icons or graphics as vectors.',
  features: [
    {
      title: 'Drawing and paths',
      lead: 'Draw with the tools and names you already know, then edit every anchor.',
      items: [
        'More than 60 tools on the tool rail, with Illustrator-style shortcuts (V, A, P and the rest)',
        'Pen, Curvature, Pencil, Paintbrush, Blob Brush and the Shaper tool',
        'Rectangle, rounded rectangle, ellipse, polygon, star, line, arc, spiral, rectangular and polar grids, and flare',
        'Add, delete and convert anchors; join, average, simplify and reverse paths',
        'Scissors, Knife, Path Eraser and Eraser to cut and erase',
        'Width tool for variable-width strokes, with saved width profiles',
      ],
    },
    {
      title: 'Combine and reshape',
      lead: 'Build complex shapes from simple ones and bend art into new forms.',
      items: [
        'Pathfinder: Unite, Minus Front, Minus Back, Intersect, Exclude, Divide, Trim, Merge, Crop and Outline',
        'Shape Builder and Live Paint for merging and filling regions',
        'Compound paths, clipping masks and opacity masks',
        'Offset Path, Outline Stroke and Simplify',
        'Envelope Distort (warp, mesh or top object), Puppet Warp, and the Warp, Twirl, Pucker, Bloat, Scallop, Crystallize and Wrinkle tools',
      ],
    },
    {
      title: 'Color and paint',
      lead: 'Fill and stroke with solid colors, gradients, meshes and patterns, then recolor a whole piece at once.',
      items: [
        'Swatches with spot colors, swatch groups and swatch libraries',
        'Linear, radial and freeform gradients, gradient meshes and pattern fills',
        '16 blend modes, opacity, isolated groups and knockout groups',
        'Several fills and strokes per object in the appearance stack, saved as graphic styles',
        'Recolor artwork by a color map; convert colors to CMYK, RGB or grayscale, invert, saturate and blend them',
        'Switch a document between RGB and CMYK with a rendering intent',
      ],
    },
    {
      title: 'Type',
      lead: 'Set editable type for posters, logos and labels.',
      items: [
        'Point type, area type and type on a path, horizontal or vertical',
        'Text threaded across several frames',
        'Character and paragraph styles, tabs, and text wrap around objects',
        'Change case, smart punctuation and Create Outlines to turn type into shapes',
      ],
    },
    {
      title: 'Arrange and repeat',
      lead: 'Lay out art across artboards and keep large files organized.',
      items: [
        'Multiple artboards, each with its own name and size',
        'Layers and sublayers you can hide, lock, merge and reorder',
        'Align and distribute to the selection, the artboard or a key object',
        'Move, rotate, scale, reflect and shear, or Transform Each',
        'Repeat art in a radial, grid or mirror pattern, and blend between shapes',
        'Select Same fill, stroke, opacity, font and more (17 ways)',
      ],
    },
    {
      title: 'Live effects and tracing',
      lead: 'Add effects that stay editable, and turn images into paths.',
      items: [
        '15 warp styles, such as Arc, Flag, Wave and Fisheye',
        'Distort & Transform: Free Distort, Pucker & Bloat, Roughen, Transform, Tweak, Twist and Zig Zag',
        'Drop Shadow, Inner Glow, Outer Glow, Feather, Round Corners and Scribble',
        '28 raster filters, including Gaussian Blur, Unsharp Mask, Color Halftone, Stained Glass and brush-stroke looks',
        'An early 3D Revolve effect',
        'Image Trace turns an embedded image into vector paths you can edit',
      ],
    },
  ],
  formats: [
    {
      ext: 'kvector',
      open: true,
      save: true,
      note: 'The native format. Keeps everything you make in Vector.',
    },
    {
      ext: 'svg',
      open: true,
      save: true,
      note: 'Opens with layers, groups, gradients, masks, symbols, patterns and editable text; basic shapes come in as live shapes. Your work saves as .kvector; File › Export… writes SVG copies of every artboard, one artboard or the selection.',
    },
    {
      ext: 'ai',
      open: true,
      save: false,
      note: "Reads Illustrator's layers, groups, clipping, gradients, patterns and editable type. Live effects and brushes come in as their drawn look; files with symbols open from their PDF page, with a warning.",
    },
    {
      ext: 'eps',
      open: true,
      save: false,
      note: 'Illustrator EPS opens with its layers; other EPS files run through a built-in PostScript interpreter. CID-keyed Chinese, Japanese and Korean type is not read.',
    },
    { ext: 'pdf', open: false, save: true, note: 'Export only, from File › Export…: a page per artboard, one artboard, or the selection.' },
    { ext: 'png', open: false, save: true, note: 'Export only, from File › Export…: every artboard (a file each), one artboard or the selection, at 1×, 2× or 3×, transparent or on white.' },
  ],
  prompts: [
    {
      ask: 'Make a 1080 × 1080 badge: a rounded purple rectangle with "Open Day" centred on it.',
      does: 'Draws the shape with `shape.rectangle`, sets the type with `text.add`, colors it with `paint.setFill` and centres it with `object.align`.',
    },
    {
      ask: 'Merge these three circles into one shape.',
      does: 'Selects them with `select.set` and runs `object.pathfinder.unite`, which answers the id of the new shape.',
    },
    {
      ask: 'Change every orange in this logo to our brand blue, #1f5fff.',
      does: 'Recolors the selected art in one undo step with `recolor.apply`, mapping the old color to the new one.',
    },
    {
      ask: 'Make a ring of 12 copies of this leaf.',
      does: 'Creates a live radial repeat of the selection with `object.repeat.radial`, which you can still edit afterwards.',
    },
    {
      ask: 'Check this file before I send it to the printer.',
      does: 'Runs the check and fixes what it finds, for example moving art that sits off every artboard back onto it with `object.move`.',
    },
  ],
  agentChecks: [
    'The check reports 10 kinds of problems: missing images or symbols, a missing graphic style, art off every artboard, no artboard at all, substituted fonts, and empty groups, empty text and stray points.',
    'For empty groups, empty text and stray points, the check names the exact command that removes them.',
    'The agent can render a preview of the drawing to look at its result, and read every artboard, layer and object with its bounds, fill and stroke.',
    'The agent can work in a draft that is never saved over your file, and its undo takes back only its own steps, never yours.',
  ],
  switchingFrom: [
    {
      from: 'Illustrator',
      line: 'Opens your .ai and EPS files with their layers, groups and editable type, and uses the tool names and menus you know: Pen, Shape Builder, Pathfinder, Envelope Distort, Image Trace.',
    },
  ],
  limits: [
    'In Kition, drawings save as .kvector only, and Vector cannot save back to .ai or EPS. File › Export… writes SVG, PDF and PNG copies; Export for Screens, Export Selection and Save for Office are not in the editor’s menus yet.',
    'Some real-world .ai files open with their layer structure flattened or split into extra layers, and guides are not kept. Large .ai files can be slow to open.',
    'Live effects, symbols, graphs and the perspective grid have no panel in the editor yet; you reach effects by asking your agent. The symbol, graph and perspective tools are not on the tool rail.',
    'Not all raster filters are there yet: the Artistic and Sketch groups and an effect gallery are missing. 3D is limited to an early Revolve effect.',
  ],
  faq: [
    {
      q: 'Can Kition vector open Adobe Illustrator files?',
      a: "Yes. It opens .ai and EPS files and reads Illustrator's own editing data: layers and sublayers, groups, clipping, gradients, patterns and editable type. Live effects and brushes come in as their drawn look, and some files lose part of their layer structure.",
    },
    {
      q: 'Can I save my work as .ai or SVG?',
      a: 'Your work saves as .kvector, and it cannot be saved back as .ai yet. File › Export… writes SVG, PDF or PNG copies of every artboard, one artboard or the selection, as new files next to the drawing; PNG has a size and a transparent or white background. Your AI can export the same way.',
    },
    {
      q: 'Does it work with CMYK and spot colors?',
      a: 'Yes. You can switch a document between RGB and CMYK with a rendering intent, use spot color swatches, and convert selected colors to CMYK, RGB or grayscale.',
    },
    {
      q: 'Can my AI agent draw and edit vector files?',
      a: 'Yes. The agent can run more than 650 of Vector\'s commands: drawing shapes and type, painting, aligning, Pathfinder, recoloring and more. It can check the file for problems and look at a preview of the result.',
    },
    {
      q: 'Is Kition vector free?',
      a: 'Yes, it is free in the Kition desktop app.',
    },
  ],
  sources: [
    'kition-vector kit.json exports (svg, pdf, png through file.exportBytes), agent.export; crates/engine/engine/src/cmd/fileio/export.rs (file.exportBytes, base64)',
    'kition-vector web/src/ExportDialog.tsx, web/src/exporting.ts, web/src/App.tsx (File › Export…: all artboards, one artboard or the selection; PNG 1-3x, transparent or white; written through the host)',
    'kition-vector features.yaml vector.file export gap (Export for Screens, Export Selection, Save for Office, Save as Template left out of editor menus); cases/vector.file.export/export-bytes; web/tests/flow.mjs',
    'kition-vector kit.json (version 0.3.25; formats kvector edit, svg/ai/eps view; no exports)',
    'kition-vector bindings/wasm/src/lib.rs (open picks the format by extension; save writes .kvector only, other extensions refused)',
    'kition-vector bindings/wasm/src/files.rs + kition-sdk crates/kition-kit/src/files.rs (file-parameter commands such as file.export are kept from headless agents)',
    'kition-vector bindings/wasm/agent-commands.json (720 commands; ~49 file-parameter commands excluded for agents)',
    'kition-vector crates/engine/tools/src/catalog.rs (89 tools) + web/src/vector.ts HIDDEN_TOOLS (21 hidden: graphs, symbols, perspective, rotate view, print tiling)',
    'kition-vector web/src/HomeTab.tsx, web/src/SidePanel.tsx, web/src/App.tsx (Home tab, Transform, Appearance, Align, Pathfinder, Layers, Swatches; engine menus as tabs)',
    'kition-vector crates/support/color/src/blend.rs (BlendMode::ALL, 16 modes)',
    'kition-vector crates/engine/effects/src/lib.rs effect_catalog() + docs/effects-parity.md (15 warps, 7 Distort & Transform, 6 Stylize, 28 raster filters, Revolve)',
    'kition-vector crates/engine/engine/src/cmd/rasterfx.rs (only Effect-menu command is Document Raster Effects Settings)',
    'kition-vector docs/file-format-parity.md + crates/engine/engine/src/cmd/fileio/tests_aiimport.rs (.ai/EPS editing-data import, symbol fallback with warning)',
    'kition-vector crates/formats/eps/src/lib.rs (PostScript interpreter import)',
    'kition-vector crates/formats/svg/tests/{import_live,symbols_layers,import_text,gradients,mask_options,basic_shapes}.rs (SVG import fidelity)',
    'kition-vector agent/checks.json + agent/guide.md (10 check codes, fixes, preview, undo of own steps, drafts never saved)',
    'kition-vector docs/gaps.md (G2 raster effects, G3 3D, G9 .ai files)',
  ],
}
