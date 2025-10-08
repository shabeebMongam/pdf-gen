const htmlPdf = require('html-pdf-node');

async function convertHTMLToPDF(htmlContent, customOptions = {}) {
  try {
    const options = {
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20px',
        bottom: '20px',
        left: '20px',
        right: '20px'
      },
      ...customOptions
    };

    const file = { content: htmlContent };

    const pdfBuffer = await htmlPdf.generatePdf(file, options);

    return pdfBuffer;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
}

module.exports = { convertHTMLToPDF };
