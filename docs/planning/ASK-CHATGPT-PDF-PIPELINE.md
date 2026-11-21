# Prompt — ask ChatGPT how it generated the résumé PDFs

Paste everything below the line into the ChatGPT conversation where the résumé
package was produced. Bring the answer back here.

Goal: find out whether that pipeline is reproducible locally, so 16 PDFs can be
regenerated from corrected sources without installing an office suite.

---

## What I need

You previously helped me build my résumé package — the `.txt`, `.docx`, and
`.pdf` versions across several regional and role variants. I now need to
**regenerate those PDFs myself, locally, from corrected source content**.

Please document exactly how you produced them. Another engineer will read your
answer and try to reproduce the pipeline on a Mac, so be specific and complete.
Do not summarise — give me the actual toolchain and code.

## Answer all of these

### 1. The pipeline
- What produced the **PDF**? Name the library or tool and the version if you
  know it. For example: ReportLab, WeasyPrint, wkhtmltopdf, LaTeX/pdflatex,
  docx2pdf, LibreOffice headless, fpdf2, or something else.
- Was the PDF **generated directly**, or **converted** from the `.docx`?
- What produced the **`.docx`** — `python-docx`, a template file, or something
  else?
- What produced the **`.txt`**? Was it derived from the same source, or written
  separately?

### 2. Source of truth
- Was there a **single structured source** for the content — JSON, YAML, a
  Python dict, a Markdown file — that all three formats were rendered from?
- Or was each variant **assembled separately**?
- This is the important one: if a single source existed, I can correct it once
  and re-render everything. If not, I have to edit 46 files by hand. **Tell me
  plainly which it was.**

### 3. The code
- Paste the **actual script(s)** you ran, in full, not a paraphrase. Include
  imports and any helper functions.
- List every **pip package** required, with versions if you have them.
- Note anything that only exists inside your sandbox and will not be present
  on my machine — a preinstalled binary, a system font, a network call.

### 4. Layout and typography
- Which **fonts** were used, and were they **embedded** in the PDF?
- Were fonts downloaded at runtime, or already available in your environment?
  If downloaded, from where?
- How were **margins, page size, and column layout** defined?
- Is the layout **fixed-position** or does it **reflow**? I need to know whether
  changing a sentence's length shifts the rest of the page.

### 5. ATS safety
- Was the PDF built to be **text-extractable** by applicant tracking systems?
- Did you deliberately avoid **tables, text boxes, multi-column layout, or
  headers and footers** that ATS parsers commonly mangle?
- Is the reading order of the extracted text correct? How did you check?

### 6. Reproducibility
- If I hand you a corrected `.txt` today, could you regenerate a byte-identical
  PDF? If not, **what would differ and why**?
- Was any step **manual** — you editing something, or me exporting from an app?
- Was the process **deterministic**, or does re-running produce slightly
  different output?

### 7. What you would do differently
- If the goal is a pipeline I run locally, on a Mac, with no Microsoft Office
  and no LibreOffice, what would you recommend? Name the specific approach.

## Format

Return a single Markdown document with one section per numbered item above,
code in fenced blocks with language tags. If you genuinely cannot recall a
detail, say "not certain" rather than guessing — a wrong library name costs me
more time than an admitted gap.
