// Replaces the Codeforces profile link text with the live max rating.
// If the request fails the link keeps its fallback text.
(function () {
  "use strict";

  var el = document.querySelector("[data-codeforces-handle]");
  if (!el || !window.fetch) return;

  var handle = el.getAttribute("data-codeforces-handle");
  fetch("https://codeforces.com/api/user.info?handles=" + encodeURIComponent(handle))
    .then(function (response) { return response.json(); })
    .then(function (data) {
      var user = data.status === "OK" && data.result && data.result[0];
      if (user && user.maxRating) el.textContent = user.maxRating;
    })
    .catch(function () { /* keep the fallback link text */ });
})();
