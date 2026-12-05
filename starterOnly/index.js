const reserveForm = document.forms["reserve"];
const originalForm = reserveForm.innerHTML;


//submit modal button
function validate(event) {
    event.preventDefault();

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
    const reserveForm = document.forms["reserve"];
    // Restore the original form fields
    reserveForm.innerHTML = originalForm;
    // Reset all fields
    reserveForm.reset();
    // Hide the modal
    modalbg.style.display = "none";
}
