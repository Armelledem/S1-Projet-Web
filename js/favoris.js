
// recup les favoris depuis le localStorage
let likes = JSON.parse(localStorage.getItem("likes")) || [];

const conteneur = document.getElementById("favoris");


// affichage des favoris
function afficherFavoris() {

    // vide le conteneur avant de le remplir
    conteneur.innerHTML = "";

    // si aucun favori
    if (likes.length === 0) {

        conteneur.textContent = "Tu n'as pas encore de favoris.";
        return;

    }

    // parcours tous les chats favoris et les affiche
    likes.forEach((url) => {

        // carte cree pour chaque chat
        const carte = document.createElement("div");
        carte.classList.add("carte-chat");

        // on cree l'image
        const img = document.createElement("img");
        img.src = url;
        img.alt = "Chat dans mes favoris";

        // bouton pour supprimer
        const bouton = document.createElement("button");
        bouton.textContent = "Retirer des favoris";

        // quand on clique :
        bouton.addEventListener("click", () => {

            // retire le chat
            likes = likes.filter((like) => like !== url);

            // maj du localStorage
            localStorage.setItem("likes", JSON.stringify(likes));

            // actualise l'affichage
            afficherFavoris();

        });

        // ajoute l'elem a la carte
        carte.appendChild(img);
        carte.appendChild(bouton);

        //  ajoute la carte au conteneur
        conteneur.appendChild(carte);

    });

}


// affiche les favoris
afficherFavoris();
