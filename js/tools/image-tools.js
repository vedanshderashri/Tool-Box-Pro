/* ==========================================================================
   I love tools - Image Tools (4 Tools)
   All processing happens locally in the browser via Canvas & FileReader.
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const toolId = document.body.getAttribute('data-tool');
    if (toolId === 'image-resizer') initImageResizer();
    else if (toolId === 'image-compressor') initImageCompressor();
    else if (toolId === 'image-to-base64') initImageToBase64();
    else if (toolId === 'favicon-generator') initFaviconGenerator();
  });

  function loadImageFile(file, callback) {
    if (!file || !file.type.startsWith('image/')) {
      window.ToolBox.showAlert('toolAlert', 'Please select a valid image file.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = new Image();
      img.onload = function () { callback(img, file); };
      img.onerror = function () {
        window.ToolBox.showAlert('toolAlert', 'Could not decode image file.', 'error');
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  // 22. Image Resizer
  function initImageResizer() {
    const fileInput = document.getElementById('irFile');
    const wInput = document.getElementById('irWidth');
    const hInput = document.getElementById('irHeight');
    const keepRatio = document.getElementById('irRatio');
    const canvas = document.getElementById('irCanvas');
    const dlLink = document.getElementById('irDownload');
    let currentImg = null;
    let aspect = 1;

    fileInput.addEventListener('change', function () {
      loadImageFile(this.files[0], function (img) {
        currentImg = img;
        aspect = img.width / img.height;
        wInput.value = img.width;
        hInput.value = img.height;
        window.ToolBox.showAlert('toolAlert', 'Image loaded (' + img.width + 'x' + img.height + ').', 'success');
      });
    });

    wInput.addEventListener('input', function () {
      if (keepRatio.checked && currentImg && wInput.value) {
        hInput.value = Math.max(1, Math.round(parseFloat(wInput.value) / aspect));
      }
    });

    hInput.addEventListener('input', function () {
      if (keepRatio.checked && currentImg && hInput.value) {
        wInput.value = Math.max(1, Math.round(parseFloat(hInput.value) * aspect));
      }
    });

    document.getElementById('irResizeBtn').addEventListener('click', function () {
      if (!currentImg) {
        window.ToolBox.showAlert('toolAlert', 'Please upload an image first.', 'error');
        return;
      }
      const w = parseInt(wInput.value, 10);
      const h = parseInt(hInput.value, 10);
      if (isNaN(w) || isNaN(h) || w < 1 || h < 1 || w > 8000 || h > 8000) {
        window.ToolBox.showAlert('toolAlert', 'Enter valid dimensions between 1 and 8000 px.', 'error');
        return;
      }
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(currentImg, 0, 0, w, h);
      dlLink.href = canvas.toDataURL('image/png');
      dlLink.style.display = 'inline-flex';
      window.ToolBox.showAlert('toolAlert', 'Resized to ' + w + 'x' + h + ' px.', 'success');
    });
  }

  // 23. Image Compressor
  function initImageCompressor() {
    const fileInput = document.getElementById('icFile');
    const formatEl = document.getElementById('icFormat');
    const qualityEl = document.getElementById('icQuality');
    const qualityVal = document.getElementById('icQualityVal');
    const origSizeEl = document.getElementById('icOrigSize');
    const compSizeEl = document.getElementById('icCompSize');
    const previewImg = document.getElementById('icPreview');
    const dlLink = document.getElementById('icDownload');
    let currentImg = null;
    let origBytes = 0;

    qualityEl.addEventListener('input', function () {
      qualityVal.textContent = Math.round(parseFloat(qualityEl.value) * 100) + '%';
    });

    fileInput.addEventListener('change', function () {
      loadImageFile(this.files[0], function (img, file) {
        currentImg = img;
        origBytes = file.size;
        origSizeEl.textContent = (origBytes / 1024).toFixed(1) + ' KB';
        window.ToolBox.showAlert('toolAlert', 'Image ready to compress.', 'success');
      });
    });

    document.getElementById('icCompressBtn').addEventListener('click', function () {
      if (!currentImg) {
        window.ToolBox.showAlert('toolAlert', 'Please upload an image first.', 'error');
        return;
      }
      const mime = formatEl.value;
      const q = parseFloat(qualityEl.value);
      const canvas = document.createElement('canvas');
      canvas.width = currentImg.width;
      canvas.height = currentImg.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(currentImg, 0, 0);

      canvas.toBlob(function (blob) {
        if (!blob) {
          window.ToolBox.showAlert('toolAlert', 'Compression failed for selected format.', 'error');
          return;
        }
        const url = URL.createObjectURL(blob);
        previewImg.src = url;
        previewImg.style.display = 'block';
        compSizeEl.textContent = (blob.size / 1024).toFixed(1) + ' KB';
        dlLink.href = url;
        const ext = mime.split('/')[1];
        dlLink.download = 'compressed.' + ext;
        dlLink.style.display = 'inline-flex';
        window.ToolBox.showAlert('toolAlert', 'Compressed successfully!', 'success');
      }, mime, q);
    });
  }

  // 24. Image to Base64
  function initImageToBase64() {
    const fileInput = document.getElementById('ibFile');
    const output = document.getElementById('ibOutput');
    const preview = document.getElementById('ibPreview');

    fileInput.addEventListener('change', function () {
      const file = this.files[0];
      if (!file || !file.type.startsWith('image/')) {
        window.ToolBox.showAlert('toolAlert', 'Please select a valid image file.', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = function (e) {
        output.value = e.target.result;
        preview.src = e.target.result;
        preview.style.display = 'block';
        window.ToolBox.showAlert('toolAlert', 'Converted to Base64 Data URL.', 'success');
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('ibCopy').addEventListener('click', function () {
      window.ToolBox.copyText(output.value, 'toolAlert');
    });
  }

  // 25. Favicon Generator
  function initFaviconGenerator() {
    const fileInput = document.getElementById('fgFile');
    const container = document.getElementById('fgResults');
    const sizes = [16, 32, 48, 180];

    fileInput.addEventListener('change', function () {
      loadImageFile(this.files[0], function (img) {
        container.textContent = '';
        sizes.forEach(function (size) {
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, size, size);
          const dataUrl = canvas.toDataURL('image/png');

          const card = document.createElement('div');
          card.className = 'stat-box';
          const label = document.createElement('div');
          label.textContent = size + 'x' + size + ' PNG';
          label.style.fontWeight = '700';
          label.style.marginBottom = '8px';

          const preview = document.createElement('img');
          preview.src = dataUrl;
          preview.alt = size + 'x' + size + ' favicon preview';
          preview.style.margin = '0 auto 10px';
          preview.style.width = Math.min(size, 64) + 'px';

          const a = document.createElement('a');
          a.href = dataUrl;
          a.download = 'favicon-' + size + 'x' + size + '.png';
          a.className = 'btn btn-primary btn-sm';
          a.textContent = 'Download';

          card.appendChild(label);
          card.appendChild(preview);
          card.appendChild(a);
          container.appendChild(card);
        });
        window.ToolBox.showAlert('toolAlert', 'Generated 4 favicon sizes.', 'success');
      });
    });
  }
})();
