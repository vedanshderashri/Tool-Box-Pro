/* ==========================================================================
   I love tools - PDF Tools (6 Tools)
   All processing happens locally in the browser using pdf-lib & pdf.js.
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const toolId = document.body.getAttribute('data-tool');
    if (toolId === 'merge-pdf') initMergePdf();
    else if (toolId === 'split-pdf') initSplitPdf();
    else if (toolId === 'rotate-pdf') initRotatePdf();
    else if (toolId === 'images-to-pdf') initImagesToPdf();
    else if (toolId === 'pdf-to-images') initPdfToImages();
    else if (toolId === 'compress-pdf') initCompressPdf();
  });

  function downloadBlob(bytes, filename, mime) {
    const blob = new Blob([bytes], { type: mime || 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  // 1. Merge PDF
  function initMergePdf() {
    const fileInput = document.getElementById('mpFiles');
    const listEl = document.getElementById('mpFileList');
    const mergeBtn = document.getElementById('mpMergeBtn');

    fileInput.addEventListener('change', function () {
      listEl.textContent = '';
      Array.from(this.files).forEach(function (f, i) {
        const li = document.createElement('li');
        li.textContent = (i + 1) + '. ' + f.name + ' (' + (f.size / 1024).toFixed(1) + ' KB)';
        listEl.appendChild(li);
      });
    });

    mergeBtn.addEventListener('click', async function () {
      const files = Array.from(fileInput.files);
      if (files.length < 2) {
        window.ToolBox.showAlert('toolAlert', 'Please select at least 2 PDF files to merge.', 'error');
        return;
      }
      if (!window.PDFLib) {
        window.ToolBox.showAlert('toolAlert', 'PDF library is still loading. Please try again in a moment.', 'error');
        return;
      }
      try {
        window.ToolBox.showAlert('toolAlert', 'Merging PDFs locally...', 'success');
        const mergedPdf = await window.PDFLib.PDFDocument.create();
        for (const file of files) {
          const buf = await file.arrayBuffer();
          const pdf = await window.PDFLib.PDFDocument.load(buf);
          const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
          pages.forEach(function (p) { mergedPdf.addPage(p); });
        }
        const outBytes = await mergedPdf.save();
        downloadBlob(outBytes, 'merged.pdf', 'application/pdf');
        window.ToolBox.showAlert('toolAlert', 'Merged ' + files.length + ' PDFs successfully!', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Error merging PDFs: ' + e.message, 'error');
      }
    });
  }

  // 2. Split PDF
  function initSplitPdf() {
    const fileInput = document.getElementById('spFile');
    const rangeInput = document.getElementById('spRange');
    const splitBtn = document.getElementById('spSplitBtn');

    splitBtn.addEventListener('click', async function () {
      const file = fileInput.files[0];
      if (!file) {
        window.ToolBox.showAlert('toolAlert', 'Please select a PDF file.', 'error');
        return;
      }
      if (!window.PDFLib) {
        window.ToolBox.showAlert('toolAlert', 'PDF library is still loading.', 'error');
        return;
      }
      try {
        const buf = await file.arrayBuffer();
        const srcPdf = await window.PDFLib.PDFDocument.load(buf);
        const total = srcPdf.getPageCount();
        const rangeStr = rangeInput.value.trim();
        let indices = [];

        if (!rangeStr) {
          indices = srcPdf.getPageIndices();
        } else {
          rangeStr.split(',').forEach(function (part) {
            part = part.trim();
            if (part.includes('-')) {
              const bounds = part.split('-').map(Number);
              const start = Math.max(1, bounds[0]);
              const end = Math.min(total, bounds[1]);
              for (let i = start; i <= end; i++) indices.push(i - 1);
            } else {
              const p = parseInt(part, 10);
              if (p >= 1 && p <= total) indices.push(p - 1);
            }
          });
        }

        if (indices.length === 0) {
          window.ToolBox.showAlert('toolAlert', 'No valid pages in range (PDF has ' + total + ' pages).', 'error');
          return;
        }

        const outPdf = await window.PDFLib.PDFDocument.create();
        const copied = await outPdf.copyPages(srcPdf, indices);
        copied.forEach(function (p) { outPdf.addPage(p); });
        const outBytes = await outPdf.save();
        downloadBlob(outBytes, 'extracted-pages.pdf', 'application/pdf');
        window.ToolBox.showAlert('toolAlert', 'Extracted ' + indices.length + ' page(s) from ' + total + '-page PDF.', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Error splitting PDF: ' + e.message, 'error');
      }
    });
  }

  // 3. Rotate PDF
  function initRotatePdf() {
    const fileInput = document.getElementById('rpFile');
    const angleEl = document.getElementById('rpAngle');
    const rotateBtn = document.getElementById('rpRotateBtn');

    rotateBtn.addEventListener('click', async function () {
      const file = fileInput.files[0];
      if (!file) {
        window.ToolBox.showAlert('toolAlert', 'Please select a PDF file.', 'error');
        return;
      }
      if (!window.PDFLib) {
        window.ToolBox.showAlert('toolAlert', 'PDF library is still loading.', 'error');
        return;
      }
      try {
        const angle = parseInt(angleEl.value, 10);
        const buf = await file.arrayBuffer();
        const pdfDoc = await window.PDFLib.PDFDocument.load(buf);
        pdfDoc.getPages().forEach(function (page) {
          const current = page.getRotation().angle;
          page.setRotation(window.PDFLib.degrees((current + angle) % 360));
        });
        const outBytes = await pdfDoc.save();
        downloadBlob(outBytes, 'rotated.pdf', 'application/pdf');
        window.ToolBox.showAlert('toolAlert', 'Rotated all pages by ' + angle + ' degrees.', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Error rotating PDF: ' + e.message, 'error');
      }
    });
  }

  // 4. Images to PDF
  function initImagesToPdf() {
    const fileInput = document.getElementById('ipFiles');
    const convertBtn = document.getElementById('ipConvertBtn');

    convertBtn.addEventListener('click', async function () {
      const files = Array.from(fileInput.files);
      if (files.length === 0) {
        window.ToolBox.showAlert('toolAlert', 'Please select one or more PNG/JPEG images.', 'error');
        return;
      }
      if (!window.PDFLib) {
        window.ToolBox.showAlert('toolAlert', 'PDF library is still loading.', 'error');
        return;
      }
      try {
        const pdfDoc = await window.PDFLib.PDFDocument.create();
        for (const file of files) {
          const buf = await file.arrayBuffer();
          let img;
          if (file.type === 'image/png') {
            img = await pdfDoc.embedPng(buf);
          } else {
            img = await pdfDoc.embedJpg(buf);
          }
          const page = pdfDoc.addPage([img.width, img.height]);
          page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
        }
        const outBytes = await pdfDoc.save();
        downloadBlob(outBytes, 'images.pdf', 'application/pdf');
        window.ToolBox.showAlert('toolAlert', 'Converted ' + files.length + ' image(s) to PDF.', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Error creating PDF (use PNG or JPEG): ' + e.message, 'error');
      }
    });
  }

  // 5. PDF to Images
  function initPdfToImages() {
    const fileInput = document.getElementById('piFile');
    const formatEl = document.getElementById('piFormat');
    const convertBtn = document.getElementById('piConvertBtn');
    const resultsEl = document.getElementById('piResults');

    convertBtn.addEventListener('click', async function () {
      const file = fileInput.files[0];
      if (!file) {
        window.ToolBox.showAlert('toolAlert', 'Please select a PDF file.', 'error');
        return;
      }
      if (!window.pdfjsLib) {
        window.ToolBox.showAlert('toolAlert', 'PDF.js library is still loading.', 'error');
        return;
      }
      try {
        resultsEl.textContent = '';
        window.ToolBox.showAlert('toolAlert', 'Rendering PDF pages...', 'success');
        const buf = await file.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
        const mime = formatEl.value;
        const ext = mime === 'image/png' ? 'png' : 'jpg';

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 1.5 });
          const canvas = document.createElement('canvas');
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          const ctx = canvas.getContext('2d');
          await page.render({ canvasContext: ctx, viewport: viewport }).promise;

          const dataUrl = canvas.toDataURL(mime, 0.9);
          const card = document.createElement('div');
          card.className = 'stat-box';
          const label = document.createElement('div');
          label.textContent = 'Page ' + i;
          label.style.fontWeight = '700';
          label.style.marginBottom = '8px';

          const a = document.createElement('a');
          a.href = dataUrl;
          a.download = 'page-' + i + '.' + ext;
          a.className = 'btn btn-primary btn-sm';
          a.textContent = 'Download ' + ext.toUpperCase();

          card.appendChild(label);
          card.appendChild(a);
          resultsEl.appendChild(card);
        }
        window.ToolBox.showAlert('toolAlert', 'Rendered ' + pdf.numPages + ' page(s).', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Error rendering PDF: ' + e.message, 'error');
      }
    });
  }

  // 6. Compress PDF
  function initCompressPdf() {
    const fileInput = document.getElementById('cpFile');
    const compressBtn = document.getElementById('cpCompressBtn');
    const origEl = document.getElementById('cpOrigSize');
    const compEl = document.getElementById('cpCompSize');

    fileInput.addEventListener('change', function () {
      if (this.files[0]) {
        origEl.textContent = (this.files[0].size / 1024).toFixed(1) + ' KB';
      }
    });

    compressBtn.addEventListener('click', async function () {
      const file = fileInput.files[0];
      if (!file) {
        window.ToolBox.showAlert('toolAlert', 'Please select a PDF file.', 'error');
        return;
      }
      if (!window.PDFLib) {
        window.ToolBox.showAlert('toolAlert', 'PDF library is still loading.', 'error');
        return;
      }
      try {
        const buf = await file.arrayBuffer();
        const pdfDoc = await window.PDFLib.PDFDocument.load(buf);
        const outBytes = await pdfDoc.save({ useObjectStreams: true });
        compEl.textContent = (outBytes.byteLength / 1024).toFixed(1) + ' KB';
        downloadBlob(outBytes, 'compressed.pdf', 'application/pdf');
        window.ToolBox.showAlert('toolAlert', 'PDF optimized and downloaded!', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Error compressing PDF: ' + e.message, 'error');
      }
    });
  }
})();

  // 7. Edit PDF (Add text & click-to-place on page)
  function initEditPdf() {
    const fileInput = document.getElementById('epFile');
    const pageNumEl = document.getElementById('epPageNum');
    const textEl = document.getElementById('epText');
    const sizeEl = document.getElementById('epSize');
    const xEl = document.getElementById('epX');
    const yEl = document.getElementById('epY');
    const canvas = document.getElementById('epCanvas');
    const saveBtn = document.getElementById('epSaveBtn');
    let pdfBytes = null;
    let pdfJsDoc = null;
    let currentViewport = null;

    async function renderPreview(pageNum) {
      if (!pdfJsDoc) return;
      const p = Math.max(1, Math.min(pdfJsDoc.numPages, pageNum));
      pageNumEl.value = p;
      const page = await pdfJsDoc.getPage(p);
      currentViewport = page.getViewport({ scale: 1.2 });
      canvas.width = currentViewport.width;
      canvas.height = currentViewport.height;
      const ctx = canvas.getContext('2d');
      await page.render({ canvasContext: ctx, viewport: currentViewport }).promise;
    }

    fileInput.addEventListener('change', async function () {
      const file = this.files[0];
      if (!file) return;
      pdfBytes = await file.arrayBuffer();
      if (window.pdfjsLib) {
        pdfJsDoc = await window.pdfjsLib.getDocument({ data: pdfBytes.slice(0) }).promise;
        pageNumEl.max = pdfJsDoc.numPages;
        await renderPreview(1);
        window.ToolBox.showAlert('toolAlert', 'PDF loaded (' + pdfJsDoc.numPages + ' pages). Click on the preview to set X/Y coordinates.', 'success');
      }
    });

    pageNumEl.addEventListener('change', function () {
      renderPreview(parseInt(this.value, 10) || 1);
    });

    canvas.addEventListener('click', function (e) {
      if (!currentViewport) return;
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const cx = (e.clientX - rect.left) * scaleX;
      const cy = (e.clientY - rect.top) * scaleY;
      // Convert canvas coords to PDF points (bottom-left origin)
      const pdfX = Math.round(cx / 1.2);
      const pdfY = Math.round((canvas.height - cy) / 1.2);
      xEl.value = pdfX;
      yEl.value = pdfY;
      window.ToolBox.showAlert('toolAlert', 'Placement set to X=' + pdfX + ', Y=' + pdfY + '.', 'success');
    });

    saveBtn.addEventListener('click', async function () {
      if (!pdfBytes) {
        window.ToolBox.showAlert('toolAlert', 'Please upload a PDF file first.', 'error');
        return;
      }
      const text = textEl.value;
      if (!text) {
        window.ToolBox.showAlert('toolAlert', 'Please enter text to add to the PDF.', 'error');
        return;
      }
      if (!window.PDFLib) {
        window.ToolBox.showAlert('toolAlert', 'PDF library is still loading.', 'error');
        return;
      }
      try {
        const pdfDoc = await window.PDFLib.PDFDocument.load(pdfBytes);
        const pIdx = Math.max(0, Math.min(pdfDoc.getPageCount() - 1, (parseInt(pageNumEl.value, 10) || 1) - 1));
        const page = pdfDoc.getPage(pIdx);
        const fontSize = parseInt(sizeEl.value, 10) || 16;
        const x = parseFloat(xEl.value) || 50;
        const y = parseFloat(yEl.value) || 50;

        page.drawText(text, {
          x: x,
          y: y,
          size: fontSize,
          color: window.PDFLib.rgb(0, 0, 0)
        });

        const outBytes = await pdfDoc.save();
        downloadBlob(outBytes, 'edited.pdf', 'application/pdf');
        window.ToolBox.showAlert('toolAlert', 'Edited PDF downloaded!', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Error editing PDF: ' + e.message, 'error');
      }
    });
  }
