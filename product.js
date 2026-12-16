 //on recupere les infos de l'id dans l'adresse de la page internet
const params = new URLSearchParams(document.location.search)
const productId = params.get("id")

//on charge les données depuis le fichier json
fetch(`data/smartphones/products.json`)
  .then((res) => res.json())
  .then((data) => {
    console.log(products)
 let products = data.products
// une fois que j'ai ma data , je filtre pour ne garder que LE produit que je souhaite afficher
// je prends les smartphones un par un :
products.forEach(product=> {
// si toi produit tu as l'id qui m'interesse je t'affiche :
if(productId == product.id){
// je t'affiche
console.log(product)
afficheLeProduit(product)
        }
    })  
})


// role : affiche le détail du produit dans une section qui a l'id détail
// parametre : p, l'objet produit qui m'interesse
//retour: aucun
function afficheLeProduit(product){
    // recuperer la bonne section dans le document
    let container = document.querySelector(".product-layout")
    container.innerHTML= `
      <section class="product-gallery" aria-label="Images du produit">
        <div class="product-main-image">
          <img src="${product.thumbnail}" alt="iPhone 5s, vue principale">
        </div>
        <div class="product-thumbnails" aria-label="Autres vues du produit">
          <img src="${product.thumbnail}" alt="iPhone 5s, vue 1">
          <img src="${product.thumbnail}" alt="iPhone 5s, vue 2">
          <img src="${product.thumbnail}" alt="iPhone 5s, vue 3">
        </div>
      </section>

      <section class="product-summary">
        <p class="product-brand">Apple</p>
        <h1 id="product-title">iPhone 5s</h1>

        <div class="product-rating" aria-label="Note : 2,83 sur 5">
          <span class="rating-stars" aria-hidden="true">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-regular fa-star"></i>
            <i class="fa-regular fa-star"></i>
          </span>
          <span>2,83 / 5</span>
        </div>

        <p class="product-price">199,99&nbsp;€</p>
        <p class="product-availability"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock — 25 disponibles</p>
        <p class="product-short-description">L’iPhone 5s est un smartphone classique, réputé pour son format compact et ses fonctionnalités avancées à sa sortie. Bien qu’il s’agisse d’un modèle ancien, il offre toujours une expérience utilisateur fiable.</p>

        <div class="product-purchase">
          <div class="product-quantity">
            <label for="quantity">Quantité</label>
            <input id="quantity" name="quantity" type="number" min="1" max="25" value="1">
          </div>
          <button class="button button-primary product-add-button" type="button">
            <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
            Ajouter au panier
          </button>
        </div>
        <p class="product-reference">Référence produit : 121</p>
      </section>
    </article>
}    `
//  on remplace les infos comme la marque, titre, prix, stock, description, référence

//Sélectionne l'élément HTML ayant la classe product-brand et y insère le nom de la marque
 document.querySelector(".product-brand").textContent = product.brand;
 
 //Sélectionne l'élément ayant l'identifiant unique id qui est le "product-title" et affiche le titre du produit
 document.querySelector("#product-title").textContent = product.title; 

//Cette ligne va prendre le prix du produit, et y ajouter le symbole « € » à la fin et l'afficher sur la page web
 document.querySelector(".product-price").textContent = `${product.price}€`;

 //limite la quantité commandable par rapport au nombre d'articles disponibles en stock.
document.querySelector("#quantity").max = product.stock; 

//affiche la courte description du produit sur la page.
document.querySelector(".product-short-description").textContent = product.description;

//affiche la référence du produit pour l'identifier   
document.querySelector(".product-reference").textContent = `Référence produit : ${product.id}`; 

}


