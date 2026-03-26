/*
Create an array called `subjects` with `"Maths"`, `"English"`, `"Science"`, `"History"`, `"Civic"`. Use a `for` loop to print only subjects whose names are longer than 5 characters.

**Hint:** Use `.length` on a string to check its character count.
*/
const subjects = ["Maths", "English", "Science", "History", "Civic"];

function printLongSubjects(subjects) {
  for (let i = 0; i < subjects.length; i++) {
    if (subjects[i].length > 5) {
      console.log(subjects[i]);
    }
  }
}

printLongSubjects();
