const stickyHeader = document.querySelector('.sticky-header');
const navToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const carouselTrack = document.querySelector('.carousel-track');
const slides = [...document.querySelectorAll('.carousel-item')];
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const zoomPreview = document.getElementById('zoomPreview');
const zoomTitle = document.getElementById('zoomTitle');
const zoomDescription = document.getElementById('zoomDescription');

function handleStickyHeader() {
  const threshold = window.innerHeight * 0.65;
  stickyHeader.classList.toggle('visible', window.scrollY > threshold);
}

window.addEventListener('scroll', handleStickyHeader, { passive: true });
window.addEventListener('load', handleStickyHeader);

navToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

function setActiveSlide(slide) {
  slides.forEach(item => item.classList.toggle('active', item === slide));
  const image = slide.querySelector('img');
  zoomPreview.style.backgroundImage = `url(${image.src})`;
  zoomPreview.style.backgroundPosition = 'center';
  zoomTitle.textContent = slide.dataset.title;
  zoomDescription.textContent = slide.dataset.description;
}

slides.forEach((slide) => {
  const imageWrap = slide.querySelector('.image-wrap');
  const image = slide.querySelector('img');
  const lens = slide.querySelector('.zoom-lens');

  slide.addEventListener('click', () => setActiveSlide(slide));

  imageWrap.addEventListener('mouseenter', () => {
    slide.classList.add('zooming');
    setActiveSlide(slide);
  });

  imageWrap.addEventListener('mouseleave', () => {
    slide.classList.remove('zooming');
    lens.style.opacity = '0';
    zoomPreview.style.backgroundPosition = 'center';
  });

  imageWrap.addEventListener('mousemove', (event) => {
    const rect = imageWrap.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const xPercent = (x / rect.width) * 100;
    const yPercent = (y / rect.height) * 100;

    lens.style.left = `${x}px`;
    lens.style.top = `${y}px`;
    lens.style.opacity = '1';
    zoomPreview.style.backgroundImage = `url(${image.src})`;
    zoomPreview.style.backgroundPosition = `${xPercent}% ${yPercent}%`;
  });
});

function slideCarousel(direction) {
  const cardWidth = slides[0].offsetWidth + 16;
  carouselTrack.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
}

prevBtn?.addEventListener('click', () => slideCarousel(-1));
nextBtn?.addEventListener('click', () => slideCarousel(1));

carouselTrack?.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') slideCarousel(1);
  if (event.key === 'ArrowLeft') slideCarousel(-1);
});

setActiveSlide(slides[0]);
