document.getElementById("registrationForm").addEventListener("submit", function(e) {
  e.preventDefault(); 
  
  let valid = true;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");

  if (name === "") {
    nameError.classList.remove("hidden");
    valid = false;
  } else {
    nameError.classList.add("hidden");
  }

  // Validate Email
  if (email === "") {
    emailError.textContent = "Please enter your email";
    emailError.classList.remove("hidden");
    valid = false;
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    emailError.textContent = "Please enter a valid email address";
    emailError.classList.remove("hidden");
    valid = false;
  } else {
    emailError.classList.add("hidden");
  }

  // If everything is valid, submit or show success
  if (valid) {
    alert(" Registration successful!");
    document.getElementById("registrationForm").reset();
  }
});

const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    menuBtn.addEventListener('click',()=>{
        mobileMenu.classList.toggle('hidden');
    })