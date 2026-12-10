```javascript
// Mobil menü
document.getElementById("menuBtn").onclick = function () {
    document.getElementById("nav").classList.toggle("show");
};

// Ders programı
function addLesson() {
    const day = document.getElementById("day").value;
    const lesson = document.getElementById("lesson").value.trim();
    const time = document.getElementById("lessonTime").value;

    if (!lesson || !time) {
        alert("Ders adı ve saat gir!");
        return;
    }

    const item = document.createElement("div");
    item.className = "list-item";
    item.textContent = `${day} - ${time} - ${lesson}`;
    document.getElementById("scheduleList").appendChild(item);

    saveData();
    document.getElementById("lesson").value = "";
    document.getElementById("lessonTime").value = "";
}

// Not hesaplama
function calculateGrade() {
    const a = Number(document.getElementById("exam1").value);
    const b = Number(document.getElementById("exam2").value);
    const c = Number(document.getElementById("oral").value);

    if ([a, b, c].some(x => x < 0 || x > 100) ||
        ["exam1", "exam2", "oral"].some(id => document.getElementById(id).value === "")) {
        alert("0 ile 100 arasında üç not gir!");
        return;
    }

    const average = (a + b + c) / 3;
    document.getElementById("gradeResult").textContent =
        "Ortalaman: " + average.toFixed(2);
}

// Görev listesi
function addTask() {
    const input = document.getElementById("taskInput");
    const value = input.value.trim();

    if (!value) {
        alert("Önce bir görev yaz!");
        return;
    }

    const item = document.createElement("div");
    item.className = "list-item";

    const label = document.createElement("span");
    label.textContent = value;

    const done = document.createElement("button");
    done.textContent = "✓";
    done.onclick = () => {
        item.classList.toggle("done");
        saveData();
    };

    const remove = document.createElement("button");
    remove.textContent = "Sil";
    remove.className = "delete-btn";
    remove.onclick = () => {
        item.remove();
        saveData();
    };

    item.append(label, done, remove);
    document.getElementById("taskList").appendChild(item);
    input.value = "";
    saveData();
}

// Hafıza oyunu
const symbols = ["🍎", "🚀", "🌟", "🎈", "🐱", "⚽", "🍀", "🎵"];
let first = null;
let lock = false;
let moves = 0;
let matched = 0;

function startGame() {
    const board = document.getElementById("gameBoard");
    board.innerHTML = "";
    first = null;
    lock = false;
    moves = 0;
    matched = 0;

    document.getElementById("moves").textContent = "0";
    document.getElementById("gameMessage").textContent = "";

    const cards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);

    cards.forEach(symbol => {
        const card = document.createElement("button");
        card.className = "card";
        card.textContent = "?";
        card.dataset.symbol = symbol;

        card.onclick = () => {
            if (lock || card.classList.contains("open") ||
                card.classList.contains("matched")) return;

            card.textContent = symbol;
            card.classList.add("open");

            if (!first) {
                first = card;
                return;
            }

            moves++;
            document.getElementById("moves").textContent = moves;

            if (first.dataset.symbol === card.dataset.symbol) {
                first.classList.add("matched");
                card.classList.add("matched");
                first.classList.remove("open");
                card.classList.remove("open");
                first = null;
                matched++;

                if (matched === symbols.length) {
                    document.getElementById("gameMessage").textContent =
                        `Tebrikler! ${moves} hamlede tamamladın! 🏆`;
                }
            } else {
                lock = true;
                const previous = first;
                first = null;

                setTimeout(() => {
                    previous.textContent = "?";
                    card.textContent = "?";
                    previous.classList.remove("open");
                    card.classList.remove("open");
                    lock = false;
                }, 800);
            }
        };

        board.appendChild(card);
    });
}

// Sınav sayacı
let countdownTimer;

function startCountdown() {
    const date = document.getElementById("examDate").value;

    if (!date || new Date(date).getTime() <= Date.now()) {
        alert("Gelecekte bir sınav tarihi seç!");
        return;
    }

    localStorage.setItem("examDate", date);
    updateCountdown();
    clearInterval(countdownTimer);
    countdownTimer = setInterval(updateCountdown, 1000);
}

function updateCountdown() {
    const date = localStorage.getItem("examDate");
    if (!date) return;

    const difference = new Date(date).getTime() - Date.now();

    if (difference <= 0) {
        document.getElementById("countdown").textContent =
            "Sınav zamanı geldi!";
        clearInterval(countdownTimer);
        return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor(difference / 3600000) % 24;
    const minutes = Math.floor(difference / 60000) % 60;
    const seconds = Math.floor(difference / 1000) % 60;

    document.getElementById("countdown").textContent =
        `${days} gün ${hours} saat ${minutes} dakika ${seconds} saniye kaldı.`;
}

// Verileri cihazda sakla
function saveData() {
    const tasks = [...document.querySelectorAll("#taskList .list-item")].map(item => ({
        text: item.querySelector("span").textContent,
        done: item.classList.contains("done")
    }));

    const lessons = [...document.querySelectorAll("#scheduleList .list-item")]
        .map(item => item.textContent);

    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("lessons", JSON.stringify(lessons));
}

function loadData() {
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

    tasks.forEach(task => {
        document.getElementById("taskInput").value = task.text;
        addTask();
        if (task.done) {
            document.querySelector("#taskList .list-item:last-child")
                .classList.add("done");
        }
    });

    const lessons = JSON.parse(localStorage.getItem("lessons") || "[]");
    lessons.forEach(text => {
        const item = document.createElement("div");
        item.className = "list-item";
        item.textContent = text;
        document.getElementById("scheduleList").appendChild(item);
    });

    const date = localStorage.getItem("examDate");
    if (date) {
        document.getElementById("examDate").value = date;
        updateCountdown();
        countdownTimer = setInterval(updateCountdown, 1000);
    }
}

startGame();
loadData();
```
