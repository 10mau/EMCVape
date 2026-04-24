const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-menu');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => menu.classList.remove('open'));
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const heroSlider = document.querySelector('.hero-slider');

if (heroSlider) {
  const slides = heroSlider.querySelectorAll('.hero-slide');
  const dots = heroSlider.querySelectorAll('.hero-dot');
  let currentIndex = 0;
  let sliderInterval;

  const showSlide = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  };

  const nextSlide = () => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  };

  const startSlider = () => {
    sliderInterval = setInterval(nextSlide, 3500);
  };

  const stopSlider = () => {
    clearInterval(sliderInterval);
  };

  showSlide(currentIndex);
  startSlider();

  heroSlider.addEventListener('mouseenter', stopSlider);
  heroSlider.addEventListener('mouseleave', startSlider);
}


const productsMarquee = document.querySelector('.products-marquee');

if (productsMarquee) {
  const pauseProductsScroll = () => {
    productsMarquee.classList.add('is-paused');
  };

  const resumeProductsScroll = () => {
    productsMarquee.classList.remove('is-paused');
  };

  productsMarquee.addEventListener('pointerdown', pauseProductsScroll);
  productsMarquee.addEventListener('pointerup', resumeProductsScroll);
  productsMarquee.addEventListener('pointercancel', resumeProductsScroll);
  productsMarquee.addEventListener('pointerleave', resumeProductsScroll);

  productsMarquee.addEventListener('touchend', resumeProductsScroll);
  productsMarquee.addEventListener('touchcancel', resumeProductsScroll);
}