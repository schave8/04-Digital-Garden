const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const popupBody = document.getElementById("popupBody");
const closePopup = document.getElementById("closePopup");

const flowers = document.querySelectorAll(".flower");

flowers.forEach(flower => {
  flower.addEventListener("click", () => {
    const id = flower.dataset.id;
    const post = posts.find(p => p.id == id);

    if (post) {
      popupTitle.textContent = post.title;
      popupBody.textContent = post.body;
      popup.classList.remove("hidden");
    }
  });
});

closePopup.addEventListener("click", () => {
  popup.classList.add("hidden");
});

function revealFlowers() {
  flowers.forEach((flower) => {
    const rect = flower.getBoundingClientRect();

    if (rect.top < window.innerHeight * 0.9) {
      flower.classList.add("bloom");
    }
  });
}

window.addEventListener("scroll", revealFlowers);
window.addEventListener("load", revealFlowers);