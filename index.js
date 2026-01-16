const num = 4;
const guess = prompt(`Try to guess a number(1-10)`);
if(guess > 10 || guess < 1){
  alert(`The numb ain't in this array`);
}
else if(guess > num || guess < num){
  alert(`Noap not this one`);
}
else{
  alert(`You did it! The number is ` + num);
}