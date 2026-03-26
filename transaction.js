/*
Create an array called `transactions` with values `200, -150, 500, -80, 300, -420, 1000`. These represent money going in (positive) and money going out (negative). Use a `for` loop to:

- Add up all the **positive** values and store the total as `moneyIn`
- Add up all the **negative** values and store the total as `moneyOut`
- Print both totals and then print the final balance (`moneyIn + moneyOut`
*/

const transactions = [200, -150, 500, -80, 300, -420, 1000];
function calculateTotal(transactions) {
  let moneyIn = 0;
  let moneyOut = 0;
  for (let i = 0; i < transactions.length; i++) {
    if (transactions[i] > 0) {
      moneyIn += transactions[i];
    } else {
      moneyOut += transactions[i];
    }
  }
  console.log(`Money In: ${moneyIn}`);
  console.log(`Money Out: ${moneyOut}`);
  console.log(`Balance: ${moneyIn + moneyOut}`);
}
calculateTotal(transactions);
