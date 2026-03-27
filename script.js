// ---------------- SELECT ELEMENTS ---------------- //

const form = document.getElementById("form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const phoneError = document.getElementById("phone-error");
const passwordError = document.getElementById("password-error");

const successMessage = document.getElementById("success-message");

const submitBtn = document.querySelector("button");
const toggleBtn = document.getElementById("togglePassword");
const strengthText = document.getElementById("password-strength");




function setStatus(input, errorElement, message) {
    if (message) {
        errorElement.textContent = message;
        input.classList.add("error");
        input.classList.remove("success");
        return false;
    } else {
        errorElement.textContent = "";
        input.classList.remove("error");
        input.classList.add("success");
        return true;
    }
}



function validateName() {
    const value = nameInput.value.trim();

    if (value === "") {
        return setStatus(nameInput, nameError, "Name is required");
    } else if (value.length < 2) {
        return setStatus(nameInput, nameError, "At least 2 characters");
    } else {
        return setStatus(nameInput, nameError, "");
    }
}


function validateEmail() {
    const value = emailInput.value.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === "") {
        return setStatus(emailInput, emailError, "Email is required");
    } else if (!regex.test(value)) {
        return setStatus(emailInput, emailError, "Invalid email format");
    } else {
        return setStatus(emailInput, emailError, "");
    }
}


function validatePhone() {
    const value = phoneInput.value.trim();
    const regex = /^\d+$/;

    if (value === "") {
        return setStatus(phoneInput, phoneError, "Phone is required");
    } else if (!regex.test(value)) {
        return setStatus(phoneInput, phoneError, "Numbers only");
    } else if (value.length < 10 || value.length > 11) {
        return setStatus(phoneInput, phoneError, "10–11 digits required");
    } else {
        return setStatus(phoneInput, phoneError, "");
    }
}


function validatePassword() {
    const value = passwordInput.value.trim();

    if (value === "") {
        return setStatus(passwordInput, passwordError, "Password required");
    } else if (value.length < 6) {
        return setStatus(passwordInput, passwordError, "Min 6 characters");
    } else if (!/[A-Z]/.test(value)) {
        return setStatus(passwordInput, passwordError, "Add uppercase letter");
    } else if (!/[0-9]/.test(value)) {
        return setStatus(passwordInput, passwordError, "Add a number");
    } else {
        return setStatus(passwordInput, passwordError, "");
    }
}




function checkPasswordStrength() {
    const value = passwordInput.value;
    let strength = 0;

    if (value.length >= 6) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/[0-9]/.test(value)) strength++;
    if (/[^A-Za-z0-9]/.test(value)) strength++;

    if (value === "") {
        strengthText.textContent = "";
        return;
    }

    if (strength <= 1) {
        strengthText.textContent = "Weak";
        strengthText.style.color = "red";
    } else if (strength <= 3) {
        strengthText.textContent = "Medium";
        strengthText.style.color = "orange";
    } else {
        strengthText.textContent = "Strong";
        strengthText.style.color = "green";
    }
}




function checkFormValidity() {
    const isValid =
        validateName() &&
        validateEmail() &&
        validatePhone() &&
        validatePassword();

    submitBtn.disabled = !isValid;
}




nameInput.addEventListener("input", () => {
    validateName();
    checkFormValidity();
});

emailInput.addEventListener("input", () => {
    validateEmail();
    checkFormValidity();
});

phoneInput.addEventListener("input", () => {
    validatePhone();
    checkFormValidity();
});

passwordInput.addEventListener("input", () => {
    validatePassword();
    checkPasswordStrength();
    checkFormValidity();
});




const inputs = [nameInput, emailInput, phoneInput, passwordInput];

inputs.forEach(input => {
    input.addEventListener("focus", () => {
        successMessage.textContent = "";
    });

    input.addEventListener("blur", () => {
        if (input === nameInput) validateName();
        if (input === emailInput) validateEmail();
        if (input === phoneInput) validatePhone();
        if (input === passwordInput) validatePassword();
    });
});




toggleBtn.addEventListener("click", () => {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleBtn.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        toggleBtn.textContent = "Show";
    }
});




form.addEventListener("submit", function (e) {
    e.preventDefault();

    const isValid =
        validateName() &&
        validateEmail() &&
        validatePhone() &&
        validatePassword();

    if (isValid) {
        successMessage.textContent = "Form submitted successfully!";
        form.reset();

        // Reset styles
        inputs.forEach(input => {
            input.classList.remove("success");
        });

        strengthText.textContent = "";
        submitBtn.disabled = true;
    }
});