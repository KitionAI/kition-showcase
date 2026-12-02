// doc: what the kit is, for the Info tab of its showcase page (/showcase/doc/info). The
// shape and the rules are in index.mjs.

export default {
  id: 'doc',
  verb: 'Draft.',
  commands: 479,
  pitch:
    'Kition doc is a word processor for Word documents. It opens .docx files, lays them out in pages, and saves them back as .docx. Your AI edits the same document you see, with the same commands as the ribbon, and can leave its changes as a draft for you to review.',
  forWho: 'People who write reports, letters, papers and contracts in Word files and want an AI to help draft, format and clean them up.',
  features: [
    {
      title: 'Text and formatting',
      lead: 'Format characters and paragraphs with the controls of a full word processor.',
      items: [
        'Font, size, colour, highlight, bold, italic, underline styles, strikethrough, sub- and superscript, small caps and character spacing',
        'Alignment, indents, line and paragraph spacing, tabs, borders and shading',
        'Bullets, numbering and multilevel lists, including Chinese counting and enclosed-circle numbering',
        'Right-to-left paragraphs and East Asian typography settings',
        'Find and replace with case, whole-word and regular-expression options',
        'Format painter, change case and clear formatting',
      ],
    },
    {
      title: 'Styles and themes',
      lead: 'Keep a document consistent by working with styles instead of one-off formatting.',
      items: [
        'Apply, create, modify, update and delete paragraph and character styles',
        'A Style Inspector that shows which formatting comes from the style and which is direct',
        'Document themes, theme colours and theme fonts',
        'Style sets and document-wide paragraph spacing presets',
        'Watermarks, page colour and page borders',
      ],
    },
    {
      title: 'Pages and layout',
      lead: 'Set up the page and see the document as it prints.',
      items: [
        'Paper size, orientation and margins per section',
        'Page, column and section breaks, and 1 to 12 text columns',
        'Headers and footers, with a different first page and odd and even pages',
        'Page numbers in several formats, line numbers and hyphenation',
        'Print Layout, Web Layout, Outline, Draft, Read Mode and Focus views',
      ],
    },
    {
      title: 'Tables, pictures and drawings',
      lead: 'Build tables and place objects on the page.',
      items: [
        'Insert tables, add and delete rows and columns, merge and split cells',
        'Table styles, borders, shading, header rows that repeat on every page, sorting and =SUM(ABOVE)-style formulas',
        'Convert text to a table and back',
        'Pictures with crop, size, brightness and contrast, recolour, styles and alt text',
        'Shapes, text boxes, WordArt, charts and connectors, with text wrapping, alignment and grouping',
        'Pen, pencil and highlighter ink on the page',
      ],
    },
    {
      title: 'References and long documents',
      lead: 'Handle the parts of a long document that take the most time by hand.',
      items: [
        'Tables of contents, tables of figures and indexes that rebuild from the document',
        'Footnotes and endnotes',
        'Citations and a bibliography in APA, MLA, Chicago or IEEE style',
        'Numbered captions, bookmarks and cross-references',
        'Equations typed in linear format or LaTeX',
        'Mail merge for letters, envelopes and labels from CSV recipients',
      ],
    },
    {
      title: 'Review',
      lead: 'Work through edits and feedback before a document goes out.',
      items: [
        'Track changes, then accept or reject them one at a time or all at once',
        'Comments with replies, resolve and delete',
        'Compare two versions and see the differences as tracked changes',
        'English spell check with suggestions, plus simple grammar checks such as repeated words and "a" versus "an"',
        'Word count for the document or the selection',
      ],
    },
  ],
  formats: [
    {
      ext: 'docx',
      open: true,
      save: true,
      note: 'Text, styles, lists, tables, sections, headers and footers, notes, comments, tracked changes, fields and equations are read and written. Charts, SmartArt and embedded objects are shown and saved back as they were, but cannot be edited.',
    },
    { ext: 'pdf', open: false, save: true, note: 'Export only, from File › Export: the whole document as Kition doc lays out its pages, written as a new file beside it.' },
    { ext: 'png', open: false, save: true, note: 'Export only, from File › Export: the current page as a picture, written as a new file beside the document.' },
  ],
  prompts: [
    {
      ask: 'Make every section title in this report a Heading 1 and add a table of contents at the top.',
      does: 'Reads the paragraphs with `file.inspect`, applies the style with `paragraph.style`, then inserts the contents with `toc.insert`.',
    },
    {
      ask: 'Add a two-column table after the second paragraph listing each region and its sales.',
      does: 'Places the caret with `select.range`, starts a new paragraph with `text.newParagraph`, inserts the table with `table.insert` and types each cell with `text.insert`.',
    },
    {
      ask: 'Replace "Acme Ltd" with "Acme Group" everywhere and turn on track changes first so I can review it.',
      does: 'Turns on `change.track`, then runs `edit.replace` with `all: true` and reports how many places changed.',
    },
    {
      ask: 'Switch the page to A4 landscape with 2 cm margins and add page numbers at the bottom centre.',
      does: 'Sets the page with `page.size`, `page.orientation` and `page.margins`, then adds the number with `pageNumber.insert`.',
    },
    {
      ask: 'As a draft, rewrite the conclusion to be shorter. Don’t touch the file until I approve.',
      does: 'Edits a draft copy with `paragraph.text`, then marks it ready so you can compare it with the file and merge or discard it.',
    },
  ],
  agentChecks: [
    'A document check that reports broken links and cross-references, field errors, missing pictures and notes, empty headings, uneven table rows, missing alt text, substituted fonts and unresolved tracked changes, with the command that fixes each one.',
    'A rendered preview of the pages after each look, plus the page count, word count and your current selection.',
    'Drafts: the AI can work on a copy, and you see the differences before you merge or discard them.',
    'Undo is scoped: the AI undoes its own edits, not yours.',
  ],
  switchingFrom: [
    {
      from: 'Microsoft Word',
      line: 'Opens your .docx files and saves them as .docx, keeping styles, lists, tables, comments and tracked changes.',
    },
  ],
  limits: [
    'Only .docx files open in the app today. Older .doc, .rtf and .odt files need to be saved as .docx first.',
    'Charts, SmartArt and embedded objects from other files are shown and kept, but cannot be edited.',
    'Content controls lose their control settings on save (their content is kept), and legacy form fields are not supported.',
    'Page layout is not yet an exact match for Word. In automatic comparisons against reference renderings of 63 real documents, the page count matched in 39, so long or complex files can break pages differently.',
    'Saved .docx files have not yet been checked on a large set of real-world files in Microsoft Word.',
    'PDF and PNG exports follow Kition doc’s own page layout, so where its pages break differently from Word, the exported pages do too.',
  ],
  faq: [
    {
      q: 'Can I open Word documents without Microsoft Word?',
      a: 'Yes. Kition doc opens .docx files on its own and saves them back as .docx. It is free in the Kition desktop app.',
    },
    {
      q: 'Will my tracked changes and comments survive?',
      a: 'Yes. Tracked insertions, deletions and formatting changes, and comments with their replies, are read and written back to the .docx. Moves are read as a deletion and an insertion.',
    },
    {
      q: 'Can I open .doc files from older versions of Word?',
      a: 'Not in the app today. Kition doc opens .docx files. Save older .doc files as .docx first.',
    },
    {
      q: 'Can I export a PDF?',
      a: 'Yes. File › Export writes the document as a PDF, or the current page as a PNG picture, as a new file next to the document. Your AI can export the same way.',
    },
    {
      q: 'Does it handle Chinese, Japanese and Korean text?',
      a: 'Yes. East Asian and Latin fonts are chosen separately, and East Asian line height, punctuation compression and Chinese list numbering follow Word’s settings. Some of these are still being refined against reference documents.',
    },
    {
      q: 'What can the AI do in a document?',
      a: 'It can run any of the kit’s commands, the same ones behind the ribbon: typing, formatting, styles, tables, references, review and more. It can also check the document for problems and work on a draft for you to review.',
    },
  ],
  sources: [
    'kition-doc kit.json exports (pdf, png through file.export), agent.export; crates/engine/engine/src/cmd/file.rs (file.export: PDF of the document, PNG of one page, base64)',
    'kition-doc web/src/App.tsx, web/src/ribbon/ExportGroup.tsx (File › Export writes through host/write mode export; success only once the host answers)',
    'kition-doc cases/regressions/issue-export-through-host, issue-export-bytes; bindings/headless/tests/export.rs',
    'kition-doc kit.json (formats, menus, agent drafts, headless features)',
    'kition-doc bindings/wasm/src/commands.json (487 commands, counted)',
    'kition-doc web/src/doc.ts, web/src/ribbon/*.tsx (ribbon and File tab exports)',
    'kition-doc bindings/wasm/src/files.rs (file commands kept from agents)',
    'kition-doc docs/file-format-parity.md (DOCX read/write coverage, PDF export)',
    'kition-doc docs/gaps.md, README.md (feature status)',
    'kition-doc agent/checks.json, agent/guide.md (check codes, workflow)',
    'kition-doc cases/doc.agent.draft/costs-paragraph/case.yaml (drafts)',
    'kition-doc crates/engine/proof/src/lib.rs (spelling and grammar)',
    'kition-sdk docs/platform/sets/agent.md (A12–A14 drafts, scoped undo)',
  ],
}
