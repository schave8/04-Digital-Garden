const garden = document.getElementById("garden");

for (let i = 0; i < posts.length; i++) {
    const post = posts[i];

    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = post.title;

    const tags = document.createElement("span");
    tags.className = "tag";
    tags.textContent = "#" + post.tags.join(" #");

    card.appendChild(title);

    if (post.image) {
        const img = document.createElement("img");
        img.src = post.image;
        img.alt = post.title;
        img.onerror = function () {
            img.style.display = "none";
        };
        card.appendChild(img);
    }

    card.appendChild(tags);
    garden.appendChild(card);

    function colorFromTag(tag) {
        if (tag === "webpage aesthetics") return "pink";
        if (tag === "css") return "orange";
        if (tag === "html class groups") return "yellow";
        if (tag === "coding language") return "purple";
    }

    card.style.borderTop = "6px solid " + colorFromTag(post.tags[0]);

    card.addEventListener("click", function() {
        popupTitle.textContent = post.title;
        popupBody.textContent = post.body;
        popup.classList.remove("hidden");
    });
}

closePopup.addEventListener("click", function() {
    popup.classList.add("hidden");
});