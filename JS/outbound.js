const phoneNumber = document.querySelector(".phone-display h3");
const phoneStatus = document.querySelector(".phone-display p");
const callButton = document.querySelector(".call-btn");
const dialButtons = document.querySelectorAll(".dial-buttons button");
const smallCallButtons = document.querySelectorAll(".small-call");
const agentStatus = document.querySelector(".agent-status");

let currentNumber = "";
let callTimer;
let seconds = 0;
let callStarted = false;

dialButtons.forEach(button => {

    button.addEventListener("click", function () {

        if (!callStarted) {

            currentNumber += this.innerText;
            phoneNumber.innerText = currentNumber;
            phoneStatus.innerText = "Dialing Number";

        }

    });

});

callButton.addEventListener("click", function () {

    if (!callStarted) {

        if (currentNumber === "") {

            alert("Please enter a phone number.");
            return;

        }

        callStarted = true;
        seconds = 0;

        agentStatus.innerHTML = "<span></span> On Call";

        phoneStatus.innerText = "Call Connected";

        callButton.innerHTML =
        '<i class="fa-solid fa-phone-slash"></i> End Call';

        callButton.style.background = "#dc2626";

        callTimer = setInterval(() => {

            seconds++;

            let min = String(Math.floor(seconds / 60)).padStart(2, "0");
            let sec = String(seconds % 60).padStart(2, "0");

            phoneStatus.innerText = "Call Duration : " + min + ":" + sec;

        },1000);

    }

    else{

        clearInterval(callTimer);

        callStarted = false;

        agentStatus.innerHTML = "<span></span> Online";

        phoneStatus.innerText = "Ready to Call";

        callButton.innerHTML =
        '<i class="fa-solid fa-phone"></i> Start Call';

        callButton.style.background = "";

        currentNumber = "";

        phoneNumber.innerText = "+1 555 789 4567";

        alert("Call Ended Successfully.");

    }

});

smallCallButtons.forEach(button=>{

    button.addEventListener("click",function(){

        const row=this.closest("tr");

        const number=row.children[1].innerText;

        currentNumber=number;

        phoneNumber.innerText=number;

        phoneStatus.innerText="Customer Selected";

    });

});

const logout=document.getElementById("logoutBtn");

