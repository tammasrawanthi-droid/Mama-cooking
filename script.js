
console.log("Welcome to Mama's Cooking!");

// WAIT FOR HTML TO LOAD
document.addEventListener("DOMContentLoaded", function () {

    // VIEW ALL ITEMS BUTTONS
    document.querySelectorAll(".view-menu-btn").forEach(function(button) {

        button.addEventListener("click", function() {

            const menu = button.parentElement.querySelector(".category-items");

            if (menu) {
                menu.classList.toggle("show");

                button.textContent = menu.classList.contains("show")
                    ? "Show less"
                    : "View all items";
            }

        });

    });


    // MENU PRICES IN US DOLLARS
    const menuPrices = [
        [18, 20, 19, 15, 16, 17],
        [25, 18, 22, 20, 21, 19, 16, 24, 15, 19, 22, 18, 23],
        [8, 10, 12, 9, 11, 10, 13, 9, 12],
        [10, 12, 9, 11, 13, 8, 10, 12, 9, 11, 14]
    ];

    const categoryCards = document.querySelectorAll(
        "#normal-menu .category-card"
    );

    categoryCards.forEach(function(card, categoryIndex) {

        const items = card.querySelectorAll(".category-items li");
        const prices = menuPrices[categoryIndex];

        if (!prices) return;

        items.forEach(function(item, itemIndex) {

            let price = item.querySelector(".menu-price");

            if (!price) {
                price = document.createElement("span");
                price.className = "menu-price";
                item.appendChild(price);
            }

            if (prices[itemIndex] !== undefined) {
                price.textContent = "$" + prices[itemIndex].toFixed(2);
            }

        });

    });
// BACK TO TOP BUTTON
const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {
    backToTopButton.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}
}); // CLOSE DOMContentLoaded


