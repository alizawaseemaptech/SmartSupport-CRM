const table = document.querySelector(".qa-table table");
const rows = table.querySelectorAll("tr");
const logout = document.querySelector(".logout");

const searchBox = document.createElement("input");

searchBox.type = "text";
searchBox.placeholder = "Search Agent...";
searchBox.style.margin = "20px 0";
searchBox.style.padding = "12px";
searchBox.style.width = "280px";
searchBox.style.border = "1px solid #d1d5db";
searchBox.style.borderRadius = "10px";
searchBox.style.outline = "none";

table.parentNode.insertBefore(searchBox, table);

searchBox.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    rows.forEach(function (row, index) {

        if (index === 0) return;

        const agent = row.cells[0].innerText.toLowerCase();
        const customer = row.cells[1].innerText.toLowerCase();

        if (agent.includes(value) || customer.includes(value)) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

});

rows.forEach(function (row, index) {

    if (index === 0) return;

    const scoreCell = row.cells[2];
    const statusCell = row.cells[3];

    const btn = document.createElement("button");

    btn.innerText = "Evaluate";

    btn.style.marginLeft = "15px";
    btn.style.padding = "7px 14px";
    btn.style.border = "none";
    btn.style.borderRadius = "8px";
    btn.style.background = "#2563eb";
    btn.style.color = "#fff";
    btn.style.cursor = "pointer";

    scoreCell.appendChild(btn);

    btn.addEventListener("click", function () {

        let score = prompt("Enter QA Score (0-100)");

        if (score === null) return;

        score = parseInt(score);

        if (isNaN(score) || score < 0 || score > 100) {

            alert("Enter a valid score.");
            return;

        }

        scoreCell.childNodes[0].textContent = score + "% ";

        if (score >= 90) {

            statusCell.innerText = "Excellent";
            statusCell.style.color = "#16a34a";

        } else if (score >= 75) {

            statusCell.innerText = "Good";
            statusCell.style.color = "#f59e0b";

        } else {

            statusCell.innerText = "Poor";
            statusCell.style.color = "#dc2626";

        }

        alert("Evaluation Updated Successfully.");

    });

});

