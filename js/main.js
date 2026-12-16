/* ==========================================================================
   I love tools - Core Utilities & Navigation
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', function () {
        const isOpen = navLinks.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
      });

      document.addEventListener('click', function (e) {
        if (!menuBtn.contains(e.target) && !navLinks.contains(e.target)) {
          navLinks.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });

  // Global safe helper namespace
  window.ToolBox = {
    showAlert: function (elementId, message, type) {
      const el = document.getElementById(elementId);
      if (!el) return;
      el.textContent = message;
      el.className = 'alert show ' + (type === 'error' ? 'alert-error' : 'alert-success');
    },

    clearAlert: function (elementId) {
      const el = document.getElementById(elementId);
      if (!el) return;
      el.textContent = '';
      el.className = 'alert';
    },

    copyText: function (text, alertId) {
      if (!text) {
        if (alertId) window.ToolBox.showAlert(alertId, 'Nothing to copy.', 'error');
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          if (alertId) window.ToolBox.showAlert(alertId, 'Copied to clipboard!', 'success');
        }).catch(function () {
          fallbackCopy(text, alertId);
        });
      } else {
        fallbackCopy(text, alertId);
      }
    }
  };

  function fallbackCopy(text, alertId) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      if (alertId) window.ToolBox.showAlert(alertId, 'Copied to clipboard!', 'success');
    } catch (err) {
      if (alertId) window.ToolBox.showAlert(alertId, 'Copy failed. Please select and copy manually.', 'error');
    }
    document.body.removeChild(ta);
  }
})();
