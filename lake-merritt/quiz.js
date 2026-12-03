document.addEventListener("change", function (event) {
    var answer = event.target;

    if (!answer.matches(".quiz-options input[type='radio']")) {
        return;
    }

    var question = answer.closest("fieldset");
    var feedback = question.querySelector(".quiz-feedback");
    var isCorrect = answer.hasAttribute("data-correct");

    feedback.classList.toggle("is-correct", isCorrect);
    feedback.classList.toggle("is-incorrect", !isCorrect);
    feedback.textContent = isCorrect ? "Way to go!" : "Try again, or use the hint.";
});
