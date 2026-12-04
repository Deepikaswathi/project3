
// Get the HTML elements

const billingToggle = document.getElementById("billingToggle");

const monthlyLabel = document.getElementById("monthlyLabel");

const yearlyLabel = document.getElementById("yearlyLabel");

const amounts = document.querySelectorAll(".amount");

const billingNotes = document.querySelectorAll(".billing-note");


// Function to change pricing

function updatePricing() {

    const isYearly = billingToggle.checked;

    // Change prices

    amounts.forEach(function(amount) {

        if (isYearly) {

            amount.textContent = amount.dataset.yearly;

        } else {

            amount.textContent = amount.dataset.monthly;

        }

    });


    // Change billing information

    billingNotes.forEach(function(note) {

        if (isYearly) {

            note.textContent = "Billed annually";

        } else {

            note.textContent = "Billed monthly";

        }

    });


    // Highlight selected billing option

    if (isYearly) {

        yearlyLabel.classList.add("selected");

        monthlyLabel.classList.remove("selected");

    } else {

        monthlyLabel.classList.add("selected");

        yearlyLabel.classList.remove("selected");

    }

}


// Listen for toggle changes

billingToggle.addEventListener("change", updatePricing);


// Get all plan buttons

const planButtons = document.querySelectorAll(".plan-btn");


// Add click events to plan buttons

planButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const planName = button.closest(".pricing-card")
                                .querySelector("h3").textContent;

        alert("You selected the " + planName + " plan!");

    });

});


// Display default monthly pricing

updatePricing();

