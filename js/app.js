// SP Siam Ahmed — All Websites: hub behaviour.
// - Mobile nav toggle (all pages)
// - Live search + group filter + result count (index.html only)
// - Footer year (all pages)
// No external requests. No tracking.

(function () {
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Directory search + filters (index.html only)
  var searchInput = document.getElementById("site-search");
  if (!searchInput) return;

  var clearBtn = document.getElementById("search-clear");
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
  var groups = Array.prototype.slice.call(document.querySelectorAll(".group"));
  var countEl = document.getElementById("result-count");
  var noResults = document.getElementById("no-results");
  var total = cards.length;
  var activeGroup = "all";

  function normalise(text) {
    return (text || "").toLowerCase().trim();
  }

  function update() {
    var q = normalise(searchInput.value);
    var shown = 0;

    cards.forEach(function (card) {
      var name = normalise(card.getAttribute("data-name"));
      var domain = normalise(card.getAttribute("data-domain"));
      var group = card.getAttribute("data-group");
      var matchesQuery = !q || name.indexOf(q) !== -1 || domain.indexOf(q) !== -1;
      var matchesGroup = activeGroup === "all" || group === activeGroup;
      var visible = matchesQuery && matchesGroup;
      card.style.display = visible ? "" : "none";
      if (visible) shown += 1;
    });

    groups.forEach(function (group) {
      var anyVisible = Array.prototype.some.call(
        group.querySelectorAll(".card"),
        function (card) { return card.style.display !== "none"; }
      );
      group.style.display = anyVisible ? "" : "none";
    });

    if (countEl) {
      countEl.innerHTML = "Showing <strong>" + shown + "</strong> of <strong>" + total + "</strong> websites";
    }
    if (noResults) noResults.style.display = shown === 0 ? "block" : "none";
    if (clearBtn) clearBtn.style.display = searchInput.value ? "block" : "none";
  }

  searchInput.addEventListener("input", update);

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      searchInput.value = "";
      searchInput.focus();
      update();
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      activeGroup = chip.getAttribute("data-filter") || "all";
      chips.forEach(function (c) {
        c.setAttribute("aria-pressed", c === chip ? "true" : "false");
      });
      update();
    });
  });

  update();
})();
