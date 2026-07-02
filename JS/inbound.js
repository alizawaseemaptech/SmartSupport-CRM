const acceptBtn = document.querySelector(".accept-btn");
const rejectBtn = document.querySelector(".reject-btn");

const waitingTime = document.querySelectorAll(".info-card p")[0];
const customerName = document.querySelector(".customer-info h2");
const statusBox = document.querySelector(".agent-status");

const notes = document.querySelector(".notes-box textarea");
const saveNotesBtn = document.querySelector(".notes-box button");

let seconds = 12;
let timer;

function startWaitingTimer() {

    timer = setInterval(() => {

        seconds++;

        const min = String(Math.floor(seconds / 60)).padStart(2, "0");
        const sec = String(seconds % 60).padStart(2, "0");

        waitingTime.innerHTML = `${min}:${sec} Seconds`;

    }, 1000);

}

startWaitingTimer();

acceptBtn.addEventListener("click", function () {

    clearInterval(timer);

    statusBox.innerHTML = "<span></span> On Call";

    acceptBtn.innerHTML =
        '<i class="fa-solid fa-phone-volume"></i> Call Connected';

    acceptBtn.style.background = "#16a34a";

    rejectBtn.disabled = true;
    rejectBtn.style.opacity = ".5";

    alert("Call Connected Successfully.");

});

rejectBtn.addEventListener("click", function () {

    clearInterval(timer);

    statusBox.innerHTML = "<span></span> Offline";

    rejectBtn.innerHTML =
        '<i class="fa-solid fa-phone-slash"></i> Call Rejected';

    rejectBtn.style.background = "#dc2626";

    acceptBtn.disabled = true;
    acceptBtn.style.opacity = ".5";

    alert("Call Rejected.");

});

saveNotesBtn.addEventListener("click", function () {

    if (notes.value.trim() === "") {

        alert("Please enter customer notes.");
        return;

    }

    localStorage.setItem("customerNotes", notes.value);

    alert("Notes Saved Successfully.");

});

window.addEventListener("load", function () {

    const savedNotes = localStorage.getItem("customerNotes");

    if (savedNotes) {

        notes.value = savedNotes;

    }

});