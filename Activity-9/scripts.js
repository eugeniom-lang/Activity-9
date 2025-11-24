// ===============================================
// Part A: Form Access Demonstrations
// ===============================================

const form = document.getElementById("contactForm");
const output = document.getElementById("output");

// Demonstrate form access
console.log("document.forms:", document.forms);
console.log("form.elements:", form.elements);
console.log("Access name field:", form.elements.name);
console.log("getElementById('email'):", document.getElementById("email"));
console.log("querySelector('#subject'):", document.querySelector("#subject"));


// ===============================================
// Part C: Validation Functions
// ===============================================

function validateName() {
    const name = document.getElementById("name");
    const error = document.getElementById("nameError");

    if (name.value.trim() === "") {
        error.textContent = "Name is required.";
        name.classList.add("invalid");
        name.classList.remove("valid");
        return false;
    }

    error.textContent = "";
    name.classList.add("valid");
    name.classList.remove("invalid");
    return true;
}

function validateEmail() {
    const email = document.getElementById("email");
    const error = document.getElementById("emailError");
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() === "") {
        error.textContent = "Email is required.";
        email.classList.add("invalid");
        return false;
    }

    if (!regex.test(email.value)) {
        error.textContent = "Enter a valid email.";
        email.classList.add("invalid");
        return false;
    }

    error.textContent = "";
    email.classList.add("valid");
    email.classList.remove("invalid");
    return true;
}

function validateSubject() {
    const subject = document.getElementById("subject");
    const error = document.getElementById("subjectError");

    if (subject.value === "") {
        error.textContent = "Please select a subject.";
        subject.classList.add("invalid");
        return false;
    }

    error.textContent = "";
    subject.classList.add("valid");
    subject.classList.remove("invalid");
    return true;
}

function validateMessage() {
    const message = document.getElementById("message");
    const error = document.getElementById("messageError");

    if (message.value.trim().length < 10) {
        error.textContent = "Message must be at least 10 characters.";
        message.classList.add("invalid");
        return false;
    }

    error.textContent = "";
    message.classList.add("valid");
    message.classList.remove("invalid");
    return true;
}


// ===============================================
// Part B & D: Real-time Validation + Event Handling
// ===============================================

form.addEventListener("input", () => {
    validateName();
    validateEmail();
    validateSubject();
    validateMessage();

    document.getElementById("submitBtn").disabled =
        !(validateName() && validateEmail() && validateSubject() && validateMessage());
});

form.addEventListener("blur", (event) => {
    console.log("Blur event:", event.target);
}, true);


// ===============================================
// Part E: Form Submission Handling
// ===============================================

form.addEventListener("submit", (event) => {
    console.log("Form submit triggered");

    if (!validateName() || !validateEmail() || !validateSubject() || !validateMessage()) {
        event.preventDefault();
        document.getElementById("formStatus").textContent = "Please fix errors before submitting.";
        return;
    }

    event.preventDefault(); // Prevent actual submission for demo

    document.getElementById("formStatus").textContent = "Form submitted successfully!";
    console.log("Form Data:", {
        name: form.name.value,
        email: form.email.value,
        subject: form.subject.value,
        message: form.message.value
    });

    form.reset();

    // Clear validation styling
    const fields = document.querySelectorAll("input, textarea, select");
    fields.forEach(f => {
        f.classList.remove("valid", "invalid");
    });

    document.getElementById("submitBtn").disabled = true;
});
