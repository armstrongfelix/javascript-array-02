/*
Create an array called results with values 55, 40, 72, 38, 91, 65, 48. Use a for loop to print each score and label it "Pass" if it is 50 or above, or "Fail" if it is below 50.
*/
const results = [55, 40, 72, 38, 91, 65, 48];
function printResults(results) {
  for (let i = 0; i < results.length; i++) {
    if (results[i] >= 50) {
      console.log(`${results[i]} - Pass`);
    } else {
      console.log(`${results[i]} - Fail`);
    }
  }
}

printResults(results);
