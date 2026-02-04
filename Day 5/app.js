const gallery = document.getElementById("gallery");
const spinner = document.getElementById("spinner");
const stats = document.getElementById("stats");
const exportBtn = document.getElementById("exportBtn");

const usersJSON = [
    { id: 1, name: "Ayaan", email: "ayaan@gmail.com", active: true },
    { id: 2, name: "Sara", email: "sara@gmail.com", active: true },
    { id: 3, name: "Rahul", email: "rahul@gmail.com", active: true },
    { id: 4, name: "Neha", email: "neha@gmail.com", active: true }
];

function loadUsers() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(usersJSON);
        }, 1000); 
    });
}

async function init() {
    spinner.style.display = "block";

    const users = await loadUsers();

    const formattedUsers = users.map(user => ({
        ...user,
        name: user.name.toUpperCase()
    }));

    const activeUsers = formattedUsers.filter(user => user.active);


    const totalActive = activeUsers.reduce(
        (count) => count + 1, 0
    );

    stats.textContent = "Active Users: " + totalActive;

    renderUsers(activeUsers);

    exportBtn.onclick = () => exportJSON(activeUsers);

    spinner.style.display = "none";
}

function renderUsers(users) {
    gallery.innerHTML = "";

    users.forEach(user => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
            <h4>${user.name}</h4>
            <p>${user.email}</p>
        `;
        gallery.appendChild(div);
    });
}
function exportJSON(data) {
    const blob = new Blob(
        [JSON.stringify(data, null, 2)],
        { type: "application/json" }
    );

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "active-users.json";
    link.click();
}


init();