for (const gallery of document.querySelectorAll("[data-project-gallery]")) {
  const slides = gallery.querySelectorAll("[data-project-slide]");
  const controls = gallery.querySelector("[data-gallery-controls]");
  const position = controls.querySelector("[data-gallery-position]");
  const caption = controls.querySelector("[data-gallery-caption]");
  let current = 0;

  function move(step) {
    slides[current].removeAttribute("data-active");
    current = (current + step + slides.length) % slides.length;
    const slide = slides[current];
    gallery.dataset.direction = step < 0 ? "previous" : "next";
    slide.setAttribute("data-active", "");
    position.textContent = `${current + 1} / ${slides.length}`;
    caption.textContent = slide.querySelector("img").alt;
  }

  controls.querySelector("[data-gallery-previous]").addEventListener("click", () => move(-1));
  controls.querySelector("[data-gallery-next]").addEventListener("click", () => move(1));
  controls.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  });
  controls.hidden = false;
}
