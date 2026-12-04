
console.log("Welcome to Mama's cooking!");

// Expand and collapse menu categories

const menuButtons = document.querySelectorAll(".view-menu-btn");

menuButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const itemList = button.nextElementSibling;

        itemList.classList.toggle("show");

        if (itemList.classList.contains("show")) {
            button.textContent = "Show less";
        } else {
            button.textContent = "View all items";
        }
    });
});
<script src="js/script.js"></script>