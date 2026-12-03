// The site's script (the living background is in art.js). Everything works without it.
// 1. Email box: open the visitor's mail app with a properly encoded mailto: link, and show the address
//    and a Gmail link under the box in case no mail app opens (nothing goes to a server).
// 2. Phone menu: make the page behind it inert while open; close it with Escape or when a link is followed.
(function () {
  document.querySelectorAll("form.email-box").forEach(function (form) {
    var to = form.getAttribute("data-email");
    var field = form.querySelector('input[type="text"]');
    var subject = form.getAttribute("data-subject");
    var status = form.querySelector(".email-box-status");

    function link(href, text, newTab) {
      var a = document.createElement("a");
      a.href = href;
      a.textContent = text;
      if (newTab) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        var note = document.createElement("span");
        note.className = "visually-hidden";
        note.textContent = " (opens in a new tab)";
        a.append(note);
      }
      return a;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var body = field.value.trim();
      if (!body) { field.focus(); return; }

      var query = "subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      var gmail = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(to) +
        "&su=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

      // Browsers can't tell us whether a mail app really opened, so the way out is always shown.
      status.textContent = "";
      status.append(
        "If your mail app didn’t open, email ",
        link("mailto:" + to + "?" + query, to),
        " or ",
        link(gmail, "open it in Gmail", true),
        "."
      );
      window.location.href = "mailto:" + to + "?" + query;
    });
  });

  var menu = document.querySelector("details.menu");
  if (menu) {
    // While the full-screen menu is open, the page behind it is inert: Tab stays in the menu (WCAG 2.4.11).
    var behind = document.querySelectorAll("main, .footer");
    menu.addEventListener("toggle", function () {
      behind.forEach(function (el) { el.inert = menu.open; });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        menu.querySelector("summary").focus();
      }
    });
    menu.querySelectorAll(".menu-links a").forEach(function (link) {
      link.addEventListener("click", function () { menu.open = false; });
    });
  }
})();
