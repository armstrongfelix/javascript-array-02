/*
Create an array called rainfall with values 120, 85, 200, 60, 175, 140. Use a for loop to calculate and print the average rainfall.
*/
const rainfall = [120, 85, 200, 60, 175, 140];
function calculateAverageRainfall(rainfall) {
  let sum = 0;
  for (let i = 0; i < rainfall.length; i++) {
    sum += rainfall[i];
  }
  let average = sum / rainfall.length;
  console.log(average);
}

calculateAverageRainfall(rainfall);
