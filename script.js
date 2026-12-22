if (!window.ecoPerksScriptLoaded) {
window.ecoPerksScriptLoaded = true;

document.addEventListener("DOMContentLoaded", function () {

    // Find the login form
    const loginForm = document.querySelector(".login-container form");

    // Stop if this page has no login form
    if (!loginForm) {
        return;
    }

    // Handle login submission
    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Read College ID and Password
        const collegeID = loginForm
            .querySelector('input[type="text"]')
            .value.trim();

        const password = loginForm
            .querySelector('input[type="password"]')
            .value.trim();

        // Check empty fields
        if (collegeID === "" || password === "") {
            alert("Please enter College ID and Password.");
            return;
        }

        // =========================
        // ADMIN LOGIN
        // =========================
        if (
            collegeID === "ADMIN001" &&
            password === "admin123"
        ) {
            localStorage.setItem("loggedIn", "true");
            localStorage.setItem("userRole", "admin");
            localStorage.setItem("userID", collegeID);

            alert("Welcome, Admin!");

            window.location.href = "admin.html";
        }

        // =========================
        // STAFF LOGIN
        // =========================
        else if (
            collegeID === "STAFF001" &&
            password === "staff123"
        ) {
            localStorage.setItem("loggedIn", "true");
            localStorage.setItem("userRole", "staff");
            localStorage.setItem("userID", collegeID);

            alert("Welcome, Staff!");

            window.location.href = "staff.html";
        }

        // =========================
        // STUDENT LOGIN
        // =========================
        else if (
            collegeID === "CSE001" &&
            password === "1234"
        ) {
            localStorage.setItem("loggedIn", "true");
            localStorage.setItem("userRole", "student");
            localStorage.setItem("userID", collegeID);
            localStorage.setItem("studentID", collegeID);
            localStorage.setItem("studentName", "Preetham");

            // Initialize EcoPoints only once
            if (localStorage.getItem("ecoPoints") === null) {
                localStorage.setItem("ecoPoints", "0");
            }

            alert("Welcome, STUDENT !");

            window.location.href = "dashboard.html";
        }

        // =========================
        // INVALID LOGIN
        // =========================
        else {
            alert("Invalid College ID or Password!");
        }

    });

});

const ecoScript = document.createElement("script");
ecoScript.src = "javascript.js";
document.head.appendChild(ecoScript);
}
