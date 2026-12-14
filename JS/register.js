
/* 1. SHOW / HIDE PASSWORD */

const passwordButtons = document.querySelectorAll(".register-password-toggle");

passwordButtons.forEach(button => {

    button.addEventListener("click", function () {

        const passwordInput = document.getElementById(this.dataset.target);
        const icon = this.querySelector("i");

        if (passwordInput.type === "password") {

            passwordInput.type = "text";

            icon.classList.remove("fa-eye");
            icon.classList.add("fa-eye-slash");

            button.setAttribute("aria-label", "Hide password");

        } else {

            passwordInput.type = "password";

            icon.classList.remove("fa-eye-slash");
            icon.classList.add("fa-eye");

            button.setAttribute("aria-label", "Show password");

        }

    });

});


/* 2. REGISTER FORM */

const registerForm = document.getElementById("registerForm");
const formMessage = document.getElementById("formMessage");

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Regular expressions
    let nameRegex = /^[A-Za-z\s'-]{2,}$/;
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])[a-zA-Z0-9]{8,}$/;
    let confirmPasswordRegex = /^.{8,}$/;

    // Clear previous messages
    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("confirmPasswordError").textContent = "";
    formMessage.textContent = "";

    let valid = true;

    // Name validation
    if (!nameRegex.test(fullName)) {
        document.getElementById("nameError").textContent =
            "Please enter a valid full name!";
        valid = false;
    }

    // Email validation
    if (!emailRegex.test(email)) {
        document.getElementById("emailError").textContent =
            "Please enter a valid email address!";
        valid = false;
    }

    // Password validation
    if (!passwordRegex.test(password)) {
        document.getElementById("passwordError").textContent =
            "Password must contain at least 8 characters, one uppercase letter and one number!";
        valid = false;
    }

    // Confirm password validation
    if (!confirmPasswordRegex.test(confirmPassword)) {
        document.getElementById("confirmPasswordError").textContent =
            "Please enter at least 8 characters!";
        valid = false;
    } else if (password !== confirmPassword) {
        document.getElementById("confirmPasswordError").textContent =
            "Passwords do not match!";
        valid = false;
    }

    // Successful registration
    if (valid) {
        formMessage.textContent =
            "Registration form submitted successfully!";
    }

});


/* 3. GOOGLE BUTTON */

const googleButton = document.getElementById("googleButton");

googleButton.addEventListener("click", function () {

    formMessage.textContent = "Google registration is not connected yet.";

});


/* 4. MOBILE NAVBAR */

const menuButton = document.getElementById("menuButton");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


/* DARK MODE AND LIGHT MODE */

let themeButton = document.getElementById("themeButton");

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    themeButton.textContent = "☽";
}

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeButton.textContent = "☽";
        localStorage.setItem("theme", "light");
    } else {
        themeButton.textContent = "☀︎";
        localStorage.setItem("theme", "dark");
    }

});
