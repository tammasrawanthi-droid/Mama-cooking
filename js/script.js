
console.log("Welcome to Mama's cooking!");

document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".view-menu-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            const menu = button.parentElement.querySelector(".category-items");

            if (!menu) {
                console.error("Menu list not found!");
                return;
            }

            menu.classList.toggle("show");

            button.textContent = menu.classList.contains("show")
                ? "Show less"
                : "View all items";

        });

    });

});
