 // on nomme le nom du dossier où sont rangées toutes les informations des téléphones
  
const folderName = "smartphones";
 // on prepare un panier vide qui va servir à stocker la liste des téléphones plus tard 
 let products;
//on envoie le navigateur chercher le fichier JSON contenant tous les téléphones
 fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
//on affiche les données
  console.log(data);
  products = data.products;
  afficheLesProduits(products)

})








  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
function afficheLesProduits(tableaudeproduits) {
     
    // je vais chercher ma section dans le document : 
    let section = document.getElementById("productsContainer")
    section.innerHTML = ""

    //Pour chaque produit:
    tableaudeproduits.forEach(produit => {
         //je reconstruit sa petite carte a ce produit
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
              <p class="product-price">${produit.price}</p>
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
    //je l'ajoute à ma section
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

  

      