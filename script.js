const items = {
    "MacBook": {
        image: "macbook.png",
        category: "School",
        description: "I use my MacBook for completing my class assignments with using all the adobe programs as well as non adobe programs too."
    },

    "Sketchbook": {
        image: "sketchbook.jpeg",
        category: "School",
        description: "I carry my sketchbook to draw, brainstorm, and develop new ideas."
    },

    "Pencil Case": {
        image: "pencil case.jpeg",
        category: "School",
        description: "My pencil case carries the materials I need for sketching and taking notes."
    },

    "iPhone": {
        image: "phone.png",
        category: "Daily",
        description: "I use my phone to communicate and scroll through social media."
    },

    "Wallet": {
        image: "wallet.jpeg",
        category: "Daily",
        description: "My wallet holds my cards, money, and other daily stuff."
    },

    "Keys": {
        image: "keys.jpeg",
        category: "Daily",
        description: "My keys are is something I always need so I can acceess my home."
    },

    "AirPods": {
        image: "airpods.jpeg",
        category: "Personal",
        description: "I use my AirPods to listen to music while commuting and working on projects."
    },

    "Gum": {
        image: "gum.png",
        category: "Personal",
        description: "I like keeping gum in my bag throughout my daily life."
    }
};

const objects = document.querySelectorAll(".object");

objects.forEach(function(object) {
    const name = object.querySelector("span").textContent.trim();

    if (items[name]) {
        object.querySelector("img").src = "images/" + items[name].image;
    }

    object.addEventListener("click", function() {
        window.location.href =
            "object.html?item=" + encodeURIComponent(name);
    });
});

const params = new URLSearchParams(window.location.search);
const name = params.get("item");

if (items[name] && document.querySelector("#object-title")) {

    document.querySelector("#object-title").textContent =
        name.toUpperCase();

    document.querySelector("#object-image").src =
        "images/" + items[name].image;

    document.querySelector("#object-image").alt = name;

    document.querySelector("#object-category").textContent =
        items[name].category.toUpperCase();

    document.querySelector("#object-description").textContent =
        items[name].description;
}