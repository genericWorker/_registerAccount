"use strict";

$(document).ready(() => {
    // Regular Expression for basic email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    /**
     * Handles Form Validation
     */
    const processEntries = () => {
        let isValid = true;

        // Get values and trim whitespace from text inputs
        const email = $("#email_address").val().trim();
        const phone = $("#phone").val().trim();
        const country = $("#country").val();
        const terms = $("#terms").is(":checked");

        // 1. Validate Email
        if (email === "") {
            $("#email_error").text("This field is required.");
            isValid = false;
        } else if (!emailPattern.test(email)) {
            $("#email_error").text("Please enter a valid email address.");
            isValid = false;
        } else {
            $("#email_error").text("");
        }

        // 2. Validate Phone
        if (phone === "") {
            $("#phone_error").text("This field is required.");
            isValid = false;
        } else {
            $("#phone_error").text("");
        }

        // 3. Validate Country
        if (country === "") {
            $("#country_error").text("Please select a country.");
            isValid = false;
        } else {
            $("#country_error").text("");
        }

        // 4. Validate Terms
        if (!terms) {
            $("#terms_error").text("This box must be checked.");
            isValid = false;
        } else {
            $("#terms_error").text("");
        }

        // 5. Submit the form if all fields pass
        if (isValid) {
            $("#registration_form").submit();
        }
    };

    /**
     * Resets the form and clears error messages
     */
    const resetForm = () => {
        // Use [0] to access the native DOM element to use the reset() method
        $("#registration_form")[0].reset();
        
        // Clear all error message spans
        $("#email_error").text("");
        $("#phone_error").text("");
        $("#country_error").text("");
        $("#terms_error").text("");

        // Move focus back to the first field
        $("#email_address").focus();
    };

    // --- Event Handlers ---
    $("#register").on("click", processEntries);
    $("#reset_form").on("click", resetForm);

    // Initial focus on load
    $("#email_address").focus();
});