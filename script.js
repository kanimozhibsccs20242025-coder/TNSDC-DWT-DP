// Smooth scroll for navigation links

document.querySelectorAll('.nav-links a').forEach(link => {

  link.addEventListener('click', e => {

    e.preventDefault();

    const target = document.querySelector(e.target.getAttribute('href'));

    if (target) {

      window.scrollTo({

        top: target.offsetTop - 60,

        behavior: 'smooth'

      });

    }

  });

});

// Simulate contact form submission

document.getElementById('contact-form').addEventListener('submit', function(e) {

  e.preventDefault();

  document.getElementById('form-response').textContent = 'Thanks for reaching out! I’ll get back to you soon.';

  this.reset();

});