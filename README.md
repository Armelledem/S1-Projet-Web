# S1-Projet-Web

https://armelledem.github.io/S1-Projet-Web/





Catinder est un site que nous avons réalisé dans le cadre du projet de programmation web IMAC1.

Le concept est assez simple : c'est un tinder avec des chats! Le but est de pouvoir découvrir différents chats, les ajouter à ses favoris et, à travers le site, sensibiliser un peu à l'adoption animale.

## Le site

Il est composé de trois pages :

- **Accueil** : on y présente le projet, quelques chiffres sur l'adoption et une petite rubrique pour découvrir des races de chats.
- **Découvrir** : on peut faire défiler des profils de chats et ajouter ceux qu'on aime à ses favoris.
- **Favoris** : on retrouve les chats qu'on a sélectionnés et leurs informations.

Il y a aussi un petit formulaire de contact accessible depuis chaque page.

## Comment ça fonctionne ?

Le site a été codé en HTML, CSS et JavaScript, sans framework.

On utilise [TheCatAPI](https://thecatapi.com/) pour récupérer les photos et les informations sur les races. Les favoris sont sauvegardés dans le navigateur grâce au `localStorage`.

## Organisation des fichiers

```text
Catinder/
├── index.html
├── swipe.html
├── favoris.html
├── css/
│   └── style.css
└── js/
    ├── accueil.js
    ├── swipe.js
    ├── favoris.js
    └── contact.js
```

## Pour lancer le site

Il suffit d'ouvrir `index.html` dans un navigateur. Il faut simplement une connexion Internet pour charger les données de l'API.

Petite précision : les profils sont fictifs, les prénoms et les âges sont générés aléatoirement. 