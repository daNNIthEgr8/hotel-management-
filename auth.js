// Basic client-side authentication logic for HostelHub forms
// This script stores user records in localStorage and validates credentials on login.

const STORAGE_KEY = "hostelhub_users";
const CURRENT_USER_KEY = "hostelhub_current_user";

/**
 * Retrieve all saved users from localStorage.
 * @returns {Array<{name:string,email:string,phone?:string,password:string}>}
 */
function loadUsers() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (error) {
        console.error("Failed to parse stored users", error);
        return [];
    }
}

/**
 * Persist the provided user list to localStorage.
 * @param {Array} users
 */
function persistUsers(users) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

/**
 * Display simple feedback to the user.
 * Falls back to alert when no inline element is provided.
 * @param {string} message
 * @param {"success"|"error"} type
 */
function notify(message, type = "success") {
    const container = document.querySelector(".auth-feedback");

    if (!container) {
        alert(message);
        return;
    }

    container.textContent = message;
    container.className = `auth-feedback ${type}`;
}

/**
 * Initialize sign-up form handling when present.
 */
function initSignupForm() {
    const signupForm = document.querySelector(".signup-form");
    if (!signupForm) return;

    signupForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const fullName = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim().toLowerCase();
        const phone = document.querySelector("#phone").value.trim();
        const password = document.querySelector("#signup-password").value;
        const confirmPassword = document.querySelector("#confirm-password").value;

        if (!fullName || !email || !password || !confirmPassword) {
            notify("Please complete all required fields.", "error");
            return;
        }

        if (password !== confirmPassword) {
            notify("Passwords do not match. Please try again.", "error");
            return;
        }

        const users = loadUsers();
        const existingUser = users.find((user) => user.email === email);

        if (existingUser) {
            notify("An account with this email already exists. Try logging in instead.", "error");
            return;
        }

        users.push({
            name: fullName,
            email,
            phone,
            password,
        });

        persistUsers(users);
        sessionStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ name: fullName, email }));
        notify("Account created successfully! You can now log in.", "success");
        signupForm.reset();

        // Redirect to the hostels page shortly after successful registration
        setTimeout(() => {
            window.location.href = "hostels.html";
        }, 600);
    });
}

/**
 * Initialize login form handling when present.
 */
function initLoginForm() {
    const loginForm = document.querySelector(".login-form");
    if (!loginForm) return;

    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const email = document.querySelector("#email").value.trim().toLowerCase();
        const password = document.querySelector("#password").value;

        if (!email || !password) {
            notify("Please enter both email and password.", "error");
            return;
        }

        const users = loadUsers();
        const matchedUser = users.find((user) => user.email === email && user.password === password);

        if (!matchedUser) {
            notify("Invalid credentials. Double-check your email and password.", "error");
            return;
        }

        sessionStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ name: matchedUser.name, email: matchedUser.email }));
        notify(`Welcome back, ${matchedUser.name || matchedUser.email}!`, "success");
        loginForm.reset();

        // Redirect to the hostels page after a short delay so the user sees the confirmation message
        setTimeout(() => {
            window.location.href = "hostels.html";
        }, 600);
    });
}

// Fire the initializers after the DOM is ready.
document.addEventListener("DOMContentLoaded", () => {
    initSignupForm();
    initLoginForm();
});