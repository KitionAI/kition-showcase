// table: what the kit is, for the Info tab of its showcase page (/showcase/table/info). The
// shape and the rules are in index.mjs.

export default {
  id: 'table',
  verb: 'Organize.',
  commands: 54,
  pitch:
    'Table keeps structured records in one .ktable file: typed fields, links between tables, and grid, kanban, gallery and calendar views. Bring in a CSV, TSV or Excel sheet and it guesses each column\'s type for you. Your AI agent can read, add and reshape records through the same commands, then check the file for broken links and bad values.',
  forWho:
    'People who track tasks, clients, leads or inventory in Airtable-style tables and want their AI to work on the data with them.',
  features: [
    {
      title: 'Typed fields',
      lead: 'Each column has a type, so values stay clean and sort the right way.',
      items: [
        'Single line and long text, number, rating, checkbox, URL, date, and date and time',
        'Single and multiple select with colored options',
        'Attachments stored inside the file, with an image preview that zooms and rotates',
        'Formula fields with + - * /, if, concat, upper, lower and len',
        'Read-only fields, column colors and field descriptions',
      ],
    },
    {
      title: 'Linked tables',
      lead: 'One file can hold several tables that point at each other.',
      items: [
        'Link to record fields that pick rows from another table by searching',
        'Lookup fields that show a value from the linked records',
        'Rollup fields that sum, average, count, take the min or max, or join linked values',
        'Add tables, duplicate them, or import a file as a new table from the tab bar',
      ],
    },
    {
      title: 'Views',
      lead: 'Look at the same records four ways, each view with its own settings.',
      items: [
        'Grid, kanban, gallery and calendar views; rename, duplicate or delete a view',
        'Filters with nested and/or groups and 22 operators, from "contains" to "is on or before"',
        'Multi-level sort and group, hidden fields, column widths and order',
        'Row height in four sizes, frozen columns, and record search',
        'Drag kanban cards between columns; pick a cover field for gallery cards',
      ],
    },
    {
      title: 'Working with records',
      lead: 'The grid behaves like a spreadsheet, and each record opens on its own.',
      items: [
        'Insert several records above or below, duplicate, delete, or select many at once',
        'A record drawer with every field, previous and next buttons, and a link to copy',
        'Per-record change history: who changed which field, when, from what to what',
        'Column menu to insert, sort, group, filter, freeze up to, hide or delete a field',
        'A footer with record counts and the sum and average of a number column',
      ],
    },
    {
      title: 'Import and export',
      lead: 'Bring data in from spreadsheets and take it back out as text.',
      items: [
        'Import CSV, TSV or XLSX; choose the sheet, see rows, fields and sample values first',
        'Column types are inferred: text, long text, number, checkbox, date, date and time, URL, single select',
        'Change any inferred type before importing; your AI can also append to or replace an existing table',
        'Export menu in the tab bar: the table shown becomes a new CSV or Markdown file beside the document',
        'In a file with several tables, the new file\'s name says which table it holds',
        'Your AI exports the same way with `table_export`, in the open editor or without it',
      ],
    },
    {
      title: 'Templates, dashboards and AI fields',
      lead: 'Start from a worked example, chart your data, and let a model fill columns.',
      items: [
        '11 starter templates with sample data, such as Task Tracker, Simple Client CRM and Receipt OCR Table',
        'Dashboards with number, bar, line, pie and table widgets that you drag and resize',
        'AI on text fields: generate, summarize, extract, translate, classify or a custom prompt from other fields',
        'AI on attachment fields: generate or customize images',
        'AI runs on the model you set up in Kition; the kit never holds a key or calls the network itself',
      ],
    },
  ],
  formats: [
    {
      ext: 'ktable',
      open: true,
      save: true,
      note: 'Native file. Tables, fields, views, dashboards, record history and attachments all live in one SQLite file.',
    },
    {
      ext: 'csv',
      open: false,
      imports: true,
      save: true,
      note: 'Imported into a new or existing table, not edited in place. UTF-8 only. Export writes one table as a new .csv beside the document, from the Export menu or your AI, one column per field; links, users and attachments become their display text.',
    },
    {
      ext: 'tsv',
      open: false,
      imports: true,
      save: false,
      note: 'Imported into a new or existing table with the same type inference as CSV. UTF-8 only.',
    },
    {
      ext: 'xlsx',
      open: false,
      imports: true,
      save: false,
      note: 'One sheet per import, cell values only; formatting and formulas are not brought over. Older .xls files are not supported.',
    },
    {
      ext: 'md',
      open: false,
      save: true,
      note: 'Export only, from the Export menu or your AI: one table as a Markdown table in a new .md file beside the document, line breaks in cells written as <br>.',
    },
  ],
  prompts: [
    {
      ask: 'Add a task "Book the venue" with status To do, and move task 1 to In progress.',
      does: 'Reads the field names with `table.list`, then runs `record.add` and `record.set` in one `table_run`.',
    },
    {
      ask: 'Make an "Open work" view that hides everything marked Done, sorted by title.',
      does: 'Creates a view with `tableView.add`, then sets its filter with `tableView.setFilterTree` and its order with `tableView.setSorts`.',
    },
    {
      ask: 'Import leads.xlsx as a new table called Leads.',
      does: 'Checks the sheets and inferred column types with `file.previewImport`, then creates the table with `file.runImport`.',
    },
    {
      ask: 'Add a Priority number field and a dashboard that counts tasks by status.',
      does: 'Adds the field with `field.add` and builds the dashboard and its widget with `dashboard.set`.',
    },
    {
      ask: 'Which clients have not been contacted this month? Give me the list as Markdown.',
      does: 'Reads records with `record.list` through a filtered view and exports the table with `file.export` and format `md`.',
    },
  ],
  agentChecks: [
    '`table_check` reports 9 kinds of problem: broken links and lookups, formula errors, formulas naming missing fields, values a field type cannot show, select values that are not options, empty required fields, duplicate primary values, and dashboards on missing tables.',
    'Most findings come with a fix the agent can run as its next step, such as adding a missing select option or turning "five" into 5.',
    '`table_inspect` and `file.render` draw a PNG preview of the table, a field or the exact cell a finding points at.',
    'Edits go straight into the file; there are no drafts. An agent\'s steps undo separately from yours.',
  ],
  switchingFrom: [
    {
      from: 'Airtable',
      line: 'Import the CSV you export from a base. Columns come back as numbers, dates, checkboxes, URLs or selects; linked records and attachments arrive as plain text.',
    },
    {
      from: 'Excel and Google Sheets',
      line: 'Import an .xlsx or CSV sheet into a table and pick each column\'s type before it lands. Formatting and formulas stay behind; the values come over.',
    },
  ],
  limits: [
    'Auto number, created time, last modified time, created by and last modified by fields can be added, but do not fill in values yet.',
    'Formulas are basic: arithmetic, if, concat, upper, lower and len. No comparisons and no date functions.',
    'The calendar view is a list of records ordered by a date field, not a month grid you can drag on.',
    'No XLSX export, and CSV and TSV imports must be UTF-8. CSV export does not add a byte-order mark, so Excel may garble non-English text.',
    'AI fields and undo history are marked partial in the kit\'s own feature list: the engine commands work, but no end-to-end editor test covers them yet. Dashboards are made from templates or by an agent; the editor arranges widgets but does not add new ones.',
  ],
  faq: [
    {
      q: 'Can Table open my Excel file?',
      a: 'It imports one sheet of an .xlsx file into a table: values, not formatting or formulas. To edit the workbook itself, open it in the Sheet kit.',
    },
    {
      q: 'Is Table like Airtable?',
      a: 'It covers the same core: typed fields, linked tables with lookups and rollups, and grid, kanban, gallery and calendar views. It has fewer field types and views, and no form view.',
    },
    {
      q: 'What is a .ktable file?',
      a: 'One file that holds all your tables, views, dashboards, record history and attachments. It sits in your workspace like any other file, and a new one is called "Untitled table.ktable".',
    },
    {
      q: 'How do I get my data out?',
      a: 'Use the Export menu in the tab bar to write the table you are looking at as CSV or Markdown. The new file lands next to the .ktable, and each field becomes a column. Your AI can export any table the same way.',
    },
    {
      q: 'Which AI model fills AI fields?',
      a: 'The one you set up in Kition. The kit builds the prompt from the record and writes the answer back; the app runs the model with your own settings.',
    },
    {
      q: 'What does it cost?',
      a: 'Table is free in the Kition desktop app.',
    },
  ],
  sources: [
    'kition-table README.md',
    'kition-table kit.json',
    'kition-table features.yaml',
    'kition-table docs/gaps.md',
    'kition-table agent/guide.md',
    'kition-table agent/checks.json',
    'kition-table agent/commands.json',
    'kition-table bindings/wasm/src/check.rs',
    'kition-table bindings/wasm/src/lib.rs',
    'kition-table crates/engine/file/src/source.rs',
    'kition-table crates/engine/file/src/computed.rs',
    'kition-table crates/engine/api/src/records.rs',
    'kition-table crates/engine/api/src/csvutil.rs',
    'kition-table crates/formats/import/src/parse.rs',
    'kition-table crates/formats/import/src/write.rs',
    'kition-table web/src/editor/types/dataDocument.ts',
    'kition-table web/src/editor/table/lib/tableEditorShared.tsx',
    'kition-table web/src/editor/table/filter/operators.ts',
    'kition-table web/src/editor/table/components/TableEditorViews.tsx',
    'kition-table web/src/editor/table/components/TableFileImportDialog.tsx',
    'kition-table web/src/editor/table/components/aiConfig/AIConfigPanel.tsx',
    'kition-table web/src/editor/dashboard/components/DashboardEditor.tsx',
    'kition-table web/src/templates/tableTemplates.ts',
    'kition-table web/src/templates/tableTemplates.spec.ts (11 templates)',
    'kition-table web/src/aiFields.ts',
    'kition-table web/locales/en-US/table.json',
    'kition-table bindings/wasm/src/export.rs (file.export: csv or md, one table, bytes for the host to write)',
    'kition-table web/src/exportFile.ts, web/src/TableTabs.tsx (Export menu: CSV, Markdown; new file beside the document, named for the table when there are several)',
    'kition-table kit.json (exports csv, md through file.export; agent.export)',
  ],
}
