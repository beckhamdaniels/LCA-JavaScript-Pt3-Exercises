let developersData = [];
let currentView = "grid";

fetch("./developers.json")
  .then((res) => res.json())
  .then((data) => {
    developersData = data;
    displayData(developersData);
  })
  .catch((error) => console.error("API Fetch failed", error));

function updateCounter() {
  const counterDisplay = document.getElementById("dev-counter");
  if (!counterDisplay) return;

  let visibleCount = 0;
  if (currentView === "grid") {
    const cards = document.querySelectorAll(".card");
    cards.forEach((card) => {
      if (card.style.display !== "none") visibleCount++;
    });
  } else {
    const tableRows = document.querySelectorAll(".dev-table tbody tr");
    tableRows.forEach((row) => {
      if (row.style.display !== "none") visibleCount++;
    });
  }
  counterDisplay.innerText = visibleCount;
}

function displayData(data) {
  const container = document.querySelector(".container");

  if (currentView === "grid") {
    container.innerHTML = data
      .map(
        (developer, index) => `
      <div class="card ${developer.available ? "" : "card-unavailable"}" data-index="${index}">
        <span class="hire-badge ${developer.available ? "" : "badge-hidden"}">Available For Hire 💼</span>
        <h2 class='dev-name'>${developer.name}</h2>
        <p class ='dev-role'><strong>Role:</strong> ${developer.role}</p>
        <img src="${developer.avatar || "https://via.placeholder.com/150"}" alt="${developer.name}'s avatar">
        <p class = 'dev-skill'><strong>Skills:</strong> ${developer.skills}</p>
        <p><strong>Location:</strong> ${developer.location}</p>
        <button class="btn btn-sm btn-outline-dark mt-3 toggle-status-btn" onclick="toggleDeveloperBadge(${index})">
          ${developer.available ? "Mark as Hired 🔴" : "Mark as Available 🟢"}
        </button>
      </div>`,
      )
      .join("");
  } else if (currentView === "table") {
    container.innerHTML = `
      <table class="dev-table text-start">
        <thead>
          <tr>
            <th>Avatar</th>
            <th>Name</th>
            <th>Role</th>
            <th>Skills</th>
            <th>Status Badge</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${data
            .map(
              (developer, index) => `
            <tr class="${developer.available ? "" : "opacity-75"}" data-index="${index}">
              <td><img src="${developer.avatar || "https://via.placeholder.com/150"}" class="table-avatar" alt="${developer.name}"></td>
              <td class="dev-name fw-bold">${developer.name}</td>
              <td class="dev-role">${developer.role}</td>
              <td class="dev-skill">${developer.skills}</td>
              <td>
                <span class="badge ${developer.available ? "bg-success" : "bg-danger"}">
                  ${developer.available ? "Available" : "Hired"}
                </span>
              </td>
              <td>
                <button class="btn btn-sm btn-secondary" onclick="toggleDeveloperBadge(${index})">
                  Toggle Status
                </button>
              </td>
            </tr>
          `,
            )
            .join("")}
        </tbody>
      </table>
    `;
  }
  updateCounter();
}

function toggleDeveloperBadge(index) {
  developersData[index].available = !developersData[index].available;
  const cardElement = document.querySelector(`[data-index="${index}"]`);

  if (cardElement) {
    if (currentView === "grid") {
      const badge = cardElement.querySelector(".hire-badge");
      const toggleBtn = cardElement.querySelector(".toggle-status-btn");

      badge.classList.toggle("badge-hidden");
      cardElement.classList.toggle("card-unavailable");

      if (developersData[index].available) {
        toggleBtn.innerText = "Mark as Hired 🔴";
      } else {
        toggleBtn.innerText = "Mark as Available 🟢";
      }
    } else {
      displayData(developersData);
    }
  }
}

const viewToggleBtn = document.getElementById("viewToggleBtn");
if (viewToggleBtn) {
  viewToggleBtn.addEventListener("click", function () {
    currentView = currentView === "grid" ? "table" : "grid";
    viewToggleBtn.innerText =
      currentView === "grid"
        ? "Switch to Table View 📋"
        : "Switch to Grid View 🗂️";
    displayData(developersData);
  });
}

const searchBar = document.querySelector("#searchBar");
searchBar.addEventListener("input", () => {
  const searchTerm = searchBar.value.toLowerCase().trim();

  if (currentView === "grid") {
    document.querySelectorAll(".card").forEach((card) => {
      const name = card.querySelector(".dev-name").innerText.toLowerCase();
      const skill = card.querySelector(".dev-skill").innerText.toLowerCase();
      const role = card.querySelector(".dev-role").innerText.toLowerCase();
      card.style.display =
        name.includes(searchTerm) ||
        role.includes(searchTerm) ||
        skill.includes(searchTerm)
          ? ""
          : "none";
    });
  } else {
    document.querySelectorAll(".dev-table tbody tr").forEach((row) => {
      const name = row.querySelector(".dev-name").innerText.toLowerCase();
      const skill = row.querySelector(".dev-skill").innerText.toLowerCase();
      const role = row.querySelector(".dev-role").innerText.toLowerCase();
      row.style.display =
        name.includes(searchTerm) ||
        role.includes(searchTerm) ||
        skill.includes(searchTerm)
          ? ""
          : "none";
    });
  }
  updateCounter();
});

function toggleNav() {
  const navBar = document.querySelector(".nav-sidebar");
  if (navBar) {
    navBar.classList.toggle("open");
  }
}

const developerForm = document.getElementById("add-developer-form");
developerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nameValue = document.getElementById("new-name").value.trim();
  const roleValue = document.getElementById("new-role").value.trim();
  const skillsValue = document.getElementById("new-skills").value.trim();
  const locationValue = document.getElementById("new-location").value.trim();

  if (
    nameValue === "" ||
    roleValue === "" ||
    skillsValue === "" ||
    locationValue === ""
  ) {
    alert("Please completely fill out all parameters.");
    return;
  }

  developersData.push({
    name: nameValue,
    role: roleValue,
    avatar: "https://via.placeholder.com/150",
    skills: skillsValue,
    available: true,
    location: locationValue,
  });

  displayData(developersData);
  developerForm.reset();
  alert(`${nameValue} successfully processed.`);
});
