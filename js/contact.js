// recup des elements HTML
const boutonContact = document.getElementById("ouvrir-contact");
const fenetreContact = document.getElementById("fenetre-contact");
const boutonFermer = document.getElementById("fermer-contact");

// ouvre la fenetre
boutonContact.addEventListener("click", () => {
    fenetreContact.style.display = "block";
});

// ferme la fenetre
boutonFermer.addEventListener("click", () => {
    fenetreContact.style.display = "none";
});