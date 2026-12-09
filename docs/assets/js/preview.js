// Opens links marked with data-preview in an overlay (<dialog> with an iframe)
// instead of leaving the page. The iframe is created on first open, so nothing
// is loaded from the embedded site until the visitor asks for it.
(function () {
  "use strict";

  var links = document.querySelectorAll("a[data-preview]");
  if (!links.length || typeof HTMLDialogElement === "undefined") return; // plain links still work

  var dialog, frame, heading, external;

  function build() {
    dialog = document.createElement("dialog");
    dialog.className = "preview";
    dialog.setAttribute("aria-labelledby", "preview-title");
    dialog.innerHTML =
      '<div class="preview__bar">' +
        '<h2 class="preview__title" id="preview-title"></h2>' +
        '<a class="preview__action" data-preview-external>' +
          '<i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>' +
          '<span class="visually-hidden">Open in a new page</span></a>' +
        '<button class="preview__action" type="button" data-preview-close>' +
          '<i class="fa-solid fa-xmark" aria-hidden="true"></i>' +
          '<span class="visually-hidden">Close preview</span></button>' +
      "</div>" +
      '<iframe class="preview__frame" referrerpolicy="no-referrer"></iframe>';
    document.body.appendChild(dialog);

    frame = dialog.querySelector("iframe");
    heading = dialog.querySelector(".preview__title");
    external = dialog.querySelector("[data-preview-external]");

    dialog.querySelector("[data-preview-close]").addEventListener("click", function () {
      dialog.close();
    });
    // A click on the backdrop lands on the <dialog> element itself.
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () {
      document.documentElement.classList.remove("has-preview");
    });
  }

  function open(link) {
    if (!dialog) build();
    var title = link.getAttribute("data-preview-title") || link.textContent.trim();
    var src = link.getAttribute("data-preview");
    heading.textContent = title;
    frame.title = title;
    external.href = link.href;
    if (frame.getAttribute("src") !== src) frame.setAttribute("src", src);
    document.documentElement.classList.add("has-preview");
    dialog.showModal(); // traps focus, closes on Esc, returns focus to the link
  }

  Array.prototype.forEach.call(links, function (link) {
    link.addEventListener("click", function (event) {
      // Let modified clicks (new tab, new window, download) behave normally.
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      open(link);
    });
  });
})();
