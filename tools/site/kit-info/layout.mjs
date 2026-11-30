// layout: what the kit is, for the Info tab of its showcase page (/showcase/layout/info). The
// shape and the rules are in index.mjs.

export default {
  id: 'layout',
  verb: 'Lay out.',
  commands: 431,
  pitch:
    'Kition layout lays out pages the way InDesign does: frames on pages, stories that flow through threaded text frames, paragraph and character styles, tables and swatches. It opens IDML from InDesign, exports IDML to take a layout back, and exports PDF, PNG, JPEG, HTML and EPUB. Your AI edits the same layout you see, then runs a preflight to find what would go wrong in print.',
  forWho: 'People who make flyers, posters, programmes, newsletters and social graphics, and anyone with IDML files from InDesign.',
  features: [
    {
      title: 'Pages and layout',
      lead: 'Set up the page once, then add, arrange and reuse pages.',
      items: [
        'Document Setup presets: Letter, A4, Poster (1080 × 1440 px), Square (1080 × 1080 px), Story (1080 × 1920 px) and Landscape (1920 × 1080 px), or a custom size',
        'Insert, delete, duplicate and move pages; parent pages, margins and columns, sections',
        'Ruler guides dragged from the rulers, and guide grids',
        'Page backgrounds from any colour or swatch, or none for transparent',
        'New from Template with four starter layouts: Editorial, Event, Sale and Quote',
      ],
    },
    {
      title: 'Text and threading',
      lead: 'Flow long text through as many frames and pages as it needs.',
      items: [
        'Thread frames by hand: click a frame’s out port, then click or drag the next frame',
        'Shift-click to autoflow: pages and frames are added until the story fits, in one undo step',
        'View › Show Text Threads draws the links between threaded frames',
        'Fit Text to Frame sets the largest type size that fits',
        'A paragraph composer (Knuth–Plass) for even spacing, with hyphenation in English and Spanish',
        'Type on a path, and vertical type for Japanese and Chinese',
      ],
    },
    {
      title: 'Styles and typography',
      lead: 'Format once with styles and keep every page consistent.',
      items: [
        'Paragraph and character styles with Based On and Next Style; numbered and bulleted lists',
        'Make a paragraph style from selected text, edit it, and every paragraph using it updates',
        'OpenType features: ligatures, figure styles and stylistic sets',
        'Ruby, warichu, tate-chu-yoko and kenten for East Asian text; right-to-left Arabic',
        'Inter, Lora, JetBrains Mono and Bricolage Grotesque come with the kit; Source Serif 4 is the default text face',
      ],
    },
    {
      title: 'Shapes, colour and effects',
      lead: 'Draw, colour and arrange everything on the page.',
      items: [
        '37 tools in InDesign’s Tools-panel order, including Pen, Pencil, frame, shape, Scissors, Rotate, Scale and Shear',
        'CMYK and RGB swatches in the Swatches panel; fills, strokes and gradients',
        '16 blend modes and nine effects: drop shadow, inner shadow, outer and inner glow, bevel and emboss, satin, basic, directional and gradient feather',
        'Layers, groups, stacking order, align and distribute, rounded corners and flips from the Properties panel',
        'Place images into frames from the Links panel',
      ],
    },
    {
      title: 'Tables',
      lead: 'Build tables inside text frames and style them like the rest of the text.',
      items: [
        'Insert a table with body, header and footer rows at the text cursor',
        'Type in cells, add and remove rows and columns, merge cells',
        'Table and cell styles',
      ],
    },
    {
      title: 'Sizes and export',
      lead: 'Make one design in every size you need and export them together.',
      items: [
        'The Sizes panel adds alternate layouts at new sizes; each size has its own page background',
        'Export every size as PNG or JPEG in one step',
        'PNG and JPEG at 72, 144, 216 or 300 ppi, with transparent PNG backgrounds and JPEG quality',
        'PDF with real, selectable text and embedded font subsets, a page range and bleed',
        'IDML for InDesign, with images embedded, and EPUB, as new files beside the layout',
        'HTML from the same Export dialog, which remembers your choices per document',
      ],
    },
  ],
  formats: [
    { ext: 'klayout', open: true, save: true, note: 'Kition layout’s own file; keeps everything, including its edit history.' },
    {
      ext: 'idml',
      open: true,
      save: true,
      note: 'Opens as a new .klayout (never written in place); File › Export writes a new .idml with images embedded. Styles, swatches, layers, parent pages, threaded stories, tables, footnotes, cross-references and index entries go both ways. Notes, alternate layouts and liquid layout do not.',
    },
    { ext: 'pdf', open: false, save: true, note: 'Export only: real text with embedded font subsets, page ranges and bleed.' },
    { ext: 'png', open: false, save: true, note: 'Export only: pages or every size, 72–300 ppi, optional transparent background.' },
    { ext: 'jpg', open: false, save: true, note: 'Export only: pages or every size, 72–300 ppi, with a quality setting.' },
    { ext: 'html', open: false, save: true, note: 'Export only: one self-contained page.' },
    { ext: 'epub', open: false, save: true, note: 'Export only: a reflowable EPUB of the layout\'s text and images from the Export dialog.' },
  ],
  prompts: [
    {
      ask: 'Make a 1080 × 1080 square version of this poster for Instagram.',
      does: 'Adds an alternate layout with `layout.addAlternate` at 1080 × 1080, so the original size stays as it is.',
    },
    {
      ask: 'The programme text doesn’t fit. Fix it without making the type tiny.',
      does: '`layout_check` reports the overset story; the agent enlarges the frame with `transform.resize` or threads a new one with `frame.thread`, then checks again.',
    },
    {
      ask: 'Add our brand purple and use it for every heading.',
      does: 'Creates a CMYK swatch with `swatch.add`, a heading style with `style.paragraph.add`, and applies it with `style.paragraph.apply`.',
    },
    {
      ask: 'Add a three-column price table with a header row under the intro.',
      does: 'Places the text cursor with `text.placeCaret`, inserts the table with `table.insert` (`cols: 3`, `headerRows: 1`) and types the cells.',
    },
    {
      ask: 'Get this flyer ready for the printer.',
      does: 'Runs the preflight with `layout_check`, swaps missing fonts with `font.replace`, replaces RGB swatches with CMYK ones and reports images too small for print.',
    },
  ],
  agentChecks: [
    'A live preflight with eight checks: overset text, missing fonts, missing glyphs, missing linked graphics, unsupported typography, images under 150 ppi in print documents, empty text frames, and RGB colour in print documents.',
    'Overset text, missing fonts and empty frames come with the exact command that fixes them.',
    'The agent reads every page, frame and story (with an overset flag), and can ask for a picture of the spread to see the result.',
    'Edits land in the open layout as you watch, one undo step each; the agent’s undo takes back only its own steps.',
  ],
  switchingFrom: [
    {
      from: 'InDesign',
      line: 'Opens IDML exported from InDesign, with styles, threaded stories, tables and footnotes, and exports IDML to take a layout back. The tools, shortcuts and panels follow InDesign’s.',
    },
  ],
  limits: [
    'Layout is a preview. Core layout, text, styles, tables and export work; many deeper areas (books, data merge, interactive PDF, XML) are in the engine but not yet tested end to end in the editor.',
    'InDesign .indd files do not open. Save an IDML from InDesign first.',
    'IDML import and export are tested on hand-made files, not yet on a large set of real InDesign documents, so check an exported layout in InDesign. Linked images are not loaded in the editor (embedded ones are), and notes, alternate layouts and liquid layout are neither imported nor exported.',
    'Line breaks are not yet matched to InDesign, so imported text can break differently and change the page count. Hyphenation covers English and Spanish only.',
    'The AI cannot open, save or export files itself; you do that from the File menu.',
  ],
  faq: [
    {
      q: 'Can Kition layout open InDesign files?',
      a: 'It opens IDML, the file InDesign saves with File › Save As › InDesign Markup. It does not open .indd files yet.',
    },
    {
      q: 'Can I send my layout back to InDesign?',
      a: 'Yes. File › Export › IDML writes a new .idml beside the layout, with styles, swatches, layers, parent pages, threaded stories, tables, footnotes and images. Alternate sizes, notes and liquid layout are not written, and line breaks can differ once InDesign sets the text again, so check the result there.',
    },
    {
      q: 'What can I export?',
      a: 'PNG and JPEG (72 to 300 ppi), PDF with bleed, HTML, IDML for InDesign, and EPUB. Each export is a new file beside the layout. With alternate sizes, you can export every size as PNG or JPEG at once.',
    },
    {
      q: 'Can I make the same design in several social sizes?',
      a: 'Yes. The Sizes panel adds alternate layouts from presets such as Square (1080 × 1080) and Story (1080 × 1920) or any custom size, each with its own background.',
    },
    {
      q: 'Which fonts can I use?',
      a: 'Inter, Lora, JetBrains Mono and Bricolage Grotesque come with the kit, and Source Serif 4 is the default. If a document asks for a font that is not available, the preflight reports it and the text is drawn with a substitute until you replace it.',
    },
    {
      q: 'Is it free?',
      a: 'Yes, free in the Kition desktop app.',
    },
  ],
  sources: [
    'kition-layout kit.json (version 0.3.13, formats klayout edit / idml view, agent.drafts false)',
    'kition-layout bindings/wasm/src/lib.rs (open: klayout or IDML imported into a new replica; save: .klayout, or IDML by name)',
    'kition-layout bindings/wasm/src/check.rs, agent/checks.json, agent/guide.md (8 preflight codes, 150 ppi, fixes; layout_inspect preview; file commands not offered to the agent)',
    'kition-layout bindings/wasm/src/commands.json (458 commands: layout.addAlternate, frame.thread, frame.fitText, table.insert, table.merge, style.paragraph.*, swatch.add, font.replace, text.openType, text.ruby, text.warichu, text.tateChuYoko, text.kenten)',
    'kition-layout crates/engine/tools/src/catalog.rs (37 tools)',
    'kition-layout crates/support/color/src/blend.rs (16 blend modes); crates/engine/engine/src/cmd (object.dropShadow … object.gradientFeather, 9 effects)',
    'kition-layout crates/engine/compose/src/lib.rs, hyphen/mod.rs, Cargo.toml (Knuth–Plass composer; hyphenation English + Spanish)',
    'kition-layout crates/support/fonts/src/lib.rs (DEFAULT_FAMILY Source Serif 4); web/public/fonts (Inter, Lora, JetBrains Mono, Bricolage Grotesque)',
    'kition-layout web/src/dialogs/Export.tsx (png, jpeg, pdf, idml, epub, html; 72/144/216/300 ppi; transparent; quality; bleed; every size)',
    'kition-layout web/src/dialogs/DocumentSetup.tsx (6 presets); web/src/panels/Sizes.tsx; web/public/templates (4 templates)',
    'kition-layout web/tests/flow.mjs (threading by hand, autoflow, Show Text Threads, Fit Text, templates, Sizes, PNG/PDF export, Swatches/Styles/Layers/Links panels)',
    'kition-layout crates/formats/idml/src/lib.rs, import.rs, tests.rs (round-trip tests for tables, footnotes, cross-references, index, anchored objects, layers, CJK, Arabic; linked images not read on wasm; Note skipped)',
    'kition-layout crates/formats/pdf/Cargo.toml (krilla: real text, embedded font subsets)',
    'kition-layout features.yaml (9 P0 has, 25 P1 partial: engine commands without end-to-end editor cases); docs/gaps.md (no .indd, no real-file IDML corpus, composition not compared with InDesign)',
    'kition-layout kit.json exports (pdf, png, jpg, html, idml, epub through file.exportBytes; agent.export); crates/engine/engine/src/cmd/export_bytes.rs (IDML package reopens; EPUB package)',
    'kition-layout web/src/dialogs/Export.tsx, web/src/exporting.ts (PDF, IDML, EPUB, HTML bytes written by the host beside the document; EPUB without fixedLayout)',
    'kition-layout crates/formats/idml/src/export.rs (embed_images default true; tables, footnotes, cross-references, index written; no alternate layouts), src/tests.rs round_trips_*; docs/gaps.md (round trip not measured on real files; composition differs from InDesign)',
  ],
}
