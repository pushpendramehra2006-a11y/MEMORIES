console.log("Website Loaded");

const friends = [
    "Rahul",
    "Aman",
    "Vikas",
    "Mohit",
    "Rohit",
    "Suresh",
    "Pushpendra",
    "Nikhil"
];

/* SEARCH SUGGESTIONS */

function showSuggestions() {

    let input = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    let suggestions =
        document.getElementById("suggestions");

    suggestions.innerHTML = "";

    if (input === "") {
        suggestions.style.display = "none";
        return;
    }

    let filtered = friends.filter(friend =>
        friend.toLowerCase().includes(input)
    );

    filtered.forEach(friend => {

        let div = document.createElement("div");

        div.innerHTML = "👤 " + friend;

        div.className = "suggestion-item";

        div.onclick = function () {

            document.getElementById(
                "searchInput"
            ).value = friend;

            suggestions.style.display = "none";
        };

        suggestions.appendChild(div);
    });

    suggestions.style.display =
        filtered.length ? "block" : "none";
}

/* CLICK OUTSIDE SEARCH */

document.addEventListener("click", function (event) {

    let searchContainer =
        document.querySelector(".search-container");

    let suggestions =
        document.getElementById("suggestions");

    if (
        searchContainer &&
        !searchContainer.contains(event.target)
    ) {
        suggestions.style.display = "none";
    }

});

/* SETTINGS POPUP */

function openSettings() {

    document.getElementById(
        "settingsModal"
    ).style.display = "flex";
}

function closeSettings() {

    document.getElementById(
        "settingsModal"
    ).style.display = "none";
}

/* DARK MODE */

function darkMode() {

    document.body.style.backgroundColor =
        "#111827";

    document.body.style.color =
        "white";

    closeSettings();
}

/* LIGHT MODE */

function lightMode() {

    document.body.style.backgroundColor =
        "#f5f5f5";

    document.body.style.color =
        "black";

    closeSettings();
}