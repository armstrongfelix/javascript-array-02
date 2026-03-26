/*
Create an array called `menu` with `"jollof rice"`, `"fried rice"`, `"egusi soup"`, `"pepper soup"`, `"puff puff"`. Use a `for` loop to print each item with a number in front of it, like a restaurant menu.

Example output:

```
1. jollof rice
2. fried rice
```
*/
const menu = [
  "jollof rice",
  "fried rice",
  "egusi soup",
  "pepper soup",
  "puff puff",
];
function printMenu(menu) {
  for (let i = 0; i < menu.length; i++) {
    console.log(`${i + 1}. ${menu[i]}`);
  }
}

printMenu(menu);
