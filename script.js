function showMessage() {
    alert("Welcome to Saint Dominic General Hospital, Inc.!");
}


document
    .getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value;

        alert(
            "Thank you, " +
            name +
            "! Your message has been received."
        );

        this.reset();

    });