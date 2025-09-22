let login = document.querySelector(".login");
let password = document.querySelector("#password");
let userName = document.querySelector("#username");
let form = document.querySelector("form");
let forget = document.querySelector(".forget");
let formForget = document.querySelector(".container-FORGET");
let cancel = document.querySelector("#Cancel");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (userName.value === "" && password.value === "") {
        Swal.fire({
            title: "Error!",
            text: "All Fields Required. Blank fields are not allowed!",
            icon: "error"
        });
    } else if (userName.value === "") {
        Swal.fire({
            title: "Error!",
            text: "User name is incorrect. Please try again!",
            icon: "error"
        });
    } else if (password.value.length < 10) {
        Swal.fire({
            title: "Error!",
            text: "Password is too short. It must be at least 10 characters. or password is empty",
            icon: "error"
        });
    } else {
        Swal.fire({
            title: "Success!",
            text: "Successfully logged in!",
            icon: "success",
            confirmButtonText: "Okay"
        }).then(() => {
            window.location.href = "index.html";  // Redirect to index.html
        });
    }
});

// Forget Password Logic
// forget.addEventListener("click", (e) => {
//     e.preventDefault();
//     formForget.style.opacity = "1";  // Show the forget password form
// });

cancel.addEventListener("click", () => {
    formForget.style.opacity = "0";  // Hide the forget password form
});

let username2 = document.querySelector("#username2");
let password2 = document.querySelector("#password2");
let confirmPassword = document.querySelector("#Confirm-password");
let form2 = document.querySelector(".form22");

form2.addEventListener("submit", (e) => {
    e.preventDefault();
    checkForgetPassword();
});

let checkForgetPassword = () => {
    if (username2.value === "" || password2.value === "" || confirmPassword.value === "") {
        Swal.fire({
            title: "Error!",
            text: "All fields are required. Blank fields are not allowed!",
            icon: "error"
        });
    } else if (username2.value === "") {
        Swal.fire({
            title: "Error!",
            text: "Username is required. Please try again!",
            icon: "error"
        });
    } else if (password2.value.length < 10) {
        Swal.fire({
            title: "Error!",
            text: "Password is too short. It must be at least 10 characters long.  or Password is empty",
            icon: "error"
        });
    } else if (password2.value !== confirmPassword.value) {
        Swal.fire({
            title: "Error!",
            text: "Passwords do not match. Please make sure both passwords are identical.",
            icon: "error"
        });
    } else {
        // Simulating the password reset process
        Swal.fire({
            title: "Success!",
            text: "Password successfully reset! You can now log in.",
            icon: "success",
            confirmButtonText: "Okay"
        }).then(() => {
            // After successful reset, you might want to redirect to login page or perform other actions
            window.location.href = "login.html";  // Redirect to login page
        });
    }
};











