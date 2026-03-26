/*
Create an array called expenses with values 1500, 3200, 800, 5000, 2200. Use a for loop to print each expense with the text "₦" in front of it.
*/
const expenses = [1500, 3200, 800, 5000, 2200];
function printExpenses(expenses) {
  for (let i = 0; i < expenses.length; i++) {
    console.log(`₦${expenses[i]}`);
  }
}
