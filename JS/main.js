const MSSV = "12345678";
const STORAGE_KEY = "tasks_" + MSSV;
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

renderTasks();

function addTask() {
    let name = document.getElementById("taskName").value.trim();
    let priority = document.getElementById("priority").value;

    if (name === "") {
        alert("Nhập tên công việc!");
        return;
    }

    // LOGIC CHỐNG AI
    let lastDigit = parseInt(MSSV[MSSV.length - 1]);  
    let color = "black";

    if (name.length > 10) {
        color = (lastDigit % 2 === 0) ? "red" : "blue";
    }

    // Tạo object
    let task = {
        name: name,
        priority: priority,
        color: color
    };

    tasks.push(task);
    save();

    document.getElementById("taskName").value = "";
    renderTasks();
}

function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTasks() {
    // Clear 4 khung
    for (let i = 1; i <= 4; i++) {
        document.querySelector(`#p${i} ul`).innerHTML = "";
    }

    // Render từng task vào đúng ô
    tasks.forEach(t => {
        let li = document.createElement("li");
        li.textContent = t.name;
        li.style.color = t.color;
        document.querySelector(`#p${t.priority} ul`).appendChild(li);
    });
}
