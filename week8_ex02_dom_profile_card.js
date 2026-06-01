const updateName = document.querySelector('#updateNameBtn');

updateName.addEventListener('click', (event) => {
  event.preventDefault();
  let newName = prompt("What is your name?");
  document.querySelector('#profileName').innerText = newName;
})

const updateRole = document.querySelector('#updateRoleBtn');

updateRole.addEventListener('click', (event) => {
  event.preventDefault();
  let newRole = prompt('What is your New Role?');
  document.querySelector('#profileRole').innerText = newRole;
})

const updateStatus = document.querySelector('#toggleStatusBtn');

updateStatus.addEventListener('click',(event) =>{
  event.preventDefault();
  document.querySelector('#profileCard').classList.toggle('active');
})

const updateImage = document.querySelector('#changeImageBtn');

updateImage.addEventListener('click', (event) =>{
  event.preventDefault();
  let newImage = prompt('What is the URL of your new profile picture?');
  document.querySelector('#profileImage').src = newImage;
})