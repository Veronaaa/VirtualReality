/* SHOW AND HIDE PASSWORD */

let passwordInput = document.getElementById("password");
let showPassword = document.getElementById("showPassword");
let showPasswordIcon = showPassword.querySelector("i");

showPassword.addEventListener("click", function() {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";
        showPasswordIcon.classList.remove("fa-eye");
        showPasswordIcon.classList.add("fa-eye-slash");
        showPassword.setAttribute("aria-label", "Hide password");

    } else {

        passwordInput.type = "password";
        showPasswordIcon.classList.remove("fa-eye-slash");
        showPasswordIcon.classList.add("fa-eye");
        showPassword.setAttribute("aria-label", "Show password");

    }

});



/* LOGIN FORM */

let loginForm = document.getElementById("loginForm");
let loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    // Email validation
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Password validation
    let passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])[a-zA-Z0-9]{8,}$/;

    if (!emailRegex.test(email)) {
        loginMessage.textContent = "Please enter a valid email address.";
        return;
    }

    if (!passwordRegex.test(password)) {
        loginMessage.textContent = "Password must contain at least 8 characters, one uppercase letter and one number!";
        return;
    }

    loginMessage.textContent = "Login form submitted successfully!";

});



/* MOBILE NAVBAR */

const menuButton = document.getElementById("menuButton");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });
}


/* DARK MODE AND LIGHT MODE */

let themeButton = document.getElementById("themeButton");

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    if (themeButton) {
        themeButton.textContent = "☽";
    }
}

if (themeButton) {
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
}