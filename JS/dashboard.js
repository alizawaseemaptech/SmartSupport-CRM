// Check Login

if(localStorage.getItem("loggedIn") !== "true"){

window.location.href="index.html";

}


// Show User Name

const user = localStorage.getItem("user");

const agentName = document.getElementById("agentName");


if(agentName && user){

agentName.innerHTML = user.split("@")[0];

}






// Check Login

if(localStorage.getItem("loggedIn") !== "true"){

window.location.href="index.html";

}


// Show User Name

const user = localStorage.getItem("user");

const agentName = document.getElementById("agentName");


if(agentName && user){

agentName.innerHTML = user.split("@")[0];

}