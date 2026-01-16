const num = 4;
const guess = prompt(`Try to guess a number(1-10)`);
const UserGuesAsNumber = number(guess);
if(guess > 10 || guess < 1){
  alert(`The numb ain't in this array`);
}
else if(UserGuesAsNumber > num || UserGuesAsNumber < num){
  alert(`Noap not this one`);
}
else{
  alert(`You did it! The number is ` + num);
}