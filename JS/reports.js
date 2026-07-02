const exportBtn = document.querySelector(".export-btn");
const refreshBtn = document.querySelector(".refresh-btn");
const downloadBtns = document.querySelectorAll(".download-btn");
const logoutBtn = document.getElementById("logoutBtn");
const reportTable = document.querySelector(".report-table tbody");
const activityBox = document.querySelector(".activity-box");

if (exportBtn) {

    exportBtn.addEventListener("click", function () {

        alert("Report exported successfully.");

        const message = document.createElement("p");

        message.innerHTML =
            '<i class="fa-solid fa-circle-check"></i> Report exported at ' +
            new Date().toLocaleTimeString();

        activityBox.prepend(message);

    });

}

if (refreshBtn) {

    refreshBtn.addEventListener("click", function () {

        const rows = reportTable.querySelectorAll("tr");

        rows.forEach(function (row) {

            const calls = row.cells[1];
            const resolved = row.cells[2];
            const score = row.cells[4];
            const status = row.cells[5];

            const totalCalls = Math.floor(Math.random() * 120) + 220;
            const resolvedCalls = totalCalls - Math.floor(Math.random() * 20);
            const qaScore = Math.floor(Math.random() * 11) + 90;

            calls.innerText = totalCalls;
            resolved.innerText = resolvedCalls;
            score.innerText = qaScore + "%";

            if (qaScore >= 95) {

                status.innerHTML =
                    '<span class="excellent">Excellent</span>';

            } else if (qaScore >= 90) {

                status.innerHTML =
                    '<span class="good">Good</span>';

            } else {

                status.innerHTML =
                    '<span class="average">Average</span>';

            }

        });

        alert("Reports refreshed.");

    });

}

downloadBtns.forEach(function (button) {

    button.addEventListener("click", function () {

        const month =
            this.closest("tr").cells[0].innerText;

        alert(month + " report downloaded.");

    });

});



    logoutBtn.addEventListener("click", function () {

        const confirmLogout = confirm("Do you want to logout?");

        if (confirmLogout) {

            localStorage.removeItem("loggedIn");
            localStorage.removeItem("user");

            window.location.href = "index.html";

        }

    });

