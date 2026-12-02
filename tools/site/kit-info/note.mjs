// note: what the kit is, for the Info tab of its showcase page (/showcase/note/info). The
// shape and the rules are in index.mjs.

export default {
  id: 'note',
  verb: 'Write.',
  commands: 119,
  pitch:
    'The Note kit edits plain Markdown files, with the Obsidian syntax you already write: wikilinks, embeds, callouts, properties and block ids. Open a note and save it, and the file is byte for byte the same; an edit changes only the lines it touches. Your AI works on the same file through the same commands and checks it for broken links before you look.',
  forWho: 'People who keep notes, plans and docs as .md files and want an AI to help write and tidy them.',
  features: [
    {
      title: 'Writing and formatting',
      lead: 'A live preview that shows Markdown syntax only on the line you are editing.',
      items: [
        'Bold, italic, strikethrough, inline code, highlights and inline math from the menus, the right-click menu or the keyboard',
        'Six heading levels, plus promote and demote',
        'Bullet, numbered and task lists; indent, outdent and toggle checkboxes',
        'Type / at the start of a line for 16 block commands: headings, lists, tasks, quote, code, table, callout, math, divider, image, link, wikilink and date',
        'Type # to complete tags already used in the note',
        'HTML pasted from a web page goes in as Markdown',
      ],
    },
    {
      title: 'Obsidian-style notes',
      lead: 'The syntax of an Obsidian vault reads and draws the way you expect.',
      items: [
        'Wikilinks to notes, headings and blocks; click to open them, or create a missing note',
        'Callouts in 13 types (note, tip, warning, danger, example and more), nested callouts included',
        'Front-matter properties edited in place: add, rename, remove, and a date picker for date properties',
        'Mermaid diagrams drawn as diagrams; math drawn as formulas',
        'Footnotes, block ids, %%comments%% and highlights',
        'Code blocks colored by language',
      ],
    },
    {
      title: 'Tables',
      lead: 'Markdown tables you edit as a grid, while the file stays a plain pipe table.',
      items: [
        'Edit cells in place; Tab, Shift+Tab and Enter move between cells',
        'Add rows and columns with buttons at the table edge',
        'Drag a row or column by its grip to move it',
        'Align columns, delete rows and columns from the column menu',
        'Each change rewrites only the table lines it touches',
      ],
    },
    {
      title: 'Organize a note',
      lead: 'Find your way around a long note and reshape it.',
      items: [
        'Outline panel of the note\'s headings',
        'Fold a heading, fold all, fold more and fold less',
        'Find, find and replace, and go to line',
        'Move lines up and down, delete a paragraph, sort lines, trim trailing spaces, select a section',
        'Comment threads on the text, with replies and resolve, kept beside the file and never written into the .md',
      ],
    },
    {
      title: 'Pictures and files',
      lead: 'Images in your workspace show inside the note.',
      items: [
        'Images linked as ![](path) or ![[file.png]] are drawn from the workspace',
        'Paste or drop an image and it is saved under attachments/ next to the note and linked',
        'If the file changes on disk while you have unsaved edits, Note offers to merge the two',
        'Keeps the file\'s line endings and byte order mark as they were; File > Line endings changes them on purpose',
      ],
    },
    {
      title: 'AI in the editor',
      lead: 'Ask for a rewrite of a selection, then accept or reject it.',
      items: [
        'Improve, shorten or expand the selected text',
        'Nothing changes until you accept; accepting is one undo step',
        'Ask the agent about the note from the AI menu',
        'An agent\'s edits can arrive as a draft you review before they reach the file',
      ],
    },
  ],
  formats: [
    { ext: 'md', open: true, save: true, note: 'Saved byte for byte as read; edits change only the lines they touch. Tested on 43 real files.' },
    { ext: 'markdown', open: true, save: true, note: 'Same as .md.' },
    {
      ext: 'html',
      open: false,
      save: true,
      note: 'Export only. One file with its stylesheet and no scripts; math and Mermaid stay as source, raw HTML is kept.',
    },
    {
      ext: 'pdf',
      open: false,
      save: true,
      note: 'Export only, Letter or A4. Latin text only for now: Chinese, Japanese, Korean and emoji show as boxes; images show as labels.',
    },
  ],
  prompts: [
    {
      ask: 'Add a "Risks" section under the launch plan with three risks from the notes above.',
      does: 'Reads the outline with `outline.read`, then adds the section with `section.insert` under the right heading path.',
    },
    {
      ask: 'Check off "Book the review meeting" and add a task to send the invite.',
      does: 'Finds the line with `text.find`, ticks it with `task.toggle`, and adds the new item with `text.insert`.',
    },
    {
      ask: 'In the schedule table, add week 3 as "General availability" and set status to review.',
      does: 'Reads the table with `table.read`, adds the row with `table.insertRow`, and sets the front-matter key with `property.set`.',
    },
    {
      ask: 'Rename "Q3" to "Q4" everywhere in this note.',
      does: 'Runs `edit.replace` with `all: true` over the note and leaves every other byte as it was.',
    },
    {
      ask: 'Fix whatever is wrong with this note.',
      does: 'Runs the check, then repairs what it found, such as a table row with missing cells (`table.format`) or a skipped heading level (`heading.setLevel`).',
    },
  ],
  agentChecks: [
    'A check with 13 codes: broken links, embeds and #heading anchors, unclosed code fences, front matter that is not valid YAML or repeats a key, duplicate block ids, tables with uneven rows, skipped heading levels, and more. Many come with the fix to run.',
    'An inspect view that gives the outline, properties, tables, tasks, links, comment threads, word count and a preview image of the page.',
    'Drafts: edits made with draft on go to a copy you review, then merge or discard as one undo step.',
    'Edits can carry the text they expect to replace, so a stale position fails instead of changing the wrong words.',
  ],
  switchingFrom: [
    {
      from: 'Obsidian',
      line: 'Opens the .md files in your vault as they are, with wikilinks, embeds, callouts, properties and block ids. It does not read .obsidian settings, and has no backlinks or graph view yet.',
    },
  ],
  limits: [
    'PDF export draws Latin text only: Chinese, Japanese, Korean and emoji become boxes, images become labels, and math and Mermaid show as source.',
    'No backlinks panel, graph view, or note-name autocomplete after [[ yet.',
    'No templates picker or daily notes in the editor yet.',
    'No separate reading view or source mode; the editor is live preview only.',
    'Comments, image handling, export and some editing commands have engine tests but no full save-and-reopen test in the editor yet.',
  ],
  faq: [
    {
      q: 'Will the Note kit change my Markdown files?',
      a: 'Only where you edit. Opening and saving without an edit gives back the same bytes, including line endings and a byte order mark. An edit changes only the lines it is about.',
    },
    {
      q: 'Can I use it with my Obsidian vault?',
      a: 'Yes. It reads Obsidian\'s Markdown: wikilinks, embeds, callouts, properties, highlights, footnotes and block ids. The files stay plain .md, so Obsidian still opens them. Backlinks, the graph view and .obsidian settings are not supported yet.',
    },
    {
      q: 'Where are comments stored?',
      a: 'Beside the file, in the copy Kition keeps for the note. They are never written into the .md, so the file stays clean.',
    },
    {
      q: 'Can my AI edit a note without me checking?',
      a: 'It can, but it can also work in a draft. You then review the change and merge or discard it, as one undo step. Your own Undo leaves the agent\'s steps alone, and the agent\'s undo takes back only its own.',
    },
    {
      q: 'Can I export to PDF or HTML?',
      a: 'Yes, from the File menu. PDF comes in Letter or A4. For now the PDF draws Latin text only; notes in Chinese, Japanese or Korean export better as HTML.',
    },
    {
      q: 'Does it cost anything?',
      a: 'It is free in the Kition desktop app.',
    },
  ],
  sources: [
    'kition-note kit.json',
    'kition-note README.md',
    'kition-note features.yaml',
    'kition-note docs/gaps.md',
    'kition-note docs/kition-parity.md',
    'kition-note docs/golden.md',
    'kition-note docs/design.md (6.1 export, 2.8 undo scopes)',
    'kition-note agent/guide.md',
    'kition-note agent/checks.json',
    'kition-note bindings/wasm/src/commands.rs (72 specs; 49 not in kit.json agent.exclude)',
    'kition-note crates/formats/export/src/pdf.rs (Windows-1252 Helvetica and Courier)',
    'kition-note crates/view/view/src/theme.rs (CALLOUT_TYPES, 13)',
    'kition-note web/src/menus.ts',
    'kition-note web/src/SlashMenu.tsx (16 items)',
    'kition-note web/src/TagMenu.tsx',
    'kition-note web/src/Diagrams.tsx',
    'kition-note web/src/pasteHtml.ts',
    'kition-note web/src/workspaceImages.ts',
    'kition-note web/src/useNote.ts (mergeFile)',
    'kition-note web/src/ai/assist.ts',
    'kition-note web/src/ExportDialog.tsx',
    'kition-note web/src/panels/CommentsPanel.tsx',
    'kition-note CHANGELOG.md (table drag handles, properties block, coloured highlights)',
  ],
}
