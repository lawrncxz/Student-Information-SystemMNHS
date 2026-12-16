const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

function showLoading(text) {
    const loadingScreen = document.getElementById("loadingScreen");
    const loadingText = document.getElementById("loadingText");

    if (loadingScreen && loadingText) {
        loadingText.textContent = text;
        loadingScreen.classList.add("active");
    }
}

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "lawrencepogi" && password === "deguzman") {

        sessionStorage.setItem("isLoggedIn", "true");

        message.style.color = "#88ff18";
        message.textContent = "Login Successful";
        message.style.fontSize = "15px";
        message.style.marginTop = "10px";
        message.style.textAlign = "center";

        setTimeout(function() {
            showLoading("Logging in..");

        setTimeout(function() {
           window.location.replace("add.html");
        }, 1500);
    },1000);


    } else {
        message.style.color = "#ff0000";
        message.textContent = "Invalid Username or Password";
        message.style.fontSize = "15px";
        message.style.marginTop = "10px";
        message.style.textAlign = "center";
    }

});

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

if (passwordInput && togglePassword) {
    togglePassword.addEventListener("click", function() {
        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            togglePassword.textContent = "HIDE";
        } else {
            passwordInput.type = "password";
            togglePassword.textContent = "SHOW";
        }
    });
}