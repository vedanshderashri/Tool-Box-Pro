/* ==========================================================================
   I love tools - 11 Additional Tools
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const id = document.body.getAttribute('data-tool');
    if (id === 'fuel-cost-calculator') initFuelCost();
    else if (id === 'salary-converter') initSalary();
    else if (id === 'password-strength-checker') initPwStrength();
    else if (id === 'subnet-calculator') initSubnet();
    else if (id === 'binary-hex-converter') initBinaryHex();
    else if (id === 'meta-tag-generator') initMetaTag();
    else if (id === 'robots-txt-generator') initRobotsTxt();
    else if (id === 'reading-time-calculator') initReadingTime();
    else if (id === 'pomodoro-timer') initPomodoro();
    else if (id === 'random-picker') initRandomPicker();
    else if (id === 'lap-stopwatch') initLapStopwatch();
  });

  // 1. Fuel Cost Calculator
  function initFuelCost() {
    document.getElementById('fcBtn').addEventListener('click', function () {
      const dist = parseFloat(document.getElementById('fcDist').value);
      const mil = parseFloat(document.getElementById('fcMil').value);
      const price = parseFloat(document.getElementById('fcPrice').value);
      if (isNaN(dist) || dist < 0 || isNaN(mil) || mil <= 0 || isNaN(price) || price < 0) {
        window.ToolBox.showAlert('toolAlert', 'Enter valid distance, mileage (>0), and fuel price.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const fuel = dist / mil;
      const cost = fuel * price;
      document.getElementById('fcFuel').textContent = fuel.toFixed(2) + ' L';
      document.getElementById('fcCost').textContent = cost.toFixed(2);
    });
  }

  // 2. Salary / Hourly Wage Converter
  function initSalary() {
    document.getElementById('salBtn').addEventListener('click', function () {
      const amt = parseFloat(document.getElementById('salAmt').value);
      const type = document.getElementById('salType').value;
      if (isNaN(amt) || amt < 0) {
        window.ToolBox.showAlert('toolAlert', 'Enter a valid non-negative amount.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      let annual = amt;
      if (type === 'hourly') annual = amt * 40 * 52;
      else if (type === 'monthly') annual = amt * 12;
      else if (type === 'weekly') annual = amt * 52;
      document.getElementById('salHourly').textContent = (annual / (40 * 52)).toFixed(2);
      document.getElementById('salMonthly').textContent = (annual / 12).toFixed(2);
      document.getElementById('salAnnual').textContent = annual.toFixed(2);
    });
  }

  // 3. Password Strength Checker
  function initPwStrength() {
    const inEl = document.getElementById('psInput');
    inEl.addEventListener('input', function () {
      const pw = inEl.value;
      let pool = 0;
      if (/[a-z]/.test(pw)) pool += 26;
      if (/[A-Z]/.test(pw)) pool += 26;
      if (/[0-9]/.test(pw)) pool += 10;
      if (/[^a-zA-Z0-9]/.test(pw)) pool += 32;
      const entropy = pw.length && pool ? Math.round(pw.length * Math.log2(pool)) : 0;
      let label = 'Weak';
      if (entropy >= 80) label = 'Very Strong';
      else if (entropy >= 60) label = 'Strong';
      else if (entropy >= 40) label = 'Moderate';
      document.getElementById('psEntropy').textContent = entropy + ' bits';
      document.getElementById('psLabel').textContent = pw ? label : '—';
    });
  }

  // 4. IPv4 Subnet Calculator
  function initSubnet() {
    document.getElementById('subBtn').addEventListener('click', function () {
      const ip = document.getElementById('subIp').value.trim();
      const cidr = parseInt(document.getElementById('subCidr').value, 10);
      const parts = ip.split('.').map(Number);
      if (parts.length !== 4 || parts.some(function (p) { return isNaN(p) || p < 0 || p > 255; }) || isNaN(cidr) || cidr < 0 || cidr > 32) {
        window.ToolBox.showAlert('toolAlert', 'Enter a valid IPv4 address and CIDR (0–32).', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const ipInt = ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
      const mask = cidr === 0 ? 0 : (0xffffffff << (32 - cidr)) >>> 0;
      const net = (ipInt & mask) >>> 0;
      const bcast = (net | (~mask >>> 0)) >>> 0;
      function toIp(n) { return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.'); }
      document.getElementById('subNet').textContent = toIp(net);
      document.getElementById('subBcast').textContent = toIp(bcast);
      document.getElementById('subMask').textContent = toIp(mask);
      document.getElementById('subHosts').textContent = cidr >= 31 ? (cidr === 32 ? 1 : 2) : Math.pow(2, 32 - cidr) - 2;
    });
  }

  // 5. ASCII / Binary / Hex Converter
  function initBinaryHex() {
    const inEl = document.getElementById('bhInput');
    const binEl = document.getElementById('bhBin');
    const hexEl = document.getElementById('bhHex');
    document.getElementById('bhBtn').addEventListener('click', function () {
      const text = inEl.value;
      binEl.value = Array.from(text).map(function (c) { return c.charCodeAt(0).toString(2).padStart(8, '0'); }).join(' ');
      hexEl.value = Array.from(text).map(function (c) { return c.charCodeAt(0).toString(16).padStart(2, '0'); }).join(' ');
    });
  }

  // 6. Meta Tag & Open Graph Generator
  function initMetaTag() {
    document.getElementById('mtBtn').addEventListener('click', function () {
      const t = document.getElementById('mtTitle').value.trim();
      const d = document.getElementById('mtDesc').value.trim();
      const u = document.getElementById('mtUrl').value.trim();
      const code = '<title>' + t + '</title>\n' +
        '<meta name="description" content="' + d + '">\n' +
        '<meta property="og:title" content="' + t + '">\n' +
        '<meta property="og:description" content="' + d + '">\n' +
        '<meta property="og:url" content="' + u + '">';
      document.getElementById('mtOut').value = code;
    });
    document.getElementById('mtCopy').addEventListener('click', function () {
      window.ToolBox.copyText(document.getElementById('mtOut').value, 'toolAlert');
    });
  }

  // 7. Robots.txt Generator
  function initRobotsTxt() {
    document.getElementById('rbBtn').addEventListener('click', function () {
      const agent = document.getElementById('rbAgent').value.trim() || '*';
      const disallow = document.getElementById('rbDisallow').value.trim();
      const sitemap = document.getElementById('rbSitemap').value.trim();
      let out = 'User-agent: ' + agent + '\n';
      if (disallow) {
        disallow.split(',').forEach(function (p) { out += 'Disallow: ' + p.trim() + '\n'; });
      } else {
        out += 'Allow: /\n';
      }
      if (sitemap) out += '\nSitemap: ' + sitemap;
      document.getElementById('rbOut').value = out;
    });
    document.getElementById('rbCopy').addEventListener('click', function () {
      window.ToolBox.copyText(document.getElementById('rbOut').value, 'toolAlert');
    });
  }

  // 8. Reading Time Calculator
  function initReadingTime() {
    const inEl = document.getElementById('rtInput');
    inEl.addEventListener('input', function () {
      const words = inEl.value.trim() ? inEl.value.trim().split(/\s+/).length : 0;
      document.getElementById('rtWords').textContent = words;
      document.getElementById('rtRead').textContent = Math.max(1, Math.ceil(words / 200)) + ' min';
      document.getElementById('rtSpeak').textContent = Math.max(1, Math.ceil(words / 130)) + ' min';
    });
  }

  // 9. Pomodoro Focus Timer
  function initPomodoro() {
    const disp = document.getElementById('pmDisplay');
    let sec = 25 * 60;
    let timer = null;
    function fmt(s) {
      return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    }
    document.getElementById('pmStart').addEventListener('click', function () {
      if (timer) return;
      timer = setInterval(function () {
        sec--;
        disp.textContent = fmt(Math.max(0, sec));
        if (sec <= 0) {
          clearInterval(timer);
          timer = null;
          window.ToolBox.showAlert('toolAlert', 'Pomodoro session complete!', 'success');
        }
      }, 1000);
    });
    document.getElementById('pmPause').addEventListener('click', function () { clearInterval(timer); timer = null; });
    document.getElementById('pmReset').addEventListener('click', function () {
      clearInterval(timer); timer = null; sec = 25 * 60; disp.textContent = '25:00';
    });
  }

  // 10. Decision / Name Picker
  function initRandomPicker() {
    document.getElementById('rpPickBtn').addEventListener('click', function () {
      const items = document.getElementById('rpList').value.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
      if (items.length === 0) {
        window.ToolBox.showAlert('toolAlert', 'Enter at least one option.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const winner = items[Math.floor(Math.random() * items.length)];
      document.getElementById('rpWinner').textContent = winner;
    });
  }

  // 11. Lap Stopwatch
  function initLapStopwatch() {
    const disp = document.getElementById('lsDisplay');
    const laps = document.getElementById('lsLaps');
    let start = 0, elapsed = 0, timer = null, lapCount = 0;
    function fmt(ms) {
      const s = Math.floor(ms / 1000);
      return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0') + '.' + String(Math.floor((ms % 1000) / 10)).padStart(2, '0');
    }
    document.getElementById('lsStart').addEventListener('click', function () {
      if (timer) return;
      start = Date.now() - elapsed;
      timer = setInterval(function () { elapsed = Date.now() - start; disp.textContent = fmt(elapsed); }, 25);
    });
    document.getElementById('lsLap').addEventListener('click', function () {
      if (!elapsed) return;
      lapCount++;
      const li = document.createElement('li');
      li.textContent = 'Lap ' + lapCount + ': ' + fmt(elapsed);
      laps.prepend(li);
    });
    document.getElementById('lsReset').addEventListener('click', function () {
      clearInterval(timer); timer = null; elapsed = 0; lapCount = 0; disp.textContent = '00:00.00'; laps.textContent = '';
    });
  }
})();
