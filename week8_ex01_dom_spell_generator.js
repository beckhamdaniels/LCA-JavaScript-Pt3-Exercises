const GenerateSpell = document.querySelector('#generateButton');
const div = document.querySelector('#spellArea')


GenerateSpell.addEventListener('click', (event) => {
  event.preventDefault();

  
  let ingredientList = document.querySelectorAll('#ingredientList li');

  let randomList = Math.floor(Math.random() * ingredientList.length);
  let ranIngr = ingredientList[randomList].innerText;

  div.innerText = "3....";
  div.style.backgroundColor = "white";

setTimeout(() => {
  div.innerText = "2....";

setTimeout(() => {  
  div.innerText = "1....";

  setTimeout(() => {
  let r = Math.floor(Math.random() * 256);
let g = Math.floor(Math.random() * 256);
let b = Math.floor(Math.random() * 256);
let randomColor = `rgb(${r}, ${g}, ${b})`;

div.style.backgroundColor = randomColor;
div.innerText = `You have created the spell ${ranIngr}`;
  }, 1000);
}, 1000);
}, 1000);
})

const resetButton = document.querySelector('#resetButton')

resetButton.addEventListener('click',() =>{
  div.innerText = "You have reset the spell generator";
 div.style.backgroundColor = "white";
}
)