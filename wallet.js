/*
Create an array called wallet with values 500, 1000, 250, 750.write a funtion  Use push() to add 2000 to the end. Then use unshift() to add 100 to the beginning. Print the final array.
*/
let wallet = [500, 1000, 250, 750];
function addItemsToWallet(wallet) {
  wallet.push(2000);
  wallet.unshift(100);
  console.log(wallet);
}

addItemsToWallet(wallet);
