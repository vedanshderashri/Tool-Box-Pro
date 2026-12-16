/* ==========================================================================
   I love tools - Tools Catalog & Live Search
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
    { name: 'Random Number Generator', slug: 'random-number-generator.html', category: 'Productivity', icon: 'RND', desc: 'Generate random numbers with optional duplicate prevention.' },

    // F. PDF Tools
    { name: 'Merge PDF', slug: 'merge-pdf.html', category: 'PDF Tools', icon: 'PDF', desc: 'Combine multiple PDF files into one document locally.' },
    { name: 'Split PDF', slug: 'split-pdf.html', category: 'PDF Tools', icon: 'PDF', desc: 'Extract specific pages or page ranges from a PDF.' },
    { name: 'Compress PDF', slug: 'compress-pdf.html', category: 'PDF Tools', icon: 'PDF', desc: 'Optimize PDF object streams to reduce file size.' },
    { name: 'Rotate PDF', slug: 'rotate-pdf.html', category: 'PDF Tools', icon: 'PDF', desc: 'Rotate all PDF pages by 90, 180, or 270 degrees.' },
    { name: 'Images to PDF', slug: 'images-to-pdf.html', category: 'PDF Tools', icon: 'PDF', desc: 'Convert PNG and JPEG images into a single PDF.' },
    { name: 'PDF to Images', slug: 'pdf-to-images.html', category: 'PDF Tools', icon: 'PDF', desc: 'Render PDF pages into downloadable PNG or JPEG images.' },
    { name: 'Text Diff / Compare', slug: 'text-diff.html', category: 'Text Tools', icon: 'DIF', desc: 'Compare two blocks of text line by line.' },
    { name: 'Slug Generator', slug: 'slug-generator.html', category: 'Text Tools', icon: 'SLG', desc: 'Convert titles into clean, SEO-friendly URL slugs.' },
    { name: 'Markdown to HTML', slug: 'markdown-previewer.html', category: 'Text Tools', icon: 'MD', desc: 'Convert Markdown syntax into clean HTML code.' },
    { name: 'SIP Calculator', slug: 'sip-calculator.html', category: 'Calculators', icon: 'SIP', desc: 'Calculate monthly SIP investment returns.' },
    { name: 'Tip & Bill Splitter', slug: 'tip-calculator.html', category: 'Calculators', icon: 'TIP', desc: 'Calculate tip and split bills evenly.' },
    { name: 'CGPA Calculator', slug: 'cgpa-calculator.html', category: 'Calculators', icon: 'GPA', desc: 'Calculate CGPA and approximate percentage.' },
    { name: 'JWT Decoder', slug: 'jwt-decoder.html', category: 'Developer Tools', icon: 'JWT', desc: 'Decode JWT headers and payloads locally.' },
    { name: 'Hash Generator', slug: 'hash-generator.html', category: 'Developer Tools', icon: 'SHA', desc: 'Generate SHA-256, SHA-384, and SHA-512 hashes.' },
    { name: 'CSS / JS Minifier', slug: 'code-minifier.html', category: 'Developer Tools', icon: 'MIN', desc: 'Minify CSS or JS code snippets.' },
    { name: 'Unix Timestamp Converter', slug: 'timestamp-converter.html', category: 'Developer Tools', icon: 'TS', desc: 'Convert Epoch timestamps to readable dates.' },
    { name: 'Image Cropper', slug: 'image-cropper.html', category: 'Image Tools', icon: 'CRP', desc: 'Center-crop images to 1:1, 16:9, or 4:3.' },
    { name: 'Image Filter Tool', slug: 'image-filter.html', category: 'Image Tools', icon: 'FLT', desc: 'Apply Grayscale, Sepia, or Invert filters.' },
    { name: 'Language Translator', slug: 'language-translator.html', category: 'Text Tools', icon: 'TRN', desc: 'Translate text between English, Hindi, Spanish, French, and more.' },
    { name: 'JSON to CSV Converter', slug: 'json-to-csv.html', category: 'Developer Tools', icon: 'CSV', desc: 'Convert JSON arrays of objects into CSV.' },
    { name: 'CSV to JSON Converter', slug: 'csv-to-json.html', category: 'Developer Tools', icon: 'JSON', desc: 'Convert CSV data into formatted JSON.' },
    { name: 'SQL Formatter', slug: 'sql-formatter.html', category: 'Developer Tools', icon: 'SQL', desc: 'Format SQL queries with uppercase keywords.' },
    { name: 'URL Parser', slug: 'url-parser.html', category: 'Developer Tools', icon: 'URL', desc: 'Parse URLs into protocol, host, path, and query params.' },
    { name: 'Cron Expression Explainer', slug: 'cron-explainer.html', category: 'Developer Tools', icon: 'CRN', desc: 'Break down 5-field cron expressions.' },
    { name: 'CSS Gradient Generator', slug: 'gradient-generator.html', category: 'Image Tools', icon: 'GRD', desc: 'Create linear CSS gradients with live preview.' },
    { name: 'Box Shadow Generator', slug: 'box-shadow-generator.html', category: 'Image Tools', icon: 'SHD', desc: 'Build CSS box-shadow effects interactively.' },
    { name: 'Color Contrast Checker', slug: 'contrast-checker.html', category: 'Image Tools', icon: 'WCG', desc: 'Check WCAG AA and AAA color contrast ratios.' },
    { name: 'Border Radius Generator', slug: 'border-radius-generator.html', category: 'Image Tools', icon: 'RAD', desc: 'Customize 4-corner CSS border-radius shapes.' },
    { name: 'Quadratic Equation Solver', slug: 'quadratic-solver.html', category: 'Calculators', icon: 'MTH', desc: 'Solve ax^2 + bx + c = 0 for real and complex roots.' },
    { name: 'Prime & Factorization Tool', slug: 'prime-factorization.html', category: 'Calculators', icon: 'PRM', desc: 'Check primality and find prime factors.' },
    { name: "Ohm's Law Calculator", slug: 'ohms-law-calculator.html', category: 'Calculators', icon: 'PHY', desc: 'Calculate Voltage, Current, Resistance, and Power.' },
    { name: 'Kinematics Calculator', slug: 'kinematics-calculator.html', category: 'Calculators', icon: 'KIN', desc: 'Compute final velocity and displacement.' },
    { name: 'Molar Mass Calculator', slug: 'molar-mass-calculator.html', category: 'Calculators', icon: 'CHM', desc: 'Calculate molar mass (g/mol) of chemical formulas.' },
    { name: 'pH & pOH Calculator', slug: 'ph-calculator.html', category: 'Calculators', icon: 'PH', desc: 'Calculate pH, pOH, and acidity from [H+].' },
    { name: 'YouTube Thumbnail Downloader', slug: 'youtube-thumbnail-downloader.html', category: 'Image Tools', icon: 'YT', desc: 'Extract HD/SD thumbnails from any YouTube URL.' },
    { name: 'Fuel Cost Calculator', slug: 'fuel-cost-calculator.html', category: 'Calculators', icon: 'FUL', desc: 'Calculate trip fuel needed and cost.' },
    { name: 'Salary Converter', slug: 'salary-converter.html', category: 'Calculators', icon: 'SAL', desc: 'Convert hourly, weekly, monthly, and annual pay.' },
    { name: 'Password Strength Checker', slug: 'password-strength-checker.html', category: 'Developer Tools', icon: 'SEC', desc: 'Analyze password entropy and strength.' },
    { name: 'IPv4 Subnet Calculator', slug: 'subnet-calculator.html', category: 'Developer Tools', icon: 'NET', desc: 'Calculate network, broadcast, mask, and hosts.' },
    { name: 'ASCII / Binary / Hex Converter', slug: 'binary-hex-converter.html', category: 'Developer Tools', icon: 'BIN', desc: 'Convert text to Binary and Hexadecimal.' },
    { name: 'Meta Tag Generator', slug: 'meta-tag-generator.html', category: 'Developer Tools', icon: 'SEO', desc: 'Generate SEO meta and Open Graph tags.' },
    { name: 'Robots.txt Generator', slug: 'robots-txt-generator.html', category: 'Developer Tools', icon: 'RBT', desc: 'Create a custom robots.txt file.' },
    { name: 'Reading Time Calculator', slug: 'reading-time-calculator.html', category: 'Text Tools', icon: 'RTM', desc: 'Estimate reading and speaking time.' },
    { name: 'Pomodoro Focus Timer', slug: 'pomodoro-timer.html', category: 'Productivity', icon: 'PMD', desc: '25-minute Pomodoro focus timer.' },
    { name: 'Decision / Name Picker', slug: 'random-picker.html', category: 'Productivity', icon: 'PCK', desc: 'Randomly pick a winner from a list.' },
    { name: 'Lap Stopwatch', slug: 'lap-stopwatch.html', category: 'Productivity', icon: 'LAP', desc: 'Stopwatch with lap time recording.' },
    { name: 'Morse Code Translator', slug: 'morse-code-translator.html', category: 'Text Tools', icon: 'MRS', desc: 'Convert text to Morse code and back.' },
    { name: 'NATO Phonetic Converter', slug: 'nato-phonetic.html', category: 'Text Tools', icon: 'NTO', desc: 'Spell text using NATO phonetic alphabet.' },
    { name: 'Text to Speech', slug: 'text-to-speech.html', category: 'Text Tools', icon: 'TTS', desc: 'Speak any text aloud in your browser.' },
    { name: 'Roman Numeral Converter', slug: 'roman-numeral-converter.html', category: 'Calculators', icon: 'ROM', desc: 'Convert integers to Roman numerals.' },
    { name: '2x2 Matrix Determinant', slug: 'matrix-determinant.html', category: 'Calculators', icon: 'MTX', desc: 'Calculate 2x2 matrix determinant.' },
    { name: 'Number Base Converter', slug: 'number-base-converter.html', category: 'Calculators', icon: 'BAS', desc: 'Convert Binary, Octal, Decimal, and Hex.' },
    { name: 'User-Agent & Browser Info', slug: 'user-agent-parser.html', category: 'Developer Tools', icon: 'UA', desc: 'Inspect browser User-Agent and viewport.' },
    { name: 'JSON to YAML Converter', slug: 'json-to-yaml.html', category: 'Developer Tools', icon: 'YML', desc: 'Convert JSON objects into YAML.' },
    { name: 'HTTP Status Code Lookup', slug: 'http-status-lookup.html', category: 'Developer Tools', icon: 'HTTP', desc: 'Look up standard HTTP status codes.' },
    { name: 'SVG to PNG Converter', slug: 'svg-to-png.html', category: 'Image Tools', icon: 'SVG', desc: 'Convert SVG markup into PNG.' },
    { name: 'Audio Tone Generator', slug: 'tone-generator.html', category: 'Productivity', icon: 'HZ', desc: 'Play pure audio frequencies in Hz.' },
    { name: 'BMR Calorie Calculator', slug: 'bmr-calculator.html', category: 'Calculators', icon: 'BMR', desc: 'Calculate BMR and daily maintenance calories.' },
    { name: 'JSON to XML Converter', slug: 'json-to-xml.html', category: 'Developer Tools', icon: 'XML', desc: 'Convert JSON objects into XML.' },
    { name: 'XML Formatter', slug: 'xml-formatter.html', category: 'Developer Tools', icon: 'XML', desc: 'Format and indent XML documents.' },
    { name: 'Typing Speed Test (WPM)', slug: 'typing-speed-test.html', category: 'Productivity', icon: 'WPM', desc: 'Measure your typing speed in WPM.' },
    { name: 'Screen Resolution & DPI Info', slug: 'screen-info.html', category: 'Developer Tools', icon: 'DPI', desc: 'Check screen resolution and pixel ratio.' },
    { name: 'Random Color Palette', slug: 'palette-generator.html', category: 'Image Tools', icon: 'PAL', desc: 'Generate random 5-color HEX palettes.' },
    { name: 'List Sorter & Shuffler', slug: 'list-sorter.html', category: 'Text Tools', icon: 'SRT', desc: 'Sort lines A-Z, Z-A, or shuffle randomly.' },
    { name: 'Mortgage Calculator', slug: 'mortgage-calculator.html', category: 'Calculators', icon: 'MTG', desc: 'Estimate monthly mortgage payments.' },
    { name: 'CSS Flexbox Playground', slug: 'flexbox-playground.html', category: 'Developer Tools', icon: 'FLX', desc: 'Test CSS Flexbox alignment live.' },
    { name: 'Text to ASCII Banner', slug: 'ascii-banner.html', category: 'Text Tools', icon: 'ASC', desc: 'Create boxed ASCII text banners.' },
    { name: 'Compound Interest Calculator', slug: 'compound-interest-calculator.html', category: 'Calculators', icon: 'CMP', desc: 'Calculate compound interest and total amount.' },
    { name: 'Leap Year Checker', slug: 'leap-year-checker.html', category: 'Calculators', icon: 'LYR', desc: 'Check whether any year is a leap year.' },
    { name: 'Palindrome Checker', slug: 'palindrome-checker.html', category: 'Text Tools', icon: 'PAL', desc: 'Check if text reads the same backwards.' },
    { name: 'ROT13 Cipher', slug: 'rot13-cipher.html', category: 'Developer Tools', icon: 'R13', desc: 'Encode or decode text with ROT13.' },
    { name: 'Px to Rem Converter', slug: 'px-to-rem.html', category: 'Developer Tools', icon: 'REM', desc: 'Convert CSS pixels to rem units.' },
    { name: 'Video to Frame / Screenshot', slug: 'video-to-frame.html', category: 'Video Tools', icon: 'VID', desc: 'Capture PNG screenshots from any video.' },
    { name: 'Video Metadata & Info', slug: 'video-info.html', category: 'Video Tools', icon: 'VID', desc: 'Inspect video resolution, duration, and size.' },
    { name: 'Mute Video (Remove Audio)', slug: 'video-mute.html', category: 'Video Tools', icon: 'VID', desc: 'Strip audio and export a muted WebM video.' },
    { name: 'Video Speed & Loop Player', slug: 'video-speed-player.html', category: 'Video Tools', icon: 'VID', desc: 'Play local videos at 0.25x to 4x speed.' }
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
