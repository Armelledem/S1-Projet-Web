const likes = JSON.parse(localStorage.getItem("likes")) || [];
const conteneur = document.getElementById("favoris");

likes.forEach((url) => {
  const img = document.createElement("img");
  img.src = url;
  img.width = 100;
  conteneur.appendChild(img);
});