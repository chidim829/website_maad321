const form = document.getElementById("feedbackForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Thank you for your feedback!");

    form.reset();
});