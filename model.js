const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");
const modal = document.getElementById("modal");
openBtn.addEventListener("click", () => {
  modal.classList.add("modal--active");
});
closeBtn.addEventListener("click", () => {
  modal.classList.remove("modal--active");
});
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("modal--active");
  }
});