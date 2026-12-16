 // on nomme le nom du dossier où sont rangées toutes les informations des téléphones
  const folderName = "smartphones";

 // on prepare un panier vide qui va servir à stocker la liste des téléphones plus tard 
 let products;

//on envoie le navigateur chercher le fichier JSON contenant tous les téléphones
 fetch(`data/${folderName}/products.json`)

 //dès qu'il a trouvé le fichier on lui demande de le traduire pour qu'il soit lisible par le code
 .then(res => res.json())
 
//une fois que les données sont prêtes et traduites :
 .then(data => {
 
//on affiche le contenu du fichier dans la console
  console.log(data);

//on range la liste des telephones dans notre panier vide preparé au debut
  products = data.products;

  //afficher les telephones sur la page web     
  afficheLesProduits(products)
})

  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
function afficheLesProduits(tableaudeproduits) {

     // je vais chercher ma section dans le document (reperer l'endroit exact sur la page html où l'on veut afficher nos telephones)
    let section = document.getElementById("productsContainer")

     //remise à zéro de la zone pour effacer d'eventuels anciens resultats et eviter que les nouvelles fiches à venir ne s'empilent 
section.innerHTML = ""

     //Pour chaque produit present dans le tableau:
    tableaudeproduits.forEach(produit => {

      // Initialise la chaîne de caractères HTML (template) / gabarit de la carte produit

         //je reconstruit sa petite carte de présentation a ce produit
         let template=`<article class="product-card">


          <a href="product.html" class="product-link">
            <div class="product-image">
              <img src="${produit.thumbnail}" alt="${produit.title}">

            </div>
            <div class="product-info">
              <p class="product-brand">Apple</p>
              <h3>${produit.title}</h3>
              <p class="product-description">${produit.description}</p>
              <div class="product-meta flex align-center space-between">
                <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> 2,83</span>
                <span class="product-stock">${produit.stock}</span>
              </div>
              <p class="product-price">${produit.price} € </p>
            </div>
          </a>
          <!-- Boutton des favoris -->
          <div class="favorite-button-wrapper hidden">
            <button class="favorite-button" type="button" aria-label="Ajouter iPhone 5s aux favoris">
              <i class="fa-regular fa-heart" aria-hidden="true"></i>
              <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
            </button>
          </div>
        </article>`
    //je l'ajoute à ma section pour l'afficher sur la page web à la suite des autres sans effacer les precedentes
        section.innerHTML += template

    });
   
};
/*
function trierlesproduits (produits, filtre) {
    if (filtre === "smartphone ") {
        return produits.filter(p => { return p.category == "smartphone media" })
    } else if (filtre === "data/smartphones/media/iphone-5s") {
        return produits.filter(p => { return p.category == "smartphone media" })
    } else if (filtre === "data/smartphones/media/iphone-6") {
        return produits.filter(p => { return p.category == "smartphone media" })
    } else if (filtre === "data/smartphones/media/iphone-13-prolery") {
        return produits.filter(p => { return p.category == "smartphone media" })
    } else {
        return produits
    }
}*/

  

      