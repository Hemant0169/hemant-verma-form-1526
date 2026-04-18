// DECLARING VARIABLES 
const submitButton = document.getElementById('submit-button');
const fullName = document.getElementById('fullname');
const email = document.getElementById('email');
const message = document.getElementById('message');

// Regular expression for email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// READY TO START CODING
function validateForm() {
       
    // START WITH INITIALLY 2 "EMPTY BUCKETS"
    let data = {};
    let errors = [];

    // FULL NAME validation
    if (fullName.value.trim() !== "") {
       data.fullname = fullName.value;
    } else {
       errors.push("Full Name is required.");
    }

    // EMAIL validation
    if (email.value.trim() !== "") {
       if (emailRegex.test(email.value)) {
          data.email = email.value;
       } else {
          errors.push("Email is invalid.");
       }
    } else {
       errors.push("Email is required.");
    }

    // MESSAGE validation
    if (message.value.trim() !== "") {
       data.message = message.value;
    } else {
       errors.push("Message is required.");
    }

    // FEEDBACK/ERRORS
    if (errors.length > 0) { 
       console.log("Errors:", errors);
    } else {
       console.log("Form Data:", data);
       // Clear text-fields
       fullName.value = "";
       email.value = "";
       message.value = "";
    }
}

// Register your form to "click" event
submitButton.addEventListener('click', validateForm);