// greetUser();

// function to greet the user by name
function greetUser() {
    // prompt the user to enter their name
    let userName = prompt("Enter your name:");
    // Display a welcome message with the user's name
    document.getElementById("welcome-speech").innerHTML = userName;
}


// function to validate the contact form
function validateForm() {
    // Initialize variable to store form input values 
    let name = document.getElementById("name-input").value;
    let email = document.getElementById("email-input").value;
    let message = document.getElementById("message-input").value;

    // Check if any field is empty and alert the user
    console.log(name, email, message);
    if (name === "" || email === "" || message === "") {
        // if my field  is empty, alert the user
        alert("Please fill in all fields.");
    } else {
        // if all fields are filled, thank the user
        alert("Thank you for your message, " + name + "!");
    }
    
}

const menuIcon = document.getElementById("menu-icon");
const menuList = document.getElementById("menu-list");

menuIcon.addEventListener("click", () => {
    menuList.classList.toggle("invis");
});