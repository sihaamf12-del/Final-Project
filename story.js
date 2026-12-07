window.inventory = JSON.parse(localStorage.getItem("inventory") || "[]");

window.addToInventory = (item) => {
    if (!window.inventory.includes(item)) {
        window.inventory.push(item);
        localStorage.setItem("inventory", JSON.stringify(window.inventory));
    }
};

document.querySelectorAll("[data-target]").forEach((button) => {
    if (button.tagName === "BUTTON") {
        button.addEventListener("click", () => {
            window.location.href = button.dataset.target;
        });
    }
});

const answerForm = document.querySelector("#answer-form");

if (answerForm) {
    const answerInput = answerForm.querySelector("#answer-input");
    const submitButton = answerForm.querySelector('button[type="submit"]');

    const timer = setTimeout(() => {
        alert("Time's up! Please try again.");
        answerInput.value = "";
        // when time is up, redirect to the index.html page to allow the user to try again
        window.location.href = "index.html";
    }, 30000);

    answerForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (answerInput.value.trim().toLowerCase() === answerForm.dataset.answer) {
            clearTimeout(timer);
            window.location.href = answerForm.dataset.target;
            return;
        }

        alert("Incorrect answer. Please try again.");
        answerInput.value = "";
        answerInput.focus();
    });

    if (submitButton) {
        submitButton.addEventListener("click", () => {
            answerInput.focus();
        });
    }
}

const hintButton = document.querySelector("#hint-button");

if (hintButton) {
    const hint = document.querySelector("#hint");

    hintButton.addEventListener("click", () => {
        const isExpanded = hintButton.getAttribute("aria-expanded") === "true";
        hintButton.setAttribute("aria-expanded", String(!isExpanded));
        hint.hidden = isExpanded;
    });
}

const combinationForm = document.querySelector("#combination-form");

if (combinationForm) {
    const sliders = combinationForm.querySelectorAll('input[type="range"]');
    const message = document.querySelector("#lock-message");
    const continueButton = document.querySelector("#continue-button");

    sliders.forEach((slider) => {
        const output = combinationForm.querySelector(`output[for="${slider.id}"]`);

        slider.addEventListener("input", () => {
            output.value = slider.value;
        });
    });

    combinationForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const combination = Array.from(sliders, (slider) => slider.value).join("");

        if (combination === combinationForm.dataset.combination) {
            message.textContent = "The lock clicks open. The way outside is clear.";
            sliders.forEach((slider) => {
                slider.disabled = true;
            });
            combinationForm.querySelector('button[type="submit"]').disabled = true;
            continueButton.hidden = false;
            continueButton.focus();
            return;
        } else if (combination === "2026") {
            message.textContent = "The lock...wait, what's happening?";
             sliders.forEach((slider) => {
                slider.disabled = true;
            });
            combinationForm.querySelector('button[type="submit"]').disabled = true;
            continueButton.hidden = false;
            window.location.href = "secretEnding.html";
            return;
        } else {
            message.textContent = "That combination didn't work. Adjust the sliders and try again.";
        }
    });
}
