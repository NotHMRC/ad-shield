// ==UserScript==
// @name         Ad-Shield Bypass Userscript
// @match        *://*/*
// @run-at       document-start
// @grant        none
// ==/UserScript==
(() => {
  const RealFunction = window.Function;
  function GuardedFunction(...args) {
    const body = args[args.length - 1];
    if (typeof body === "string" && body.includes("error-report.com")) {
      return function (done) { if (typeof done === "function") done(); };
    }
    return RealFunction(...args);
  }
  GuardedFunction.prototype = RealFunction.prototype;

  const swap = (obj, key) => Object.defineProperty(obj, key, {
    value: GuardedFunction,
    writable: true,
    configurable: true,
  });
  swap(window, "Function");
  swap(RealFunction.prototype, "constructor");
})();
