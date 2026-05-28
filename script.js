const sheets = [...document.querySelectorAll(".sheet")];
const tabs = [...document.querySelectorAll(".tab")];
const controls = [...document.querySelectorAll("[data-step]")];
const indicator = document.querySelector("#page-indicator");

let currentPage = 0;
let isAnimating = false;

function setPage(nextPage) {
  if (isAnimating || nextPage === currentPage) return;

  const boundedPage = Math.max(0, Math.min(sheets.length - 1, nextPage));
  if (boundedPage === currentPage) return;

  const leaving = sheets[currentPage];
  const entering = sheets[boundedPage];

  isAnimating = true;
  leaving.classList.add("is-leaving");
  leaving.classList.remove("is-active");
  entering.classList.add("is-active");

  currentPage = boundedPage;
  updateNavigation();

  window.setTimeout(() => {
    leaving.classList.remove("is-leaving");
    isAnimating = false;
  }, 540);
}

function updateNavigation() {
  tabs.forEach((tab, index) => {
    tab.classList.toggle("is-active", index === currentPage);
  });

  indicator.textContent = `${String(currentPage + 1).padStart(2, "0")} / ${String(sheets.length).padStart(2, "0")}`;
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    setPage(Number(tab.dataset.target));
  });
});

controls.forEach((control) => {
  control.addEventListener("click", () => {
    setPage(currentPage + Number(control.dataset.step));
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") setPage(currentPage + 1);
  if (event.key === "ArrowLeft") setPage(currentPage - 1);
});
