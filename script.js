document.getElementById("contactForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    // Validation
    if (!name || !email || !message) {
        alert("All fields are required!");
        return;
    }

    // Get old data
    let submissions = JSON.parse(localStorage.getItem("contacts")) || [];

    // Add new data
    submissions.push({ name, email, message });

    // Save to LocalStorage
    localStorage.setItem("contacts", JSON.stringify(submissions));

    alert("Form submitted successfully!");

    // Clear form
    document.getElementById("contactForm").reset();
});