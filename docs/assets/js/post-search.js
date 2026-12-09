// Filters the post cards on the blog index as the visitor types.
(function () {
  "use strict";

  var form = document.querySelector("[data-post-search]");
  if (!form) return;

  var input = form.querySelector("input");
  var status = document.querySelector("[data-search-status]");
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-search-item]"));
  var haystacks = items.map(function (item) { return item.textContent.toLowerCase(); });

  function filter() {
    var terms = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    var shown = 0;
    items.forEach(function (item, i) {
      var match = terms.every(function (term) { return haystacks[i].indexOf(term) !== -1; });
      item.hidden = !match;
      if (match) shown++;
    });
    if (!terms.length) {
      status.textContent = "";
    } else if (shown === 0) {
      status.textContent = "No posts found.";
    } else {
      status.textContent = shown + (shown === 1 ? " post found." : " posts found.");
    }
  }

  form.hidden = false;
  form.addEventListener("submit", function (event) { event.preventDefault(); });
  input.addEventListener("input", filter);
})();
