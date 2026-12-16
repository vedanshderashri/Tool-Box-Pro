/* ==========================================================================
   ToolBoxPro - Tools Catalog & Live Search
   ========================================================================== */
(function () {
  'use strict';

  const TOOLS = [
    // A. Text Tools
    { name: 'Word Counter', slug: 'word-counter.html', category: 'Text Tools', icon: 'TXT', desc: 'Count words, characters, sentences, and paragraphs.' },
    { name: 'Case Converter', slug: 'case-converter.html', category: 'Text Tools', icon: 'Aa', desc: 'Convert text to uppercase, lowercase, title, or sentence case.' },
    { name: 'Remove Duplicate Lines', slug: 'remove-duplicate-lines.html', category: 'Text Tools', icon: 'UNQ', desc: 'Remove repeated lines while preserving original order.' },
    { name: 'Text Reverser', slug: 'text-reverser.html', category: 'Text Tools', icon: 'REV', desc: 'Reverse entire text, words, or individual characters.' },
    { name: 'Lorem Ipsum Generator', slug: 'lorem-ipsum-generator.html', category: 'Text Tools', icon: 'DOC', desc: 'Generate custom paragraphs, sentences, or words of placeholder text.' },

    // B. Calculator Tools
    { name: 'Age Calculator', slug: 'age-calculator.html', category: 'Calculators', icon: 'AGE', desc: 'Calculate exact age in years, months, and days.' },
    { name: 'Percentage Calculator', slug: 'percentage-calculator.html', category: 'Calculators', icon: '%', desc: 'Calculate percentages, increases, decreases, and differences.' },
    { name: 'GST Calculator', slug: 'gst-calculator.html', category: 'Calculators', icon: 'GST', desc: 'Calculate Indian GST (5%, 12%, 18%, 28%) with CGST/SGST or IGST.' },
    { name: 'EMI Calculator', slug: 'emi-calculator.html', category: 'Calculators', icon: 'EMI', desc: 'Calculate monthly loan EMI, total interest, and amortization.' },
    { name: 'Discount Calculator', slug: 'discount-calculator.html', category: 'Calculators', icon: 'OFF', desc: 'Find final price and money saved after discount.' },
    { name: 'BMI Calculator', slug: 'bmi-calculator.html', category: 'Calculators', icon: 'BMI', desc: 'Calculate Body Mass Index and view standard BMI categories.' },
    { name: 'Date Difference Calculator', slug: 'date-difference-calculator.html', category: 'Calculators', icon: 'DAY', desc: 'Find days, weeks, and months between two dates.' },
    { name: 'Unit Converter', slug: 'unit-converter.html', category: 'Calculators', icon: 'UNI', desc: 'Convert length, weight, temperature, area, and volume.' },

    // C. Developer Tools
    { name: 'JSON Formatter', slug: 'json-formatter.html', category: 'Developer Tools', icon: '{}', desc: 'Format, minify, and validate JSON with readable errors.' },
    { name: 'Base64 Encoder/Decoder', slug: 'base64-encoder-decoder.html', category: 'Developer Tools', icon: 'B64', desc: 'Encode and decode Base64 strings with full Unicode support.' },
    { name: 'URL Encoder/Decoder', slug: 'url-encoder-decoder.html', category: 'Developer Tools', icon: 'URL', desc: 'Safely encode and decode URLs and query parameters.' },
    { name: 'UUID Generator', slug: 'uuid-generator.html', category: 'Developer Tools', icon: 'ID', desc: 'Generate valid UUID v4 identifiers individually or in bulk.' },
    { name: 'HTML Entity Encoder/Decoder', slug: 'html-entity-encoder-decoder.html', category: 'Developer Tools', icon: '<>', desc: 'Convert special HTML characters to entities and back.' },
    { name: 'Password Generator', slug: 'password-generator.html', category: 'Developer Tools', icon: 'KEY', desc: 'Create strong, cryptographically secure random passwords.' },
    { name: 'Color Converter', slug: 'color-converter.html', category: 'Developer Tools', icon: 'RGB', desc: 'Convert between HEX, RGB, and HSL with live preview.' },
    { name: 'Regex Tester', slug: 'regex-tester.html', category: 'Developer Tools', icon: '.*', desc: 'Test regular expressions with live match highlighting.' },

    // D. Image Tools
    { name: 'Image Resizer', slug: 'image-resizer.html', category: 'Image Tools', icon: 'DIM', desc: 'Resize images to custom dimensions while preserving aspect ratio.' },
    { name: 'Image Compressor', slug: 'image-compressor.html', category: 'Image Tools', icon: 'ZIP', desc: 'Compress JPEG, PNG, and WebP images locally in your browser.' },
    { name: 'Image to Base64', slug: 'image-to-base64.html', category: 'Image Tools', icon: 'IMG', desc: 'Convert image files into Base64 Data URLs.' },
    { name: 'Favicon Generator', slug: 'favicon-generator.html', category: 'Image Tools', icon: 'ICO', desc: 'Generate 16x16, 32x32, 48x48, and 180x180 PNG favicons.' },

    // E. Productivity Tools
    { name: 'QR Code Generator', slug: 'qr-code-generator.html', category: 'Productivity', icon: 'QR', desc: 'Create custom-colored QR codes from text or URLs.' },
    { name: 'Stopwatch', slug: 'stopwatch.html', category: 'Productivity', icon: 'SW', desc: 'Precision stopwatch with millisecond display.' },
    { name: 'Countdown Timer', slug: 'countdown-timer.html', category: 'Productivity', icon: 'TMR', desc: 'Set custom hours, minutes, and seconds with optional alert sound.' },
    { name: 'Word Frequency Counter', slug: 'word-frequency-counter.html', category: 'Productivity', icon: 'FRQ', desc: 'Analyze text and sort words by frequency.' },
    { name: 'Random Number Generator', slug: 'random-number-generator.html', category: 'Productivity', icon: 'RND', desc: 'Generate random numbers with optional duplicate prevention.' }
  ];

  window.TOOLBOX_CATALOG = TOOLS;

  document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('toolSearchInput');
    const dropdown = document.getElementById('searchResultsDropdown');
    const isSubpage = window.location.pathname.indexOf('/tools/') !== -1;
    const prefix = isSubpage ? '' : 'tools/';

    if (searchInput && dropdown) {
      searchInput.addEventListener('input', function () {
        const q = searchInput.value.trim().toLowerCase();
        dropdown.textContent = '';

        if (!q) {
          dropdown.classList.remove('active');
          return;
        }

        const matches = TOOLS.filter(function (t) {
          return (
            t.name.toLowerCase().includes(q) ||
            t.category.toLowerCase().includes(q) ||
            t.desc.toLowerCase().includes(q)
          );
        }).slice(0, 8);

        if (matches.length === 0) {
          const empty = document.createElement('div');
          empty.className = 'search-result-item';
          empty.textContent = 'No matching tools found.';
          dropdown.appendChild(empty);
        } else {
          matches.forEach(function (t) {
            const a = document.createElement('a');
            a.className = 'search-result-item';
            a.href = prefix + t.slug;

            const left = document.createElement('span');
            left.textContent = t.icon + ' ' + t.name;

            const right = document.createElement('span');
            right.className = 'search-result-cat';
            right.textContent = t.category;

            a.appendChild(left);
            a.appendChild(right);
            dropdown.appendChild(a);
          });
        }
        dropdown.classList.add('active');
      });

      document.addEventListener('click', function (e) {
        if (!searchInput.contains(e.target) && !dropdown.contains(e.target)) {
          dropdown.classList.remove('active');
        }
      });
    }
  });
})();
