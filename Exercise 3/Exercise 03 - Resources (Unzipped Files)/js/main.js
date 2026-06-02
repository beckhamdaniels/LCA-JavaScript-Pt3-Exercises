const userName = document.querySelector('#uname');
const passWord = document.querySelector('#pwd');
const Modal = document.querySelector('.modal');
const logInBtn = document.querySelector('.btn');

logInBtn.addEventListener('click', (event) => {
  event.preventDefault();
  if (userName.value === "admin" && passWord.value === "password123"){
    window.location.href = "index.html";
  } else {
    Modal.style.display = "block";
    alert("Invalid Credentials Entered, Please Try Again");
  }
});

const tryAgainBtn = document.querySelector('button');

tryAgainBtn.addEventListener('click', () => {
  Modal.style.display = "none";
  userName.value = "";
  passWord.value = "";
});


const toggleNavBar = document.querySelector('.btn-toggle-nav');
const navBar = document.querySelector('.nav-sidebar');

function toggleNav(){
  navBar.classList.toggle('open');
}





