/* ==========================================================================
   I love tools - Text Tools (5 Tools)
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const toolId = document.body.getAttribute('data-tool');
    if (toolId === 'word-counter') initWordCounter();
    else if (toolId === 'case-converter') initCaseConverter();
    else if (toolId === 'remove-duplicate-lines') initRemoveDuplicates();
    else if (toolId === 'text-reverser') initTextReverser();
    else if (toolId === 'lorem-ipsum-generator') initLoremIpsum();
  });

  // 1. Word Counter
  function initWordCounter() {
    const input = document.getElementById('wcInput');
    const wordsEl = document.getElementById('wcWords');
    const charsEl = document.getElementById('wcChars');
    const charsNoSpaceEl = document.getElementById('wcCharsNoSpace');
    const sentencesEl = document.getElementById('wcSentences');
    const paragraphsEl = document.getElementById('wcParagraphs');
    const clearBtn = document.getElementById('wcClear');
    const copyBtn = document.getElementById('wcCopy');

    function update() {
      const text = input.value;
      const trimmed = text.trim();
      const words = trimmed ? trimmed.split(/\s+/).length : 0;
      const chars = text.length;
      const charsNoSpace = text.replace(/\s+/g, '').length;
      const sentences = trimmed ? trimmed.split(/[.!?]+(?:\s|$)/).filter(Boolean).length : 0;
      const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter(function (p) { return p.trim().length > 0; }).length : 0;

      wordsEl.textContent = words;
      charsEl.textContent = chars;
      charsNoSpaceEl.textContent = charsNoSpace;
      sentencesEl.textContent = sentences;
      paragraphsEl.textContent = paragraphs;
    }

    input.addEventListener('input', update);
    clearBtn.addEventListener('click', function () {
      input.value = '';
      update();
      window.ToolBox.clearAlert('toolAlert');
    });
    copyBtn.addEventListener('click', function () {
      window.ToolBox.copyText(input.value, 'toolAlert');
    });
    update();
  }

  // 2. Case Converter
  function initCaseConverter() {
    const input = document.getElementById('ccInput');
    document.getElementById('ccUpper').addEventListener('click', function () {
      input.value = input.value.toUpperCase();
    });
    document.getElementById('ccLower').addEventListener('click', function () {
      input.value = input.value.toLowerCase();
    });
    document.getElementById('ccTitle').addEventListener('click', function () {
      input.value = input.value.toLowerCase().replace(/\b\w/g, function (c) { return c.toUpperCase(); });
    });
    document.getElementById('ccSentence').addEventListener('click', function () {
      input.value = input.value.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, function (c) { return c.toUpperCase(); });
    });
    document.getElementById('ccCopy').addEventListener('click', function () {
      window.ToolBox.copyText(input.value, 'toolAlert');
    });
    document.getElementById('ccClear').addEventListener('click', function () {
      input.value = '';
      window.ToolBox.clearAlert('toolAlert');
    });
  }

  // 3. Remove Duplicate Lines
  function initRemoveDuplicates() {
    const input = document.getElementById('rdInput');
    const output = document.getElementById('rdOutput');
    const caseSensitive = document.getElementById('rdCaseSensitive');
    const trimLines = document.getElementById('rdTrim');

    document.getElementById('rdRun').addEventListener('click', function () {
      const lines = input.value.split(/\r?\n/);
      const seen = new Set();
      const result = [];
      let removed = 0;

      lines.forEach(function (line) {
        const processed = trimLines.checked ? line.trim() : line;
        const key = caseSensitive.checked ? processed : processed.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          result.push(processed);
        } else {
          removed++;
        }
      });

      output.value = result.join('\n');
      window.ToolBox.showAlert('toolAlert', 'Done! Removed ' + removed + ' duplicate line(s).', 'success');
    });

    document.getElementById('rdCopy').addEventListener('click', function () {
      window.ToolBox.copyText(output.value, 'toolAlert');
    });
  }

  // 4. Text Reverser
  function initTextReverser() {
    const input = document.getElementById('trInput');
    const output = document.getElementById('trOutput');

    document.getElementById('trRevText').addEventListener('click', function () {
      output.value = Array.from(input.value).reverse().join('');
    });
    document.getElementById('trRevWords').addEventListener('click', function () {
      output.value = input.value.trim().split(/\s+/).reverse().join(' ');
    });
    document.getElementById('trRevCharsPerWord').addEventListener('click', function () {
      output.value = input.value.split(/(\s+)/).map(function (part) {
        return /\s+/.test(part) ? part : Array.from(part).reverse().join('');
      }).join('');
    });
    document.getElementById('trCopy').addEventListener('click', function () {
      window.ToolBox.copyText(output.value, 'toolAlert');
    });
  }

  // 5. Lorem Ipsum Generator
  function initLoremIpsum() {
    const wordsBank = [
      'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
      'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
      'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
      'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo',
      'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate',
      'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint',
      'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia',
      'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum'
    ];

    function genSentence(minW, maxW) {
      const len = Math.floor(Math.random() * (maxW - minW + 1)) + minW;
      const arr = [];
      for (let i = 0; i < len; i++) {
        arr.push(wordsBank[Math.floor(Math.random() * wordsBank.length)]);
      }
      arr[0] = arr[0].charAt(0).toUpperCase() + arr[0].slice(1);
      return arr.join(' ') + '.';
    }

    document.getElementById('liGenerate').addEventListener('click', function () {
      const type = document.getElementById('liType').value;
      const qty = parseInt(document.getElementById('liQty').value, 10);
      const output = document.getElementById('liOutput');

      if (isNaN(qty) || qty < 1 || qty > 100) {
        window.ToolBox.showAlert('toolAlert', 'Please enter a quantity between 1 and 100.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');

      if (type === 'words') {
        const res = [];
        for (let i = 0; i < qty; i++) res.push(wordsBank[i % wordsBank.length]);
        output.value = res.join(' ');
      } else if (type === 'sentences') {
        const res = [];
        for (let i = 0; i < qty; i++) res.push(genSentence(8, 15));
        output.value = res.join(' ');
      } else {
        const paras = [];
        for (let i = 0; i < qty; i++) {
          const s = [];
          for (let j = 0; j < 4; j++) s.push(genSentence(9, 16));
          paras.push(s.join(' '));
        }
        output.value = paras.join('\n\n');
      }
    });

    document.getElementById('liCopy').addEventListener('click', function () {
      window.ToolBox.copyText(document.getElementById('liOutput').value, 'toolAlert');
    });
  }
})();
