/* ==========================================================================
   I love tools - Additional 12 Tools
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const id = document.body.getAttribute('data-tool');
    if (id === 'text-diff') initTextDiff();
    else if (id === 'slug-generator') initSlugGen();
    else if (id === 'markdown-previewer') initMarkdown();
    else if (id === 'sip-calculator') initSipCalc();
    else if (id === 'tip-calculator') initTipCalc();
    else if (id === 'cgpa-calculator') initCgpaCalc();
    else if (id === 'jwt-decoder') initJwtDecoder();
    else if (id === 'hash-generator') initHashGen();
    else if (id === 'code-minifier') initCodeMinifier();
    else if (id === 'timestamp-converter') initTimestamp();
    else if (id === 'image-cropper') initImageCropper();
    else if (id === 'image-filter') initImageFilter();
    else if (id === 'language-translator') initLanguageTranslator();
    else if (id === 'json-to-csv') initJsonToCsv();
    else if (id === 'csv-to-json') initCsvToJson();
    else if (id === 'sql-formatter') initSqlFormatter();
    else if (id === 'url-parser') initUrlParser();
    else if (id === 'cron-explainer') initCronExplainer();
    else if (id === 'gradient-generator') initGradientGen();
    else if (id === 'box-shadow-generator') initBoxShadowGen();
    else if (id === 'contrast-checker') initContrastChecker();
    else if (id === 'border-radius-generator') initBorderRadiusGen();
    else if (id === 'youtube-thumbnail') initYoutubeThumb();
  });

  // 1. Text Diff
  function initTextDiff() {
    const aEl = document.getElementById('tdA');
    const bEl = document.getElementById('tdB');
    const outEl = document.getElementById('tdOut');
    document.getElementById('tdBtn').addEventListener('click', function () {
      const linesA = aEl.value.split(/\r?\n/);
      const linesB = bEl.value.split(/\r?\n/);
      const max = Math.max(linesA.length, linesB.length);
      const res = [];
      let diffs = 0;
      for (let i = 0; i < max; i++) {
        const la = linesA[i] !== undefined ? linesA[i] : '';
        const lb = linesB[i] !== undefined ? linesB[i] : '';
        if (la === lb) {
          res.push('  ' + la);
        } else {
          diffs++;
          if (linesA[i] !== undefined) res.push('- ' + la);
          if (linesB[i] !== undefined) res.push('+ ' + lb);
        }
      }
      outEl.value = res.join('\n');
      window.ToolBox.showAlert('toolAlert', 'Comparison complete: ' + diffs + ' differing line(s).', 'success');
    });
  }

  // 2. Slug Generator
  function initSlugGen() {
    const inEl = document.getElementById('sgInput');
    const outEl = document.getElementById('sgOutput');
    function update() {
      outEl.value = inEl.value.toLowerCase().trim()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
    }
    inEl.addEventListener('input', update);
    document.getElementById('sgCopy').addEventListener('click', function () {
      window.ToolBox.copyText(outEl.value, 'toolAlert');
    });
  }

  // 3. Markdown to HTML Previewer
  function initMarkdown() {
    const inEl = document.getElementById('mdInput');
    const outEl = document.getElementById('mdHtml');
    function convert() {
      let md = inEl.value
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/^### (.*$)/gim, '<h3>$1</h3>')
        .replace(/^## (.*$)/gim, '<h2>$1</h2>')
        .replace(/^# (.*$)/gim, '<h1>$1</h1>')
        .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/gim, '<em>$1</em>')
        .replace(/`(.*?)`/gim, '<code>$1</code>')
        .replace(/\n/gim, '<br>');
      outEl.value = md;
    }
    inEl.addEventListener('input', convert);
    document.getElementById('mdCopy').addEventListener('click', function () {
      window.ToolBox.copyText(outEl.value, 'toolAlert');
    });
    convert();
  }

  // 4. SIP / Compound Interest Calculator
  function initSipCalc() {
    document.getElementById('sipBtn').addEventListener('click', function () {
      const p = parseFloat(document.getElementById('sipMonthly').value);
      const r = parseFloat(document.getElementById('sipRate').value);
      const y = parseFloat(document.getElementById('sipYears').value);
      if (isNaN(p) || p <= 0 || isNaN(r) || r < 0 || isNaN(y) || y <= 0) {
        window.ToolBox.showAlert('toolAlert', 'Enter valid positive values.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const n = y * 12;
      const i = r / 12 / 100;
      const fv = i === 0 ? p * n : p * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
      const invested = p * n;
      document.getElementById('sipInvested').textContent = invested.toFixed(2);
      document.getElementById('sipReturns').textContent = (fv - invested).toFixed(2);
      document.getElementById('sipTotal').textContent = fv.toFixed(2);
    });
  }

  // 5. Tip & Bill Splitter
  function initTipCalc() {
    document.getElementById('tipBtn').addEventListener('click', function () {
      const bill = parseFloat(document.getElementById('tipBill').value);
      const pct = parseFloat(document.getElementById('tipPct').value);
      const people = parseInt(document.getElementById('tipPeople').value, 10);
      if (isNaN(bill) || bill < 0 || isNaN(pct) || pct < 0 || isNaN(people) || people < 1) {
        window.ToolBox.showAlert('toolAlert', 'Enter valid bill, tip %, and people (>= 1).', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const tip = (bill * pct) / 100;
      const total = bill + tip;
      document.getElementById('tipAmount').textContent = tip.toFixed(2);
      document.getElementById('tipTotal').textContent = total.toFixed(2);
      document.getElementById('tipPerPerson').textContent = (total / people).toFixed(2);
    });
  }

  // 6. CGPA Calculator
  function initCgpaCalc() {
    document.getElementById('cgpaBtn').addEventListener('click', function () {
      const raw = document.getElementById('cgpaInput').value.trim();
      const nums = raw.split(/[\s,]+/).map(Number).filter(function (n) { return !isNaN(n) && n >= 0 && n <= 10; });
      if (nums.length === 0) {
        window.ToolBox.showAlert('toolAlert', 'Enter valid grade points (0–10) separated by commas or spaces.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const avg = nums.reduce(function (a, b) { return a + b; }, 0) / nums.length;
      document.getElementById('cgpaVal').textContent = avg.toFixed(2);
      document.getElementById('cgpaPct').textContent = (avg * 9.5).toFixed(1) + '%';
    });
  }

  // 7. JWT Decoder
  function initJwtDecoder() {
    document.getElementById('jwtBtn').addEventListener('click', function () {
      const token = document.getElementById('jwtInput').value.trim();
      const parts = token.split('.');
      if (parts.length !== 3) {
        window.ToolBox.showAlert('toolAlert', 'Invalid JWT format (must have 3 dot-separated parts).', 'error');
        return;
      }
      try {
        function b64UrlDecode(str) {
          const pad = str.replace(/-/g, '+').replace(/_/g, '/');
          return decodeURIComponent(atob(pad).split('').map(function (c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
          }).join(''));
        }
        document.getElementById('jwtHeader').value = JSON.stringify(JSON.parse(b64UrlDecode(parts[0])), null, 2);
        document.getElementById('jwtPayload').value = JSON.stringify(JSON.parse(b64UrlDecode(parts[1])), null, 2);
        window.ToolBox.showAlert('toolAlert', 'JWT decoded successfully.', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Failed to decode JWT: ' + e.message, 'error');
      }
    });
  }

  // 8. Hash Generator (SHA-256 / SHA-512)
  function initHashGen() {
    document.getElementById('hgBtn').addEventListener('click', async function () {
      const text = document.getElementById('hgInput').value;
      const algo = document.getElementById('hgAlgo').value;
      try {
        const data = new TextEncoder().encode(text);
        const hashBuf = await crypto.subtle.digest(algo, data);
        const hex = Array.from(new Uint8Array(hashBuf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
        document.getElementById('hgOutput').value = hex;
        window.ToolBox.showAlert('toolAlert', algo + ' hash generated.', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Hashing error: ' + e.message, 'error');
      }
    });
    document.getElementById('hgCopy').addEventListener('click', function () {
      window.ToolBox.copyText(document.getElementById('hgOutput').value, 'toolAlert');
    });
  }

  // 9. CSS / JS Minifier
  function initCodeMinifier() {
    document.getElementById('cmBtn').addEventListener('click', function () {
      const code = document.getElementById('cmInput').value;
      const min = code
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\s+/g, ' ')
        .replace(/\s*([{};:,])\s*/g, '$1')
        .trim();
      document.getElementById('cmOutput').value = min;
      window.ToolBox.showAlert('toolAlert', 'Minified (' + code.length + ' → ' + min.length + ' chars).', 'success');
    });
    document.getElementById('cmCopy').addEventListener('click', function () {
      window.ToolBox.copyText(document.getElementById('cmOutput').value, 'toolAlert');
    });
  }

  // 10. Unix Timestamp Converter
  function initTimestamp() {
    const tsEl = document.getElementById('tsInput');
    const dateEl = document.getElementById('tsDate');
    tsEl.value = Math.floor(Date.now() / 1000);
    document.getElementById('tsToDate').addEventListener('click', function () {
      const v = parseInt(tsEl.value, 10);
      if (isNaN(v)) {
        window.ToolBox.showAlert('toolAlert', 'Enter a valid Unix timestamp.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      dateEl.textContent = new Date(v * 1000).toUTCString() + ' | Local: ' + new Date(v * 1000).toLocaleString();
    });
    document.getElementById('tsToDate').click();
  }

  // 11. Image Cropper
  function initImageCropper() {
    const fileEl = document.getElementById('crFile');
    const ratioEl = document.getElementById('crRatio');
    const canvas = document.getElementById('crCanvas');
    const dlLink = document.getElementById('crDownload');
    let img = null;

    fileEl.addEventListener('change', function () {
      const f = this.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = function (e) {
        img = new Image();
        img.onload = function () {
          window.ToolBox.showAlert('toolAlert', 'Image loaded (' + img.width + 'x' + img.height + ').', 'success');
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(f);
    });

    document.getElementById('crBtn').addEventListener('click', function () {
      if (!img) {
        window.ToolBox.showAlert('toolAlert', 'Upload an image first.', 'error');
        return;
      }
      const parts = ratioEl.value.split(':').map(Number);
      const targetRatio = parts[0] / parts[1];
      let sw = img.width, sh = img.height;
      if (sw / sh > targetRatio) sw = sh * targetRatio;
      else sh = sw / targetRatio;
      const sx = (img.width - sw) / 2;
      const sy = (img.height - sh) / 2;

      canvas.width = Math.round(sw);
      canvas.height = Math.round(sh);
      canvas.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
      dlLink.href = canvas.toDataURL('image/png');
      dlLink.style.display = 'inline-flex';
      window.ToolBox.showAlert('toolAlert', 'Cropped to ' + ratioEl.value + ' (' + canvas.width + 'x' + canvas.height + ').', 'success');
    });
  }

  // 12. Image Filter
  function initImageFilter() {
    const fileEl = document.getElementById('ifFile');
    const filterEl = document.getElementById('ifType');
    const canvas = document.getElementById('ifCanvas');
    const dlLink = document.getElementById('ifDownload');
    let img = null;

    fileEl.addEventListener('change', function () {
      const f = this.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = function (e) {
        img = new Image();
        img.onload = function () {
          window.ToolBox.showAlert('toolAlert', 'Image loaded. Select a filter and click Apply.', 'success');
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(f);
    });

    document.getElementById('ifBtn').addEventListener('click', function () {
      if (!img) {
        window.ToolBox.showAlert('toolAlert', 'Upload an image first.', 'error');
        return;
      }
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.filter = filterEl.value;
      ctx.drawImage(img, 0, 0);
      dlLink.href = canvas.toDataURL('image/png');
      dlLink.style.display = 'inline-flex';
      window.ToolBox.showAlert('toolAlert', 'Filter applied!', 'success');
    });
  }
})();

  // 13. Language Translator
  function initLanguageTranslator() {
    const inEl = document.getElementById('ltInput');
    const outEl = document.getElementById('ltOutput');
    const fromEl = document.getElementById('ltFrom');
    const toEl = document.getElementById('ltTo');

    document.getElementById('ltBtn').addEventListener('click', async function () {
      const text = inEl.value.trim();
      if (!text) {
        window.ToolBox.showAlert('toolAlert', 'Please enter text to translate.', 'error');
        return;
      }
      if (fromEl.value === toEl.value) {
        outEl.value = text;
        window.ToolBox.showAlert('toolAlert', 'Source and target languages are the same.', 'success');
        return;
      }
      window.ToolBox.showAlert('toolAlert', 'Translating...', 'success');
      try {
        const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text) + '&langpair=' + encodeURIComponent(fromEl.value + '|' + toEl.value);
        const res = await fetch(url);
        const data = await res.json();
        if (data && data.responseData && data.responseData.translatedText) {
          outEl.value = data.responseData.translatedText;
          window.ToolBox.showAlert('toolAlert', 'Translation complete!', 'success');
        } else {
          window.ToolBox.showAlert('toolAlert', 'Translation unavailable right now. Please try again.', 'error');
        }
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Network error: ' + e.message, 'error');
      }
    });

    document.getElementById('ltCopy').addEventListener('click', function () {
      window.ToolBox.copyText(outEl.value, 'toolAlert');
    });
  }

  // 14. JSON to CSV
  function initJsonToCsv() {
    const inEl = document.getElementById('jcInput');
    const outEl = document.getElementById('jcOutput');
    document.getElementById('jcBtn').addEventListener('click', function () {
      try {
        const arr = JSON.parse(inEl.value);
        if (!Array.isArray(arr) || arr.length === 0) {
          window.ToolBox.showAlert('toolAlert', 'Enter a non-empty JSON array of objects.', 'error');
          return;
        }
        const headers = Object.keys(arr[0]);
        const rows = [headers.join(',')];
        arr.forEach(function (obj) {
          rows.push(headers.map(function (h) {
            const val = obj[h] === undefined || obj[h] === null ? '' : String(obj[h]);
            return '"' + val.replace(/"/g, '""') + '"';
          }).join(','));
        });
        outEl.value = rows.join('\n');
        window.ToolBox.showAlert('toolAlert', 'Converted ' + arr.length + ' row(s) to CSV.', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Invalid JSON: ' + e.message, 'error');
      }
    });
    document.getElementById('jcCopy').addEventListener('click', function () {
      window.ToolBox.copyText(outEl.value, 'toolAlert');
    });
  }

  // 15. CSV to JSON
  function initCsvToJson() {
    const inEl = document.getElementById('cjInput');
    const outEl = document.getElementById('cjOutput');
    document.getElementById('cjBtn').addEventListener('click', function () {
      const lines = inEl.value.trim().split(/\r?\n/).filter(Boolean);
      if (lines.length < 2) {
        window.ToolBox.showAlert('toolAlert', 'Enter a CSV header row and at least one data row.', 'error');
        return;
      }
      const headers = lines[0].split(',').map(function (h) { return h.trim().replace(/^"|"$/g, ''); });
      const result = [];
      for (let i = 1; i < lines.length; i++) {
        const vals = lines[i].split(',').map(function (v) { return v.trim().replace(/^"|"$/g, ''); });
        const obj = {};
        headers.forEach(function (h, idx) { obj[h] = vals[idx] !== undefined ? vals[idx] : ''; });
        result.push(obj);
      }
      outEl.value = JSON.stringify(result, null, 2);
      window.ToolBox.showAlert('toolAlert', 'Converted ' + result.length + ' row(s) to JSON.', 'success');
    });
    document.getElementById('cjCopy').addEventListener('click', function () {
      window.ToolBox.copyText(outEl.value, 'toolAlert');
    });
  }

  // 16. SQL Formatter
  function initSqlFormatter() {
    const inEl = document.getElementById('sfInput');
    const outEl = document.getElementById('sfOutput');
    const keywords = ['SELECT', 'FROM', 'WHERE', 'AND', 'OR', 'ORDER BY', 'GROUP BY', 'HAVING', 'INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'ON', 'INSERT INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE FROM', 'LIMIT'];
    document.getElementById('sfBtn').addEventListener('click', function () {
      let sql = inEl.value.trim().replace(/\s+/g, ' ');
      if (!sql) {
        window.ToolBox.showAlert('toolAlert', 'Enter an SQL query.', 'error');
        return;
      }
      keywords.forEach(function (kw) {
        const re = new RegExp('\\b' + kw + '\\b', 'gi');
        sql = sql.replace(re, '\n' + kw);
      });
      outEl.value = sql.trim();
      window.ToolBox.showAlert('toolAlert', 'SQL formatted.', 'success');
    });
    document.getElementById('sfCopy').addEventListener('click', function () {
      window.ToolBox.copyText(outEl.value, 'toolAlert');
    });
  }

  // 17. URL Parser
  function initUrlParser() {
    const inEl = document.getElementById('upInput');
    const outEl = document.getElementById('upOutput');
    document.getElementById('upBtn').addEventListener('click', function () {
      try {
        const u = new URL(inEl.value.trim());
        const params = {};
        u.searchParams.forEach(function (v, k) { params[k] = v; });
        outEl.value = JSON.stringify({
          protocol: u.protocol,
          hostname: u.hostname,
          port: u.port || '(default)',
          pathname: u.pathname,
          hash: u.hash || '(none)',
          queryParams: params
        }, null, 2);
        window.ToolBox.showAlert('toolAlert', 'URL parsed successfully.', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Invalid URL. Include https:// or http://.', 'error');
      }
    });
  }

  // 18. Cron Expression Explainer
  function initCronExplainer() {
    const inEl = document.getElementById('ceInput');
    const outEl = document.getElementById('ceOutput');
    document.getElementById('ceBtn').addEventListener('click', function () {
      const parts = inEl.value.trim().split(/\s+/);
      if (parts.length !== 5) {
        window.ToolBox.showAlert('toolAlert', 'Enter a standard 5-field cron expression (e.g., */5 * * * *).', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const labels = ['Minute', 'Hour', 'Day of Month', 'Month', 'Day of Week'];
      outEl.value = parts.map(function (p, i) {
        return labels[i] + ': ' + (p === '*' ? 'Every ' + labels[i].toLowerCase() : p);
      }).join('\n');
    });
    document.getElementById('ceBtn').click();
  }

  // 19. CSS Gradient Generator
  function initGradientGen() {
    const c1 = document.getElementById('ggC1');
    const c2 = document.getElementById('ggC2');
    const ang = document.getElementById('ggAngle');
    const preview = document.getElementById('ggPreview');
    const out = document.getElementById('ggOutput');

    function update() {
      const css = 'linear-gradient(' + ang.value + 'deg, ' + c1.value + ', ' + c2.value + ')';
      preview.style.background = css;
      out.value = 'background: ' + css + ';';
    }
    c1.addEventListener('input', update);
    c2.addEventListener('input', update);
    ang.addEventListener('input', update);
    document.getElementById('ggCopy').addEventListener('click', function () {
      window.ToolBox.copyText(out.value, 'toolAlert');
    });
    update();
  }

  // 20. Box Shadow Generator
  function initBoxShadowGen() {
    const x = document.getElementById('bsX');
    const y = document.getElementById('bsY');
    const blur = document.getElementById('bsBlur');
    const spread = document.getElementById('bsSpread');
    const col = document.getElementById('bsColor');
    const preview = document.getElementById('bsPreview');
    const out = document.getElementById('bsOutput');

    function update() {
      const val = x.value + 'px ' + y.value + 'px ' + blur.value + 'px ' + spread.value + 'px ' + col.value;
      preview.style.boxShadow = val;
      out.value = 'box-shadow: ' + val + ';';
    }
    [x, y, blur, spread, col].forEach(function (el) { el.addEventListener('input', update); });
    document.getElementById('bsCopy').addEventListener('click', function () {
      window.ToolBox.copyText(out.value, 'toolAlert');
    });
    update();
  }

  // 21. Color Contrast Checker (WCAG)
  function initContrastChecker() {
    const fg = document.getElementById('ccFg');
    const bg = document.getElementById('ccBg');
    const ratioEl = document.getElementById('ccRatio');
    const aaEl = document.getElementById('ccAA');
    const aaaEl = document.getElementById('ccAAA');
    const sample = document.getElementById('ccSample');

    function luminance(hex) {
      const rgb = [0, 2, 4].map(function (i) {
        let c = parseInt(hex.slice(1 + i, 3 + i), 16) / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
    }

    function update() {
      const l1 = luminance(fg.value);
      const l2 = luminance(bg.value);
      const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      ratioEl.textContent = ratio.toFixed(2) + ':1';
      aaEl.textContent = ratio >= 4.5 ? 'PASS' : 'FAIL';
      aaaEl.textContent = ratio >= 7.0 ? 'PASS' : 'FAIL';
      sample.style.color = fg.value;
      sample.style.backgroundColor = bg.value;
    }
    fg.addEventListener('input', update);
    bg.addEventListener('input', update);
    update();
  }

  // 22. Border Radius Generator
  function initBorderRadiusGen() {
    const tl = document.getElementById('brTL');
    const tr = document.getElementById('brTR');
    const br = document.getElementById('brBR');
    const bl = document.getElementById('brBL');
    const preview = document.getElementById('brPreview');
    const out = document.getElementById('brOutput');

    function update() {
      const val = tl.value + 'px ' + tr.value + 'px ' + br.value + 'px ' + bl.value + 'px';
      preview.style.borderRadius = val;
      out.value = 'border-radius: ' + val + ';';
    }
    [tl, tr, br, bl].forEach(function (el) { el.addEventListener('input', update); });
    document.getElementById('brCopy').addEventListener('click', function () {
      window.ToolBox.copyText(out.value, 'toolAlert');
    });
    update();
  }

  // 23. YouTube Thumbnail Downloader
  function initYoutubeThumb() {
    const inEl = document.getElementById('ytInput');
    const resEl = document.getElementById('ytResults');

    function extractId(url) {
      const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
      return m ? m[1] : null;
    }

    document.getElementById('ytBtn').addEventListener('click', function () {
      const vid = extractId(inEl.value.trim());
      resEl.textContent = '';
      if (!vid) {
        window.ToolBox.showAlert('toolAlert', 'Enter a valid YouTube video or Shorts URL.', 'error');
        return;
      }
      window.ToolBox.showAlert('toolAlert', 'Thumbnails loaded for video ID: ' + vid, 'success');
      const sizes = [
        { label: 'Max Resolution (1280x720)', file: 'maxresdefault.jpg' },
        { label: 'Standard (640x480)', file: 'sddefault.jpg' },
        { label: 'High Quality (480x360)', file: 'hqdefault.jpg' },
        { label: 'Medium Quality (320x180)', file: 'mqdefault.jpg' }
      ];
      sizes.forEach(function (s) {
        const url = 'https://img.youtube.com/vi/' + vid + '/' + s.file;
        const card = document.createElement('div');
        card.className = 'stat-box';
        const title = document.createElement('div');
        title.textContent = s.label;
        title.style.fontWeight = '700';
        title.style.marginBottom = '8px';
        const img = document.createElement('img');
        img.src = url;
        img.alt = s.label;
        img.style.margin = '0 auto 10px';
        img.style.borderRadius = '4px';
        const a = document.createElement('a');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'btn btn-primary btn-sm';
        a.textContent = 'Open / Save';
        card.appendChild(title);
        card.appendChild(img);
        card.appendChild(a);
        resEl.appendChild(card);
      });
    });
  }
