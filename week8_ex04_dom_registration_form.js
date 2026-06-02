const register = document.querySelector('#registrationForm');
let userName = document.querySelector('#username');
let email = document.querySelector('#email');
let password = document.querySelector('#password');
let confirmPassword = document.querySelector('#confirmPassword');
let registrationMessage = document.querySelector('#formMessage');

register.addEventListener('submit', (event) =>{
  event.preventDefault();
  document.querySelector('#usernameError').innerText = "";
  document.querySelector('#emailError').innerText = "";
  document.querySelector('#passwordError').innerText = "";
  document.querySelector('#confirmPasswordError').innerText = "";
  registrationMessage.innerText = "";
 
  if (userName.value === ""){
    document.querySelector('#usernameError').innerText = "The username field cannot be empty";
    document.querySelector('#usernameError').style.color = "red";
    userName.style.border = "5px solid black";
  } else {
  document.querySelector('#usernameError').innerText = "";
  userName.style.border = "";
}

  if (email.value === ""){
    document.querySelector('#emailError').innerText = "The email field cannot be empty";
    document.querySelector('#emailError').style.color = "red";
    email.style.border = "5px solid black";
  } else if (email.value.includes('@') === false){
    document.querySelector('#emailError').innerText = "Please enter a valid email address";
    document.querySelector('#emailError').style.color = "red";
    email.style.border = "5px solid black";
  } else{
    document.querySelector('#emailError').innerText = "";
    email.style.border = "none";
  }

  if (password.value === ""){
    document.querySelector('#passwordError').innerText = "The password field cannot be empty";
    document.querySelector('#passwordError').style.color = "red";
    password.style.border = "5px solid black";
  }else if (password.value.length < 6){
    document.querySelector('#passwordError').innerText = "The password must be at least 6 characters long";
    document.querySelector('#passwordError').style.color = "red";
    password.style.border = "5px solid black";
  } else{
    document.querySelector('#passwordError').innerText = "";
    password.style.border = "none";
  }

  if (confirmPassword.value === ''){
    document.querySelector('#confirmPasswordError').innerText = "The confirm password field cannot be empty";
    document.querySelector('#confirmPasswordError').style.color = "red";
    confirmPassword.style.border = "5px solid black";
  }else if (password.value !== confirmPassword.value){
    document.querySelector('#confirmPasswordError').innerText = "The passwords do not match";
    document.querySelector('#confirmPasswordError').style.color = "red";
    confirmPassword.style.border = "5px solid black";
   } else {
    document.querySelector('#confirmPasswordError').innerText = "";
    confirmPassword.style.border = "";
   }

   if (userName.value !== "" && email.value !== "" && email.value.includes('@') && password.value !== "" && password.value.length >= 6 && confirmPassword.value !== "" && password.value === confirmPassword.value){
    registrationMessage.innerText = "Registration was successful";
    registrationMessage.style.color = "green";
    console.log(`Username: ${userName.value}
Email: ${email.value}
Password: ${password.value}`);
   }
  })

