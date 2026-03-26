/*
Create an array called distances with values 5, 12, 3, 8, 20, 7. Use a for loop to print only the distances that are greater than or equal to 8.
*/
const distances = [5, 12, 3, 8, 20, 7];
function printDistances(distances) {
  for (let i = 0; i < distances.length; i++) {
    if (distances[i] >= 8) {
      console.log(distances[i]);
    }
  }
}

printDistances(distances);
