
// recup les favoris depuis le localStorage
let likes = (JSON.parse(localStorage.getItem("likes")) || []).filter((c) => typeof c === "object");

const conteneur = document.getElementById("favoris");
const panneau = document.getElementById("details");


// Affichage des favoris
function afficherFavoris() {

    conteneur.innerHTML = "";

    if (likes.length === 0) {
        conteneur.textContent = "Tu n'as pas encore de favoris.";
        return;
    }

    // chaque élément est maintenant un objet "chat", plus une simple URL
    likes.forEach((chat) => {

        const carte = document.createElement("div");
        carte.classList.add("carte-chat");

        const img = document.createElement("img");
        img.src = chat.url;                      // on prend l'URL dans l'objet
        img.alt = "Chat dans mes favoris";

        // NOUVEAU : bouton pour voir les détails
        const boutonDetails = document.createElement("button");
        boutonDetails.textContent = "Voir plus de détails";
        boutonDetails.addEventListener("click", () => {
            afficherDetails(chat);
        });

        const bouton = document.createElement("button");
        bouton.textContent = "Retirer des favoris";

        bouton.addEventListener("click", () => {

            // on compare les URLs des objets
            likes = likes.filter((like) => like.url !== chat.url);

            localStorage.setItem("likes", JSON.stringify(likes));

            // si on retire le chat affiché dans le panneau, on le ferme
            if (!panneau.hidden && document.getElementById("details-photo").src === chat.url) {
                panneau.hidden = true;
            }

            afficherFavoris();
        });

        carte.appendChild(img);
        carte.appendChild(boutonDetails);
        carte.appendChild(bouton);

        conteneur.appendChild(carte);
    });
}



function afficherDetails(chat) {
    document.getElementById("details-photo").src = chat.url;
    document.getElementById("details-prenom").textContent = chat.prenom + ", " + chat.age + " ans";
    document.getElementById("details-race").textContent = chat.race;
    document.getElementById("details-origine").textContent = "Origine : " + chat.origine;
    document.getElementById("details-caractere").textContent = "Caractère : " + chat.caractere;
    document.getElementById("details-esperance").textContent = "Espérance de vie : " + chat.esperance + " ans";
    document.getElementById("details-description").textContent = chat.description;
    panneau.hidden = false;
}

likes.forEach((chat) => {
    const carte = document.createElement("div");

    const img = document.createElement("img");
    img.src = chat.url;
    img.width = 100;

    const bouton = document.createElement("button");
    bouton.textContent = "Voir plus de détails";
    bouton.addEventListener("click", () => afficherDetails(chat));

    carte.append(img, bouton);
    conteneur.appendChild(carte);
});



// affiche les favoris
afficherFavoris();