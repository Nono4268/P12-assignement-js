 //on recupere les infos de l'id dans l'adresse de la page internet
const params = new URLSearchParams(document.location.search);
const productId = params.get("id");

//on charge les données depuis le fichier json
fetch(`data/smartphones/products.json`)
  .then((res) => res.json())
  .then((data) => {
     let products = data.products;
    console.log(products);
// une fois que j'ai ma data , je filtre pour ne garder que le produit que je souhaite afficher
// je prends les smartphones un par un :
products.forEach(product=> {
// si toi produit tu as l'id qui m'interesse je t'affiche :
if(productId == product.id){
// je t'affiche
console.log(product);
afficheLeProduit(product);
        }
    });  
});


// role : affiche le détail du produit dans la section product-layout
// parametre : product, l'objet produit qui m'interesse
//retour: aucun
function afficheLeProduit(product){
    // recuperer la bonne section dans le document
    let container = document.querySelector(".product-layout");
    container.innerHTML= `
      <section class="product-gallery" aria-label="Images du produit">
        <div class="product-main-image">
          <img src="${product.images[0]}" alt="${product.title},vue principale">
        </div>
        <div class="product-thumbnails" aria-label="Autres vues du produit">
          <img src="${product.images[0]}" alt="${product.title}, vue 1">
          <img src="${product.images[1]}" alt="${product.title}, vue 2">
          <img src="${product.images[2]}" alt="${product.title}, vue 3">
        </div>
      </section>

      <section class="product-summary">
        <p class="product-brand">${product.brand}</p>
        <h1 id="product-title">${product.title}</h1>

        <div class="product-rating" aria-label="Note : ${product.rating} sur 5">
          <span class="rating-stars" aria-hidden="true">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-regular fa-star"></i>
            <i class="fa-regular fa-star"></i>
          </span>
          <span>${product.rating} / 5</span>
        </div>

        <p class="product-price">${product.price}&nbsp;€</p>
        <p class="product-availability"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock — 25 disponibles</p>
        <p class="product-short-description">${product.description}</p>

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
        <p class="product-reference">Référence produit : ${product.id}</p>
      </section>
`;   
}
