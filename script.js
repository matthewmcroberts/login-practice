document.addEventListener("DOMContentLoaded", () => {
    const missingUsername = document.getElementById("missingusername");
    const missingPassword = document.getElementById("missingpassword");

    const usernameInput = document.getElementById("usernameinput");
    const passwordInput = document.getElementById("passwordinput");

    const loginButton = document.getElementById("loginbtn")

    loginButton.addEventListener("click", (e) => {
        e.preventDefault();

        if(usernameInput.value === "") {
            missingUsername.textContent = "Required";
            missingUsername.style.color = "Red";
        }

        if(passwordInput.value === "") {
            missingPassword.textContent = "Required";
            missingPassword.style.color = "Red";
        }
    })
});