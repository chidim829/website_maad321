<script>

// FORM VALIDATION + SUBMIT
document.getElementById("contactForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    // VALIDATION
    if(name.length < 3){
        alert("Name must be at least 3 characters");
        return;
    }

    if(!email.includes("@")){
        alert("Enter a valid email");
        return;
    }

    if(message.length < 10){
        alert("Message must be at least 10 characters");
        return;
    }

    try {
        let response = await fetch("/contact", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({name, email, message})
        });

        let data = await response.json();

        if(response.ok){
            showToast();
            document.getElementById("contactForm").reset();
        } else {
            alert(data.error || "Something went wrong");
        }

    } catch (error) {
        console.error("Error:", error);
        alert("Server error. Try again later.");
    }
});


// SUCCESS POPUP
function showToast(){
    let toast = document.getElementById("toast");
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

</script>