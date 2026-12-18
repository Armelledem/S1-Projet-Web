
// on recup elements HTML
const conteneur = document.getElementById("race-container");
const bouton = document.getElementById("autre-race");


// fonction pour récupérer les races de chats
async function nouvelleRace() {

    conteneur.textContent = "Chargement...";

    try {



        // Requête à l'API pour récupérer les races de chats
        const reponse = await fetch(
            "https://api.thecatapi.com/v1/breeds",
            {
                headers: {  
                    // ma clé d'api
                    "x-api-key": "live_Elfq9Otsd3ZN3E6mH9WGriZhPn8vWPC7UZrBIawBi6IxiFKSV9CbLf82Gd7JvaJt"
                }
            }
        );
        
        if (!reponse.ok) {
            throw new Error("Erreur HTTP : " + reponse.status);
        }





        const races = await reponse.json();

        // choix d'une race aléatoire
        const race = races[Math.floor(Math.random() * races.length)];

        // vide le conteneur avant de remplir avec les infos de la race
        conteneur.innerHTML = "";

        // affiche le nom de la race
        const nom = document.createElement("h3");
        nom.textContent = race.name;

        // affiche le pays d'origine
        const origine = document.createElement("p");
        origine.textContent = "Origine : " + race.origin;

        // affiche le tempérament
        const temperament = document.createElement("p");
        temperament.textContent = "Caractère : " + race.temperament;

        // affiche durée de vie
        const vie = document.createElement("p");
        vie.textContent = "Espérance de vie : " + race.life_span + " ans";

        // affiche la description
        const description = document.createElement("p");
        description.textContent = race.description;

        // on ajoute les informations à la page
        conteneur.appendChild(nom);
        conteneur.appendChild(origine);
        conteneur.appendChild(temperament);
        conteneur.appendChild(vie);
        conteneur.appendChild(description);

    }

    catch (erreur) {

    console.log("Erreur :", erreur);
    conteneur.textContent = "Erreur : " + erreur.message;

    }

}


// bouton pour découvrir une autre race
bouton.addEventListener("click", nouvelleRace);


// On affiche une première race à l'ouverture
nouvelleRace();
