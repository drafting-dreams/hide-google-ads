const STYLE_ID = 'hide-google-ads-style';
let lastUrl = window.location.href;

function injectAdHidingStyle() {
  if (!document.head) {
    return;
  }

  let style = document.getElementById(STYLE_ID);

  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }

  style.textContent = `
    [data-google-query-id] {
      display: none !important;
    }
  `;
}

function runWhenUrlChanges() {
  const currentUrl = window.location.href;

  if (currentUrl === lastUrl) {
    return;
  }

  lastUrl = currentUrl;
  injectAdHidingStyle();
}

function wrapHistoryMethod(methodName) {
  const originalMethod = history[methodName];

  history[methodName] = function wrappedHistoryMethod(...args) {
    const result = originalMethod.apply(this, args);
    runWhenUrlChanges();
    return result;
  };
}

function init() {
  injectAdHidingStyle();
  wrapHistoryMethod('pushState');
  wrapHistoryMethod('replaceState');
  window.addEventListener('popstate', runWhenUrlChanges);
  window.addEventListener('hashchange', runWhenUrlChanges);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
