
async function nouveauChat() {

    const reponse = await fetch(
        "https://api.thecatapi.com/v1/images/search"
    );

    const donnees = await reponse.json();

    document.getElementById("chat").src = donnees[0].url;
}

// On récupère un premier chat dès l'ouverture de la page
nouveauChat();





// Bouton passer
document.getElementById("non").onclick = nouveauChat;




// Bouton aimer
document.getElementById("oui").onclick = () => {

    likes.push(document.getElementById("chat").src);

    afficherFavoris();
    nouveauChat();

};

const likes = JSON.parse(localStorage.getItem("likes")) || [];

document.getElementById("oui").onclick = () => {
  likes.push(document.getElementById("chat").src);
  localStorage.setItem("likes", JSON.stringify(likes));
  nouveauChat();
};

