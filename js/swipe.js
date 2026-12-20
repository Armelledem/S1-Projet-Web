
// recup des elements HTML
const chat = document.getElementById("chat");
const boutonOui = document.getElementById("oui");
const boutonNon = document.getElementById("non");


// recup des elements HTML pour afficher les infos de la race
const raceChat = document.getElementById("race-chat");
const origineChat = document.getElementById("origine-chat");
const caractereChat = document.getElementById("caractere-chat");
const esperanceChat = document.getElementById("esperance-chat");
const descriptionChat = document.getElementById("description-chat");

// recup du prenom et de l'age
const prenomChat = document.getElementById("prenom-chat");
const ageChat = document.getElementById("age-chat");


// liste des prenoms possibles
const prenoms = [
    "Mochi", "Simba", "Nala", "Luna", "Cookie",
    "Milo", "Chaussette", "Pixel", "Mimi", "Pistache",
    "Nougat", "Sushi", "Choupette", "Biscuit", "Oreo",
    "Plume", "Caramel", "Tigrou", "Moka", "Réglisse",
    "Peluche", "Pompon", "Cannelle", "Praline", "Vanille",
    "Bounty", "Nugget", "Panda", "Gizmo", "Oscar",
    "Léo", "Charlie", "Félix", "Tao", "Yuki",
    "Kira", "Rio", "Sacha", "Mango", "Kiwi",
    "Flocon", "Nuage", "Gribouille", "Pacha", "Bambou",
    "Chester", "Salem", "Merlin", "Gaston", "Poppy",
    "Litchi", "Tiramisu", "Pimousse", "Tofu", "Ravioli"
];




// recup des favoris
let likes = JSON.parse(localStorage.getItem("likes")) || [];

// URL des chat affiché en mémoire
let chatActuel = "";

// chat en cours de chargement ?
let chargement = false;

// infos du chat
let infosActuelles = null;


// recup un nouveau chat
async function nouveauChat() {

    // evite de lancer plusieurs requetes en meme temps
    if (chargement) {
        return;
    }

    chargement = true;
    boutonOui.disabled = true;
    boutonNon.disabled = true;


    try {

        const reponse = await fetch(
            "https://api.thecatapi.com/v1/images/search?has_breeds=1&include_breeds=1&mime_types=jpg,png",
            {
                headers: {
                    "x-api-key": "live_Elfq9Otsd3ZN3E6mH9WGriZhPn8vWPC7UZrBIawBi6IxiFKSV9CbLf82Gd7JvaJt"
                }
            }
        );

        // verif de la requette
        if (!reponse.ok) {
            throw new Error("Erreur lors du chargement");
        }

        const donnees = await reponse.json();
        console.log(JSON.stringify(donnees, null, 2));






        // on récupère l'URL et on affiche la photo
        chatActuel = donnees[0].url;
        chat.src = chatActuel;
        chat.alt = "Chat à découvrir";
        infosActuelles = null;


        // attribue un prenom et un age aleatoires
        const prenom = prenoms[Math.floor(Math.random() * prenoms.length)];
        const age = Math.floor(Math.random() * 12) + 1;

        prenomChat.textContent = prenom;
        ageChat.textContent = age + " ans";






        // On récupère les informations de la race
        const race = donnees[0].breeds && donnees[0].breeds[0];

        if (!race) {
            console.log("Pas de race disponible pour cette photo");
            return;
        }

        // On garde en mémoire les informations du chat
        infosActuelles = {
            url: chatActuel,
            prenom: prenom,
            age: age,
            race: race.name,
            origine: race.origin,
            caractere: race.temperament,
            esperance: race.life_span,
            description: race.description
        };


        
        // On affiche les informations
        raceChat.textContent = race.name;
        origineChat.textContent = "Origine : " + race.origin;
        caractereChat.textContent = "Caractère : " + race.temperament;
        esperanceChat.textContent = "Espérance de vie : " + race.life_span + " ans";
        descriptionChat.textContent = race.description;



    }

    catch (erreur) {

        console.log(erreur);

        chatActuel = "";
        chat.removeAttribute("src");

        alert("Impossible de charger un chat. Réessaie !");

    }

    finally {

        chargement = false;

        // reactivation des boutons si un chat est affiché
        boutonOui.disabled = !chatActuel;
        boutonNon.disabled = !chatActuel;

    }

}




// bouton passer
boutonNon.addEventListener("click", () => {

    nouveauChat();

});




// bouton like
boutonOui.addEventListener("click", () => {

    // bien affiché
    if (chatActuel === "" || chargement || !infosActuelles) {
        return;
    }

    // verif du chat pas déjà dans favori
    if (!likes.some((c) => c.url === chatActuel)) {
        likes.push(infosActuelles);
        localStorage.setItem("likes", JSON.stringify(likes));
    }

    // chat suivant
    nouveauChat();

});


// affiche deja un premier chat à 'louverture de la page
nouveauChat();
