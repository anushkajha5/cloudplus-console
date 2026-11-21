(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var panel = document.getElementById("nav-panel");
  var dialog = document.getElementById("lightbox");
  var dialogImg = document.getElementById("lightbox-img");
  var dialogCaption = document.getElementById("lightbox-caption");
  var shots = Array.prototype.slice.call(document.querySelectorAll(".shot"));
  var index = 0;
  var opener = null;

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  function setMenu(open) {
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.querySelector(".nav-toggle-label").textContent = open ? "Close" : "Menu";
    panel.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  }

  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) setMenu(false);
    });
  }

  function showShot(next) {
    if (!shots.length || !dialogImg || !dialogCaption) return;
    index = (next + shots.length) % shots.length;
    var image = shots[index].querySelector("img");
    var caption = shots[index].querySelector("figcaption");
    dialogImg.src = image.currentSrc || image.src;
    dialogImg.alt = image.alt;
    dialogCaption.textContent = caption ? caption.innerText.replace(/\s+/g, " ").trim() : image.alt;
  }

  function openShot(i) {
    if (!dialog || typeof dialog.showModal !== "function") return;
    opener = shots[i].querySelector(".shot-open");
    showShot(i);
    if (!dialog.open) dialog.showModal();
  }

  shots.forEach(function (shot, i) {
    var button = shot.querySelector(".shot-open");
    if (!button) return;
    button.addEventListener("click", function () {
      openShot(i);
    });
  });

  if (dialog) {
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });

    dialog.querySelectorAll("button").forEach(function (button) {
      button.addEventListener("click", function () {
        if (button.hasAttribute("data-close")) {
          dialog.close();
          return;
        }
        var dir = Number(button.getAttribute("data-dir"));
        if (dir) showShot(index + dir);
      });
    });

    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        showShot(index + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showShot(index - 1);
      }
    });

    dialog.addEventListener("close", function () {
      if (dialogImg) dialogImg.removeAttribute("src");
      if (opener) opener.focus();
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
