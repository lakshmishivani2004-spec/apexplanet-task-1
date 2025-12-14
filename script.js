// Dark Mode Toggle
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

// Contact Form Validation
const form = document.getElementById("contactForm");
const message = document.getElementById("message");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    if (name.length < 3) {
        message.style.color = "red";
        message.textContent = "Name must be at least 3 characters.";
        return;
    }

    message.style.color = "green";
    message.textContent = `Thank you, ${name}! We'll contact you soon.`;
    form.reset();
});
