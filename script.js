document.addEventListener("DOMContentLoaded", () => {
    const userNameEl = document.getElementById("user-name");
    const roundInfoEl = document.getElementById("round-info");
    const generateBtn = document.getElementById("generate-btn");
    const resultEl = document.getElementById("result");

    const columns = [
        document.getElementById("col-0").querySelectorAll(".cell"),
        document.getElementById("col-1").querySelectorAll(".cell"),
        document.getElementById("col-2").querySelectorAll(".cell")
    ];

    let userName = prompt("Введіть ваше ім'я:");
    while (!userName || userName.trim() === "") {
        userName = prompt("Введіть коректне ім'я:");
    }
    userNameEl.textContent = userName.trim();

    const images = ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"];

    let attempt = 0;
    const maxAttempts = 3;
    let isGameOver = false;

    function getUniqueColumnImages() {
        const shuffled = [...images].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, 3);
    }

    function resetStyles() {
        for (let col = 0; col < 3; col++) {
            for (let row = 0; row < 3; row++) {
                columns[col][row].style.borderColor = "#7f1d1d";
                columns[col][row].style.boxShadow = "none";
                columns[col][row].classList.remove("spin");
            }
        }
    }

    generateBtn.addEventListener("click", () => {
        if (isGameOver) {
            attempt = 0;
            isGameOver = false;
            roundInfoEl.textContent = "Спроба 0 з 3";
            resultEl.textContent = "";
            generateBtn.textContent = "Generate";
            generateBtn.style.backgroundColor = "#00e600";
            resetStyles();
            return;
        }

        attempt++;
        roundInfoEl.textContent = `Спроба ${attempt} з ${maxAttempts}`;
        resetStyles();

        const grid = [[], [], []];

        for (let col = 0; col < 3; col++) {
            const colImages = getUniqueColumnImages();
            for (let row = 0; row < 3; row++) {
                const cell = columns[col][row];
                const img = cell.querySelector("img");
                img.src = colImages[row];
                grid[row][col] = colImages[row];

                void cell.offsetWidth;
                cell.classList.add("spin");
            }
        }

        let hasWon = false;

        for (let row = 0; row < 3; row++) {
            if (grid[row][0] === grid[row][1] && grid[row][1] === grid[row][2]) {
                hasWon = true;
                for (let col = 0; col < 3; col++) {
                    columns[col][row].style.borderColor = "#16a34a";
                    columns[col][row].style.boxShadow = "0 0 10px #16a34a";
                }
            }
        }

        if (hasWon) {
            isGameOver = true;
            resultEl.textContent = `Вітаємо, ${userNameEl.textContent}! Ви виграли!`;
            resultEl.style.color = "green";
            generateBtn.textContent = "Грати ще";
            generateBtn.style.backgroundColor = "#38bdf8";
        } else if (attempt === maxAttempts) {
            isGameOver = true;
            resultEl.textContent = `На жаль, ${userNameEl.textContent}, спроби закінчились!`;
            resultEl.style.color = "red";
            generateBtn.textContent = "Грати ще";
            generateBtn.style.backgroundColor = "#38bdf8";
        }
    });
});