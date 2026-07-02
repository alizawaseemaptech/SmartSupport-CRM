const loginForm = document.getElementById("loginForm");


if(loginForm){


loginForm.addEventListener("submit", function(e){


e.preventDefault();



const email = document.getElementById("email").value.trim();

const password = document.getElementById("password").value.trim();


const error = document.getElementById("error-message");



if(error){

error.style.color = "red";

}



if(email === ""){


if(error){

error.innerHTML = "Please enter email.";

}

return;


}



if(password === ""){


if(error){

error.innerHTML = "Please enter password.";

}

return;


}




if(email === "admin@smartsupport.com" && password === "123456"){



localStorage.setItem("loggedIn","true");

localStorage.setItem("user",email);



if(error){

error.style.color="green";

error.innerHTML="Login Successful...";

}



setTimeout(()=>{


window.location.assign("./dashboard.html");


},500);



}


else{


if(error){

error.innerHTML="Invalid Email or Password.";

}


}



});


}