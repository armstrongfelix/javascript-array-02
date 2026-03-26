/*
Create an array called cart with "shirt", "shoes", "hat". Add "belt" and "watch" using push(). Then print the total number of items in the cart.
*/
const cart = ["shirt", "shoes", "hat"];
function addToCart(cart) {
  cart.push("belt");
  cart.push("watch");
  console.log(cart.length);
}

addToCart(cart);
