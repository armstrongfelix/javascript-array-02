/*
Create an array called classlist with six student names. Use a for loop to print each name in this format:
*/
const classlist = ["felix", "Amaka", "John", "Okechi", "jay", "emma"];
function printClasslist(classlist) {
  for (let i = 0; i < classlist.length; i++) {
    console.log(`Student ${i + 1}: ${classlist[i]}`);
  }
}

printClasslist();
