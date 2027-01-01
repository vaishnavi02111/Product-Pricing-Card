
const billingToggle = document.getElementById("billingToggle");

const prices = document.querySelectorAll(".price");

const monthlyText = document.getElementById("monthlyText");
const annualText = document.getElementById("annualText");

billingToggle.addEventListener("change", function () {

    prices.forEach(function(price) {

        const card = price.closest(".card");
        const label = card.querySelector("h3 small");

        if (billingToggle.checked) {

            price.textContent = price.dataset.yearly;
            label.textContent = "/year";

        } else {

            price.textContent = price.dataset.monthly;
            label.textContent = "/month";

        }

    });

    monthlyText.classList.toggle(
        "active", !billingToggle.checked
    );

    annualText.classList.toggle(
        "active", billingToggle.checked
    );

});
