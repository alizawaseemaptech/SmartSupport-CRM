const searchInput = document.querySelector(".search input");
const filterSelect = document.querySelector(".search select");
const tableRows = document.querySelectorAll("tbody tr");
const playButtons = document.querySelectorAll(".play");
const logoutBtn = document.getElementById("logoutBtn");

function filterCalls() {

    const search = searchInput.value.toLowerCase();
    const filter = filterSelect.value.toLowerCase();

    tableRows.forEach(function (row) {

        const customer = row.cells[0].innerText.toLowerCase();
        const type = row.cells[1].innerText.toLowerCase();

        const matchSearch = customer.includes(search);

        const matchFilter =
            filter === "all calls" || type.includes(filter);

        if (matchSearch && matchFilter) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

}

searchInput.addEventListener("keyup", filterCalls);

filterSelect.addEventListener("change", filterCalls);

playButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const row = this.closest("tr");

        const customer = row.cells[0].innerText;

        alert("Playing recording of " + customer);

        this.innerHTML =
            '<i class="fa-solid fa-pause"></i>';

        setTimeout(() => {

            this.innerHTML =
                '<i class="fa-solid fa-play"></i>';

        }, 3000);

    });

});

