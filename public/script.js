document.getElementById("signupForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const name = document.getElementById("name").value;
    const submitBtn = this.querySelector(".submit-btn");

    // Loading State
    submitBtn.innerHTML = `<span>Initializing Sandbox...</span> <i class="fa-solid fa-circle-notch fa-spin"></i>`;
    submitBtn.style.background = "#00f2fe";
    submitBtn.style.opacity = "0.8";
    submitBtn.disabled = true;

    setTimeout(() => {
        alert(`Verification Complete. Welcome to VALO.CORE, ${name}!`);
        submitBtn.innerHTML = `<span>Initialize Terminal Access</span> <i class="fa-solid fa-terminal"></i>`;
        submitBtn.style.background = "#f8fafc";
        submitBtn.style.opacity = "1";
        submitBtn.disabled = false;
        this.reset();
    }, 1500);
});