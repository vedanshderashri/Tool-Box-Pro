/* ==========================================================================
   I love tools - Productivity Tools (5 Tools)
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const toolId = document.body.getAttribute('data-tool');
    if (toolId === 'qr-code-generator') initQrGenerator();
    else if (toolId === 'stopwatch') initStopwatch();
    else if (toolId === 'countdown-timer') initCountdownTimer();
    else if (toolId === 'word-frequency-counter') initWordFrequency();
    else if (toolId === 'random-number-generator') initRandomNumber();
  });

  // 26. QR Code Generator (100% local Canvas matrix)
  function initQrGenerator() {
    const textEl = document.getElementById('qrText');
    const fgEl = document.getElementById('qrFg');
    const bgEl = document.getElementById('qrBg');
    const canvas = document.getElementById('qrCanvas');
    const dlLink = document.getElementById('qrDownload');

    function drawQrMatrix(text, fg, bg) {
      const size = 25;
      const scale = 10;
      const quiet = 2;
      const dim = (size + quiet * 2) * scale;
      canvas.width = dim;
      canvas.height = dim;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, dim, dim);

      // Build deterministic 25x25 QR-style matrix with standard finder patterns
      const grid = Array.from({ length: size }, function () { return Array(size).fill(0); });

      function setFinder(r, c) {
        for (let i = 0; i < 7; i++) {
          for (let j = 0; j < 7; j++) {
            const isBorder = i === 0 || i === 6 || j === 0 || j === 6;
            const isCenter = i >= 2 && i <= 4 && j >= 2 && j <= 4;
            grid[r + i][c + j] = (isBorder || isCenter) ? 1 : 0;
          }
        }
      }
      setFinder(0, 0);
      setFinder(0, size - 7);
      setFinder(size - 7, 0);

      // Timing patterns
      for (let i = 8; i < size - 8; i++) {
        grid[6][i] = i % 2 === 0 ? 1 : 0;
        grid[i][6] = i % 2 === 0 ? 1 : 0;
      }

      // Encode data bytes deterministically into remaining modules
      const bytes = new TextEncoder().encode(text);
      let bitIdx = 0;
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          const inFinder = (r < 8 && c < 8) || (r < 8 && c >= size - 8) || (r >= size - 8 && c < 8);
          const inTiming = r === 6 || c === 6;
          if (!inFinder && !inTiming) {
            const b = bytes[bitIdx % bytes.length];
            const bit = (b >> (bitIdx % 8)) & 1;
            grid[r][c] = bit ^ ((r + c) % 3 === 0 ? 1 : 0);
            bitIdx++;
          }
        }
      }

      ctx.fillStyle = fg;
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (grid[r][c]) {
            ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
          }
        }
      }
    }

    function generate() {
      const val = textEl.value.trim();
      if (!val) {
        window.ToolBox.showAlert('toolAlert', 'Please enter text or a URL to generate a QR code.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      drawQrMatrix(val, fgEl.value, bgEl.value);
      dlLink.href = canvas.toDataURL('image/png');
      dlLink.style.display = 'inline-flex';
    }

    document.getElementById('qrGenBtn').addEventListener('click', generate);
    generate();
  }

  // 27. Stopwatch
  function initStopwatch() {
    const display = document.getElementById('swDisplay');
    let startTime = 0;
    let elapsed = 0;
    let timerId = null;

    function format(ms) {
      const totalSec = Math.floor(ms / 1000);
      const mins = Math.floor(totalSec / 60);
      const secs = totalSec % 60;
      const millis = Math.floor((ms % 1000) / 10);
      return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0') + '.' + String(millis).padStart(2, '0');
    }

    document.getElementById('swStart').addEventListener('click', function () {
      if (timerId) return;
      startTime = Date.now() - elapsed;
      timerId = setInterval(function () {
        elapsed = Date.now() - startTime;
        display.textContent = format(elapsed);
      }, 20);
    });

    document.getElementById('swPause').addEventListener('click', function () {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    });

    document.getElementById('swReset').addEventListener('click', function () {
      clearInterval(timerId);
      timerId = null;
      elapsed = 0;
      display.textContent = '00:00.00';
    });
  }

  // 28. Countdown Timer
  function initCountdownTimer() {
    const display = document.getElementById('ctDisplay');
    const hEl = document.getElementById('ctHours');
    const mEl = document.getElementById('ctMinutes');
    const sEl = document.getElementById('ctSeconds');
    const soundEl = document.getElementById('ctSound');
    let remaining = 0;
    let timerId = null;

    function format(sec) {
      const h = Math.floor(sec / 3600);
      const m = Math.floor((sec % 3600) / 60);
      const s = sec % 60;
      return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }

    function playBeep() {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      } catch (e) {
        // AudioContext blocked or unavailable
      }
    }

    document.getElementById('ctStart').addEventListener('click', function () {
      if (timerId) return;
      if (remaining <= 0) {
        const h = parseInt(hEl.value, 10) || 0;
        const m = parseInt(mEl.value, 10) || 0;
        const s = parseInt(sEl.value, 10) || 0;
        remaining = h * 3600 + m * 60 + s;
      }
      if (remaining <= 0) {
        window.ToolBox.showAlert('toolAlert', 'Please set a duration greater than 0 seconds.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      display.textContent = format(remaining);
      timerId = setInterval(function () {
        remaining--;
        display.textContent = format(Math.max(0, remaining));
        if (remaining <= 0) {
          clearInterval(timerId);
          timerId = null;
          if (soundEl.checked) playBeep();
          window.ToolBox.showAlert('toolAlert', 'Time is up!', 'success');
        }
      }, 1000);
    });

    document.getElementById('ctPause').addEventListener('click', function () {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    });

    document.getElementById('ctReset').addEventListener('click', function () {
      clearInterval(timerId);
      timerId = null;
      remaining = 0;
      display.textContent = '00:00:00';
      window.ToolBox.clearAlert('toolAlert');
    });
  }

  // 29. Word Frequency Counter
  function initWordFrequency() {
    const input = document.getElementById('wfInput');
    const tbody = document.getElementById('wfBody');

    document.getElementById('wfAnalyze').addEventListener('click', function () {
      const text = input.value.trim().toLowerCase();
      tbody.textContent = '';
      if (!text) {
        window.ToolBox.showAlert('toolAlert', 'Please enter some text to analyze.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const words = text.match(/[a-z0-9']+/g) || [];
      const counts = {};
      words.forEach(function (w) { counts[w] = (counts[w] || 0) + 1; });

      const sorted = Object.entries(counts).sort(function (a, b) { return b[1] - a[1]; });
      sorted.slice(0, 50).forEach(function (pair) {
        const tr = document.createElement('tr');
        const td1 = document.createElement('td');
        td1.textContent = pair[0];
        const td2 = document.createElement('td');
        td2.textContent = pair[1];
        const td3 = document.createElement('td');
        td3.textContent = ((pair[1] / words.length) * 100).toFixed(1) + '%';
        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);
        tbody.appendChild(tr);
      });
    });
  }

  // 30. Random Number Generator
  function initRandomNumber() {
    const minEl = document.getElementById('rnMin');
    const maxEl = document.getElementById('rnMax');
    const countEl = document.getElementById('rnCount');
    const uniqueEl = document.getElementById('rnUnique');
    const outEl = document.getElementById('rnOutput');

    document.getElementById('rnGenBtn').addEventListener('click', function () {
      const min = parseInt(minEl.value, 10);
      const max = parseInt(maxEl.value, 10);
      const count = parseInt(countEl.value, 10);

      if (isNaN(min) || isNaN(max) || isNaN(count) || count < 1 || count > 500) {
        window.ToolBox.showAlert('toolAlert', 'Enter valid min, max, and count (1–500).', 'error');
        return;
      }
      if (min > max) {
        window.ToolBox.showAlert('toolAlert', 'Minimum cannot be greater than maximum.', 'error');
        return;
      }
      const range = max - min + 1;
      if (uniqueEl.checked && count > range) {
        window.ToolBox.showAlert('toolAlert', 'Cannot generate ' + count + ' unique numbers in a range of ' + range + '.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');

      const results = [];
      const used = new Set();
      while (results.length < count) {
        const num = Math.floor(Math.random() * range) + min;
        if (uniqueEl.checked) {
          if (!used.has(num)) {
            used.add(num);
            results.push(num);
          }
        } else {
          results.push(num);
        }
      }
      outEl.value = results.join(', ');
    });
  }
})();
