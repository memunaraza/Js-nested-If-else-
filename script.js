
// nested if else statements

var city = prompt("Enter your city name:");
if (city === "Karachi") {
    alert("Welcome to the city of lights!");
    var education = prompt("Enter your education level (e.g., SSC, HSC, Bachelors, Masters):");
    if (education === "SSC" || education === "HSC" || education === "Bachelors" || education === "Masters") {
        alert("Congratulations on your education!");
    } else {
        alert("Education level not recognized.");
    }
    if (education === "Bachelors" || education === "Masters") {
        var profession = prompt("Enter your profession");
        if (profession === "engineer") {
            alert("Welcome to your Engineer!");
        } else {
            alert("you are not an engineer");
        }

    }
} else {
    alert("Come to Karachi!");


}