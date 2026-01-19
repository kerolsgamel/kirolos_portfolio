/*
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a'); // Fixed selector

// Highlight active section in navigation bar
window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150; // Adjust offset for better accuracy
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active'); // Fixed selector
            });
        }
    });
};

// Toggle mobile menu
menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};*/
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        }
    });
};

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};


const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const submitBtn = document.querySelector('.btn'); 

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault(); 

        const formData = new FormData(contactForm);
        const originalBtnValue = submitBtn.value;
        
        
        submitBtn.value = "Sending..."; 
        submitBtn.disabled = true;

        try {
            const response = await fetch("https://formspree.io/f/mykkzwkw", {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
              
                alert("Thanks! Your message has been sent successfully. ✅");
                contactForm.reset(); 
            } else {
                alert("Oops! There was a problem. Please try again.");
            }
        } catch (error) {
            alert("Error: Could not connect to the server.");
        } finally {
            
            submitBtn.value = originalBtnValue;
            submitBtn.disabled = false;
        }
    });
}