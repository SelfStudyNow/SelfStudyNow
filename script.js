function checkAnswer(button, option) {
    let correct = "A";

    if (option === correct) {
        document.getElementById("result").innerText = "✅ Correct!";
        button.style.background = "green";
    } else {
        document.getElementById("result").innerText = "❌ Wrong!";
        button.style.background = "red";
    }
}
