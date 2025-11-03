/* ===============================
   Sheik Bakery JS - main.js
=============================== */

// ===== Fade-in elements on scroll =====
const fadeElements = document.querySelectorAll('.fade-on-scroll');

const fadeOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.85;
  
  fadeElements.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if(top < triggerBottom) {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
      el.style.transition = 'opacity 1s ease, transform 1s ease';
    } else {
      el.style.opacity = 0;
      el.style.transform = 'translateY(20px)';
    }
  });
}

window.addEventListener('scroll', fadeOnScroll);
window.addEventListener('load', fadeOnScroll);


// ===== Smooth Fade-In for Page Load (Entire Sections) =====
window.addEventListener('load', () => {
  const pageSections = document.querySelectorAll('main section, .hero, footer');
  pageSections.forEach((section, i) => {
    section.style.opacity = 0;
    section.style.transform = 'translateY(20px)';
    setTimeout(() => {
      section.style.transition = 'opacity 1s ease, transform 1s ease';
      section.style.opacity = 1;
      section.style.transform = 'translateY(0)';
    }, i * 200); // staggered fade-in
  });
});


// ===== Product Filter Functionality =====
const filterButtons = document.querySelectorAll('.product-filters button');
const products = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Remove active from all buttons
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const category = button.dataset.category;

    products.forEach(product => {
      if(category === 'all' || product.dataset.category === category) {
        product.style.display = 'block';
        setTimeout(() => {
          product.style.opacity = 1;
          product.style.transform = 'scale(1)';
        }, 50);
      } else {
        product.style.opacity = 0;
        product.style.transform = 'scale(0.95)';
        setTimeout(() => product.style.display = 'none', 300);
      }
    });
  });
});


// ===== Smooth Hover Effects for Products =====
products.forEach(product => {
  product.addEventListener('mouseenter', () => {
    product.style.boxShadow = '0 10px 20px rgba(0,0,0,0.15)';
    product.style.transform = 'scale(1.05)';
  });
  product.addEventListener('mouseleave', () => {
    product.style.boxShadow = '0 2px 6px rgba(0,0,0,0.05)';
    product.style.transform = 'scale(1)';
  });
});


// ===== Optional: Fancy Hero Text Animation =====
const heroText = document.querySelector('.hero h1');
if(heroText){
  heroText.style.opacity = 0;
  heroText.style.transform = 'translateY(-20px)';
  window.addEventListener('load', () => {
    setTimeout(() => {
      heroText.style.transition = 'all 1.2s ease-out';
      heroText.style.opacity = 1;
      heroText.style.transform = 'translateY(0)';
    }, 500);
  });
}
