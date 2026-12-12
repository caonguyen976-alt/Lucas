alert("JavaScript is working!");
document.getElementById("contactForm")
    .addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("name").value;
        let feedback = document.getElementById("feedback");

        if (name.trim() === "") {
            feedback.textContent = "Please enter your name.";
            feedback.style.color = "red";
        } else {
            feedback.textContent = "Form submitted successfully!";
            feedback.style.color = "green";
        }
    });
