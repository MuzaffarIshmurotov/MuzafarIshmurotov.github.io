document.querySelectorAll(".case-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const caseStudy = button.closest(".case-study");
    const isOpen = caseStudy.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});
