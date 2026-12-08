const storyProgressByPage = {
    "question1.html": 12,
    "question2.html": 24,
    "option1.html": 36,
    "option1a.html": 48,
    "option1b.html": 48,
    "option1a1.html": 60,
    "option1b1.html": 60,
    "option2a.html": 75
};

const currentPage = window.location.pathname.split("/").pop().toLowerCase();
const storyProgress = currentPage.endsWith("ending.html") || currentPage === "option1a2.html"
    ? 100
    : storyProgressByPage[currentPage] || 0;
const progressContainer = document.createElement("div");
progressContainer.className = "story-progress";

const progressLabel = document.createElement("label");
progressLabel.htmlFor = "story-progress";
progressLabel.textContent = "Story progress";

const progressBar = document.createElement("progress");
progressBar.id = "story-progress";
progressBar.max = 100;
progressBar.value = storyProgress;

const progressValue = document.createElement("span");
progressValue.className = "story-progress-value";
progressValue.textContent = `${storyProgress}%`;

progressContainer.append(progressLabel, progressBar, progressValue);
document.body.prepend(progressContainer);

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

    let timeLimit = 30000;

    if (window.inventory.includes("Stopwatch")) {
        timeLimit = 60000;
    }

    document.getElementById("time-limit").textContent = timeLimit / 1000;
    

    const timer = setTimeout(() => {
        alert("Time's up! Please try again.");
        answerInput.value = "";
        window.location.href = "index.html";
    }, timeLimit);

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

if (combinationForm && window.inventory.includes("Research Notes")) {
    const notes = document.createElement("p");
    notes.textContent = "Research Notes: The combination is " + combinationForm.dataset.combination;
    notes.style.color = "lightgreen";
    combinationForm.prepend(notes);
}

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
        try {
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
        } catch (error) {
            console.error("Error during combination form submission:", error);
        }
        
    });
}
if (currentPage === "loopending.html") {
    window.addToInventory("Stopwatch");
}

if (currentPage === "pandemicending.html") {
    window.addToInventory("Antidote");
}

if (currentPage === "raygunending.html") {
    window.addToInventory("Power Cell");
}

if (currentPage === "saviorending.html") {
    window.addToInventory("Syringe");
}

if (currentPage === "secretending.html") {
    window.addToInventory("Research Notes");
}

if (currentPage === "uending.html") {
    window.addToInventory("Master Key");
}

if (currentPage === "option1b1.html" && window.inventory.includes("Antidote")) {
    const antidoteButton = document.createElement("button");
    antidoteButton.textContent = "Use Antidote";

    antidoteButton.addEventListener("click", () => {
        alert("The antidote neutralizes the infection.");
        window.location.href = "saviorEnding.html";
    });

    document.getElementById("dont-trust-btn").after(antidoteButton);
}

if (currentPage === "option1.html" && window.inventory.includes("Master Key")) {
    const masterButton = document.createElement("button");
    masterButton.textContent = "Use Master Key";

    masterButton.addEventListener("click", () => {
        alert("The Master Key has allowed you to access a secret room!")
        window.location.href = "secretEnding.html";
    });
}
