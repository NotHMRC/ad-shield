// ==UserScript==
// @name         Ad-Shield Bypass Userscript
// @description  Userscript to prevent Ad-Shield from activating
// @match        *://*/*
// @run-at       document-start
// @grant        none
// @version      1.1
// @updateURL    https://codeberg.org/NotHMRC/ad-shield/raw/branch/main/ad-shield.user.js
// @downloadURL  https://codeberg.org/NotHMRC/ad-shield/raw/branch/main/ad-shield.user.js
// @namespace    https://codeberg.org/NotHMRC/ad-shield
// @homepageURL  https://codeberg.org/NotHMRC/ad-shield
// @supportURL   https://codeberg.org/NotHMRC/ad-shield/issues
// @author       NotHMRC
// @license      0BSD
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

  // fallback for when the script changes — stop the popup spam and redirection to error-report.com
  const realConfirm = window.confirm;
  window.confirm = function (msg) {
    if (!String(msg).includes("Please allow ads on this site"))
      return realConfirm.call(window, msg);
    window.navigation?.addEventListener("navigate", e => {
      if (e.navigationType === "reload" || e.destination.url.includes("error-report.com"))
        e.preventDefault();
    });
    return true;
  };
})();
