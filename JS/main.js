// Login Check

if (
    !window.location.pathname.includes("index.html") &&
    !window.location.pathname.endsWith("/")
) {

    const loggedIn = localStorage.getItem("loggedIn");

    if (loggedIn !== "true") {

        window.location.href = "index.html";

    }

}



// Logout

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        const confirmLogout = confirm("Are you sure you want to logout?");

        if (confirmLogout) {

            localStorage.removeItem("loggedIn");
            localStorage.removeItem("user");

            window.location.href = "index.html";

        }

    });

}



// Active Page

const currentPage = window.location.pathname.split("/").pop();

const menuLinks = document.querySelectorAll(".menu a");

menuLinks.forEach(function (link) {

    const href = link.getAttribute("href");

    if (href === currentPage) {

        link.parentElement.classList.add("active");

    }

});