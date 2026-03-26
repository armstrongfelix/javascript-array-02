/*
Create an array called stock with values 10, 0, 5, 0, 8, 0, 3. Use a for loop to count how many items are out of stock (value is 0). Print the count.
*/
const stock = [10, 0, 5, 0, 8, 0, 3];
function countOutOfStock(stock) {
  let count = 0;
  for (let i = 0; i < stock.length; i++) {
    if (stock[i] === 0) {
      count++;
    }
  }
}

countOutOfStock(stock);
console.log(count);
