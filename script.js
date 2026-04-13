// script.js

// Smooth Scrolling Navigation
const scrollLinks = document.querySelectorAll('a.scroll-link');
scrollLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetPosition = document.querySelector(targetId).offsetTop;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    });
});

// Project Filtering
const filterButtons = document.querySelectorAll('.filter-button');
const projects = document.querySelectorAll('.project');

filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        const category = this.dataset.filter;
        projects.forEach(project => {
            if (project.classList.contains(category) || category === 'all') {
                project.style.display = 'block';
            } else {
                project.style.display = 'none';
            }
        });
    });
});

// Form Validation for Contact Section
const contactForm = document.querySelector('#contact-form');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.name.value;
    const email = this.email.value;
    const message = this.message.value;
    let valid = true;

    if (name === '') {
        valid = false;
        alert('Name is required.');
    }
    if (email === '') {
        valid = false;
        alert('Email is required.');
    } else if (!/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(email)) {
        valid = false;
        alert('Enter a valid email address.');
    }
    if (message === '') {
        valid = false;
        alert('Message cannot be empty.');
    }

    if (valid) {
        // Submit form or process further
        alert('Form submitted successfully!');
    }
});

// Interactive Animations on Scroll
const animatedElements = document.querySelectorAll('.animate-on-scroll');

const checkPosition = () => {
    animatedElements.forEach(element => {
        const position = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;

        if (position < screenPosition) {
            element.classList.add('fade-in');
        }
    });
};

window.addEventListener('scroll', checkPosition);
