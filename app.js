/* Rimböck – mobile Navigation + Jobs-Akkordeon
   (Kein Tracking, keine Cookies. Falls später Matomo ergänzt wird,
    hier das Snippet einbinden und den Datenschutz aktualisieren.) */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    // Mobile-Menü
    var burger = document.getElementById("burger"), nav = document.getElementById("mainnav");
    if (burger && nav) burger.addEventListener("click", function () { nav.classList.toggle("open"); });


    // Jobs: Link auf eine Stelle (z. B. /jobs#pflasterer) klappt sie direkt auf
    function openJob() {
      var id = decodeURIComponent(window.location.hash.slice(1));
      var el = id && document.getElementById(id);
      if (el && el.tagName === "DETAILS") { el.open = true; el.scrollIntoView({ block: "start" }); }
    }
    openJob();
    window.addEventListener("hashchange", openJob);
  });
})();
