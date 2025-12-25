"use strict";
var $ = function(id) { return document.getElementById(id); };

var processEntries = function() {
    var isValid = true;
    
    // 1. Get values using the exact IDs in your HTML
    var email = $("email_address").value;
    var phone = $("phone").value;
    var country = $("country").value;
    var terms = $("terms").checked; 

    // 2. Validate Email
    if (email === "") {
        $("email_error").textContent = "This field is required.";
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
    
    // 5. Validate Terms - Checking "terms_check" and updating "terms_error"
    if (terms === false) {
        $("terms_error").textContent = "This box must be checked.";
        isValid = false;
    } else {
        $("terms_error").textContent = "";    
    }
    
    // 6. If all fields pass, submit the form
    if (isValid === true) {
        $("registration_form").submit();
    }
};

var resetForm = function() {
    $("registration_form").reset();
    
    // Clear all error messages
    $("email_error").textContent = "";
    $("phone_error").textContent = "";   
    $("country_error").textContent = ""; 
    $("terms_error").textContent = "";
    
    $("email_address").focus();
};

window.onload = function() {
    $("register").onclick = processEntries;
    $("reset_form").onclick = resetForm;    
    $("email_address").focus();
};