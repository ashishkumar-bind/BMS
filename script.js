// function showLogin(){
//     document.getElementById("loginCard").style.display="block";
// }


// LoginButton
let btn = document.getElementById("btn-box");
let loginPage = document.getElementById("loginPage");
// let navbar = document.querySelector("nav");
// let navbar = document.querySelector("nav");

btn.addEventListener("click", function () {
    
    if (loginPage.style.display === "none") {
        loginPage.style.display = "block";   // open
        // document.body.style.backgroundColor = "#6a0dad";
        // navbar.style.backgroundColor = "#6a0dad";
    } else {
        loginPage.style.display = "none";    // close
        document.body.style.backgroundColor = "white";
        // navbar.style.backgroundColor = "white";
    }

});

// RegisterLink

document.getElementById("registerLink").addEventListener("click", function(e) {
    e.preventDefault();

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("registerPage").style.display = "block";
});
// Register to Login
document.addEventListener("DOMContentLoaded", function () {

    let registerLink = document.getElementById("registerLink");
    let loginLink = document.getElementById("loginLink");

    let loginPage = document.getElementById("loginPage");
    let registerPage = document.getElementById("registerPage");

    // Login → Register
    registerLink.addEventListener("click", function(e) {
        e.preventDefault();
        loginPage.style.display = "none";
        registerPage.style.display = "block";
    });

    // Register → Login
    loginLink.addEventListener("click", function(e) {
        e.preventDefault();
        registerPage.style.display = "none";
        loginPage.style.display = "block";
    });

});

// chech Eligibility
function showForm(){
    document.getElementById("eligibilityForm").style.display = "block";
}
function checkEligibility(){
    let income = document.getElementById("income").value;
    let age = document.getElementById("age").value;

    if(income >= 50000 && age >= 21){
        document.getElementById("result").innerHTML = "Congratulations! Are you eligible for Loan";
    }
    else{
        document.getElementById("result").innerHTML = "Not Eligible for Loan";
    }
}