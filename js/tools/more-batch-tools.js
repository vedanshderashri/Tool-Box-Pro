/* ==========================================================================
   I love tools - More Batch Tools (10 Tools)
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const id = document.body.getAttribute('data-tool');
    if (id === 'bmr-calculator') initBmr();
    else if (id === 'json-to-xml') initJsonToXml();
    else if (id === 'xml-formatter') initXmlFormat();
    else if (id === 'typing-speed-test') initTypingTest();
    else if (id === 'screen-info') initScreenInfo();
    else if (id === 'palette-generator') initPaletteGen();
    else if (id === 'list-sorter') initListSorter();
    else if (id === 'mortgage-calculator') initMortgage();
    else if (id === 'flexbox-playground') initFlexbox();
    else if (id === 'ascii-banner') initAsciiBanner();
    else if (id === 'compound-interest-calculator') initCompoundInterest();
    else if (id === 'leap-year-checker') initLeapYear();
    else if (id === 'palindrome-checker') initPalindrome();
    else if (id === 'rot13-cipher') initRot13();
    else if (id === 'px-to-rem') initPxToRem();
  });

  // 1. BMR Calorie Calculator
  function initBmr() {
    document.getElementById('bmrBtn').addEventListener('click', function () {
      const w = parseFloat(document.getElementById('bmrW').value);
      const h = parseFloat(document.getElementById('bmrH').value);
      const age = parseFloat(document.getElementById('bmrAge').value);
      const sex = document.getElementById('bmrSex').value;
      if (isNaN(w) || isNaN(h) || isNaN(age) || w <= 0 || h <= 0 || age <= 0) {
        window.ToolBox.showAlert('toolAlert', 'Enter valid weight, height, and age.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const bmr = 10 * w + 6.25 * h - 5 * age + (sex === 'male' ? 5 : -161);
      document.getElementById('bmrVal').textContent = Math.round(bmr) + ' kcal/day';
      document.getElementById('bmrMaint').textContent = Math.round(bmr * 1.55) + ' kcal/day';
    });
  }

  // 2. JSON to XML
  function initJsonToXml() {
    function toXml(obj, tag) {
      if (Array.isArray(obj)) {
        return obj.map(function (item) { return toXml(item, 'item'); }).join('');
      }
      if (typeof obj === 'object' && obj !== null) {
        let inner = '';
        Object.keys(obj).forEach(function (k) { inner += toXml(obj[k], k); });
        return '<' + tag + '>' + inner + '</' + tag + '>';
      }
      return '<' + tag + '>' + String(obj) + '</' + tag + '>';
    }
    document.getElementById('jxBtn').addEventListener('click', function () {
      try {
        const parsed = JSON.parse(document.getElementById('jxInput').value);
        document.getElementById('jxOutput').value = '<?xml version="1.0" encoding="UTF-8"?>\n' + toXml(parsed, 'root');
        window.ToolBox.showAlert('toolAlert', 'Converted to XML.', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Invalid JSON: ' + e.message, 'error');
      }
    });
  }

  // 3. XML Formatter
  function initXmlFormat() {
    document.getElementById('xfBtn').addEventListener('click', function () {
      const xml = document.getElementById('xfInput').value.trim().replace(/>\s+</g, '><');
      let pad = 0;
      const lines = xml.replace(/(>)(<)(\/*)/g, '$1\n$2$3').split('\n').map(function (node) {
        let indent = 0;
        if (node.match(/.+<\/\w[^>]*>$/)) indent = 0;
        else if (node.match(/^<\/\w/)) { if (pad > 0) pad -= 1; }
        else if (node.match(/^<\w[^>]*[^\/]>.*$/)) indent = 1;
        const out = '  '.repeat(pad) + node;
        pad += indent;
        return out;
      });
      document.getElementById('xfOutput').value = lines.join('\n');
    });
  }

  // 4. Typing Speed Test
  function initTypingTest() {
    const promptEl = document.getElementById('tsPrompt');
    const inEl = document.getElementById('tsInput');
    const wpmEl = document.getElementById('tsWpm');
    let startTime = 0;
    inEl.addEventListener('input', function () {
      if (!startTime) startTime = Date.now();
      const mins = (Date.now() - startTime) / 60000;
      const words = inEl.value.trim().split(/\s+/).filter(Boolean).length;
      if (mins > 0) wpmEl.textContent = Math.round(words / mins) + ' WPM';
    });
    document.getElementById('tsReset').addEventListener('click', function () {
      startTime = 0;
      inEl.value = '';
      wpmEl.textContent = '0 WPM';
    });
  }

  // 5. Screen Info
  function initScreenInfo() {
    document.getElementById('siScreen').textContent = screen.width + ' x ' + screen.height;
    document.getElementById('siViewport').textContent = window.innerWidth + ' x ' + window.innerHeight;
    document.getElementById('siDpr').textContent = window.devicePixelRatio || 1;
  }

  // 6. Random Color Palette Generator
  function initPaletteGen() {
    const box = document.getElementById('pgBox');
    function gen() {
      box.textContent = '';
      for (let i = 0; i < 5; i++) {
        const hex = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
        const card = document.createElement('div');
        card.className = 'stat-box';
        const sw = document.createElement('div');
        sw.style.height = '60px';
        sw.style.background = hex;
        sw.style.borderRadius = '4px';
        sw.style.marginBottom = '8px';
        const lbl = document.createElement('div');
        lbl.textContent = hex.toUpperCase();
        lbl.className = 'mono';
        card.appendChild(sw);
        card.appendChild(lbl);
        box.appendChild(card);
      }
    }
    document.getElementById('pgBtn').addEventListener('click', gen);
    gen();
  }

  // 7. List Sorter
  function initListSorter() {
    const inEl = document.getElementById('lsInput');
    function getLines() { return inEl.value.split(/\r?\n/).filter(function (l) { return l.trim() !== ''; }); }
    document.getElementById('lsAsc').addEventListener('click', function () { inEl.value = getLines().sort().join('\n'); });
    document.getElementById('lsDesc').addEventListener('click', function () { inEl.value = getLines().sort().reverse().join('\n'); });
    document.getElementById('lsShuffle').addEventListener('click', function () {
      const arr = getLines();
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
      }
      inEl.value = arr.join('\n');
    });
  }

  // 8. Mortgage Calculator
  function initMortgage() {
    document.getElementById('mgBtn').addEventListener('click', function () {
      const price = parseFloat(document.getElementById('mgPrice').value);
      const down = parseFloat(document.getElementById('mgDown').value) || 0;
      const rate = parseFloat(document.getElementById('mgRate').value);
      const yrs = parseFloat(document.getElementById('mgYears').value);
      const P = price - down;
      if (isNaN(P) || P <= 0 || isNaN(rate) || isNaN(yrs) || yrs <= 0) {
        window.ToolBox.showAlert('toolAlert', 'Enter valid home price, down payment, rate, and years.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const r = rate / 12 / 100;
      const n = yrs * 12;
      const monthly = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      document.getElementById('mgMonthly').textContent = monthly.toFixed(2);
      document.getElementById('mgLoan').textContent = P.toFixed(2);
    });
  }

  // 9. Flexbox Playground
  function initFlexbox() {
    const stage = document.getElementById('fbStage');
    const dir = document.getElementById('fbDir');
    const just = document.getElementById('fbJustify');
    const align = document.getElementById('fbAlign');
    const out = document.getElementById('fbOut');
    function update() {
      stage.style.flexDirection = dir.value;
      stage.style.justifyContent = just.value;
      stage.style.alignItems = align.value;
      out.value = 'display: flex;\nflex-direction: ' + dir.value + ';\njustify-content: ' + just.value + ';\nalign-items: ' + align.value + ';';
    }
    [dir, just, align].forEach(function (el) { el.addEventListener('change', update); });
    update();
  }

  // 10. Text to ASCII Banner
  function initAsciiBanner() {
    document.getElementById('abBtn').addEventListener('click', function () {
      const t = document.getElementById('abInput').value.trim() || 'TOOLBOX';
      const border = '+' + '-'.repeat(t.length + 4) + '+';
      document.getElementById('abOut').value = border + '\n|  ' + t.toUpperCase() + '  |\n' + border;
    });
    document.getElementById('abBtn').click();
  }
})();

  // 11. Compound Interest Calculator
  function initCompoundInterest() {
    document.getElementById('ciBtn').addEventListener('click', function () {
      const p = parseFloat(document.getElementById('ciP').value);
      const r = parseFloat(document.getElementById('ciR').value) / 100;
      const t = parseFloat(document.getElementById('ciT').value);
      const n = parseFloat(document.getElementById('ciN').value) || 1;
      if (isNaN(p) || isNaN(r) || isNaN(t) || p < 0 || t < 0) {
        window.ToolBox.showAlert('toolAlert', 'Enter valid positive values.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const total = p * Math.pow(1 + r / n, n * t);
      document.getElementById('ciTotal').textContent = total.toFixed(2);
      document.getElementById('ciInterest').textContent = (total - p).toFixed(2);
    });
  }

  // 12. Leap Year Checker
  function initLeapYear() {
    document.getElementById('lyBtn').addEventListener('click', function () {
      const y = parseInt(document.getElementById('lyInput').value, 10);
      if (isNaN(y)) { window.ToolBox.showAlert('toolAlert', 'Enter a valid year.', 'error'); return; }
      window.ToolBox.clearAlert('toolAlert');
      const isLeap = (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
      document.getElementById('lyOut').textContent = y + (isLeap ? ' is a Leap Year.' : ' is NOT a Leap Year.');
    });
  }

  // 13. Palindrome Checker
  function initPalindrome() {
    document.getElementById('plBtn').addEventListener('click', function () {
      const clean = document.getElementById('plInput').value.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (!clean) { window.ToolBox.showAlert('toolAlert', 'Enter text to check.', 'error'); return; }
      window.ToolBox.clearAlert('toolAlert');
      const rev = clean.split('').reverse().join('');
      document.getElementById('plOut').textContent = clean === rev ? 'Yes, it is a Palindrome!' : 'No, not a Palindrome.';
    });
  }

  // 14. ROT13 Cipher
  function initRot13() {
    document.getElementById('r13Btn').addEventListener('click', function () {
      const txt = document.getElementById('r13Input').value;
      document.getElementById('r13Output').value = txt.replace(/[a-zA-Z]/g, function (c) {
        const base = c <= 'Z' ? 65 : 97;
        return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
      });
    });
  }

  // 15. Px to Rem Converter
  function initPxToRem() {
    const px = document.getElementById('prPx');
    const base = document.getElementById('prBase');
    const out = document.getElementById('prOut');
    function update() {
      const p = parseFloat(px.value);
      const b = parseFloat(base.value) || 16;
      out.textContent = isNaN(p) ? '—' : (p / b).toFixed(4).replace(/\.?0+$/, '') + ' rem';
    }
    px.addEventListener('input', update);
    base.addEventListener('input', update);
    update();
  }
})();
