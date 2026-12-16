/* ==========================================================================
   I love tools - Extra Batch Tools (11 Tools)
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const id = document.body.getAttribute('data-tool');
    if (id === 'morse-code-translator') initMorse();
    else if (id === 'nato-phonetic') initNato();
    else if (id === 'text-to-speech') initTts();
    else if (id === 'roman-numeral-converter') initRoman();
    else if (id === 'matrix-determinant') initMatrix();
    else if (id === 'number-base-converter') initBaseConv();
    else if (id === 'user-agent-parser') initUserAgent();
    else if (id === 'json-to-yaml') initJsonToYaml();
    else if (id === 'http-status-lookup') initHttpStatus();
    else if (id === 'svg-to-png') initSvgToPng();
    else if (id === 'tone-generator') initToneGen();
  });

  // 1. Morse Code Translator
  function initMorse() {
    const map = { A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..',0:'-----',1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.',' ':'/' };
    const rev = Object.fromEntries(Object.entries(map).map(function (e) { return [e[1], e[0]]; }));
    const inEl = document.getElementById('mcInput');
    const outEl = document.getElementById('mcOutput');
    document.getElementById('mcEncode').addEventListener('click', function () {
      outEl.value = inEl.value.toUpperCase().split('').map(function (c) { return map[c] || ''; }).filter(Boolean).join(' ');
    });
    document.getElementById('mcDecode').addEventListener('click', function () {
      outEl.value = inEl.value.trim().split(/\s+/).map(function (c) { return rev[c] || ''; }).join('');
    });
  }

  // 2. NATO Phonetic
  function initNato() {
    const nato = { A:'Alfa',B:'Bravo',C:'Charlie',D:'Delta',E:'Echo',F:'Foxtrot',G:'Golf',H:'Hotel',I:'India',J:'Juliett',K:'Kilo',L:'Lima',M:'Mike',N:'November',O:'Oscar',P:'Papa',Q:'Quebec',R:'Romeo',S:'Sierra',T:'Tango',U:'Uniform',V:'Victor',W:'Whiskey',X:'X-ray',Y:'Yankee',Z:'Zulu' };
    document.getElementById('npBtn').addEventListener('click', function () {
      const txt = document.getElementById('npInput').value.toUpperCase();
      document.getElementById('npOutput').value = txt.split('').map(function (c) { return nato[c] || c; }).join(' ');
    });
  }

  // 3. Text to Speech
  function initTts() {
    document.getElementById('ttsSpeak').addEventListener('click', function () {
      const text = document.getElementById('ttsInput').value.trim();
      if (!text) { window.ToolBox.showAlert('toolAlert', 'Enter text to speak.', 'error'); return; }
      if (!('speechSynthesis' in window)) { window.ToolBox.showAlert('toolAlert', 'Speech Synthesis not supported in this browser.', 'error'); return; }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = parseFloat(document.getElementById('ttsRate').value) || 1;
      window.speechSynthesis.speak(u);
    });
    document.getElementById('ttsStop').addEventListener('click', function () {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    });
  }

  // 4. Roman Numeral Converter
  function initRoman() {
    const pairs = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
    document.getElementById('rmBtn').addEventListener('click', function () {
      let n = parseInt(document.getElementById('rmInput').value, 10);
      if (isNaN(n) || n < 1 || n > 3999) {
        window.ToolBox.showAlert('toolAlert', 'Enter an integer between 1 and 3999.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      let res = '';
      pairs.forEach(function (p) { while (n >= p[0]) { res += p[1]; n -= p[0]; } });
      document.getElementById('rmOutput').textContent = res;
    });
  }

  // 5. Matrix Determinant (2x2)
  function initMatrix() {
    document.getElementById('mxBtn').addEventListener('click', function () {
      const a = parseFloat(document.getElementById('mxA').value) || 0;
      const b = parseFloat(document.getElementById('mxB').value) || 0;
      const c = parseFloat(document.getElementById('mxC').value) || 0;
      const d = parseFloat(document.getElementById('mxD').value) || 0;
      document.getElementById('mxDet').textContent = (a * d - b * c).toFixed(4);
    });
  }

  // 6. Number Base Converter
  function initBaseConv() {
    document.getElementById('nbBtn').addEventListener('click', function () {
      const val = document.getElementById('nbInput').value.trim();
      const base = parseInt(document.getElementById('nbFrom').value, 10);
      const num = parseInt(val, base);
      if (isNaN(num)) {
        window.ToolBox.showAlert('toolAlert', 'Invalid number for selected base.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      document.getElementById('nbBin').textContent = num.toString(2);
      document.getElementById('nbOct').textContent = num.toString(8);
      document.getElementById('nbDec').textContent = num.toString(10);
      document.getElementById('nbHex').textContent = num.toString(16).toUpperCase();
    });
  }

  // 7. User-Agent Parser
  function initUserAgent() {
    document.getElementById('uaString').textContent = navigator.userAgent;
    document.getElementById('uaLang').textContent = navigator.language;
    document.getElementById('uaScreen').textContent = window.innerWidth + ' x ' + window.innerHeight;
  }

  // 8. JSON to YAML
  function initJsonToYaml() {
    function toYaml(obj, indent) {
      let out = '';
      const pad = '  '.repeat(indent);
      if (Array.isArray(obj)) {
        obj.forEach(function (item) {
          if (typeof item === 'object' && item !== null) out += pad + '-\n' + toYaml(item, indent + 1);
          else out += pad + '- ' + item + '\n';
        });
      } else if (typeof obj === 'object' && obj !== null) {
        Object.keys(obj).forEach(function (k) {
          const v = obj[k];
          if (typeof v === 'object' && v !== null) out += pad + k + ':\n' + toYaml(v, indent + 1);
          else out += pad + k + ': ' + v + '\n';
        });
      }
      return out;
    }
    document.getElementById('jyBtn').addEventListener('click', function () {
      try {
        const parsed = JSON.parse(document.getElementById('jyInput').value);
        document.getElementById('jyOutput').value = toYaml(parsed, 0);
        window.ToolBox.showAlert('toolAlert', 'Converted to YAML.', 'success');
      } catch (e) {
        window.ToolBox.showAlert('toolAlert', 'Invalid JSON: ' + e.message, 'error');
      }
    });
  }

  // 9. HTTP Status Code Lookup
  function initHttpStatus() {
    const codes = {
      200: 'OK – Request succeeded.',
      201: 'Created – Resource created.',
      204: 'No Content – Success with no body.',
      301: 'Moved Permanently – URL redirected permanently.',
      302: 'Found – Temporary redirect.',
      400: 'Bad Request – Invalid syntax.',
      401: 'Unauthorized – Authentication required.',
      403: 'Forbidden – Access denied.',
      404: 'Not Found – Resource does not exist.',
      429: 'Too Many Requests – Rate limit exceeded.',
      500: 'Internal Server Error – Server encountered an error.',
      502: 'Bad Gateway – Invalid upstream response.',
      503: 'Service Unavailable – Server overloaded or down.'
    };
    document.getElementById('hsBtn').addEventListener('click', function () {
      const code = document.getElementById('hsInput').value.trim();
      document.getElementById('hsOut').textContent = codes[code] || 'Unknown or uncommon status code.';
    });
  }

  // 10. SVG to PNG
  function initSvgToPng() {
    document.getElementById('spngBtn').addEventListener('click', function () {
      const svgText = document.getElementById('spngInput').value.trim();
      if (!svgText.startsWith('<svg')) {
        window.ToolBox.showAlert('toolAlert', 'Paste valid <svg>...</svg> markup.', 'error');
        return;
      }
      const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = function () {
        const canvas = document.getElementById('spngCanvas');
        canvas.width = img.width || 300;
        canvas.height = img.height || 300;
        canvas.getContext('2d').drawImage(img, 0, 0);
        const dl = document.getElementById('spngDl');
        dl.href = canvas.toDataURL('image/png');
        dl.style.display = 'inline-flex';
        URL.revokeObjectURL(url);
        window.ToolBox.showAlert('toolAlert', 'Converted SVG to PNG.', 'success');
      };
      img.src = url;
    });
  }

  // 11. Audio Tone Generator
  function initToneGen() {
    let ctx = null, osc = null;
    document.getElementById('tgPlay').addEventListener('click', function () {
      const freq = parseFloat(document.getElementById('tgFreq').value) || 440;
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (osc) osc.stop();
      osc = ctx.createOscillator();
      osc.type = document.getElementById('tgWave').value;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.connect(ctx.destination);
      osc.start();
    });
    document.getElementById('tgStop').addEventListener('click', function () {
      if (osc) { osc.stop(); osc = null; }
    });
  }
})();
