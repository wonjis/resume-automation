# Resume Automation Tool

A CLI-based resume automation workflow that tailors your resume to job descriptions using AI-powered keyword matching.

## Features

- **JD Parsing**: Extract key requirements from job description URLs
- **Bullet Tagging**: Store resume bullets with searchable tags
- **Smart Matching**: Match JD keywords to your experience bullets
- **PDF Generation**: Generate professional PDF resumes
- **Format Preservation**: Maintain consistent resume formatting

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Your Data

Copy the example files and add your information:

```bash
cp data/bullets.example.md data/bullets.md
cp data/profile.example.md data/profile.md
cp templates/resume-template.example.html templates/resume-template.html
```

Edit these files with your personal information.

### 3. Generate PDF

```bash
npm run generate-pdf
```

## Project Structure

```
resume-automation/
├── data/
│   ├── bullets.md          # Your tagged experience bullets
│   ├── bullets.example.md  # Example format
│   ├── profile.md          # Your contact/education info
│   └── profile.example.md  # Example format
├── templates/
│   ├── resume-template.html        # Your customized template
│   └── resume-template.example.html # Starting template
├── scripts/
│   └── generate-pdf.js     # HTML to PDF converter
├── output/                 # Generated PDFs (gitignored)
├── jd/                     # Parsed job descriptions (gitignored)
└── package.json
```

## Workflow

### With Claude Code

1. **Provide a JD URL**: Claude parses and extracts key requirements
2. **Review matches**: See which bullets best match the JD
3. **Generate tailored resume**: Optimized bullet selection and wording
4. **Iterate**: Request changes and regenerate
5. **Export PDF**: Final resume ready to submit

### Manual Usage

1. Parse JD manually and identify key skills/keywords
2. Tag your bullets in `data/bullets.md` with relevant keywords
3. Update `templates/resume-template.html` with selected bullets
4. Run `npm run generate-pdf`

## Bullet Tagging Format

In `data/bullets.md`, tag each bullet for easy matching:

```markdown
## COMPANY - Role (Dates)

- [ai, ml, personalization] Owned AI personalization strategy for 6M users...
- [analytics, sql, dashboards] Built SQL-based dashboards that provided...
- [leadership, cross-functional] Led 10-person team across departments...
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run generate-pdf` | Generate PDF from default template |
| `npm run generate-pdf:tailored` | Generate PDF from tailored template |

## Customization

### Adjusting the Template

Edit `templates/resume-template.html` to change:
- Font family and sizes
- Margins and spacing
- Column widths
- Section order

### PDF Settings

Edit `scripts/generate-pdf.js` to adjust:
- Page size (letter, A4)
- Margins
- Print options

## Tech Stack

- **Puppeteer**: HTML to PDF conversion
- **Node.js**: Script runtime
- **HTML/CSS**: Resume template

## License

MIT
