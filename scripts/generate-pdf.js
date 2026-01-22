const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function generatePDF(inputPath, outputPath) {
  // Default paths
  const htmlFile = inputPath || path.join(__dirname, '..', 'templates', 'resume-template.html');
  const pdfOutput = outputPath || path.join(__dirname, '..', 'output', 'resume.pdf');

  // Ensure output directory exists
  const outputDir = path.dirname(pdfOutput);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Check if input file exists
  if (!fs.existsSync(htmlFile)) {
    console.error(`Error: Input file not found: ${htmlFile}`);
    process.exit(1);
  }

  console.log(`Converting: ${htmlFile}`);
  console.log(`Output: ${pdfOutput}`);

  const browser = await puppeteer.launch({
    headless: 'new'
  });

  const page = await browser.newPage();

  // Load the HTML file
  const fileUrl = `file://${path.resolve(htmlFile)}`;
  await page.goto(fileUrl, { waitUntil: 'networkidle0' });

  // Generate PDF with letter size and proper margins
  await page.pdf({
    path: pdfOutput,
    format: 'Letter',
    margin: {
      top: '0.5in',
      right: '0.6in',
      bottom: '0.5in',
      left: '0.6in'
    },
    printBackground: true,
    preferCSSPageSize: true
  });

  await browser.close();

  console.log(`PDF generated successfully: ${pdfOutput}`);
  return pdfOutput;
}

// CLI usage
const args = process.argv.slice(2);
const inputFile = args[0];
const outputFile = args[1];

generatePDF(inputFile, outputFile)
  .then((output) => {
    console.log('Done!');
  })
  .catch((err) => {
    console.error('Error generating PDF:', err);
    process.exit(1);
  });

module.exports = { generatePDF };
