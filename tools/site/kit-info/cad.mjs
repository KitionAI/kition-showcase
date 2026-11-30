// cad: what the kit is, for the Info tab of its showcase page (/showcase/cad/info). The
// shape and the rules are in index.mjs.

export default {
  id: 'cad',
  verb: 'Engineer.',
  commands: 305,
  pitch:
    'A 2D drafting editor for DXF drawings, with a command line that takes AutoCAD-style command names and short aliases. Draw, modify, dimension, hatch and organise layers and blocks on a canvas, or ask your AI to do it through the same commands. It is an early preview: everyday 2D drafting works, but saving can leave out object types the editor does not model yet.',
  forWho: 'Drafters, makers and engineers who work in 2D DXF drawings and want an AI that can read and edit them.',
  features: [
    {
      title: 'Drawing',
      lead: 'The 2D geometry a drafter reaches for every day, drawn with the mouse or typed at the command line.',
      items: [
        'Lines, polylines, rays, construction lines and 3D polylines',
        'Circles (centre-radius, 2-point, 3-point, tangent-tangent-radius), arcs in every standard variant, ellipses, elliptical arcs and splines',
        'Rectangles, polygons, donuts, helices, revision clouds and wipeouts',
        'Points, divide and measure, centre marks and centre lines',
        'Hatch with 23 built-in patterns (ANSI31–38, brick, earth, grass, solid fill and more), gradient fill, boundary and region',
      ],
    },
    {
      title: 'Modify',
      lead: 'Change existing geometry the way a CAD user expects.',
      items: [
        'Move, copy, rotate, scale, mirror, stretch and align',
        'Offset, trim, extend, fillet, chamfer, break, join, lengthen, blend and reverse',
        'Rectangular, polar and path arrays',
        'Grips for move, stretch, rotate, scale and mirror; quick select and find',
        'Explode, delete duplicate objects (OVERKILL), draw order and groups',
        'Undo and redo; an AI undo takes back only its own steps',
      ],
    },
    {
      title: 'Dimensions and annotation',
      lead: 'Measure and label a drawing with associative dimensions and text.',
      items: [
        'Eight dimension kinds: linear (horizontal, vertical, rotated), aligned, radius, diameter, angular, 3-point angular, arc length and ordinate',
        'Continue, baseline and quick dimensions; dimension spacing, text moves and overrides',
        'Dimension styles you can create, rename, set current and override',
        'Single-line and multiline text with text styles',
        'Leaders, multileaders and multileader styles',
        'Tables with merged cells, and table styles',
      ],
    },
    {
      title: 'Layers, linetypes and properties',
      lead: 'Keep a drawing organised and control how each object looks.',
      items: [
        'A layers panel to add layers, set the current one, and turn layers on, off, frozen or locked',
        'Layer tools: isolate, freeze, lock, match, merge, delete, and saved layer states',
        '19 built-in linetypes (dashed, center, hidden, phantom, dot and others) with linetype scale',
        'Colour (index and true colour), lineweight, transparency and match properties',
        'A properties panel that edits the selection’s layer, and a circle’s centre and radius',
      ],
    },
    {
      title: 'Blocks, layouts and constraints',
      lead: 'Reuse parts, set up sheets, and lock down design intent.',
      items: [
        'Define blocks, insert them, write them out, and purge unused ones',
        'Attribute definitions, attribute editing and syncing, and the block attribute manager',
        'Paper-space layouts with viewports, page setup and plot style tables',
        '12 geometric constraints (coincident, parallel, perpendicular, tangent, equal, fix and more) and 7 dimensional constraints',
      ],
    },
    {
      title: 'Drafting aids and inquiry',
      lead: 'Place points precisely and ask the drawing questions.',
      items: [
        'Grid, snap, ortho, polar tracking, object snaps and object snap tracking from the status bar',
        'Typed point entry, including FROM, midpoint between two points and .x/.y point filters',
        'Distance, ID point, list, area, count, mass properties and a calculator',
        'Units, limits and system variables (SETVAR, GETVAR)',
      ],
    },
  ],
  formats: [
    {
      ext: 'dxf',
      open: true,
      save: true,
      note:
        'Reads ASCII DXF from R12 on and binary DXF from R13 on; saves ASCII DXF R2000. Common 2D objects, layers, linetypes, styles, blocks, dimensions, hatches, images, groups and named views keep through save and reopen; object types it does not model (MLINE, MULTILEADER, 3D solids, regions, proxies) are left out when saving.',
    },
  ],
  prompts: [
    {
      ask: 'Put every circle in plan.dxf on a new green layer called Holes.',
      does: 'Lists the circles with `object.query`, makes the layer with `layer.add`, then moves them with `layer.match`.',
    },
    {
      ask: 'Add a horizontal dimension along the bottom edge of the rectangle.',
      does: 'Reads the geometry with `object.query` and places a `dimension.addLinear` whose two points sit on that edge.',
    },
    {
      ask: 'Draw a flange: a 100 mm circle with six 8 mm bolt holes evenly spaced on an 80 mm circle.',
      does: 'Draws the circles with `circle.add` and spreads the bolt hole round the centre with `object.arrayPolar`.',
    },
    {
      ask: 'Check this drawing and fix anything that is broken.',
      does: 'Runs the kit’s check, then repairs the database findings with `file.audit` and erases zero-length lines and blank text it reports.',
    },
    {
      ask: 'As a draft for me to review, add a 50 x 20 title box in the bottom-right corner with the text "Rev A".',
      does: 'Draws a `rectangle.add` and `text.add` in a draft, leaving the drawing itself unchanged until you accept it.',
    },
  ],
  agentChecks: [
    'A drawing check with 20 diagnostics: missing layers, linetypes, styles and blocks, dangling references, duplicate handles, zero-length or degenerate objects, unresolved external references, stray far-away objects, hidden layers, substituted fonts, empty text and overridden dimension text.',
    'Most diagnostics come with the exact command that fixes them; `audit {fix: true}` repairs every database finding at once.',
    'A rendered picture of the drawing, so the AI can look at what it drew before it answers.',
    'Drafts: the AI can work in a draft across several messages while your drawing stays as it was.',
  ],
  switchingFrom: [
    {
      from: 'AutoCAD',
      line: 'Uses AutoCAD’s command names and common aliases (L, C, PL) at a command line, and opens and saves DXF files.',
    },
  ],
  limits: [
    'Preview: six core workflows (basic geometry, text, layers, blocks, dimensions, move/array/hatch) are proved by saving to DXF and reopening; other areas exist but are not yet proved end to end.',
    'Opens and saves DXF only; DWG files are not supported in the app. DXF is always saved as R2000 ASCII.',
    'Saving leaves out object types the editor does not model, such as MLINE, MULTILEADER, 3D solids, regions and proxy objects, and drops other programs’ extended data. Keep a copy of a drawing made elsewhere before saving over it.',
    'Not yet tested against a real-world file collection or checked in AutoCAD. Pre-2007 drawings with Chinese, Japanese, Korean or Cyrillic text may show garbled text.',
    'No external references (xrefs can be read but not loaded), block editor, dynamic blocks, 3D modelling or autosave.',
  ],
  faq: [
    {
      q: 'Can it open DWG files?',
      a: 'No. Kition cad opens and saves DXF. Save a DWG as DXF in the program that made it first.',
    },
    {
      q: 'Will AutoCAD open the DXF files it saves?',
      a: 'It saves standard R2000 DXF, a version AutoCAD and most CAD programs read. Its output has not yet been checked in AutoCAD itself, so treat that as untested.',
    },
    {
      q: 'Is anything lost when I open and save someone else’s drawing?',
      a: 'It can be. Common 2D objects, layers, styles, blocks, dimensions and hatches are kept, but object types it does not model, such as multilines, multileaders and 3D solids, are left out of the saved file.',
    },
    {
      q: 'Does it use AutoCAD commands?',
      a: 'Yes. The command line takes AutoCAD-style names such as LINE, TRIM, OFFSET and DIMLINEAR, and short aliases such as L and C. Your AI uses the same commands.',
    },
    {
      q: 'Can it do 3D?',
      a: 'No. It is a 2D drafting tool. 3D faces and 3D polylines in a DXF are kept, but there is no 3D modelling or 3D view.',
    },
    {
      q: 'What does it cost?',
      a: 'It is free in the Kition desktop app.',
    },
  ],
  sources: [
    'kition-cad kit.json (formats: dxf only; agent prefix cad; drafts true)',
    'kition-cad bindings/wasm/src/lib.rs (open/save: DXF only, DWG needs the native app)',
    'kition-cad crates/formats/io/src/dxf_read.rs (entity types read; others kept as Unknown)',
    'kition-cad crates/formats/io/src/dxf_write.rs (R2000 AC1015; Unknown not written; MLeader written as LEADER+MTEXT; VIEW/UCS/GROUP/true colour written)',
    'kition-cad crates/formats/dxf/src/lib.rs (ASCII and binary parse; UTF-8 else Latin-1)',
    'kition-cad crates/formats/io/tests/tables_objects_roundtrip.rs, passthrough_image_roundtrip.rs',
    'kition-cad crates/engine/doc/src/entity.rs (DimKind: 8 kinds)',
    'kition-cad crates/engine/doc/src/library.rs (19 linetypes, 23 hatch patterns incl. SOLID)',
    'kition-cad crates/engine/engine/src/cmd/*.rs (295 CommandSpec ids; arraypolar, laymch, audit, object.setProperties params)',
    'kition-cad features.yaml (6 P0 save-reopen features has; rest partial)',
    'kition-cad agent/checks.json, agent/guide.md (20 check codes, tools, undo scope)',
    'kition-cad cases/cad.agent.* (observe, act, recover, draft)',
    'kition-cad web/src/App.tsx, LayersPanel.tsx, SelectionProperties.tsx, cad.ts (drafting modes, panels)',
    'kition-cad docs/gaps.md, docs/file-format-parity.md (no AutoCAD check, no real-file corpus, code pages, xrefs, block editor, autosave)',
  ],
}
