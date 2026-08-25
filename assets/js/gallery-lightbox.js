(function () {
  var triggers = Array.prototype.slice.call(
    document.querySelectorAll("[data-gallery-trigger]"),
  );
  var lightbox = document.getElementById("lightbox");
  if (!triggers.length || !lightbox) return;

  var lightboxImg = document.getElementById("lightbox-img");
  var closeBtn = lightbox.querySelector(".lightbox__close");
  var prevBtn = lightbox.querySelector(".lightbox__prev");
  var nextBtn = lightbox.querySelector(".lightbox__next");

  var currentIndex = 0;
  var lastFocused = null;

  function openAt(index) {
    currentIndex = (index + triggers.length) % triggers.length;
    var link = triggers[currentIndex];
    var img = link.querySelector("img");

    lightboxImg.src = link.getAttribute("href");
    lightboxImg.alt = img ? img.alt : "";
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    closeBtn.focus();
  }

  function close() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.classList.remove("lightbox-open");
    if (lastFocused) lastFocused.focus();
  }

  triggers.forEach(function (trigger, index) {
    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      lastFocused = trigger;
      openAt(index);
    });
  });

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", function () {
    openAt(currentIndex - 1);
  });
  nextBtn.addEventListener("click", function () {
    openAt(currentIndex + 1);
  });

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) close();
  });

  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") openAt(currentIndex - 1);
    if (e.key === "ArrowRight") openAt(currentIndex + 1);
  });
})();
