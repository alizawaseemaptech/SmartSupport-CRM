/* ==========================================
   PASSWORD CHANGE
========================================== */

const passwordBtn = document.querySelector(".update-password");

if (passwordBtn) {

    passwordBtn.addEventListener("click", function () {

        const currentPassword = document.getElementById("currentPassword");
        const newPassword = document.getElementById("newPassword");
        const confirmPassword = document.getElementById("confirmPassword");

        if (!currentPassword || !newPassword || !confirmPassword) {

            alert("Password fields not found.");
            return;

        }

        if (currentPassword.value.trim() === "") {

            alert("Please enter your current password.");
            currentPassword.focus();
            return;

        }

        if (newPassword.value.trim() === "") {

            alert("Please enter a new password.");
            newPassword.focus();
            return;

        }

        if (newPassword.value.length < 6) {

            alert("New password must be at least 6 characters.");
            newPassword.focus();
            return;

        }

        if (confirmPassword.value.trim() === "") {

            alert("Please confirm your password.");
            confirmPassword.focus();
            return;

        }

        if (newPassword.value !== confirmPassword.value) {

            alert("Passwords do not match.");
            confirmPassword.focus();
            return;

        }

        localStorage.setItem("crmPassword", newPassword.value);

        alert("Password changed successfully.");

        currentPassword.value = "";
        newPassword.value = "";
        confirmPassword.value = "";

    });

}


/* ==========================================
   PASSWORD VISIBILITY
========================================== */

document.querySelectorAll(".toggle-password").forEach(function (icon) {

    icon.addEventListener("click", function () {

        const input = document.getElementById(this.dataset.target);

        if (!input) return;

        if (input.type === "password") {

            input.type = "text";
            this.classList.remove("fa-eye");
            this.classList.add("fa-eye-slash");

        } else {

            input.type = "password";
            this.classList.remove("fa-eye-slash");
            this.classList.add("fa-eye");

        }

    });

});


/* ==========================================
   SETTINGS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const emailNotification = document.getElementById("emailNotification");
    const smsNotification = document.getElementById("smsNotification");
    const desktopNotification = document.getElementById("desktopNotification");

    if (emailNotification) {

        emailNotification.checked = localStorage.getItem("emailNotification") === "true";

    }

    if (smsNotification) {

        smsNotification.checked = localStorage.getItem("smsNotification") === "true";

    }

    if (desktopNotification) {

        desktopNotification.checked = localStorage.getItem("desktopNotification") === "true";

    }

    [emailNotification, smsNotification, desktopNotification].forEach(function (item) {

        if (!item) return;

        item.addEventListener("change", function () {

            localStorage.setItem(item.id, item.checked);

            showSuccess("Settings updated successfully.");

        });

    });


    const darkMode = document.getElementById("darkMode");

    if (darkMode) {

        if (localStorage.getItem("theme") === "dark") {

            document.body.classList.add("dark-mode");
            darkMode.checked = true;

        }

        darkMode.addEventListener("change", function () {

            if (this.checked) {

                document.body.classList.add("dark-mode");
                localStorage.setItem("theme", "dark");

            } else {

                document.body.classList.remove("dark-mode");
                localStorage.setItem("theme", "light");

            }

            showSuccess("Theme updated successfully.");

        });

    }

});


/* ==========================================
   SUCCESS MESSAGE
========================================== */

function showSuccess(message) {

    const toast = document.createElement("div");

    toast.innerText = message;

    toast.style.position = "fixed";
    toast.style.top = "20px";
    toast.style.right = "20px";
    toast.style.background = "#22c55e";
    toast.style.color = "#ffffff";
    toast.style.padding = "14px 22px";
    toast.style.borderRadius = "10px";
    toast.style.fontSize = "14px";
    toast.style.fontWeight = "600";
    toast.style.boxShadow = "0 10px 25px rgba(0,0,0,.15)";
    toast.style.zIndex = "9999";

    document.body.appendChild(toast);

    setTimeout(function () {

        toast.remove();

    }, 3000);

}