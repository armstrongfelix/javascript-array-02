/*
Create an array called grades with values 70, 55, 88, 42, 95, 61. Use a for loop to count how many grades are 80 and above. Print the count and then print the message "students made an A" after the count.
*/
const grades = [70, 55, 88, 42, 95, 61];
function countGrades(grades) {
  let count = 0;
  for (let i = 0; i < grades.length; i++) {
    if (grades[i] >= 80) {
      count++;
    }
  }
  console.log(`${count} students made an A`);
}

countGrades(grades);
