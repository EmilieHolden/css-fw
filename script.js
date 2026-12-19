//MOBILE MENU
const menuIcon = document.getElementById('menu-icon');
const menu = document.getElementById('menu');

if (menuIcon && menu) {
    menuIcon.addEventListener('click', () => {
        menu.classList.toggle('hidden');

        // Toggle icon
        if (menu.classList.contains('hidden')) {
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');

        } else {
            menuIcon.classList.remove('fa-bars')
            menuIcon.classList.add('fa-xmark');
        }
    });
}

const showRegisterBtn = document.getElementById("show-register");
const showLoginBtn = document.getElementById("show-login");
const registerForm = document.getElementById("register-form-wrapper");
const loginForm = document.getElementById("login-form-wrapper");

function showRegister() {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    showRegisterBtn.classList.add("bg-white");
    showLoginBtn.classList.remove("bg-white");
}

function showLogin() {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    showLoginBtn.classList.add("bg-white");
    showRegisterBtn.classList.remove("bg-white");
}

if (showRegisterBtn, showLoginBtn, registerForm, loginForm) {
    showRegisterBtn.addEventListener("click", showRegister);
    showLoginBtn.addEventListener("click", showLogin);

    showLogin();
}

