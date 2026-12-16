/* ==========================================================================
   I love tools - Developer Tools (8 Tools)
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const toolId = document.body.getAttribute('data-tool');
    if (toolId === 'json-formatter') initJsonFormatter();
    else if (toolId === 'base64-encoder-decoder') initBase64();
    else if (toolId === 'url-encoder-decoder') initUrlTool();
    else if (toolId === 'uuid-generator') initUuidGenerator();
    else if (toolId === 'html-entity-encoder-decoder') initHtmlEntity();
    else if (toolId === 'password-generator') initPasswordGenerator();
    else if (toolId === 'color-converter') initColorConverter();
    else if (toolId === 'regex-tester') initRegexTester();
  });

  // 14. JSON Formatter
  function initJsonFormatter() {
    const input = document.getElementById('jsonInput');
    document.getElementById('jsonFormat').addEventListener('click', function () {
      try {
        const parsed = JSON.parse(input.value);
        input.value = JSON.stringify(parsed, null, 2);
        window.ToolBox.showAlert('toolAlert', 'Valid JSON formatted successfully.', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Invalid JSON: ' + e.message, 'error');
      }
    });
    document.getElementById('jsonMinify').addEventListener('click', function () {
      try {
        const parsed = JSON.parse(input.value);
        input.value = JSON.stringify(parsed);
        window.ToolBox.showAlert('toolAlert', 'Valid JSON minified successfully.', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Invalid JSON: ' + e.message, 'error');
      }
    });
    document.getElementById('jsonCopy').addEventListener('click', function () {
      window.ToolBox.copyText(input.value, 'toolAlert');
    });
  }

  // 15. Base64 Encoder/Decoder (Unicode-safe)
  function initBase64() {
    const input = document.getElementById('b64Input');
    const output = document.getElementById('b64Output');

    document.getElementById('b64Encode').addEventListener('click', function () {
      try {
        const bytes = new TextEncoder().encode(input.value);
        let bin = '';
        bytes.forEach(function (b) { bin += String.fromCharCode(b); });
        output.value = btoa(bin);
        window.ToolBox.showAlert('toolAlert', 'Encoded to Base64.', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Encoding error: ' + e.message, 'error');
      }
    });

    document.getElementById('b64Decode').addEventListener('click', function () {
      try {
        const bin = atob(input.value.trim());
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        output.value = new TextDecoder().decode(bytes);
        window.ToolBox.showAlert('toolAlert', 'Decoded from Base64.', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Invalid Base64 string.', 'error');
      }
    });

    document.getElementById('b64Copy').addEventListener('click', function () {
      window.ToolBox.copyText(output.value, 'toolAlert');
    });
  }

  // 16. URL Encoder/Decoder
  function initUrlTool() {
    const input = document.getElementById('urlInput');
    const output = document.getElementById('urlOutput');

    document.getElementById('urlEncode').addEventListener('click', function () {
      output.value = encodeURIComponent(input.value);
      window.ToolBox.showAlert('toolAlert', 'URL encoded.', 'success');
    });
    document.getElementById('urlDecode').addEventListener('click', function () {
      try {
        output.value = decodeURIComponent(input.value);
        window.ToolBox.showAlert('toolAlert', 'URL decoded.', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Malformed URL encoding.', 'error');
      }
    });
    document.getElementById('urlCopy').addEventListener('click', function () {
      window.ToolBox.copyText(output.value, 'toolAlert');
    });
  }

  // 17. UUID Generator
  function initUuidGenerator() {
    function generateUuidV4() {
      if (crypto && crypto.randomUUID) return crypto.randomUUID();
      const buf = new Uint8Array(16);
      crypto.getRandomValues(buf);
      buf[6] = (buf[6] & 0x0f) | 0x40;
      buf[8] = (buf[8] & 0x3f) | 0x80;
      const hex = Array.from(buf, function (b) { return b.toString(16).padStart(2, '0'); }).join('');
      return hex.slice(0, 8) + '-' + hex.slice(8, 12) + '-' + hex.slice(12, 16) + '-' + hex.slice(16, 20) + '-' + hex.slice(20);
    }

    const output = document.getElementById('uuidOutput');
    document.getElementById('uuidGenBtn').addEventListener('click', function () {
      const count = parseInt(document.getElementById('uuidCount').value, 10);
      if (isNaN(count) || count < 1 || count > 100) {
        window.ToolBox.showAlert('toolAlert', 'Enter a quantity between 1 and 100.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const list = [];
      for (let i = 0; i < count; i++) list.push(generateUuidV4());
      output.value = list.join('\n');
    });
    document.getElementById('uuidCopy').addEventListener('click', function () {
      window.ToolBox.copyText(output.value, 'toolAlert');
    });
    document.getElementById('uuidGenBtn').click();
  }

  // 18. HTML Entity Encoder/Decoder
  function initHtmlEntity() {
    const input = document.getElementById('htmlInput');
    const output = document.getElementById('htmlOutput');
    const entityMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

    document.getElementById('htmlEncode').addEventListener('click', function () {
      output.value = input.value.replace(/[&<>"']/g, function (m) { return entityMap[m]; });
      window.ToolBox.showAlert('toolAlert', 'HTML entities encoded.', 'success');
    });

    document.getElementById('htmlDecode').addEventListener('click', function () {
      const doc = new DOMParser().parseFromString(input.value, 'text/html');
      output.value = doc.documentElement.textContent || '';
      window.ToolBox.showAlert('toolAlert', 'HTML entities decoded safely.', 'success');
    });

    document.getElementById('htmlCopy').addEventListener('click', function () {
      window.ToolBox.copyText(output.value, 'toolAlert');
    });
  }

  // 19. Password Generator (Cryptographically secure)
  function initPasswordGenerator() {
    const out = document.getElementById('pwOutput');
    const lenEl = document.getElementById('pwLength');

    function generate() {
      const len = parseInt(lenEl.value, 10);
      if (isNaN(len) || len < 4 || len > 128) {
        window.ToolBox.showAlert('toolAlert', 'Password length must be between 4 and 128.', 'error');
        return;
      }
      let chars = '';
      if (document.getElementById('pwUpper').checked) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      if (document.getElementById('pwLower').checked) chars += 'abcdefghijklmnopqrstuvwxyz';
      if (document.getElementById('pwNumbers').checked) chars += '0123456789';
      if (document.getElementById('pwSymbols').checked) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

      if (!chars) {
        window.ToolBox.showAlert('toolAlert', 'Select at least one character type.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');

      const arr = new Uint32Array(len);
      crypto.getRandomValues(arr);
      let pw = '';
      for (let i = 0; i < len; i++) {
        pw += chars[arr[i] % chars.length];
      }
      out.value = pw;
    }

    document.getElementById('pwGenBtn').addEventListener('click', generate);
    document.getElementById('pwCopy').addEventListener('click', function () {
      window.ToolBox.copyText(out.value, 'toolAlert');
    });
    generate();
  }

  // 20. Color Converter
  function initColorConverter() {
    const hexEl = document.getElementById('colHex');
    const rgbEl = document.getElementById('colRgb');
    const hslEl = document.getElementById('colHsl');
    const swatch = document.getElementById('colSwatch');

    function rgbToHsl(r, g, b) {
      r /= 255; g /= 255; b /= 255;
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      let h, s, l = (max + min) / 2;
      if (max === min) { h = s = 0; }
      else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
          case r: h = (g - b) / d + (g < b ? 6 : 0); break;
          case g: h = (b - r) / d + 2; break;
          case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
      }
      return Math.round(h * 360) + ', ' + Math.round(s * 100) + '%, ' + Math.round(l * 100) + '%';
    }

    function fromHex() {
      let hex = hexEl.value.trim().replace(/^#/, '');
      if (/^[0-9a-fA-F]{3}$/.test(hex)) {
        hex = hex.split('').map(function (c) { return c + c; }).join('');
      }
      if (!/^[0-9a-fA-F]{6}$/.test(hex)) {
        window.ToolBox.showAlert('toolAlert', 'Enter a valid 3 or 6-digit HEX color (e.g., #2563eb).', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      rgbEl.value = 'rgb(' + r + ', ' + g + ', ' + b + ')';
      hslEl.value = 'hsl(' + rgbToHsl(r, g, b) + ')';
      swatch.style.backgroundColor = '#' + hex;
    }

    function fromRgb() {
      const m = rgbEl.value.match(/(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/);
      if (!m) {
        window.ToolBox.showAlert('toolAlert', 'Enter RGB as rgb(r, g, b) or r, g, b.', 'error');
        return;
      }
      const r = Math.min(255, parseInt(m[1], 10));
      const g = Math.min(255, parseInt(m[2], 10));
      const b = Math.min(255, parseInt(m[3], 10));
      window.ToolBox.clearAlert('toolAlert');
      const hex = '#' + [r, g, b].map(function (x) { return x.toString(16).padStart(2, '0'); }).join('');
      hexEl.value = hex;
      hslEl.value = 'hsl(' + rgbToHsl(r, g, b) + ')';
      swatch.style.backgroundColor = hex;
    }

    document.getElementById('colFromHex').addEventListener('click', fromHex);
    document.getElementById('colFromRgb').addEventListener('click', fromRgb);
    fromHex();
  }

  // 21. Regex Tester
  function initRegexTester() {
    const patternEl = document.getElementById('rxPattern');
    const flagsEl = document.getElementById('rxFlags');
    const textEl = document.getElementById('rxText');
    const matchesEl = document.getElementById('rxMatches');

    document.getElementById('rxTestBtn').addEventListener('click', function () {
      const pat = patternEl.value;
      const flags = flagsEl.value.trim();
      const str = textEl.value;
      matchesEl.textContent = '';

      if (!pat) {
        window.ToolBox.showAlert('toolAlert', 'Please enter a regular expression pattern.', 'error');
        return;
      }
      try {
        const re = new RegExp(pat, flags.includes('g') ? flags : flags + 'g');
        const found = [];
        let match;
        while ((match = re.exec(str)) !== null) {
          found.push(match[0]);
          if (match.index === re.lastIndex) re.lastIndex++;
        }
        window.ToolBox.showAlert('toolAlert', 'Found ' + found.length + ' match(es).', 'success');
        matchesEl.textContent = found.length ? found.join('\n') : 'No matches found.';
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Invalid Regular Expression: ' + e.message, 'error');
      }
    });
  }
})();
