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

});

 function afficheLesProduits(tableaudeproduits) {

// je vais chercher ma section dans le document  
let section = document.getElementById("productsContainer");

//remise à zéro de la zone pour effacer d'eventuels anciens resultats et eviter que les nouvelles fiches à venir ne s'empilent 
section.innerHTML = "";

//Pour chaque produit present dans le tableau:
tableaudeproduits.forEach(produit => {

//je reconstruit sa petite carte de présentation a ce produit
let template=`<article class="product-card">
<a href="product.html?id=${produit.id}" class="product-link">
<div class="product-image">
<img src="${produit.thumbnail}" alt="${produit.title}">
</div>
            <div class="product-info">
              <p class="product-brand">${produit.brand}</p>
              <h3>${produit.title}</h3>
              <p class="product-description">${produit.description}</p>
              <div class="product-meta flex align-center space-between">
                <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> 2,83</span>
                <span class="product-stock">${produit.stock} en stock</span>
              </div>
              <p class="product-price">${produit.price} €</p>
            </div>
          </a>
          </article>`;
         // je l'ajoute à ma section pour l'afficher sur la page web
    section.innerHTML += template;
  });
}
 