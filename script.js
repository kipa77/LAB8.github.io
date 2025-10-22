    let userName = prompt("Введіть ваше ім'я:");
    if (!userName || userName.trim() === "") {
      userName = "User";
    }
    document.getElementById("userName").textContent = userName;

    let userScore = 0;
    let compScore = 0;

    document.getElementById("generate").addEventListener("click", () => {
      if (userScore >= 3 || compScore >= 3) return;

      const userNum = Math.floor(Math.random() * 10) + 1;
      const compNum = Math.floor(Math.random() * 10) + 1;

      document.getElementById("userNum").textContent = userNum;
      document.getElementById("compNum").textContent = compNum;

      let message = "";

      if (userNum > compNum) {
        userScore++;
        message = `${userName} виграв цей раунд!`;
      } else if (compNum > userNum) {
        compScore++;
        message = `Комп'ютер виграв цей раунд!`;
      } else {
        message = "Нічия!";
      }

      document.getElementById("userScore").textContent = userScore;
      document.getElementById("compScore").textContent = compScore;
      document.getElementById("message").textContent = message;

      if (userScore === 3 || compScore === 3) {
        const winner = userScore === 3 ? userName : "Комп'ютер";
        alert(`Гра завершена! Переможець: ${winner}`);
      }
    });

