const gallery = document.getElementById("gallery");
const modelCard = gallery.querySelector(".col");

modelCard.style.display = "none";

axios.get("https://lanciweb.github.io/demo/api/pictures/")
    .then(res => {
        const pictures = res.data;

        pictures.forEach(pic => {
            const clone = modelCard.cloneNode(true);
            clone.style.display = "block";

            // Titolo in h3, maiuscolo e grassetto
            clone.querySelector("h3").textContent = pic.title.toUpperCase();
            clone.querySelector("h3").style.fontWeight = "bold";

            // Data in p
            clone.querySelector("p").textContent = pic.date;

            // Aggiorna l'immagine
            clone.querySelector("img").src = pic.url;

            // Event listener per aprire overlay cliccando l'immagine
            clone.querySelector("img").addEventListener("click", () => {
                overlayImg.src = pic.url;
                overlay.classList.remove("hidden");
            });

            gallery.appendChild(clone);
        });
    })
    .catch(error => console.error("Errore API:", error));

// Funzionalità overlay
const overlay = document.getElementById("overlay");
const overlayImg = document.getElementById("overlay-img");
const closeBtn = document.getElementById("close-btn");

// Chiudi overlay
closeBtn.addEventListener("click", () => {
    overlay.classList.add("hidden");
});