const baseURL = "https://fakestoreapi.com/products";
async function fetchJson(url) {
  const response = await fetch(url);
  const products = await response.json();
  return products;
}

fetchJson(baseURL).then((data) => console.log(data));
const productGrid = document.querySelector(".products-grid");
const productContainer = document.querySelector(".product-card");
function addProduct(product) {
  const productClone = productContainer.cloneNode(true);
  const productImage = productClone.querySelector("img");
  const productBadge = productClone.querySelector(".product-badge");
  const productName = productClone.querySelector("p");
  const producDesc = productClone.querySelector("h3");
  const producPrice = productClone.querySelector(".price");

  productClone.dataset.id = product.id;
  productImage.src = product.image;
  producDesc.textContent = product.category;
  producPrice.textContent = `$${product.price}`;
  productGrid.appendChild(productClone);
}

fetchJson(baseURL).then((data) => {
  data.forEach((item) => addProduct(item));
});
