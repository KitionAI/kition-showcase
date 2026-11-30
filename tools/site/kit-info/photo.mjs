// photo: what the kit is, for the Info tab of its showcase page (/showcase/photo/info). The
// shape and the rules are in index.mjs.

export default {
  id: 'photo',
  verb: 'Retouch.',
  commands: 770,
  pitch:
    'A layered image editor that opens your PSD and PSB files and saves them back as PSD. Layers, masks, adjustment layers, type, smart objects and layer styles stay editable. Your AI agent can work on the same file with the same commands you use, and check the result before you look.',
  forWho: 'Photographers, designers and marketers who edit layered images and want an AI agent to help.',
  features: [
    {
      title: 'Layers and masks',
      lead: 'Build images in layers and change any of them later without losing pixels.',
      items: [
        '27 blend modes, plus Pass Through for groups',
        'Layer masks, vector masks and clipping masks',
        'Groups, linked layers, locks, label colours and layer comps',
        'Smart objects, embedded or linked, with 11 stack modes such as Median and Mean',
        '10 layer styles: Drop Shadow, Stroke, Inner Shadow, Outer and Inner Glow, Color, Gradient and Pattern Overlay, Bevel and Emboss, Satin',
        'Solid colour, gradient and pattern fill layers',
      ],
    },
    {
      title: 'Adjustments and colour',
      lead: 'Correct tone and colour with adjustment layers you can tweak or switch off at any time.',
      items: [
        '16 adjustment layer types, including Levels, Curves, Hue/Saturation, Color Balance, Black & White and Gradient Map',
        'Color Lookup that loads .cube, .3dl and .look files',
        'Shadows/Highlights, Match Color, Replace Color, HDR Toning, and Auto Tone, Auto Contrast and Auto Color',
        'A Camera Raw filter for exposure, white balance and detail work',
        'RGB, CMYK, Lab and Grayscale documents at 8, 16 or 32 bits per channel',
        'Assign and convert ICC profiles, and soft-proof on screen',
      ],
    },
    {
      title: 'Selection',
      lead: 'Pick exactly the pixels you want to change.',
      items: [
        'Marquee, Lasso, Polygonal Lasso and Magnetic Lasso',
        'Magic Wand, Quick Selection and Object Selection',
        'Select Subject, Select Sky, Color Range and Focus Area',
        'Select and Mask to refine edges such as hair',
        'Expand, contract, feather, smooth and border a selection; save and load it as a channel',
        'Quick Mask mode for painting a selection',
      ],
    },
    {
      title: 'Retouching and painting',
      lead: 'Clean up photos and paint by hand.',
      items: [
        'Spot Healing Brush, Healing Brush, Patch and Content-Aware Move',
        'Content-Aware Fill and Content-Aware Scale',
        'Clone Stamp with multiple clone sources, and Red Eye removal',
        'Dodge, Burn, Sponge, Blur, Sharpen and Smudge brushes',
        'Brush, Pencil and Mixer Brush, with .abr brush import',
        'Liquify, Puppet Warp, Perspective Warp and Free Transform with warp',
      ],
    },
    {
      title: 'Filters',
      lead: 'Over 100 filters, and smart filters that stay editable on a smart object.',
      items: [
        'Gaussian, Motion, Surface, Lens and other blurs, plus Tilt-Shift, Iris, Field, Spin and Path Blur',
        '47 Filter Gallery effects, from Watercolor to Stained Glass',
        'Unsharp Mask, Smart Sharpen, Reduce Noise, and Dust and Scratches',
        'Lens Correction, Adaptive Wide Angle and Vanishing Point',
        'Render filters such as Clouds, Lighting Effects and Lens Flare',
      ],
    },
    {
      title: 'Type and output',
      lead: 'Set text on the image and hand off finished files.',
      items: [
        'Horizontal and vertical point and paragraph text, including CJK',
        'Warp text, character and paragraph styles, OpenType features, spell check, find and replace',
        'Ask your AI to export the image as PNG, JPEG, TIFF or WebP while the document keeps its layers',
      ],
    },
  ],
  formats: [
    {
      ext: 'psd',
      open: true,
      save: true,
      note: 'Pixel, type, shape, smart object, adjustment and fill layers open as editable layers, with masks, styles and groups. Data it does not model is written back as it was. Indexed, Duotone and Bitmap files open flattened.',
    },
    {
      ext: 'psb',
      open: true,
      save: true,
      note: 'The large-document version of PSD, with the same layer support. Large documents switch to PSB on save with a warning.',
    },
    {
      ext: 'kphoto',
      open: true,
      save: true,
      note: "Kition's own format. Keeps the layers plus the undo history and the collaboration identity of the document.",
    },
    { ext: 'png', open: false, save: true, note: 'Export only, through your AI: a flattened copy of the image.' },
    { ext: 'jpg', open: false, save: true, note: 'Export only, through your AI: a flattened copy of the image.' },
    { ext: 'tiff', open: false, save: true, note: 'Export only, through your AI: a flattened copy of the image.' },
    { ext: 'webp', open: false, save: true, note: 'Export only, through your AI: a flattened copy of the image.' },
  ],
  prompts: [
    {
      ask: 'Add "Summer sale" in white near the bottom of poster.psd and give me a PNG.',
      does: 'Adds a type layer with `text.add`, then writes a new poster.png with the export tool. The PSD keeps all its layers.',
    },
    {
      ask: 'Brighten this photo, but keep it reversible.',
      does: 'Adds a Levels adjustment layer with `layer.newAdjustmentLayer.levels`. The pixels underneath stay as they were.',
    },
    {
      ask: 'Blur the background behind the person.',
      does: 'Selects the person with `select.subject`, inverts the selection with `select.inverse` and runs `filter.blur.gaussianBlur` on the rest.',
    },
    {
      ask: 'Remove the sign in the top-left corner.',
      does: 'Selects the area with `select.rect` and fills it from the surrounding pixels with `edit.contentAwareFill`.',
    },
    {
      ask: 'Check this PSD for problems before I send it to the printer.',
      does: 'Runs the check and fixes what it finds, for example showing a hidden layer with `layer.showLayers` or deleting an empty one with `layer.delete`.',
    },
  ],
  agentChecks: [
    'A check that reports smart objects with a missing source, layers entirely off the canvas, empty pixel and type layers, hidden layers and substituted fonts. Most findings come with a suggested fix.',
    'A description of the canvas (size, colour mode, bit depth, resolution) and every layer, with a preview image.',
    'Drafts: the agent can make its changes in a draft for you to review, and your file stays unchanged until you accept.',
    'Exports always go to a new file, so an existing image is never overwritten.',
  ],
  switchingFrom: [
    {
      from: 'Photoshop',
      line: 'Opens your PSD and PSB files with their layers, masks, adjustment layers, type, smart objects and layer styles, and saves back to PSD. The tools, menus and shortcut letters follow the layout you already know.',
    },
  ],
  limits: [
    'The kit opens PSD, PSB and .kphoto files. JPEG, PNG and other flat images are export formats, not file types it opens as documents.',
    'Exporting from the editor’s own menus is not built yet; ask your AI to export a PNG, JPEG, TIFF or WebP copy.',
    'Thirteen core workflows are verified end to end, including saving to PSD and reopening. Many other tools, such as most filters, transforms and the less common adjustments, are in the engine but not yet verified the same way.',
    'Select Subject, Select Sky and Remove Background use classical image analysis, not a trained model. Busy photos may need a manual touch-up.',
    'Indexed, Duotone and Bitmap PSDs open flattened, and Duotone inks show as grayscale. Multichannel files open without layers.',
    'Fonts that are not installed are drawn with a substitute. The file keeps the original font name.',
  ],
  faq: [
    {
      q: 'Can I open and edit PSD files without Photoshop?',
      a: 'Yes. Kition photo opens PSD and PSB files with their layers, masks, adjustment layers, type, smart objects and layer styles, and saves them back as PSD. It is free in the Kition desktop app.',
    },
    {
      q: 'Will my layers survive saving back to PSD?',
      a: 'Yes. Layer opacity, fill, blend mode, visibility, names, groups, Levels and Hue/Saturation adjustment layers, layer masks, clipping masks, point text, Drop Shadow and Stroke styles, smart objects and solid fill layers are tested to survive a save and reopen. Data the kit does not model is written back as it was.',
    },
    {
      q: 'Can an AI agent edit my images?',
      a: 'Yes. Your agent can read the layer stack, run the same commands as the menus and tools, check the result for problems, and export a PNG, JPEG, TIFF or WebP copy. It can also work in a draft so you can review the changes before they reach your file.',
    },
    {
      q: 'Does it support CMYK and 16-bit images?',
      a: 'Yes. RGB, CMYK, Lab and Grayscale documents open with their layers at 8, 16 or 32 bits per channel. You can assign or convert ICC profiles and soft-proof on screen.',
    },
    {
      q: 'Does Select Subject use AI?',
      a: 'Select Subject, Select Sky and Remove Background use classical image analysis on your computer. They do not use a trained model, so busy scenes may need a quick touch-up with Select and Mask or a brush.',
    },
  ],
  sources: [
    'kition-photo kit.json',
    'kition-photo README.md',
    'kition-photo features.yaml',
    'kition-photo docs/gaps.md',
    'kition-photo docs/target-app-parity.md',
    'kition-photo crates/support/color/src/blend.rs',
    'kition-photo web/src/panels/AdjustmentsPanel.tsx',
    'kition-photo web/src/tools/catalog.ts',
    'kition-photo crates/formats/io/src/lib.rs',
    'kition-photo crates/formats/io/src/psd_import.rs',
    'kition-photo crates/formats/io/src/adjust_map.rs',
    'kition-photo crates/formats/io/tests/roundtrip.rs',
    'kition-photo crates/engine/algo/src/segment/subject.rs',
    'kition-photo crates/engine/engine/src/select_extra_cmds.rs',
    'kition-photo crates/engine/engine/src/cutout_cmds.rs',
    'kition-photo crates/engine/engine/src/filters.rs',
    'kition-photo bindings/wasm/src/lib.rs',
    'kition-photo bindings/wasm/src/files.rs',
    'kition-photo agent/checks.json',
    'kition-photo agent/guide.md',
    'kition-photo cases/photo.agent.draft/title-layer/case.yaml',
  ],
}
