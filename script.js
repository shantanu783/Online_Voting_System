// Load data
let votes = JSON.parse(localStorage.getItem("votes")) || { A: 0, B: 0, C: 0 };
let users = JSON.parse(localStorage.getItem("users")) || [];

let validStudents = [
  { name: "shantanu", roll: "101" },
  { name: "krushna", roll: "102" },
  { name: "vansh", roll: "103" },
  { name: "pratik", roll: "104" }
];

// LOGIN
function login() {
  let name = document.getElementById("name").value.trim().toLowerCase();
  let roll = document.getElementById("roll").value.trim();

  if (name === "" || roll === "") {
    alert("Enter Name and Roll Number!");
    return;
  }

  // ✅ Check valid student
  let isValid = validStudents.some(
    student => student.name === name && student.roll === roll
  );

  if (!isValid) {
    alert("Invalid Name or Roll Number ❌");
    return;
  }

  // ✅ Already voted check
  if (users.some(user => user.roll === roll)) {
    alert("You have already voted!");
    return;
  }

  // ✅ Save current user
  localStorage.setItem("currentUser", JSON.stringify({ name, roll }));

  // 🔥 Show voting page
  document.getElementById("login").classList.add("hidden");
  document.getElementById("votingSection").classList.remove("hidden");
}

// VOTE
function vote(candidate) {
  let currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    alert("Login first!");
    return;
  }

  users.push({
    name: currentUser.name,
    roll: currentUser.roll,
    vote: candidate
  });

  votes[candidate]++;

  localStorage.setItem("votes", JSON.stringify(votes));
  localStorage.setItem("users", JSON.stringify(users));

  alert("Vote submitted successfully ✅");
}
// SHOW RESULTS (same reuse)
function showResults() {
  let votes = JSON.parse(localStorage.getItem("votes")) || { A: 0, B: 0, C: 0 };
  let users = JSON.parse(localStorage.getItem("users")) || [];

  let voterList = "";

  users.forEach(user => {
    voterList += `<li>${user.name} (${user.roll}) → ${user.vote}</li>`;
  });

  document.getElementById("results").innerHTML = `
    <p>A: ${votes.A}</p>
    <p>B: ${votes.B}</p>
    <p>C: ${votes.C}</p>

    <h3>Voters</h3>
    <ul>${voterList}</ul>
  `;
}
// ADMIN LOGIN (for admin.html)
function adminLogin() {
  let pass = document.getElementById("adminPass").value;

  if (pass === "admin123") {
    document.getElementById("adminLogin").classList.add("hidden");
    document.getElementById("adminDashboard").classList.remove("hidden");

    showResults(); // 🔥 auto show
  } else {
    alert("Wrong Password ❌");
  }
}

// RESET
function resetVotes() {
  localStorage.clear();
  document.getElementById("results").innerHTML = "";
  alert("All votes cleared 🔄");
}