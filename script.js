(function () {
  var root = document.documentElement;
  var langButtons = document.querySelectorAll('[data-set-lang]');
  var themeButton = document.getElementById('theme-toggle');
  var copyBtn = document.getElementById('copy-email-btn');

  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
  }

  function applyLang(lang) {
    var normalized = lang === 'hi' ? 'hi' : 'en';
    root.setAttribute('data-lang', normalized);
    root.setAttribute('lang', normalized);

    langButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-set-lang') === normalized;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.title =
      normalized === 'hi'
        ? 'HisabDori — गोपनीयता नीति (Privacy Policy)'
        : 'HisabDori — Privacy Policy';

    safeSet('hisabdori_lang', normalized);
  }

  function applyTheme(theme) {
    var normalized = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', normalized);
    if (themeButton) {
      themeButton.setAttribute('aria-pressed', normalized === 'dark' ? 'true' : 'false');
    }
    safeSet('hisabdori_theme', normalized);
  }

  // Initialize language from URL param (?lang=hi) or localStorage
  var params = new URLSearchParams(window.location.search);
  var urlLang = params.get('lang');
  var savedLang = safeGet('hisabdori_lang');
  applyLang(urlLang === 'hi' || urlLang === 'en' ? urlLang : savedLang || 'en');

  // Initialize theme from localStorage or system preference
  var savedTheme = safeGet('hisabdori_theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  } else {
    applyTheme('light');
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-set-lang'));
    });
  });

  if (themeButton) {
    themeButton.addEventListener('click', function () {
      var current = root.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = 'durgeshkumar8896@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showCopied).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }

      function showCopied() {
        copyBtn.setAttribute('data-copied', 'true');
        var enLabel = copyBtn.querySelector('[data-lang="en"]');
        var hiLabel = copyBtn.querySelector('[data-lang="hi"]');
        if (enLabel) enLabel.textContent = 'Email copied!';
        if (hiLabel) hiLabel.textContent = 'ईमेल कॉपी हो गया!';
        setTimeout(function () {
          copyBtn.removeAttribute('data-copied');
          if (enLabel) enLabel.textContent = 'Copy email';
          if (hiLabel) hiLabel.textContent = 'ईमेल कॉपी करें';
        }, 2000);
      }

      function fallbackCopy() {
        var input = document.createElement('input');
        input.value = email;
        document.body.appendChild(input);
        input.select();
        try {
          document.execCommand('copy');
          showCopied();
        } catch (_) {
          // Ignore if blocked
        }
        document.body.removeChild(input);
      }
    });
  }
})();
