/*
Create an array called `team` with `"Goalkeeper"`, `"Defender"`, `"Midfielder"`, `"Attacker"`. Use a `for` loop to print each position in reverse order — starting from the last item down to the first.

**Hint:** Start your loop at `team.length - 1` and count down.
*/
const team = ["Goalkeeper", "Defender", "Midfielder", "Attacker"];
function printTeam(team) {
  for (let i = team.length - 1; i >= 0; i--) {
    console.log(team[i]);
  }
}

printTeam(team);
