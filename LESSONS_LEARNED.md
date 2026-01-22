# Lessons Learned - Resume Automation Project

## 1. HTML/CSS Resume Formatting for PDF

### Table vs Flexbox
- **Table layout** works better than flexbox for PDF generation with Puppeteer
- Flexbox `justify-content: space-between` doesn't always render correctly in PDFs
- Use `<table>` with `border-collapse: collapse` for reliable column layouts

### Column Separation
- PDF text extraction ≠ visual rendering
- Columns may look visually separate but extract as concatenated text (e.g., "EDUCATIONUNIVERSITY")
- Add explicit `padding-right` (12px+) to left columns for clear visual separation

### Single-Page Constraint
- Font size: 9.5pt works well for dense content
- Line height: 1.18 provides good readability without wasting space
- Page margins: 0.45in top/bottom, 0.5in left/right
- Use `@page` CSS rules to control page dimensions

### Typography
- Times New Roman is standard for professional resumes
- Bold for section labels and company names
- Italic for job titles
- Custom bullet points using `li::before { content: "•"; }`

## 2. Puppeteer PDF Generation

### Version Issues
- Puppeteer v21 had WebSocket connection issues (`ECONNRESET`)
- Upgrade to v24+ resolved the problems
- Always use latest stable version

### Configuration
```javascript
await page.pdf({
  path: outputPath,
  format: 'Letter',
  margin: { top: '0.45in', right: '0.5in', bottom: '0.4in', left: '0.5in' },
  printBackground: true,
  preferCSSPageSize: true  // Honors @page CSS rules
});
```

### Debugging
- Open HTML file in browser first to verify layout
- Compare PDF output side-by-side with original
- Text extraction in PDF viewers can be misleading - trust visual output

## 3. Resume Automation Architecture

### CLI Workflow vs Web App
Chose CLI workflow over React app because:
- Faster iteration for resume customization
- No build/deploy overhead
- Direct integration with Claude Code
- Immediate PDF generation without browser dependencies

### Data Structure
```
data/
├── bullets.md      # Tagged experience bullets
└── profile.md      # Static contact/education info

templates/
└── resume-template.html  # Customizable format

output/
└── tailored-resume.pdf   # Generated output
```

### Bullet Tagging System
Format: `- [tag1, tag2, tag3] Bullet text with quantified impact`

Example:
```markdown
- [ai, personalization, conversion] Owned AI personalization strategy for 6M users, driving 40% lift in purchase conversion
- [sql, dashboards, analytics] Built SQL-based dashboards providing real-time visibility into performance metrics
```

Tags enable:
- Quick keyword matching to JD requirements
- Filtering bullets by skill category
- ATS optimization

## 4. JD Parsing Workflow

### Data Extraction
Using WebFetch to parse JD URLs extracts:
- Job title & company
- Required skills (technical & soft)
- Key responsibilities
- Preferred qualifications
- Keywords for ATS

### Matching Process
1. Extract keywords from JD
2. Match to bullet tags
3. Rank bullets by relevance
4. Select top bullets per role
5. Optionally reword to emphasize JD keywords

## 5. Git Best Practices for Personal Tools

### What to Include in Git
- Scripts (reusable code)
- Example/template files (`.example.md`, `.example.html`)
- Package files (`package.json`, `package-lock.json`)
- Documentation (`README.md`)
- `.gitignore`

### What to Exclude (gitignore)
```gitignore
node_modules/
output/
data/bullets.md      # Personal content
data/profile.md      # Personal content
templates/resume-template.html  # Personal content
jd/                  # Parsed JDs
*.pdf                # Resume files
```

### Example Files Pattern
Create `.example` versions of personal files:
- `bullets.example.md` - Shows format without personal data
- `profile.example.md` - Shows structure without personal info
- `resume-template.example.html` - Generic template

Users copy and customize these for their own use.

## 6. Key Technical Decisions

| Decision | Choice | Reasoning |
|----------|--------|-----------|
| PDF engine | Puppeteer | Best Chrome rendering, reliable output |
| Layout method | HTML tables | More predictable than flexbox for print |
| Data format | Markdown | Easy to edit, readable, parseable |
| Template format | HTML/CSS | Full control over styling |
| Architecture | CLI workflow | Fast iteration, Claude Code integration |

## 7. Common Pitfalls Avoided

1. **Don't use flexbox for PDF columns** - Tables are more reliable
2. **Don't trust PDF text extraction** - Visual output is what matters
3. **Don't hardcode personal data** - Use gitignored files
4. **Don't over-engineer** - Simple CLI workflow beats complex web app for this use case
5. **Don't forget page overflow** - Test with full content to ensure single-page fit

## 8. Future Improvements

- [ ] Add automated JD keyword extraction
- [ ] Create bullet recommendation scoring
- [ ] Build template variations (different layouts)
- [ ] Add LaTeX output option
- [ ] Create web UI for non-technical users
