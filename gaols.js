/*
reate an array called goals with values 2, 0, 3, 1, 4, 0, 2. Use a for loop to count how many times a player scored 0 goals. Print the count.
*/
const goals = [2, 0, 3, 1, 4, 0, 2];
function countGoals(goals) {
  let count = 0;
  for (let i = 0; i < goals.length; i++) {
    if (goals[i] === 0) {
      count++;
    }
  }
  console.log(count);
}

countGoals();
