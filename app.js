const express = require('express');
const path = require('path');
const { convertHTMLToPDF } = require('./generateResume');

const app = express();

// Increase payload limit for large HTML bodies
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));



app.post('/convert/html', async (req, res) => {
  const { html_content } = req.body || {};

  if (!html_content || typeof html_content !== 'string') {
    return res.status(400).json({ error: 'Request body must include an `html` string.' });
  }

  try {

    const pdfBuffer = await convertHTMLToPDF(html_content);
    // Send as attachment
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Length': pdfBuffer.length,
      'Content-Disposition': `attachment; filename="resume.pdf"`
    });
    res.send(pdfBuffer);
  } catch (err) {
    console.error('Error in /generate:', err);
    res.status(500).json({ error: err.message || 'Failed to generate PDF' });
  }
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`PDF generator API listening on port ${PORT}`));

module.exports = app;
