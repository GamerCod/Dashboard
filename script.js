// Counter Logic
let count = 0;

const counterDisplay = document.getElementById("counter");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

function updateCounter() {
  counterDisplay.textContent = count;
}

incrementBtn.addEventListener("click", function () {
  count++;
  updateCounter();
});

decrementBtn.addEventListener("click", function () {
  if (count > 0) {
    count--;
    updateCounter();
  }
});

resetBtn.addEventListener("click", function () {
  count = 0;
  updateCounter();
});


// Load Users
const loadUsersBtn = document.getElementById("loadUsers");
const usersContainer = document.getElementById("usersContainer");

loadUsersBtn.addEventListener("click", function () {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
      usersContainer.innerHTML = "";

      data.forEach(user => {
        const card = document.createElement("div");
        card.classList.add("user-card");

        card.innerHTML = `
          <h3>${user.name}</h3>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Phone:</strong> ${user.phone}</p>
          <p><strong>Company:</strong> ${user.company.name}</p>
        `;

        usersContainer.appendChild(card);
      });
    })
    .catch(error => {
      usersContainer.innerHTML = "<p>Failed to load users.</p>";
    });
});


// Dark/Light Mode Toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️";
  } else {
    themeToggle.textContent = "🌙";
  }
});