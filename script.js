const searchInput = document.getElementById("searchInput");
const songCards = document.querySelectorAll(".song-card");

searchInput.addEventListener("keyup", function () {

    const searchTerm = searchInput.value.toLowerCase();

    songCards.forEach(card => {

        const songName = card.querySelector("h2").textContent.toLowerCase();

        if(songName.includes(searchTerm)){
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});