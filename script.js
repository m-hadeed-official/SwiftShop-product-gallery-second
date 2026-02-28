import { addCard } from "./modules/products.js";
import { fetchAndAddProducts } from "./modules/products.js";
import { addCategory } from "./modules/category.js";
import { fetchAndAddCategories } from "./modules/category.js";
import { addCartCard } from "./modules/cart.js";
import { addCartProducts } from "./modules/cart.js";

let categoryUrl = "http://localhost:3000/categories";
let productsUrl = "http://localhost:3000/products";

let cardContainer = document.getElementById("cardContainer");
let categoryContainer = document.getElementById("categoryContainer");
let cartCardContainer = document.getElementById("cartCardContainer");
let cartWrapper = document.getElementById("cartWrapper");
let searchBar = document.getElementById("searchBar");

let cartProducts = JSON.parse(localStorage.getItem("cartProducts")) || [];

window.hideCart = function () {
  console.log("added");

  cartWrapper.classList.add("hidden");
};
window.revealCart = function () {
  console.log("revealde");

  cartWrapper.classList.remove("hidden");
  addCartProducts(cartProducts, cartCardContainer);
};

fetchAndAddCategories(categoryUrl, categoryContainer);
fetchAndAddProducts(productsUrl, cardContainer);

//filter
function filterProducts(id) {
  console.log("ran");
  fetchAndAddProducts(productsUrl, cardContainer, id);

  // update category ui
}
window.filterP = function (id) {
  return filterProducts(id);
};

//add to cart
function addToCart(objId) {
  let productContains = cartProducts.some((element) => element.id == objId);
  if (productContains) {
    cartProducts.push(obj);

    localStorage.setItem("cartProducts", JSON.stringify(cartProducts));
  } else {
    console.log("product exist");
  }
}
window.AddAddToCart = (objId) => addToCart(objId);

searchBar.addEventListener("input", (e) => {
  console.log(e.target.value);

  fetchAndAddProducts(productsUrl, cardContainer, 0, e.target.value);
});
