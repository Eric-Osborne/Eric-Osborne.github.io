/*
 * Two jump buttons in the cookie's card: to the top of the page, and to the bottom. They close the card first, then go.
 * It leaves cookie.js as the pattern has it. Load it after cookie.js. Nothing is kept and nothing is asked for.
 */
(function () {
  "use strict";
  function add() {
    var card = document.querySelector("dialog.cookie-card");
    var head = card && card.querySelector(".cookie-head");
    if (!head || card.querySelector(".cookie-jumps")) return;
    var row = document.createElement("div");
    row.className = "cookie-jumps";
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", "Move on this page");
    [
      ["Jump to the top", 0],
      ["Jump to the bottom", 1],
    ].forEach(function (to) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = to[0];
      b.addEventListener("click", function () {
        card.close();
        var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        /* After the card has given the focus back, or the browser would scroll to the button instead. */
        setTimeout(function () {
          scrollTo({ top: to[1] ? document.documentElement.scrollHeight : 0, behavior: still ? "auto" : "smooth" });
        }, 0);
      });
      row.appendChild(b);
    });
    head.after(row);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add);
  else add();
})();
