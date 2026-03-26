/*
Create an array called `languages` with `"JavaScript"`, `"Python"`, `"Java"`, `"C++"`. Use `includes()` to check if `"Python"` is in the array. Print the result.
*/
const languages = ["JavaScript", "Python", "Java", "C++"];

function checkPython(languages) {
  console.log(languages.includes("Python"));
}

checkPython();
