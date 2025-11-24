const gallery = document.getElementById("gallery");
const modelCard = gallery.querySelector(".col");

modelCard.style.display = "none";

axios.get("https://lanciweb.github.io/demo/api/pictures/")
    .then(res => {

        const pictures = res.data;

        pictures.forEach(pic => {

            const clone = modelCard.cloneNode(true);
            clone.style.display = "block";

            clone.querySelector("p").textContent = pic.title;

            clone.querySelector("h3").textContent = "";

            clone.querySelector("img").src = pic.url;

            gallery.appendChild(clone);
        });
    })
    .catch(error => console.error("Errore API:", error));