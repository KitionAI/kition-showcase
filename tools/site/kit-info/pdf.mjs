// pdf: what the kit is, for the Info tab of its showcase page (/showcase/pdf/info). The
// shape and the rules are in index.mjs.

export default {
  id: 'pdf',
  verb: 'Mark up.',
  commands: 98,
  pitch:
    'Kition pdf opens the PDFs you already have and lets you organize pages, edit text in place, comment, fill forms and redact. Your AI drives the same 98 commands you see in the ribbon, so it can rotate pages, fill a form or black out every email address, then check the file and show you a preview. Edits are appended to the original file, so everything you did not touch stays as it was.',
  forWho: 'People who review, fill, mark up and clean up PDFs, and want their AI to do the repetitive parts.',
  features: [
    {
      title: 'Pages',
      lead: 'Put pages in order and mark them the way a finished document needs.',
      items: [
        'Rotate, delete, move, duplicate and insert blank pages',
        'Rotate only even or odd pages, or only landscape or portrait ones',
        'Set crop, trim, bleed, art and media boxes',
        'Page labels such as i, ii, iii for front matter or A-1, A-2 for an appendix',
        'Headers and footers with page numbers ("Page 1 of n"), dates and Bates numbers',
        'Text watermarks and colour backgrounds, and remove them again',
      ],
    },
    {
      title: 'Read and edit text',
      lead: 'Find, copy and change the text that is already on the page.',
      items: [
        'Replace a line or a whole paragraph in place, keeping its position, size and colour',
        'Restyle a paragraph: font, bold, italic, size, colour, alignment, spacing, width',
        'Add new text in Helvetica, Times or Courier, and change it later',
        'Find text, extract it in reading order, or drag to select; Alt-drag selects a column of a table',
        'Move, rotate, flip or delete images, and move up to 1,000 page objects in one step',
      ],
    },
    {
      title: 'Comments and review',
      lead: 'Mark up a document the way reviewers expect.',
      items: [
        'Sticky notes, highlights, underline, strikeout, squiggly and replace-text marks',
        'Rectangles, ovals, lines, arrows, polygons, clouds, callouts, ink and text boxes',
        '17 standard stamps such as Approved, Confidential and Sign Here, plus dynamic stamps with name and time',
        'Reply to comments, set review status, mark with a checkmark, lock or hide them',
        'Flatten comments into the page so they print and show in any viewer',
      ],
    },
    {
      title: 'Forms and Fill & Sign',
      lead: 'Fill forms, build them, or sign a page that has no fields.',
      items: [
        'Fill text, check box, radio, combo and list fields in one step',
        'Add fields of 9 types, including date, button, image and signature placeholders',
        'Detect the blanks of a printed form and turn them into named fields',
        'Set tab order, field properties, and calculate, format and validate scripts',
        'Fill & Sign on forms without fields: text, check, cross, dot, line, date, and a typed signature or initials',
      ],
    },
    {
      title: 'Redaction and clean-up',
      lead: 'Remove what should not leave your hands.',
      items: [
        'Mark an area, a phrase, a list of words or whole pages for redaction',
        'Find phone numbers, emails, credit card numbers, SSNs and dates by pattern',
        'Overlay text or U.S. FOIA and Privacy Act codes on the redaction boxes',
        'Applying redaction removes the text, images, vectors, comments and fields underneath, and a verification pass fails the operation if anything readable remains',
        'Remove hidden information in 9 categories, from metadata and attachments to hidden layers and scripts',
      ],
    },
    {
      title: 'Navigation, accessibility and standards',
      lead: 'Make a document easy to move through and ready to hand over.',
      items: [
        'Add bookmarks, or build them from the tagged headings',
        'Add, edit and delete links, or turn every web address in the text into a link',
        'Accessibility check with 32 rules in 7 categories, automatic fixes for language, title and tab order, and alt text for figures',
        'Verify and convert to PDF/A-2b or PDF/A-3b',
        'Measure distance, perimeter and area at a drawing scale, with snapping to lines and corners',
        'Choose how the file opens: page layout, zoom, first page and side panel',
      ],
    },
  ],
  formats: [
    {
      ext: 'pdf',
      open: true,
      save: true,
      note: 'Saves your edits on top of the original file. Tested by saving and reopening 398 real PDFs (18,072 pages) with no changes, an added comment and an added bookmark; on 394 of them the saved first page matched the original pixel for pixel.',
    },
  ],
  prompts: [
    {
      ask: 'Pages 3 to 5 of this scan are sideways and the last page is blank. Fix it.',
      does: 'Runs `page.rotate` on pages 3–5 and `page.delete` on the last page, then shows a preview.',
    },
    {
      ask: 'Fill in this application with my name and address, and tell me if any required field is still empty.',
      does: 'Reads the fields with `form.listFields`, fills them with `form.fill`, then runs the check, which flags any empty required field.',
    },
    {
      ask: 'Redact every email address and phone number in this contract before I send it.',
      does: 'Marks every match with `redaction.mark` using the email and phone patterns, then removes the content with `redaction.apply`.',
    },
    {
      ask: 'Add "Page 1 of n" in the footer and a DRAFT watermark on every page.',
      does: 'Adds the footer with `file.setHeaderFooter` and the watermark with `file.setWatermark`.',
    },
    {
      ask: 'Highlight every mention of "termination" and leave a note on page 7 summarising the clause.',
      does: 'Finds the text with `text.find`, highlights each match and adds a sticky note with `comment.add`.',
    },
  ],
  agentChecks: [
    'A check that reports 11 kinds of problem: missing or damaged page content, a wrong page count, broken links, fonts that are not embedded, comments off the page, empty required fields, invalid choices, text over a field\'s length limit, figures without alt text, and restricted permissions. A broken link comes with the exact command that fixes it.',
    'Page previews as PNG images, so the AI can look at what it changed.',
    'Drafts: the AI can make its changes in a draft for you to review while the file itself stays unchanged.',
    'Separate undo histories for you and the AI, so you can undo the AI\'s steps without losing your own.',
  ],
  switchingFrom: [
    {
      from: 'Adobe Acrobat',
      line: 'Opens the PDFs you edit in Acrobat, with familiar tools: comments and stamps, Fill & Sign, redaction, page labels, Bates numbering and the accessibility check.',
    },
  ],
  limits: [
    'Password-protected files the kit writes do not open in Acrobat or Adobe Reader yet.',
    'No combining or splitting files, extracting pages into a new PDF, or exporting to Word or other formats in the kit today.',
    'No digital signing or printing in the kit today; it lists the signatures a file already has and whether they are valid.',
    'Added text is placed, not flowed: it does not push the rest of the page down. Edited text that the original font cannot show falls back to a standard font.',
    'Pages can render slightly differently from Acrobat on complex files; visual fidelity against a reference renderer is still being measured.',
  ],
  faq: [
    {
      q: 'Can I edit the existing text in a PDF?',
      a: 'Yes. You can replace a line or a whole paragraph in place. The kit keeps its position, size and colour and rewraps the paragraph to its width. If the original font cannot show the new characters, it uses a matching standard font.',
    },
    {
      q: 'Does redaction really remove the text?',
      a: 'Yes. Applying redaction removes the text, images, vector art, comments and form fields under each box. A verification pass fails the operation if anything readable remains, and the saved file no longer contains the content.',
    },
    {
      q: 'Can I fill a PDF form that has no fillable fields?',
      a: 'Yes. Fill & Sign places text, check marks, crosses, dates and a typed signature or initials anywhere on the page. The kit can also detect the blanks of a printed form and turn them into real fields.',
    },
    {
      q: 'Can it digitally sign a PDF?',
      a: 'Not yet. It lists the signatures a file already has, with who signed, when, and whether each signature is valid.',
    },
    {
      q: 'Can I convert a PDF to Word?',
      a: 'Not in the kit today. You can extract the text in reading order and copy it, including table columns.',
    },
    {
      q: 'Will saving change parts of my file I did not touch?',
      a: 'No. The kit appends your edits to the original file instead of rewriting it. Only a few actions rewrite the whole file: applying redaction, removing hidden information, changing password security and converting to PDF/A.',
    },
  ],
  sources: [
    'kition-pdf kit.json',
    'kition-pdf README.md',
    'kition-pdf docs/writing-format.md',
    'kition-pdf agent/guide.md',
    'kition-pdf agent/checks.json',
    'kition-pdf bindings/wasm/src/lib.rs',
    'kition-pdf web/src/ribbon/HomeTab.tsx',
    'kition-pdf web/src/SidePanel.tsx',
    'kition-pdf features.yaml',
    'kition-pdf cases/pdf.agent.draft/fill-name/case.yaml',
    'kition-pdf docs/corpus-validation.md',
    'kition-pdf docs/file-format-parity.md',
    'kition-pdf docs/target-app-parity.md',
  ],
}
