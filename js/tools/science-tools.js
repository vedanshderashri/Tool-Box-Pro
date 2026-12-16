/* ==========================================================================
   I love tools - Mathematics, Physics & Chemistry Tools (6 Tools)
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const id = document.body.getAttribute('data-tool');
    if (id === 'quadratic-solver') initQuadratic();
    else if (id === 'prime-factorization') initPrime();
    else if (id === 'ohms-law-calculator') initOhmsLaw();
    else if (id === 'kinematics-calculator') initKinematics();
    else if (id === 'molar-mass-calculator') initMolarMass();
    else if (id === 'ph-calculator') initPhCalc();
  });

  // 1. Quadratic Equation Solver
  function initQuadratic() {
    document.getElementById('qdBtn').addEventListener('click', function () {
      const a = parseFloat(document.getElementById('qdA').value);
      const b = parseFloat(document.getElementById('qdB').value);
      const c = parseFloat(document.getElementById('qdC').value);
      if (isNaN(a) || isNaN(b) || isNaN(c) || a === 0) {
        window.ToolBox.showAlert('toolAlert', 'Enter valid numbers with a != 0.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const d = b * b - 4 * a * c;
      document.getElementById('qdDisc').textContent = d.toFixed(4);
      if (d > 0) {
        const r1 = (-b + Math.sqrt(d)) / (2 * a);
        const r2 = (-b - Math.sqrt(d)) / (2 * a);
        document.getElementById('qdRoots').textContent = 'x1 = ' + r1.toFixed(4) + ', x2 = ' + r2.toFixed(4);
      } else if (d === 0) {
        document.getElementById('qdRoots').textContent = 'x = ' + (-b / (2 * a)).toFixed(4) + ' (double root)';
      } else {
        const real = (-b / (2 * a)).toFixed(4);
        const imag = (Math.sqrt(-d) / (2 * a)).toFixed(4);
        document.getElementById('qdRoots').textContent = real + ' ± ' + imag + 'i';
      }
    });
  }

  // 2. Prime & Factorization Tool
  function initPrime() {
    document.getElementById('pfBtn').addEventListener('click', function () {
      const n = parseInt(document.getElementById('pfInput').value, 10);
      if (isNaN(n) || n < 2 || n > 1000000000) {
        window.ToolBox.showAlert('toolAlert', 'Enter an integer between 2 and 1,000,000,000.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      let temp = n;
      const factors = [];
      for (let d = 2; d * d <= temp; d++) {
        while (temp % d === 0) {
          factors.push(d);
          temp /= d;
        }
      }
      if (temp > 1) factors.push(temp);
      document.getElementById('pfIsPrime').textContent = factors.length === 1 ? 'Yes (Prime)' : 'No (Composite)';
      document.getElementById('pfFactors').textContent = factors.join(' × ');
    });
  }

  // 3. Ohm's Law & Power Calculator
  function initOhmsLaw() {
    document.getElementById('ohmBtn').addEventListener('click', function () {
      const v = parseFloat(document.getElementById('ohmV').value);
      const i = parseFloat(document.getElementById('ohmI').value);
      const r = parseFloat(document.getElementById('ohmR').value);
      const hasV = !isNaN(v), hasI = !isNaN(i), hasR = !isNaN(r);
      if ((hasV + hasI + hasR) < 2) {
        window.ToolBox.showAlert('toolAlert', 'Enter any two values (Voltage, Current, or Resistance).', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      let V = v, I = i, R = r;
      if (hasV && hasI) R = V / I;
      else if (hasV && hasR) I = V / R;
      else if (hasI && hasR) V = I * R;
      const P = V * I;
      document.getElementById('ohmResV').textContent = V.toFixed(3) + ' V';
      document.getElementById('ohmResI').textContent = I.toFixed(3) + ' A';
      document.getElementById('ohmResR').textContent = R.toFixed(3) + ' Ω';
      document.getElementById('ohmResP').textContent = P.toFixed(3) + ' W';
    });
  }

  // 4. Kinematics Calculator
  function initKinematics() {
    document.getElementById('kinBtn').addEventListener('click', function () {
      const u = parseFloat(document.getElementById('kinU').value);
      const a = parseFloat(document.getElementById('kinA').value);
      const t = parseFloat(document.getElementById('kinT').value);
      if (isNaN(u) || isNaN(a) || isNaN(t) || t < 0) {
        window.ToolBox.showAlert('toolAlert', 'Enter valid u, a, and non-negative time t.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const v = u + a * t;
      const s = u * t + 0.5 * a * t * t;
      document.getElementById('kinV').textContent = v.toFixed(3) + ' m/s';
      document.getElementById('kinS').textContent = s.toFixed(3) + ' m';
    });
  }

  // 5. Molar Mass Calculator
  function initMolarMass() {
    const weights = {
      H: 1.008, He: 4.0026, Li: 6.94, Be: 9.0122, B: 10.81, C: 12.011, N: 14.007, O: 15.999,
      F: 18.998, Ne: 20.180, Na: 22.990, Mg: 24.305, Al: 26.982, Si: 28.085, P: 30.974, S: 32.06,
      Cl: 35.45, K: 39.098, Ca: 40.078, Fe: 55.845, Cu: 63.546, Zn: 65.38, Ag: 107.87, I: 126.90
    };
    document.getElementById('mmBtn').addEventListener('click', function () {
      const formula = document.getElementById('mmInput').value.trim();
      if (!formula) {
        window.ToolBox.showAlert('toolAlert', 'Enter a chemical formula (e.g., H2O, C6H12O6).', 'error');
        return;
      }
      const tokens = formula.match(/([A-Z][a-z]?)(\d*)/g);
      if (!tokens || tokens.join('') !== formula) {
        window.ToolBox.showAlert('toolAlert', 'Invalid formula format. Use standard symbols like H2O, NaCl, H2SO4.', 'error');
        return;
      }
      let total = 0;
      for (const tok of tokens) {
        const m = tok.match(/^([A-Z][a-z]?)(\d*)$/);
        const el = m[1];
        const count = m[2] ? parseInt(m[2], 10) : 1;
        if (!weights[el]) {
          window.ToolBox.showAlert('toolAlert', 'Unsupported or unknown element: ' + el, 'error');
          return;
        }
        total += weights[el] * count;
      }
      window.ToolBox.clearAlert('toolAlert');
      document.getElementById('mmRes').textContent = total.toFixed(3) + ' g/mol';
    });
  }

  // 6. pH & pOH Calculator
  function initPhCalc() {
    document.getElementById('phBtn').addEventListener('click', function () {
      const h = parseFloat(document.getElementById('phH').value);
      if (isNaN(h) || h <= 0) {
        window.ToolBox.showAlert('toolAlert', 'Enter a positive [H+] concentration in mol/L (e.g., 0.001).', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const ph = -Math.log10(h);
      const poh = 14 - ph;
      let nature = 'Neutral';
      if (ph < 6.99) nature = 'Acidic';
      else if (ph > 7.01) nature = 'Basic (Alkaline)';
      document.getElementById('phVal').textContent = ph.toFixed(2);
      document.getElementById('phPoh').textContent = poh.toFixed(2);
      document.getElementById('phNature').textContent = nature;
    });
  }
})();
