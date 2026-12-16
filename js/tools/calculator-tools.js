/* ==========================================================================
   I love tools - Calculator Tools (8 Tools)
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const toolId = document.body.getAttribute('data-tool');
    if (toolId === 'age-calculator') initAgeCalculator();
    else if (toolId === 'percentage-calculator') initPercentageCalculator();
    else if (toolId === 'gst-calculator') initGstCalculator();
    else if (toolId === 'emi-calculator') initEmiCalculator();
    else if (toolId === 'discount-calculator') initDiscountCalculator();
    else if (toolId === 'bmi-calculator') initBmiCalculator();
    else if (toolId === 'date-difference-calculator') initDateDiffCalculator();
    else if (toolId === 'unit-converter') initUnitConverter();
  });

  // 6. Age Calculator
  function initAgeCalculator() {
    const dobInput = document.getElementById('ageDob');
    const targetInput = document.getElementById('ageTarget');
    if (targetInput && !targetInput.value) {
      targetInput.value = new Date().toISOString().split('T')[0];
    }

    document.getElementById('ageCalcBtn').addEventListener('click', function () {
      const dobVal = dobInput.value;
      const targetVal = targetInput.value || new Date().toISOString().split('T')[0];
      if (!dobVal) {
        window.ToolBox.showAlert('toolAlert', 'Please select your date of birth.', 'error');
        return;
      }
      const dob = new Date(dobVal + 'T00:00:00');
      const target = new Date(targetVal + 'T00:00:00');
      if (dob > target) {
        window.ToolBox.showAlert('toolAlert', 'Date of birth cannot be after the target date.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');

      let years = target.getFullYear() - dob.getFullYear();
      let months = target.getMonth() - dob.getMonth();
      let days = target.getDate() - dob.getDate();

      if (days < 0) {
        months--;
        const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0);
        days += prevMonth.getDate();
      }
      if (months < 0) {
        years--;
        months += 12;
      }

      document.getElementById('ageYears').textContent = years;
      document.getElementById('ageMonths').textContent = months;
      document.getElementById('ageDays').textContent = days;
    });
  }

  // 7. Percentage Calculator
  function initPercentageCalculator() {
    document.getElementById('pctBasicBtn').addEventListener('click', function () {
      const p = parseFloat(document.getElementById('pctVal').value);
      const total = parseFloat(document.getElementById('pctOf').value);
      if (isNaN(p) || isNaN(total)) {
        window.ToolBox.showAlert('toolAlert', 'Please enter valid numbers for percentage calculation.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      document.getElementById('pctBasicRes').textContent = ((p / 100) * total).toFixed(2);
    });

    document.getElementById('pctChangeBtn').addEventListener('click', function () {
      const from = parseFloat(document.getElementById('pctFrom').value);
      const to = parseFloat(document.getElementById('pctTo').value);
      if (isNaN(from) || isNaN(to) || from === 0) {
        window.ToolBox.showAlert('toolAlert', 'Please enter valid numbers (initial value cannot be 0).', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const diff = ((to - from) / Math.abs(from)) * 100;
      const label = diff >= 0 ? 'Increase' : 'Decrease';
      document.getElementById('pctChangeRes').textContent = Math.abs(diff).toFixed(2) + '% (' + label + ')';
    });

    document.getElementById('pctDiffBtn').addEventListener('click', function () {
      const a = parseFloat(document.getElementById('pctDiffA').value);
      const b = parseFloat(document.getElementById('pctDiffB').value);
      if (isNaN(a) || isNaN(b) || (a + b) === 0) {
        window.ToolBox.showAlert('toolAlert', 'Please enter valid numbers whose sum is not 0.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const diff = (Math.abs(a - b) / ((Math.abs(a) + Math.abs(b)) / 2)) * 100;
      document.getElementById('pctDiffRes').textContent = diff.toFixed(2) + '%';
    });
  }

  // 8. GST Calculator (India: 5%, 12%, 18%, 28%)
  function initGstCalculator() {
    document.getElementById('gstCalcBtn').addEventListener('click', function () {
      const amount = parseFloat(document.getElementById('gstAmount').value);
      const rate = parseFloat(document.getElementById('gstRate').value);
      const mode = document.getElementById('gstMode').value; // exclusive | inclusive
      const supply = document.getElementById('gstSupply').value; // intra | inter

      if (isNaN(amount) || amount < 0) {
        window.ToolBox.showAlert('toolAlert', 'Please enter a valid non-negative amount.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');

      let basePrice, gstAmount, totalAmount;
      if (mode === 'exclusive') {
        basePrice = amount;
        gstAmount = (amount * rate) / 100;
        totalAmount = basePrice + gstAmount;
      } else {
        totalAmount = amount;
        basePrice = amount / (1 + rate / 100);
        gstAmount = totalAmount - basePrice;
      }

      document.getElementById('gstBase').textContent = '₹' + basePrice.toFixed(2);
      document.getElementById('gstTax').textContent = '₹' + gstAmount.toFixed(2);
      document.getElementById('gstTotal').textContent = '₹' + totalAmount.toFixed(2);

      if (supply === 'intra') {
        document.getElementById('gstSplitLabel').textContent = 'CGST (' + (rate / 2) + '%) + SGST (' + (rate / 2) + '%)';
        document.getElementById('gstSplitVal').textContent = '₹' + (gstAmount / 2).toFixed(2) + ' + ₹' + (gstAmount / 2).toFixed(2);
      } else {
        document.getElementById('gstSplitLabel').textContent = 'IGST (' + rate + '%)';
        document.getElementById('gstSplitVal').textContent = '₹' + gstAmount.toFixed(2);
      }
    });
  }

  // 9. EMI Calculator
  function initEmiCalculator() {
    document.getElementById('emiCalcBtn').addEventListener('click', function () {
      const P = parseFloat(document.getElementById('emiPrincipal').value);
      const annualRate = parseFloat(document.getElementById('emiRate').value);
      const years = parseFloat(document.getElementById('emiTenure').value);

      if (isNaN(P) || P <= 0 || isNaN(annualRate) || annualRate < 0 || isNaN(years) || years <= 0) {
        window.ToolBox.showAlert('toolAlert', 'Please enter valid positive loan amount, interest rate, and tenure.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');

      const n = Math.round(years * 12);
      const r = annualRate / 12 / 100;
      let emi;
      if (r === 0) {
        emi = P / n;
      } else {
        const factor = Math.pow(1 + r, n);
        emi = (P * r * factor) / (factor - 1);
      }
      const totalPayment = emi * n;
      const totalInterest = totalPayment - P;

      document.getElementById('emiMonthly').textContent = emi.toFixed(2);
      document.getElementById('emiInterest').textContent = totalInterest.toFixed(2);
      document.getElementById('emiTotal').textContent = totalPayment.toFixed(2);

      // Yearly amortization summary
      const tbody = document.getElementById('emiAmortBody');
      tbody.textContent = '';
      let balance = P;
      const totalYears = Math.ceil(n / 12);
      for (let y = 1; y <= totalYears; y++) {
        let yearPrincipal = 0;
        let yearInterest = 0;
        const monthsInYear = Math.min(12, n - (y - 1) * 12);
        for (let m = 0; m < monthsInYear; m++) {
          const interestForMonth = balance * r;
          const principalForMonth = emi - interestForMonth;
          yearInterest += interestForMonth;
          yearPrincipal += principalForMonth;
          balance = Math.max(0, balance - principalForMonth);
        }
        const tr = document.createElement('tr');
        [y, yearPrincipal.toFixed(2), yearInterest.toFixed(2), balance.toFixed(2)].forEach(function (val) {
          const td = document.createElement('td');
          td.textContent = val;
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      }
    });
  }

  // 10. Discount Calculator
  function initDiscountCalculator() {
    document.getElementById('discCalcBtn').addEventListener('click', function () {
      const price = parseFloat(document.getElementById('discPrice').value);
      const pct = parseFloat(document.getElementById('discPct').value);
      if (isNaN(price) || price < 0 || isNaN(pct) || pct < 0 || pct > 100) {
        window.ToolBox.showAlert('toolAlert', 'Please enter a valid price and a discount between 0% and 100%.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');
      const saved = (price * pct) / 100;
      const finalPrice = price - saved;
      document.getElementById('discFinal').textContent = finalPrice.toFixed(2);
      document.getElementById('discSaved').textContent = saved.toFixed(2);
    });
  }

  // 11. BMI Calculator
  function initBmiCalculator() {
    document.getElementById('bmiCalcBtn').addEventListener('click', function () {
      const weight = parseFloat(document.getElementById('bmiWeight').value);
      const heightCm = parseFloat(document.getElementById('bmiHeight').value);

      if (isNaN(weight) || weight <= 0 || isNaN(heightCm) || heightCm <= 0) {
        window.ToolBox.showAlert('toolAlert', 'Please enter valid positive weight (kg) and height (cm).', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');

      const heightM = heightCm / 100;
      const bmi = weight / (heightM * heightM);
      let category = 'Normal weight';
      if (bmi < 18.5) category = 'Underweight';
      else if (bmi < 25) category = 'Normal weight';
      else if (bmi < 30) category = 'Overweight';
      else category = 'Obesity';

      document.getElementById('bmiValue').textContent = bmi.toFixed(1);
      document.getElementById('bmiCategory').textContent = category;
    });
  }

  // 12. Date Difference Calculator
  function initDateDiffCalculator() {
    document.getElementById('ddCalcBtn').addEventListener('click', function () {
      const d1Val = document.getElementById('ddStart').value;
      const d2Val = document.getElementById('ddEnd').value;
      if (!d1Val || !d2Val) {
        window.ToolBox.showAlert('toolAlert', 'Please select both start and end dates.', 'error');
        return;
      }
      window.ToolBox.clearAlert('toolAlert');

      const d1 = new Date(d1Val + 'T00:00:00');
      const d2 = new Date(d2Val + 'T00:00:00');
      const diffMs = Math.abs(d2 - d1);
      const totalDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
      const weeks = (totalDays / 7).toFixed(1);
      const months = (totalDays / 30.4375).toFixed(1);

      document.getElementById('ddDays').textContent = totalDays;
      document.getElementById('ddWeeks').textContent = weeks;
      document.getElementById('ddMonths').textContent = months;
    });
  }

  // 13. Unit Converter
  function initUnitConverter() {
    const units = {
      length: { meter: 1, kilometer: 1000, centimeter: 0.01, millimeter: 0.001, mile: 1609.344, yard: 0.9144, foot: 0.3048, inch: 0.0254 },
      weight: { kilogram: 1, gram: 0.001, milligram: 0.000001, pound: 0.45359237, ounce: 0.0283495, ton: 1000 },
      area: { 'sq meter': 1, 'sq kilometer': 1000000, 'sq foot': 0.092903, acre: 4046.8564, hectare: 10000 },
      volume: { liter: 1, milliliter: 0.001, 'cubic meter': 1000, gallon: 3.78541, cup: 0.236588 },
      temperature: { Celsius: 'C', Fahrenheit: 'F', Kelvin: 'K' }
    };

    const catEl = document.getElementById('ucCategory');
    const fromEl = document.getElementById('ucFrom');
    const toEl = document.getElementById('ucTo');
    const valEl = document.getElementById('ucValue');
    const resEl = document.getElementById('ucResult');

    function populateUnits() {
      const cat = catEl.value;
      const keys = Object.keys(units[cat]);
      fromEl.textContent = '';
      toEl.textContent = '';
      keys.forEach(function (k, idx) {
        const o1 = document.createElement('option');
        o1.value = k;
        o1.textContent = k;
        const o2 = document.createElement('option');
        o2.value = k;
        o2.textContent = k;
        if (idx === 1) o2.selected = true;
        fromEl.appendChild(o1);
        toEl.appendChild(o2);
      });
      convert();
    }

    function convert() {
      const cat = catEl.value;
      const val = parseFloat(valEl.value);
      if (isNaN(val)) {
        resEl.textContent = '—';
        return;
      }
      const from = fromEl.value;
      const to = toEl.value;
      let out;

      if (cat === 'temperature') {
        let c = val;
        if (from === 'Fahrenheit') c = (val - 32) * 5 / 9;
        else if (from === 'Kelvin') c = val - 273.15;

        if (to === 'Celsius') out = c;
        else if (to === 'Fahrenheit') out = (c * 9 / 5) + 32;
        else out = c + 273.15;
      } else {
        const base = val * units[cat][from];
        out = base / units[cat][to];
      }
      resEl.textContent = Number(out.toPrecision(8)).toString() + ' ' + to;
    }

    catEl.addEventListener('change', populateUnits);
    fromEl.addEventListener('change', convert);
    toEl.addEventListener('change', convert);
    valEl.addEventListener('input', convert);
    populateUnits();
  }
})();
