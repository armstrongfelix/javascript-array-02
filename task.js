/*
Create an array called tasks with "design", "code", "test", "deploy". Remove the first item using shift() and the last item using pop(). Print the array that remains.
*/

const tasks = ["design", "code", "test", "deploy"];
function removeFirstAndLast(tasks) {
  tasks.shift();
  tasks.pop();
  console.log(tasks);
}

removeFirstAndLast();
