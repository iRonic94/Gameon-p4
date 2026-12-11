const reserveForm = document.forms["reserve"];
const originalForm = reserveForm.innerHTML;

const inputIds = [
    "first",
    "last",
    "email",
    "birthdate",
    "quantity"
];

//submit modal button
function validate(event) {
    event.preventDefault();

    const fieldsValid = checkFieldsNotEmpty();
    const termsValid = checkTermsAndConditions();
    const radioValid = checkRadioButtons();
    if (!fieldsValid || !termsValid || !radioValid) {
        return false;
    }

    const form = document.forms["reserve"];

    form.innerHTML = `
        <div class="success-message">
            <p>Thank you for submitting your registration details</p>
        </div>

        <input type="button" class="btn-submit" value="Close"
               onclick="closeModal()">
    `;
}


//close modal
function closeModal() {
    // Restore the original form fields
    reserveForm.innerHTML = originalForm;
    // Reset all fields
    reserveForm.reset();
    // Hide the modal
    modalbg.style.display = "none";
}


function checkFieldsNotEmpty() {
    let valid = true;

    inputIds.forEach(id => {

        const input = document.getElementById(id);
        let message = "";

        switch (id) {

            case "first":
            case "last":
                if (input.value.trim().length < 2) {
                    message = "Please enter at least 2 characters!";
                }
                break;

            case "email":
                if (input.value.trim() === "" || input.validity.typeMismatch) {
                    message = "Please enter a valid email address!";
                }
                break;

            case "birthdate":
                if (!input.value) {
                    message = "Please enter your birthdate!";
                }
                break;

            case "quantity":
                if (input.value === "" || !input.checkValidity()) {
                    message = "Please enter a valid number!";
                }
                break;
        }
        if (message !== "") {

            input.classList.add("invalid");

            let error = input.nextElementSibling;

            if (!error || !error.classList.contains("error-message")) {
                input.insertAdjacentHTML("afterend", '<span class="error-message"></span>');
                error = input.nextElementSibling;
            }

            error.textContent = message;

            valid = false;

        } else {

            input.classList.remove("invalid");

            const error = input.nextElementSibling;

            if (error && error.classList.contains("error-message")) {
                error.remove();
            }
        }

    });

    return valid;
}


function checkTermsAndConditions() {
    const checkbox = document.getElementById("checkbox1");
    const label = checkbox.nextElementSibling;

    let error = checkbox.closest(".formData").querySelector(".terms-error");

    if (!checkbox.checked) {

        if (!error) {
            label.insertAdjacentHTML(
                "afterend",
                '<span class="error-message terms-error">You must accept the terms and conditions!</span>'
            );
        }

        return false;

    } else {

        if (error) {
            error.remove();
        }

        return true;
    }
}

function checkRadioButtons() {
    const locations = reserveForm.querySelectorAll('input[name="location"]');
    const locationGroup = locations[0].closest(".formData");

    const selected = [...locations].some(radio => radio.checked);

    let error = locationGroup.querySelector(".location-error");

    if (!selected) {

        // Add invalid class to all radio buttons
        locations.forEach(radio => radio.classList.add("invalid"));

        // Display only one error message
        if (!error) {
            locationGroup.insertAdjacentHTML(
                "beforeend",
                '<span class="error-message location-error">Please select a location!</span>'
            );
        }

        return false;

    } else {

        // Remove invalid class
        locations.forEach(radio => radio.classList.remove("invalid"));

        // Remove error message
        if (error) {
            error.remove();
        }

        return true;
    }
}