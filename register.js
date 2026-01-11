"use strict";

// Helper function using const
const $ = (id) => document.getElementById(id);

const processEntries = () => {
    let isValid = true;
    
    // 1. Get values and trim whitespace
    const email = $("email_address").value.trim();
    const phone = $("phone").value.trim();
    const country = $("country").value;
    const terms = $("terms").checked; 

    // Regular Expression for email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // 2. Validate Email
    if (email === "") {
        $("email_error").textContent = "This field is required.";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        $("email_error").textContent = "Please enter a valid email address.";
        isValid = false;
    } else {
        $("email_error").textContent = "";    
    }
    
    // 3. Validate Phone
    if (phone === "") {
        $("phone_error").textContent = "This field is required.";
        isValid = false;
    } else {
        $("phone_error").textContent = "";    
    }
    
    // 4. Validate Country
    if (country === "") {
        $("country_error").textContent = "Please select a country.";
        isValid = false;
    } else {
        $("country_error").textContent = "";  
    }
    
    // 5. Validate Terms
    if (!terms) {
        $("terms_error").textContent = "This box must be checked.";
        isValid = false;
    } else {
        $("terms_error").textContent = "";    
    }
    
    // 6. Submit the form
    if (isValid) {
        $("registration_form").submit();
    }
};

const resetForm = () => {
    $("registration_form").reset();
    
    // Clear all error messages
    $("email_error").textContent = "";
    $("phone_error").textContent = "";   
    $("country_error").textContent = ""; 
    $("terms_error").textContent = "";
    
    $("email_address").focus();
};

window.onload = () => {
    $("register").onclick = processEntries;
    $("reset_form").onclick = resetForm;    
    $("email_address").focus();
};