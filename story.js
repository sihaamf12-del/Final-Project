document.querySelectorAll("[data-target]").forEach((button) => {
    button.addEventListener("click", () => {
        window.location.href = button.dataset.target;
    });
});
