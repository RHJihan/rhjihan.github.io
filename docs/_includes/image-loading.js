// Tracks the loading state of every image so CSS can show a skeleton until it
// arrives (_sass/components/_skeleton.scss). Inlined in <head>: the listeners
// must exist before the first <img> is parsed, or early loads would be missed.
//   <html class="track-images">  this script ran, so states will be reported
//   <img class="is-loaded">      the image is ready to show
//   <img class="is-failed">      the image could not be loaded
(function () {
  function report(event) {
    var el = event.target;
    if (el && el.tagName === "IMG") {
      el.classList.add(event.type === "load" ? "is-loaded" : "is-failed");
    }
  }
  // load and error do not bubble, so listen in the capture phase.
  document.addEventListener("load", report, true);
  document.addEventListener("error", report, true);
  document.documentElement.classList.add("track-images");
})();
